// --------------------
// 基本依賴
// --------------------
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const WebSocket = require('ws');

const app = express();
const PORT = process.env.PORT || 3000;

// --------------------
// Middleware
// --------------------
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --------------------
// REST API Routes
// --------------------
app.get('/', (req, res) => {
  res.json({
    message: 'Data from the server!',
    timestamp: new Date().toISOString(),
    status: 'running'
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: err.message
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found'
  });
});

// --------------------
// 啟動 HTTP Server
// --------------------
const server = app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📱 Health check: http://localhost:${PORT}/health`);
  console.log(`🌐 Root endpoint: http://localhost:${PORT}/`);
});

// --------------------
// WebSocket Server
// --------------------
const wss = new WebSocket.Server({ server });

wss.on('connection', (ws) => {
  console.log('🔌 WebSocket client connected');

  // 當 client 連線成功時，先發一個訊息
  ws.send(JSON.stringify({
    type: 'welcome',
    message: 'WebSocket connection established!'
  }));

  // 接收 client 訊息
  ws.on('message', (message) => {
    console.log('📩 Received from client:', message.toString());

    // 解析message 
    const data = JSON.parse(message);

    console.log('📩 Received from client:', data.value);

    ws.send(JSON.stringify({
      type: 'echo',
      message: 'Receive: ' + data.value
    }));
  });

  // 連線關閉事件
  ws.on('close', () => {
    console.log('❌ WebSocket client disconnected');
  });
});
