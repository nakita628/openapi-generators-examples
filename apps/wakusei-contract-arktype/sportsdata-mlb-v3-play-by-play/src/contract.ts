import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { PlayByPlaySchema } from './components'

export const contract = {
  getFormatPlayByPlayGameid: oc
    .route({ method: 'GET', path: '/{format}/PlayByPlay/{gameid}', summary: 'Play By Play' })
    .input(type({ format: type("'XML' | 'JSON'"), gameid: type('string') }))
    .output(PlayByPlaySchema),
  getFormatPlayByPlayDeltaDateMinutes: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayByPlayDelta/{date}/{minutes}',
      summary: 'Play By Play Delta',
    })
    .input(type({ format: type("'XML' | 'JSON'"), date: type('string'), minutes: type('string') }))
    .output(type(PlayByPlaySchema).array()),
}
