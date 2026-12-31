import http from 'http';
import express from 'express';
import cors from 'cors';
import { Server } from 'socket.io';
import { RoomManager } from './game/roomManager';
import { getFullDecks } from './data/decks';
import { GuessVerdict, QuestionVote, RoomSettings } from './types';

const PORT = Number(process.env.PORT) || 3001;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || '*';

const app = express();
app.use(
  cors({
    origin: CLIENT_ORIGIN === '*' ? true : CLIENT_ORIGIN.split(',').map((o) => o.trim()),
    credentials: true,
  })
);
app.use(express.json());

const httpServer = http.createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: CLIENT_ORIGIN === '*' ? true : CLIENT_ORIGIN.split(',').map((o) => o.trim()),
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

const roomManager = new RoomManager(io);

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'quem-sou-eu-cria-server',
    uptimeSec: Math.round(process.uptime()),
    ...roomManager.getStats(),
  });
});

app.get('/api/decks', (_req, res) => {
  res.json({ decks: getFullDecks() });
});

type AckCallback<T = Record<string, unknown>> = (response: T) => void;

io.on('connection', (socket) => {
  socket.on(
    'room:create',
    (
      payload: { nickname: string; avatarId: string; sessionId: string },
      ack?: AckCallback
    ) => {
      const result = roomManager.createRoom(socket.id, payload || ({} as never));
      ack?.(result);
    }
  );

  socket.on(
    'room:join',
    (
      payload: { roomCode: string; nickname: string; avatarId: string; sessionId: string },
      ack?: AckCallback
    ) => {
      const result = roomManager.joinRoom(socket.id, payload || ({} as never));
      ack?.(result);
    }
  );

  socket.on('room:leave', () => {
    roomManager.leaveRoom(socket.id);
  });

  socket.on(
    'room:update-settings',
    (payload: Partial<RoomSettings>, ack?: AckCallback) => {
      const result = roomManager.updateSettings(socket.id, payload || {});
      if (!result.ok) socket.emit('room:error', { message: result.error });
      ack?.(result);
    }
  );

  socket.on(
    'room:kick',
    (payload: { targetPlayerId: string }, ack?: AckCallback) => {
      const result = roomManager.kickPlayer(socket.id, payload?.targetPlayerId || '');
      if (!result.ok) socket.emit('room:error', { message: result.error });
      ack?.(result);
    }
  );

  socket.on('game:start', (_payload: unknown, ack?: AckCallback) => {
    const result = roomManager.startGame(socket.id);
    if (!result.ok) socket.emit('room:error', { message: result.error });
    ack?.(result);
  });

  socket.on(
    'game:submit-identity',
    (payload: { identity: string }, ack?: AckCallback) => {
      const result = roomManager.submitCustomIdentity(socket.id, payload?.identity || '');
      if (!result.ok) socket.emit('room:error', { message: result.error });
      ack?.(result);
    }
  );

  socket.on(
    'game:ask-question',
    (payload: { text?: string; isVoiceCall?: boolean }, ack?: AckCallback) => {
      const result = roomManager.askQuestion(socket.id, payload || {});
      if (!result.ok) socket.emit('room:error', { message: result.error });
      ack?.(result);
    }
  );

  socket.on(
    'game:vote-question',
    (payload: { vote: QuestionVote }, ack?: AckCallback) => {
      const result = roomManager.voteQuestion(socket.id, payload?.vote);
      if (!result.ok) socket.emit('room:error', { message: result.error });
      ack?.(result);
    }
  );

  socket.on(
    'game:submit-guess',
    (payload: { guessText?: string; isVoiceCall?: boolean }, ack?: AckCallback) => {
      const result = roomManager.submitGuess(socket.id, payload || {});
      if (!result.ok) socket.emit('room:error', { message: result.error });
      ack?.(result);
    }
  );

  socket.on(
    'game:vote-guess',
    (payload: { verdict: GuessVerdict }, ack?: AckCallback) => {
      const result = roomManager.voteGuess(socket.id, payload?.verdict);
      if (!result.ok) socket.emit('room:error', { message: result.error });
      ack?.(result);
    }
  );

  socket.on('game:end-turn', (_payload: unknown, ack?: AckCallback) => {
    const result = roomManager.endTurn(socket.id);
    if (!result.ok) socket.emit('room:error', { message: result.error });
    ack?.(result);
  });

  socket.on('game:end-round', (_payload: unknown, ack?: AckCallback) => {
    const result = roomManager.endRound(socket.id);
    if (!result.ok) socket.emit('room:error', { message: result.error });
    ack?.(result);
  });

  socket.on(
    'game:play-again',
    (payload: { backToLobby?: boolean }, ack?: AckCallback) => {
      const result = roomManager.playAgain(socket.id, payload || {});
      if (!result.ok) socket.emit('room:error', { message: result.error });
      ack?.(result);
    }
  );

  socket.on('chat:send', (payload: { text: string }, ack?: AckCallback) => {
    const result = roomManager.sendChat(socket.id, payload?.text || '');
    ack?.(result);
  });

  socket.on('chat:reaction', (payload: { reactionId: string }, ack?: AckCallback) => {
    const result = roomManager.sendReaction(socket.id, payload?.reactionId || '');
    ack?.(result);
  });

  socket.on('disconnect', () => {
    roomManager.handleDisconnect(socket.id);
  });
});

httpServer.listen(PORT, () => {
  console.log(`[Quem Sou Eu? — Servidor] Rodando na porta http://localhost:${PORT}`);
});

process.on('SIGINT', () => {
  roomManager.destroy();
  httpServer.close(() => process.exit(0));
});
