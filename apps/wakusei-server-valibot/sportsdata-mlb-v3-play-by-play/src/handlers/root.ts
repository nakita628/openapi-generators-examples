import { os } from '@orpc/server'
import * as v from 'valibot'
import { PlayByPlaySchema } from '../components'

export const getFormatPlayByPlayGameid = os
  .route({ method: 'GET', path: '/{format}/PlayByPlay/{gameid}', summary: 'Play By Play' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), gameid: v.string() }))
  .output(PlayByPlaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayByPlayDeltaDateMinutes = os
  .route({
    method: 'GET',
    path: '/{format}/PlayByPlayDelta/{date}/{minutes}',
    summary: 'Play By Play Delta',
  })
  .input(
    v.object({
      format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
      date: v.string(),
      minutes: v.string(),
    }),
  )
  .output(v.array(PlayByPlaySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
