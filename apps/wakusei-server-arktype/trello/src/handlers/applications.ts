import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApplicationsKeyCompliance = os
  .route({
    method: 'GET',
    path: '/applications/{key}/compliance',
    summary: "Get Application's compliance data",
    successDescription: 'Success',
  })
  .input(type({ key: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
