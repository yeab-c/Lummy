import express from 'express';

const router = express.Router();

// search song
router.get('/search', requireAuth, searchSongs);

// find similar playlist
router.post("/:trackId/similar-playlist", requireAuth, findSimilarPlaylist);

// find similar song
router.post("/:trackId/similar-song", requireAuth, findSimilarSong);

// suggest sample song
router.post("/suggest", requireAuth, suggestSampleSongs);



export default router;