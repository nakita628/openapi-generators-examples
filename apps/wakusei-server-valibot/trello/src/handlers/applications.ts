import { os } from '@orpc/server'
import * as v from 'valibot'

export const getApplicationsKeyCompliance = os
  .route({
    method: 'GET',
    path: '/applications/{key}/compliance',
    summary: "Get Application's compliance data",
    successDescription: 'Success',
  })
  .input(v.object({ key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
