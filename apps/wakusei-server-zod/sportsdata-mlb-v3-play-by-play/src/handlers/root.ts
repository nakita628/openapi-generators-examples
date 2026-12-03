import { os } from '@orpc/server'
import * as z from 'zod'
import { PlayByPlaySchema } from '../components'

export const getFormatPlayByPlayGameid = os
  .route({ method: 'GET', path: '/{format}/PlayByPlay/{gameid}', summary: 'Play By Play' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), gameid: z.string() }))
  .output(PlayByPlaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayByPlayDeltaDateMinutes = os
  .route({
    method: 'GET',
    path: '/{format}/PlayByPlayDelta/{date}/{minutes}',
    summary: 'Play By Play Delta',
  })
  .input(
    z.object({
      format: z.enum(['XML', 'JSON']).default('XML'),
      date: z.string(),
      minutes: z.string(),
    }),
  )
  .output(z.array(PlayByPlaySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
