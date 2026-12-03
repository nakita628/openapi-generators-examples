import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { gameRouter } from './game'
import { bookmarkRouter } from './bookmark'
import { swissRouter } from './swiss'
import { broadcastRouter } from './broadcast'
import { teamRouter } from './team'
import { inboxRouter } from './inbox'
import { oauthRouter } from './oauth'
import { mastersRouter } from './masters'
import { lichessRouter } from './lichess'
import { playerRouter } from './player'
import { standardRouter } from './standard'
import { atomicRouter } from './atomic'
import { antichessRouter } from './antichess'

const t = initTRPC.create()

export const appRouter = t.router({
  api: apiRouter,
  game: gameRouter,
  bookmark: bookmarkRouter,
  swiss: swissRouter,
  broadcast: broadcastRouter,
  team: teamRouter,
  inbox: inboxRouter,
  oauth: oauthRouter,
  masters: mastersRouter,
  lichess: lichessRouter,
  player: playerRouter,
  standard: standardRouter,
  atomic: atomicRouter,
  antichess: antichessRouter,
})
