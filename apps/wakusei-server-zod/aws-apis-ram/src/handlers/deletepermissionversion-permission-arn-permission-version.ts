import { os } from '@orpc/server'
import * as z from 'zod'
import { DeletePermissionVersionResponseSchema } from '../components'

export const deleteDeletepermissionversionPermissionArnPermissionVersion = os
  .route({
    method: 'DELETE',
    path: '/deletepermissionversion#permissionArn&permissionVersion',
    description:
      '<p>Deletes one version of a customer managed permission. The version you specify must not be attached to any resource share and must not be the default version for the permission.</p> <p>If a customer managed permission has the maximum of 5 versions, then you must delete at least one version before you can create another.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      permissionArn: z.string(),
      permissionVersion: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      clientToken: z.string().exactOptional(),
    }),
  )
  .output(DeletePermissionVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
