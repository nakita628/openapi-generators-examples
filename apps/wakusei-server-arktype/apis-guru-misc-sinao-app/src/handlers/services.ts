import { os } from '@orpc/server'
import { type } from 'arktype'

export const postServicesCollector = os
  .route({
    method: 'POST',
    path: '/services/collector',
    tags: ['hidden'],
    summary: 'Push to purchase collector',
    successDescription: 'Success',
  })
  .input(
    type({ app_identifiant: type('string'), collector_key: type('string'), invoice: type('File') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesViesSiren = os
  .route({
    method: 'GET',
    path: '/services/vies/{siren}',
    tags: ['hidden'],
    summary: 'Get VIES database informations from SIREN',
    successDescription: 'Success',
  })
  .input(type({ siren: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
