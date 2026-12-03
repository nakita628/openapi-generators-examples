import { os } from '@orpc/server'
import * as v from 'valibot'

export const postServicesCollector = os
  .route({
    method: 'POST',
    path: '/services/collector',
    tags: ['hidden'],
    summary: 'Push to purchase collector',
    successDescription: 'Success',
  })
  .input(v.object({ app_identifiant: v.string(), collector_key: v.string(), invoice: v.file() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesViesSiren = os
  .route({
    method: 'GET',
    path: '/services/vies/{siren}',
    tags: ['hidden'],
    summary: 'Get VIES database informations from SIREN',
    successDescription: 'Success',
  })
  .input(v.object({ siren: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
