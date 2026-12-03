import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteVerifiedAccessEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVerifiedAccessEndpoint',
    description: 'Delete an Amazon Web Services Verified Access endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VerifiedAccessEndpointId: z.string(),
      ClientToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteVerifiedAccessEndpoint'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteVerifiedAccessEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteVerifiedAccessEndpoint',
    description: 'Delete an Amazon Web Services Verified Access endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteVerifiedAccessEndpoint'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
