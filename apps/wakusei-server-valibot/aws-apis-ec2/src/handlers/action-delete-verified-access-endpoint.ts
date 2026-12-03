import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteVerifiedAccessEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVerifiedAccessEndpoint',
    description: 'Delete an Amazon Web Services Verified Access endpoint.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      VerifiedAccessEndpointId: v.string(),
      ClientToken: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteVerifiedAccessEndpoint'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('DeleteVerifiedAccessEndpoint'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
