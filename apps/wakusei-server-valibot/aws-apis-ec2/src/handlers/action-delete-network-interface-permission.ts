import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteNetworkInterfacePermission = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkInterfacePermission',
    description:
      "Deletes a permission for a network interface. By default, you cannot delete the permission if the account for which you're removing the permission has attached the network interface to an instance. However, you can force delete the permission, regardless of any attachment.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      NetworkInterfacePermissionId: v.string(),
      Force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteNetworkInterfacePermission'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNetworkInterfacePermission = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNetworkInterfacePermission',
    description:
      "Deletes a permission for a network interface. By default, you cannot delete the permission if the account for which you're removing the permission has attached the network interface to an instance. However, you can force delete the permission, regardless of any attachment.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeleteNetworkInterfacePermission'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
