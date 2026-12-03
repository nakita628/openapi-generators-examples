import { initTRPC } from '@trpc/server'
import { albumsRouter } from './albums'
import { artistsRouter } from './artists'
import { audioAnalysisRouter } from './audio-analysis'
import { audioFeaturesRouter } from './audio-features'
import { audiobooksRouter } from './audiobooks'
import { browseRouter } from './browse'
import { chaptersRouter } from './chapters'
import { episodesRouter } from './episodes'
import { marketsRouter } from './markets'
import { meRouter } from './me'
import { playlistsRouter } from './playlists'
import { recommendationsRouter } from './recommendations'
import { searchRouter } from './search'
import { showsRouter } from './shows'
import { tracksRouter } from './tracks'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  albums: albumsRouter,
  artists: artistsRouter,
  audioAnalysis: audioAnalysisRouter,
  audioFeatures: audioFeaturesRouter,
  audiobooks: audiobooksRouter,
  browse: browseRouter,
  chapters: chaptersRouter,
  episodes: episodesRouter,
  markets: marketsRouter,
  me: meRouter,
  playlists: playlistsRouter,
  recommendations: recommendationsRouter,
  search: searchRouter,
  shows: showsRouter,
  tracks: tracksRouter,
  users: usersRouter,
})
