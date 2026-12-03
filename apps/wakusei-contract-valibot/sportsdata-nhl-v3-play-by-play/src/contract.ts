import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { PlayByPlaySchema } from './components'

export const contract = {
  getFormatPlayByPlayGameid: oc
    .route({ method: 'GET', path: '/{format}/PlayByPlay/{gameid}', summary: 'Play By Play' })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), gameid: v.string() }))
    .output(PlayByPlaySchema),
  getFormatPlayByPlayDeltaDateMinutes: oc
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
    .output(v.array(PlayByPlaySchema)),
}
