import { os } from '@orpc/server'

export const getUnsecuredSmeLoans = os
  .route({
    method: 'GET',
    path: '/unsecured-sme-loans',
    tags: ['SME'],
    description: 'Gets a list of all `Unsercured SME Lending` objects.',
    successDescription: 'Successful response with a list of `Unsecured SME Lending` data',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
