import { os } from '@orpc/server'
import * as z from 'zod'

export const getApplicationsKeyCompliance = os
  .route({
    method: 'GET',
    path: '/applications/{key}/compliance',
    summary: "Get Application's compliance data",
    successDescription: 'Success',
  })
  .input(z.object({ key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
