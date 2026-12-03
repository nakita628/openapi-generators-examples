import { os } from '@orpc/server'
import * as z from 'zod'

export const postServicesCollector = os
  .route({
    method: 'POST',
    path: '/services/collector',
    tags: ['hidden'],
    summary: 'Push to purchase collector',
    successDescription: 'Success',
  })
  .input(z.object({ app_identifiant: z.string(), collector_key: z.string(), invoice: z.file() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesViesSiren = os
  .route({
    method: 'GET',
    path: '/services/vies/{siren}',
    tags: ['hidden'],
    summary: 'Get VIES database informations from SIREN',
    successDescription: 'Success',
  })
  .input(z.object({ siren: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
