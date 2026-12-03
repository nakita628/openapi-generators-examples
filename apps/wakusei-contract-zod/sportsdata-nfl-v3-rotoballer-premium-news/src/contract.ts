import { oc } from '@orpc/contract'
import * as z from 'zod'
import { NewsSchema } from './components'

export const contract = {
  getFormatRotoBallerPremiumNews: oc
    .route({ method: 'GET', path: '/{format}/RotoBallerPremiumNews', summary: 'Premium News' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(NewsSchema)),
  getFormatRotoBallerPremiumNewsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/RotoBallerPremiumNewsByDate/{date}',
      summary: 'Premium News by Date',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }))
    .output(z.array(NewsSchema)),
  getFormatRotoBallerPremiumNewsByPlayerIDPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/RotoBallerPremiumNewsByPlayerID/{playerid}',
      summary: 'Premium News by Player',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }))
    .output(z.array(NewsSchema)),
  getFormatRotoBallerPremiumNewsByTeamTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/RotoBallerPremiumNewsByTeam/{team}',
      summary: 'Premium News by Team',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), team: z.string() }))
    .output(z.array(NewsSchema)),
}
