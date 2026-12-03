import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyVerifiedAccessEndpointPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVerifiedAccessEndpointPolicy',
    description: 'Modifies the specified Verified Access endpoint policy.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VerifiedAccessEndpointId: z.string(),
      PolicyEnabled: z.stringbool(),
      PolicyDocument: z.string().exactOptional(),
      ClientToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ModifyVerifiedAccessEndpointPolicy'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVerifiedAccessEndpointPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVerifiedAccessEndpointPolicy',
    description: 'Modifies the specified Verified Access endpoint policy.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifyVerifiedAccessEndpointPolicy'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
