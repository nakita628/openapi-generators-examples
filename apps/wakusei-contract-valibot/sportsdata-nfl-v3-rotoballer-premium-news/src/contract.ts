import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { NewsSchema } from './components'

export const contract = {
  getFormatRotoBallerPremiumNews: oc
    .route({ method: 'GET', path: '/{format}/RotoBallerPremiumNews', summary: 'Premium News' })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(NewsSchema)),
  getFormatRotoBallerPremiumNewsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/RotoBallerPremiumNewsByDate/{date}',
      summary: 'Premium News by Date',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }))
    .output(v.array(NewsSchema)),
  getFormatRotoBallerPremiumNewsByPlayerIDPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/RotoBallerPremiumNewsByPlayerID/{playerid}',
      summary: 'Premium News by Player',
    })
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }),
    )
    .output(v.array(NewsSchema)),
  getFormatRotoBallerPremiumNewsByTeamTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/RotoBallerPremiumNewsByTeam/{team}',
      summary: 'Premium News by Team',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), team: v.string() }))
    .output(v.array(NewsSchema)),
}
