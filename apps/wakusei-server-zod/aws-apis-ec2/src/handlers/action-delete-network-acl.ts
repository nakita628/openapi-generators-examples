import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteNetworkAcl = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkAcl',
    description:
      "Deletes the specified network ACL. You can't delete the ACL if it's associated with any subnets. You can't delete the default network ACL.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      NetworkAclId: z.string(),
      Action: z.literal('DeleteNetworkAcl'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNetworkAcl = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNetworkAcl',
    description:
      "Deletes the specified network ACL. You can't delete the ACL if it's associated with any subnets. You can't delete the default network ACL.",
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteNetworkAcl'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
