import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyVerifiedAccessEndpointPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVerifiedAccessEndpointPolicy',
    description: 'Modifies the specified Verified Access endpoint policy.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      VerifiedAccessEndpointId: v.string(),
      PolicyEnabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      PolicyDocument: v.optional(v.string()),
      ClientToken: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifyVerifiedAccessEndpointPolicy'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('ModifyVerifiedAccessEndpointPolicy'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
