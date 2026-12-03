import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCreateNetworkInterfacePermission = os
  .route({
    method: 'GET',
    path: '/#Action=CreateNetworkInterfacePermission',
    description:
      '<p>Grants an Amazon Web Services-authorized account permission to attach the specified network interface to an instance in their account.</p> <p>You can grant permission to a single Amazon Web Services account only, and only one account at a time.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NetworkInterfaceId: z.string(),
      AwsAccountId: z.string().exactOptional(),
      AwsService: z.string().exactOptional(),
      Permission: z.enum(['INSTANCE-ATTACH', 'EIP-ASSOCIATE']),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateNetworkInterfacePermission'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('CreateNetworkInterfacePermission'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
