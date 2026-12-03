import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeletePermissionResponseSchema } from '../components'

export const deleteDeletepermissionPermissionArn = os
  .route({
    method: 'DELETE',
    path: '/deletepermission#permissionArn',
    description:
      "Deletes the specified customer managed permission in the Amazon Web Services Region in which you call this operation. You can delete a customer managed permission only if it isn't attached to any resource share. The operation deletes all versions associated with the customer managed permission.",
    successDescription: 'Success',
  })
  .input(v.object({ permissionArn: v.string(), clientToken: v.optional(v.string()) }))
  .output(DeletePermissionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
