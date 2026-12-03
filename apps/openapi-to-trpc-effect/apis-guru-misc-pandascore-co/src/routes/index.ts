import { initTRPC } from '@trpc/server'
import { additionsRouter } from './additions'
import { changesRouter } from './changes'
import { deletionsRouter } from './deletions'
import { incidentsRouter } from './incidents'
import { leaguesRouter } from './leagues'
import { livesRouter } from './lives'
import { matchesRouter } from './matches'
import { playersRouter } from './players'
import { seriesRouter } from './series'
import { teamsRouter } from './teams'
import { tournamentsRouter } from './tournaments'
import { videogamesRouter } from './videogames'

const t = initTRPC.create()

export const appRouter = t.router({
  additions: additionsRouter,
  changes: changesRouter,
  deletions: deletionsRouter,
  incidents: incidentsRouter,
  leagues: leaguesRouter,
  lives: livesRouter,
  matches: matchesRouter,
  players: playersRouter,
  series: seriesRouter,
  teams: teamsRouter,
  tournaments: tournamentsRouter,
  videogames: videogamesRouter,
})
