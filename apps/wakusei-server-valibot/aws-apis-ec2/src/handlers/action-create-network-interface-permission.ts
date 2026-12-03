import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionCreateNetworkInterfacePermission = os
  .route({
    method: 'GET',
    path: '/#Action=CreateNetworkInterfacePermission',
    description:
      '<p>Grants an Amazon Web Services-authorized account permission to attach the specified network interface to an instance in their account.</p> <p>You can grant permission to a single Amazon Web Services account only, and only one account at a time.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      NetworkInterfaceId: v.string(),
      AwsAccountId: v.optional(v.string()),
      AwsService: v.optional(v.string()),
      Permission: v.picklist(['INSTANCE-ATTACH', 'EIP-ASSOCIATE']),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('CreateNetworkInterfacePermission'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateNetworkInterfacePermission = os
  .route({
    method: 'POST',
    path: '/#Action=CreateNetworkInterfacePermission',
    description:
      '<p>Grants an Amazon Web Services-authorized account permission to attach the specified network interface to an instance in their account.</p> <p>You can grant permission to a single Amazon Web Services account only, and only one account at a time.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('CreateNetworkInterfacePermission'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
