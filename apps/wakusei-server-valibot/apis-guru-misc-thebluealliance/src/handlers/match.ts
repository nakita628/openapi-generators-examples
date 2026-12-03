import { os } from '@orpc/server'
import * as v from 'valibot'
import { MatchSchema, MatchSimpleSchema, ZebraSchema } from '../components'

export const getMatchMatchKey = os
  .route({
    method: 'GET',
    path: '/match/{match_key}',
    tags: ['match'],
    description: 'Gets a `Match` object for the given match key.',
    successDescription: 'Successful response',
  })
  .input(v.object({ match_key: v.string() }))
  .output(MatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMatchMatchKeySimple = os
  .route({
    method: 'GET',
    path: '/match/{match_key}/simple',
    tags: ['match'],
    description: 'Gets a short-form `Match` object for the given match key.',
    successDescription: 'Successful response',
  })
  .input(v.object({ match_key: v.string() }))
  .output(MatchSimpleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMatchMatchKeyTimeseries = os
  .route({
    method: 'GET',
    path: '/match/{match_key}/timeseries',
    tags: ['match'],
    description:
      'Gets an array of game-specific Match Timeseries objects for the given match key or an empty array if not available.\n*WARNING:* This is *not* official data, and is subject to a significant possibility of error, or missing data. Do not rely on this data for any purpose. In fact, pretend we made it up.\n*WARNING:* This endpoint and corresponding data models are under *active development* and may change at any time, including in breaking ways.',
    successDescription: 'Successful response',
  })
  .input(v.object({ match_key: v.string() }))
  .output(v.array(v.partial(v.object({}))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMatchMatchKeyZebraMotionworks = os
  .route({
    method: 'GET',
    path: '/match/{match_key}/zebra_motionworks',
    tags: ['match'],
    description: 'Gets Zebra MotionWorks data for a Match for the given match key.',
    successDescription: 'Successful response',
  })
  .input(v.object({ match_key: v.string() }))
  .output(ZebraSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
