import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteCoipPool = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteCoipPool',
    description: 'Deletes a pool of customer-owned IP (CoIP) addresses. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CoipPoolId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteCoipPool'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteCoipPool = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteCoipPool',
    description: 'Deletes a pool of customer-owned IP (CoIP) addresses. ',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteCoipPool'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
