import { os } from '@orpc/server'
import * as z from 'zod'
import { NewsSchema } from '../components'

export const getFormatRotoBallerPremiumNews = os
  .route({ method: 'GET', path: '/{format}/RotoBallerPremiumNews', summary: 'Premium News' })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
  .output(z.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRotoBallerPremiumNewsByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/RotoBallerPremiumNewsByDate/{date}',
    summary: 'Premium News by Date',
  })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }))
  .output(z.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRotoBallerPremiumNewsByPlayerIDPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/RotoBallerPremiumNewsByPlayerID/{playerid}',
    summary: 'Premium News by Player',
  })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }))
  .output(z.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRotoBallerPremiumNewsByTeamTeam = os
  .route({
    method: 'GET',
    path: '/{format}/RotoBallerPremiumNewsByTeam/{team}',
    summary: 'Premium News by Team',
  })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), team: z.string() }))
  .output(z.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
