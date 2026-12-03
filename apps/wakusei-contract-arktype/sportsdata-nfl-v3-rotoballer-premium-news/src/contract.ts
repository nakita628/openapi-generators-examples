import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { NewsSchema } from './components'

export const contract = {
  getFormatRotoBallerPremiumNews: oc
    .route({ method: 'GET', path: '/{format}/RotoBallerPremiumNews', summary: 'Premium News' })
    .input(type({ format: type("'xml' | 'json'") }))
    .output(type(NewsSchema).array()),
  getFormatRotoBallerPremiumNewsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/RotoBallerPremiumNewsByDate/{date}',
      summary: 'Premium News by Date',
    })
    .input(type({ format: type("'xml' | 'json'"), date: type('string') }))
    .output(type(NewsSchema).array()),
  getFormatRotoBallerPremiumNewsByPlayerIDPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/RotoBallerPremiumNewsByPlayerID/{playerid}',
      summary: 'Premium News by Player',
    })
    .input(type({ format: type("'xml' | 'json'"), playerid: type('string') }))
    .output(type(NewsSchema).array()),
  getFormatRotoBallerPremiumNewsByTeamTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/RotoBallerPremiumNewsByTeam/{team}',
      summary: 'Premium News by Team',
    })
    .input(type({ format: type("'xml' | 'json'"), team: type('string') }))
    .output(type(NewsSchema).array()),
}
