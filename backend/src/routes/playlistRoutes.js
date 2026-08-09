import express from 'express';

const router = express.Router();

// get user playlists
router.get('/playlist', requireAuth, getUserPlaylists);

// analyze playlist
router.post('/:playlistId/analyze', requireAuth, analyzePlaylist);

export default router;