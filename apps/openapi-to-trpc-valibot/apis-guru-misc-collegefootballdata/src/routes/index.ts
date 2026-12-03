import { initTRPC } from '@trpc/server'
import { calendarRouter } from './calendar'
import { coachesRouter } from './coaches'
import { conferencesRouter } from './conferences'
import { draftRouter } from './draft'
import { drivesRouter } from './drives'
import { gameRouter } from './game'
import { gamesRouter } from './games'
import { linesRouter } from './lines'
import { liveRouter } from './live'
import { metricsRouter } from './metrics'
import { playRouter } from './play'
import { playerRouter } from './player'
import { playsRouter } from './plays'
import { ppaRouter } from './ppa'
import { rankingsRouter } from './rankings'
import { ratingsRouter } from './ratings'
import { recordsRouter } from './records'
import { recruitingRouter } from './recruiting'
import { rosterRouter } from './roster'
import { scoreboardRouter } from './scoreboard'
import { statsRouter } from './stats'
import { talentRouter } from './talent'
import { teamsRouter } from './teams'
import { venuesRouter } from './venues'

const t = initTRPC.create()

export const appRouter = t.router({
  calendar: calendarRouter,
  coaches: coachesRouter,
  conferences: conferencesRouter,
  draft: draftRouter,
  drives: drivesRouter,
  game: gameRouter,
  games: gamesRouter,
  lines: linesRouter,
  live: liveRouter,
  metrics: metricsRouter,
  play: playRouter,
  player: playerRouter,
  plays: playsRouter,
  ppa: ppaRouter,
  rankings: rankingsRouter,
  ratings: ratingsRouter,
  records: recordsRouter,
  recruiting: recruitingRouter,
  roster: rosterRouter,
  scoreboard: scoreboardRouter,
  stats: statsRouter,
  talent: talentRouter,
  teams: teamsRouter,
  venues: venuesRouter,
})
