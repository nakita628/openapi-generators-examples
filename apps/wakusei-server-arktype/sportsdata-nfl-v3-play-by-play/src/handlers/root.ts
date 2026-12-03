import { os } from '@orpc/server'
import { type } from 'arktype'
import { PlayByPlaySchema } from '../components'

export const getFormatPlayByPlaySeasonWeekHometeam = os
  .route({
    method: 'GET',
    path: '/{format}/PlayByPlay/{season}/{week}/{hometeam}',
    summary: 'Play By Play',
  })
  .input(
    type({
      format: type("'XML' | 'JSON'"),
      season: type('string'),
      week: type('string'),
      hometeam: type('string'),
    }),
  )
  .output(PlayByPlaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayByPlayDeltaSeasonWeekMinutes = os
  .route({
    method: 'GET',
    path: '/{format}/PlayByPlayDelta/{season}/{week}/{minutes}',
    summary: 'Play By Play Delta',
  })
  .input(
    type({
      format: type("'XML' | 'JSON'"),
      season: type('string'),
      week: type('string'),
      minutes: type('string'),
    }),
  )
  .output(type(PlayByPlaySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatSimulatedPlayByPlayNumberofplays = os
  .route({
    method: 'GET',
    path: '/{format}/SimulatedPlayByPlay/{numberofplays}',
    summary: 'Play By Play Simulation',
    description:
      'Gets simulated live play-by-play of NFL games, covering the Conference Championship games on January 21, 2018.',
  })
  .input(type({ format: type("'XML' | 'JSON'"), numberofplays: type('string') }))
  .output(type(PlayByPlaySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
