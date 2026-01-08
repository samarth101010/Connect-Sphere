import React, { useEffect, useRef, useState } from 'react'
import io from "socket.io-client";
import { Badge, IconButton, TextField, Button, Tooltip, Menu, MenuItem } from '@mui/material';
import VideocamIcon from '@mui/icons-material/Videocam';
import VideocamOffIcon from '@mui/icons-material/VideocamOff'
import styles from "../styles/videoComponent.module.css";
import CallEndIcon from '@mui/icons-material/CallEnd'
import MicIcon from '@mui/icons-material/Mic'
import MicOffIcon from '@mui/icons-material/MicOff'
import ScreenShareIcon from '@mui/icons-material/ScreenShare';
import StopScreenShareIcon from '@mui/icons-material/StopScreenShare'
import ChatIcon from '@mui/icons-material/Chat'
import PeopleIcon from '@mui/icons-material/People';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import GridViewIcon from '@mui/icons-material/GridView';
import ViewAgendaIcon from '@mui/icons-material/ViewAgenda';
import PanToolIcon from '@mui/icons-material/PanTool';
import SettingsIcon from '@mui/icons-material/Settings';
import CloseIcon from '@mui/icons-material/Close';
import server from '../environment';

const server_url = server;

var connections = {};

const peerConfigConnections = {
    "iceServers": [
        { "urls": "stun:stun.l.google.com:19302" }
    ]
}

export default function VideoMeetComponent() {

    var socketRef = useRef();
    let socketIdRef = useRef();
    let localVideoref = useRef();

    let [videoAvailable, setVideoAvailable] = useState(true);
    let [audioAvailable, setAudioAvailable] = useState(true);
    let [video, setVideo] = useState(false);
    let [audio, setAudio] = useState(false);
    let [screen, setScreen] = useState();
    let [showModal, setModal] = useState(false);
    let [screenAvailable, setScreenAvailable] = useState();
    let [messages, setMessages] = useState([])
    let [message, setMessage] = useState("");
    let [newMessages, setNewMessages] = useState(0);
    let [askForUsername, setAskForUsername] = useState(true);
    let [username, setUsername] = useState("");
    const videoRef = useRef([])
    let [videos, setVideos] = useState([])
    
    // New state for enhanced features
    let [showParticipants, setShowParticipants] = useState(false);
    let [viewMode, setViewMode] = useState('grid'); // 'grid' or 'spotlight'
    let [handRaised, setHandRaised] = useState(false);
    let [reactions, setReactions] = useState([]);
    let [meetingDuration, setMeetingDuration] = useState(0);
    let [showSettings, setShowSettings] = useState(false);
    let [anchorEl, setAnchorEl] = useState(null);
    let [noiseSuppression, setNoiseSuppression] = useState(false);
    let [virtualBackground, setVirtualBackground] = useState(false);

    // Meeting timer
    useEffect(() => {
        if (!askForUsername) {
            const timer = setInterval(() => {
                setMeetingDuration(prev => prev + 1);
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [askForUsername]);

    const formatDuration = (seconds) => {
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    useEffect(() => {
        console.log("Initializing...")
        getPermissions();
    }, [])

    let getDislayMedia = () => {
        if (screen) {
            if (navigator.mediaDevices.getDisplayMedia) {
                navigator.mediaDevices.getDisplayMedia({ video: true, audio: true })
                    .then(getDislayMediaSuccess)
                    .then((stream) => { })
                    .catch((e) => console.log(e))
            }
        }
    }

    const getPermissions = async () => {
        try {
            const videoPermission = await navigator.mediaDevices.getUserMedia({ video: true });
            if (videoPermission) {
                setVideoAvailable(true);
                console.log('Video permission granted');
            } else {
                setVideoAvailable(false);
                console.log('Video permission denied');
            }

            const audioPermission = await navigator.mediaDevices.getUserMedia({ audio: true });
            if (audioPermission) {
                setAudioAvailable(true);
                console.log('Audio permission granted');
            } else {
                setAudioAvailable(false);
                console.log('Audio permission denied');
            }

            if (navigator.mediaDevices.getDisplayMedia) {
                setScreenAvailable(true);
            } else {
                setScreenAvailable(false);
            }

            if (videoAvailable || audioAvailable) {
                const userMediaStream = await navigator.mediaDevices.getUserMedia({ video: videoAvailable, audio: audioAvailable });
                if (userMediaStream) {
                    window.localStream = userMediaStream;
                    if (localVideoref.current) {
                        localVideoref.current.srcObject = userMediaStream;
                    }
                }
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        if (video !== undefined && audio !== undefined) {
            getUserMedia();
        }
    }, [video, audio])

    let getMedia = () => {
        setVideo(videoAvailable);
        setAudio(audioAvailable);
        connectToSocketServer();
    }

    let getUserMediaSuccess = (stream) => {
        try {
            window.localStream.getTracks().forEach(track => track.stop())
        } catch (e) { console.log(e) }

        window.localStream = stream
        localVideoref.current.srcObject = stream

        for (let id in connections) {
            if (id === socketIdRef.current) continue

            connections[id].addStream(window.localStream)

            connections[id].createOffer().then((description) => {
                connections[id].setLocalDescription(description)
                    .then(() => {
                        socketRef.current.emit('signal', id, JSON.stringify({ 'sdp': connections[id].localDescription }))
                    })
                    .catch(e => console.log(e))
            })
        }

        stream.getTracks().forEach(track => track.onended = () => {
            setVideo(false);
            setAudio(false);

            try {
                let tracks = localVideoref.current.srcObject.getTracks()
                tracks.forEach(track => track.stop())
            } catch (e) { console.log(e) }

            let blackSilence = (...args) => new MediaStream([black(...args), silence()])
            window.localStream = blackSilence()
            localVideoref.current.srcObject = window.localStream

            for (let id in connections) {
                connections[id].addStream(window.localStream)

                connections[id].createOffer().then((description) => {
                    connections[id].setLocalDescription(description)
                        .then(() => {
                            socketRef.current.emit('signal', id, JSON.stringify({ 'sdp': connections[id].localDescription }))
                        })
                        .catch(e => console.log(e))
                })
            }
        })
    }

    let getUserMedia = () => {
        if ((video && videoAvailable) || (audio && audioAvailable)) {
            navigator.mediaDevices.getUserMedia({ video: video, audio: audio })
                .then(getUserMediaSuccess)
                .then((stream) => { })
                .catch((e) => console.log(e))
        } else {
            try {
                let tracks = localVideoref.current.srcObject.getTracks()
                tracks.forEach(track => track.stop())
            } catch (e) { }
        }
    }

    let getDislayMediaSuccess = (stream) => {
        try {
            window.localStream.getTracks().forEach(track => track.stop())
        } catch (e) { console.log(e) }

        window.localStream = stream
        localVideoref.current.srcObject = stream

        for (let id in connections) {
            if (id === socketIdRef.current) continue

            connections[id].addStream(window.localStream)

            connections[id].createOffer().then((description) => {
                connections[id].setLocalDescription(description)
                    .then(() => {
                        socketRef.current.emit('signal', id, JSON.stringify({ 'sdp': connections[id].localDescription }))
                    })
                    .catch(e => console.log(e))
            })
        }

        stream.getTracks().forEach(track => track.onended = () => {
            setScreen(false)

            try {
                let tracks = localVideoref.current.srcObject.getTracks()
                tracks.forEach(track => track.stop())
            } catch (e) { console.log(e) }

            let blackSilence = (...args) => new MediaStream([black(...args), silence()])
            window.localStream = blackSilence()
            localVideoref.current.srcObject = window.localStream

            getUserMedia()
        })
    }

    let gotMessageFromServer = (fromId, message) => {
        var signal = JSON.parse(message)

        if (fromId !== socketIdRef.current) {
            if (signal.sdp) {
                connections[fromId].setRemoteDescription(new RTCSessionDescription(signal.sdp)).then(() => {
                    if (signal.sdp.type === 'offer') {
                        connections[fromId].createAnswer().then((description) => {
                            connections[fromId].setLocalDescription(description).then(() => {
                                socketRef.current.emit('signal', fromId, JSON.stringify({ 'sdp': connections[fromId].localDescription }))
                            }).catch(e => console.log(e))
                        }).catch(e => console.log(e))
                    }
                }).catch(e => console.log(e))
            }

            if (signal.ice) {
                connections[fromId].addIceCandidate(new RTCIceCandidate(signal.ice)).catch(e => console.log(e))
            }
        }
    }

    let connectToSocketServer = () => {
        socketRef.current = io.connect(server_url, { secure: false })

        socketRef.current.on('signal', gotMessageFromServer)

        socketRef.current.on('connect', () => {
            socketRef.current.emit('join-call', window.location.href)
            socketIdRef.current = socketRef.current.id

            socketRef.current.on('chat-message', addMessage)

            socketRef.current.on('user-left', (id) => {
                setVideos((videos) => videos.filter((video) => video.socketId !== id))
            })

            socketRef.current.on('user-joined', (id, clients) => {
                clients.forEach((socketListId) => {

                    connections[socketListId] = new RTCPeerConnection(peerConfigConnections)
                    
                    connections[socketListId].onicecandidate = function (event) {
                        if (event.candidate != null) {
                            socketRef.current.emit('signal', socketListId, JSON.stringify({ 'ice': event.candidate }))
                        }
                    }

                    connections[socketListId].onaddstream = (event) => {
                        let videoExists = videoRef.current.find(video => video.socketId === socketListId);

                        if (videoExists) {
                            setVideos(videos => {
                                const updatedVideos = videos.map(video =>
                                    video.socketId === socketListId ? { ...video, stream: event.stream } : video
                                );
                                videoRef.current = updatedVideos;
                                return updatedVideos;
                            });
                        } else {
                            let newVideo = {
                                socketId: socketListId,
                                stream: event.stream,
                                autoplay: true,
                                playsinline: true
                            };

                            setVideos(videos => {
                                const updatedVideos = [...videos, newVideo];
                                videoRef.current = updatedVideos;
                                return updatedVideos;
                            });
                        }
                    };

                    if (window.localStream !== undefined && window.localStream !== null) {
                        connections[socketListId].addStream(window.localStream)
                    } else {
                        let blackSilence = (...args) => new MediaStream([black(...args), silence()])
                        window.localStream = blackSilence()
                        connections[socketListId].addStream(window.localStream)
                    }
                })

                if (id === socketIdRef.current) {
                    for (let id2 in connections) {
                        if (id2 === socketIdRef.current) continue

                        try {
                            connections[id2].addStream(window.localStream)
                        } catch (e) { }

                        connections[id2].createOffer().then((description) => {
                            connections[id2].setLocalDescription(description)
                                .then(() => {
                                    socketRef.current.emit('signal', id2, JSON.stringify({ 'sdp': connections[id2].localDescription }))
                                })
                                .catch(e => console.log(e))
                        })
                    }
                }
            })
        })
    }

    let silence = () => {
        let ctx = new AudioContext()
        let oscillator = ctx.createOscillator()
        let dst = oscillator.connect(ctx.createMediaStreamDestination())
        oscillator.start()
        ctx.resume()
        return Object.assign(dst.stream.getAudioTracks()[0], { enabled: false })
    }
    
    let black = ({ width = 640, height = 480 } = {}) => {
        let canvas = Object.assign(document.createElement("canvas"), { width, height })
        canvas.getContext('2d').fillRect(0, 0, width, height)
        let stream = canvas.captureStream()
        return Object.assign(stream.getVideoTracks()[0], { enabled: false })
    }

    let handleVideo = () => setVideo(!video);
    let handleAudio = () => setAudio(!audio);

    useEffect(() => {
        if (screen !== undefined) {
            getDislayMedia();
        }
    }, [screen])
    
    let handleScreen = () => setScreen(!screen);

    let handleEndCall = () => {
        try {
            let tracks = localVideoref.current.srcObject.getTracks()
            tracks.forEach(track => track.stop())
        } catch (e) { }
        window.location.href = "/"
    }

    let openChat = () => {
        setModal(true);
        setNewMessages(0);
    }
    
    let closeChat = () => setModal(false);
    
    let handleMessage = (e) => setMessage(e.target.value);

    const addMessage = (data, sender, socketIdSender) => {
        setMessages((prevMessages) => [
            ...prevMessages,
            { sender: sender, data: data }
        ]);
        if (socketIdSender !== socketIdRef.current) {
            setNewMessages((prevNewMessages) => prevNewMessages + 1);
        }
    };

    let sendMessage = () => {
        if (message.trim()) {
            socketRef.current.emit('chat-message', message, username)
            setMessage("");
        }
    }

    // New feature handlers
    let handleRaiseHand = () => {
        setHandRaised(!handRaised);
        // Emit to other participants
        if (socketRef.current) {
            socketRef.current.emit('hand-raised', !handRaised, username);
        }
    }

    let sendReaction = (emoji) => {
        const newReaction = {
            id: Date.now(),
            emoji: emoji,
            left: Math.random() * 80 + 10,
        };
        setReactions(prev => [...prev, newReaction]);
        
        setTimeout(() => {
            setReactions(prev => prev.filter(r => r.id !== newReaction.id));
        }, 3000);

        if (socketRef.current) {
            socketRef.current.emit('reaction', emoji);
        }
    }

    let toggleViewMode = () => {
        setViewMode(viewMode === 'grid' ? 'spotlight' : 'grid');
    }

    let connect = () => {
        setAskForUsername(false);
        getMedia();
    }

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    return (
        <div>
            {askForUsername ? (
                <div className={styles.lobbyContainer}>
                    <div className={styles.lobbyCard}>
                        <h2>Join Meeting</h2>
                        <video ref={localVideoref} autoPlay muted className={styles.previewVideo}></video>
                        
                        <div className={styles.lobbyControls}>
                            <TextField 
                                fullWidth
                                label="Enter your name" 
                                value={username} 
                                onChange={e => setUsername(e.target.value)} 
                                variant="outlined"
                            />
                            
                            <div className={styles.deviceSettings}>
                                <Tooltip title={video ? "Camera On" : "Camera Off"}>
                                    <IconButton onClick={handleVideo} color={video ? "primary" : "default"}>
                                        {video ? <VideocamIcon /> : <VideocamOffIcon />}
                                    </IconButton>
                                </Tooltip>
                                <Tooltip title={audio ? "Mic On" : "Mic Off"}>
                                    <IconButton onClick={handleAudio} color={audio ? "primary" : "default"}>
                                        {audio ? <MicIcon /> : <MicOffIcon />}
                                    </IconButton>
                                </Tooltip>
                            </div>

                            <Button 
                                variant="contained" 
                                size="large"
                                fullWidth
                                onClick={connect}
                                disabled={!username.trim()}
                                style={{
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    padding: '12px'
                                }}
                            >
                                Join Now
                            </Button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className={styles.meetVideoContainer}>
                    {/* Top Bar with Meeting Info */}
                    <div className={styles.topBar}>
                        <div className={styles.meetingInfo}>
                            <span className={styles.meetingTimer}>{formatDuration(meetingDuration)}</span>
                            <span className={styles.participantCount}>
                                {videos.length + 1} {videos.length === 0 ? 'Participant' : 'Participants'}
                            </span>
                        </div>
                    </div>

                    {/* Chat Room */}
                    {showModal && (
                        <div className={styles.chatRoom}>
                            <div className={styles.chatContainer}>
                                <div className={styles.chatHeader}>
                                    <h1>Chat</h1>
                                    <IconButton onClick={closeChat} size="small">
                                        <CloseIcon />
                                    </IconButton>
                                </div>

                                <div className={styles.chattingDisplay}>
                                    {messages.length !== 0 ? messages.map((item, index) => (
                                        <div className={styles.messageItem} key={index}>
                                            <p>{item.sender}</p>
                                            <p>{item.data}</p>
                                        </div>
                                    )) : <p style={{textAlign: 'center', color: '#999'}}>No messages yet</p>}
                                </div>

                                <div className={styles.chattingArea}>
                                    <TextField 
                                        fullWidth
                                        value={message} 
                                        onChange={handleMessage}
                                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                                        placeholder="Type a message..." 
                                        variant="outlined"
                                        size="small"
                                    />
                                    <Button variant='contained' onClick={sendMessage}>Send</Button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Participants Panel */}
                    {showParticipants && (
                        <div className={styles.participantPanel}>
                            <div className={styles.chatHeader}>
                                <h1>Participants ({videos.length + 1})</h1>
                                <IconButton onClick={() => setShowParticipants(false)} size="small">
                                    <CloseIcon />
                                </IconButton>
                            </div>
                            <div className={styles.participantList}>
                                <div className={styles.participantItem}>
                                    <span>{username} (You)</span>
                                </div>
                                {videos.map((video, index) => (
                                    <div key={video.socketId} className={styles.participantItem}>
                                        <span>Participant {index + 1}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Floating Reactions */}
                    {reactions.map(reaction => (
                        <div 
                            key={reaction.id}
                            className={styles.floatingReaction}
                            style={{ left: `${reaction.left}%`, bottom: '150px' }}
                        >
                            {reaction.emoji}
                        </div>
                    ))}

                    {/* Control Bar */}
                    <div className={styles.buttonContainers}>
                        <Tooltip title={video ? "Turn off camera" : "Turn on camera"}>
                            <IconButton onClick={handleVideo} style={{ color: video ? "white" : "#ff4b2b" }}>
                                {video ? <VideocamIcon /> : <VideocamOffIcon />}
                            </IconButton>
                        </Tooltip>

                        <Tooltip title={audio ? "Mute" : "Unmute"}>
                            <IconButton onClick={handleAudio} style={{ color: audio ? "white" : "#ff4b2b" }}>
                                {audio ? <MicIcon /> : <MicOffIcon />}
                            </IconButton>
                        </Tooltip>

                        {screenAvailable && (
                            <Tooltip title={screen ? "Stop sharing" : "Share screen"}>
                                <IconButton onClick={handleScreen} style={{ color: "white" }}>
                                    {screen ? <StopScreenShareIcon /> : <ScreenShareIcon />}
                                </IconButton>
                            </Tooltip>
                        )}

                        <Tooltip title="Raise hand">
                            <IconButton onClick={handleRaiseHand} style={{ color: handRaised ? "#FFD700" : "white" }}>
                                <PanToolIcon />
                            </IconButton>
                        </Tooltip>

                        <Tooltip title="Reactions">
                            <IconButton onClick={handleMenuOpen} style={{ color: "white" }}>
                                😊
                            </IconButton>
                        </Tooltip>
                        <Menu
                            anchorEl={anchorEl}
                            open={Boolean(anchorEl)}
                            onClose={handleMenuClose}
                        >
                            {['👍', '❤️', '😂', '👏', '🎉'].map(emoji => (
                                <MenuItem key={emoji} onClick={() => { sendReaction(emoji); handleMenuClose(); }}>
                                    <span style={{fontSize: '1.5rem'}}>{emoji}</span>
                                </MenuItem>
                            ))}
                        </Menu>

                        <Tooltip title="Participants">
                            <IconButton onClick={() => setShowParticipants(!showParticipants)} style={{ color: "white" }}>
                                <PeopleIcon />
                            </IconButton>
                        </Tooltip>

                        <Tooltip title="Chat">
                            <Badge badgeContent={newMessages} color='error'>
                                <IconButton onClick={() => setModal(!showModal)} style={{ color: "white" }}>
                                    <ChatIcon />
                                </IconButton>
                            </Badge>
                        </Tooltip>

                        <Tooltip title={viewMode === 'grid' ? "Spotlight view" : "Grid view"}>
                            <IconButton onClick={toggleViewMode} style={{ color: "white" }}>
                                {viewMode === 'grid' ? <ViewAgendaIcon /> : <GridViewIcon />}
                            </IconButton>
                        </Tooltip>

                        <Tooltip title="Leave call">
                            <IconButton onClick={handleEndCall} className={styles.endCallButton}>
                                <CallEndIcon />
                            </IconButton>
                        </Tooltip>
                    </div>

                    {/* Local Video */}
                    <video className={styles.meetUserVideo} ref={localVideoref} autoPlay muted></video>

                    {/* Remote Videos */}
                    <div className={viewMode === 'grid' ? styles.conferenceView : styles.spotlightMode}>
                        {videos.map((video) => (
                            <div key={video.socketId} className={styles.videoWrapper}>
                                <video
                                    data-socket={video.socketId}
                                    ref={ref => {
                                        if (ref && video.stream) {
                                            ref.srcObject = video.stream;
                                        }
                                    }}
                                    autoPlay
                                />
                                <div className={styles.participantName}>
                                    Participant
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}
