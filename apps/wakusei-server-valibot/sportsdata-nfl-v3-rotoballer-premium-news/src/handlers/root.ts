import { os } from '@orpc/server'
import * as v from 'valibot'
import { NewsSchema } from '../components'

export const getFormatRotoBallerPremiumNews = os
  .route({ method: 'GET', path: '/{format}/RotoBallerPremiumNews', summary: 'Premium News' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRotoBallerPremiumNewsByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/RotoBallerPremiumNewsByDate/{date}',
    summary: 'Premium News by Date',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }))
  .output(v.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRotoBallerPremiumNewsByPlayerIDPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/RotoBallerPremiumNewsByPlayerID/{playerid}',
    summary: 'Premium News by Player',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }))
  .output(v.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRotoBallerPremiumNewsByTeamTeam = os
  .route({
    method: 'GET',
    path: '/{format}/RotoBallerPremiumNewsByTeam/{team}',
    summary: 'Premium News by Team',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), team: v.string() }))
  .output(v.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
