import { os } from '@orpc/server'
import { type } from 'arktype'
import { NewsSchema } from '../components'

export const getFormatRotoBallerPremiumNews = os
  .route({ method: 'GET', path: '/{format}/RotoBallerPremiumNews', summary: 'Premium News' })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(NewsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRotoBallerPremiumNewsByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/RotoBallerPremiumNewsByDate/{date}',
    summary: 'Premium News by Date',
  })
  .input(type({ format: type("'xml' | 'json'"), date: type('string') }))
  .output(type(NewsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRotoBallerPremiumNewsByPlayerIDPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/RotoBallerPremiumNewsByPlayerID/{playerid}',
    summary: 'Premium News by Player',
  })
  .input(type({ format: type("'xml' | 'json'"), playerid: type('string') }))
  .output(type(NewsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRotoBallerPremiumNewsByTeamTeam = os
  .route({
    method: 'GET',
    path: '/{format}/RotoBallerPremiumNewsByTeam/{team}',
    summary: 'Premium News by Team',
  })
  .input(type({ format: type("'xml' | 'json'"), team: type('string') }))
  .output(type(NewsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
