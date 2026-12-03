import { oc } from '@orpc/contract'
import * as z from 'zod'
import { PlayByPlaySchema } from './components'

export const contract = {
  getFormatPlayByPlayGameid: oc
    .route({ method: 'GET', path: '/{format}/PlayByPlay/{gameid}', summary: 'Play By Play' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), gameid: z.string() }))
    .output(PlayByPlaySchema),
  getFormatPlayByPlayDeltaDateMinutes: oc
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
    .output(z.array(PlayByPlaySchema)),
}
