import { os } from '@orpc/server'
import { type } from 'arktype'
import { PlayByPlaySchema } from '../components'

export const getFormatPlayByPlayGameid = os
  .route({ method: 'GET', path: '/{format}/PlayByPlay/{gameid}', summary: 'Play By Play' })
  .input(type({ format: type("'XML' | 'JSON'"), gameid: type('string') }))
  .output(PlayByPlaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayByPlayDeltaDateMinutes = os
  .route({
    method: 'GET',
    path: '/{format}/PlayByPlayDelta/{date}/{minutes}',
    summary: 'Play By Play Delta',
  })
  .input(type({ format: type("'XML' | 'JSON'"), date: type('string'), minutes: type('string') }))
  .output(type(PlayByPlaySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
