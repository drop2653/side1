const WebSocket = require('ws');

// WebSocket 서버를 3000번 포트에 생성
const wss = new WebSocket.Server({ port: 3000 });

console.log("✅ WebSocket 서버 실행 중 (포트 3000)");

wss.on('connection', function connection(ws) {
  console.log('🔗 클라이언트 접속됨');

  ws.on('message', function incoming(message) {
    console.log('📩 받은 메시지:', message.toString());

    // 메시지를 다시 브로드캐스트
    wss.clients.forEach(function each(client) {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(message.toString());
      }
    });
  });

  ws.on('close', () => {
    console.log("❌ 클라이언트 연결 종료");
  });
});