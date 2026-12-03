import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      permissionArn: v.string(),
      permissionVersion: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      clientToken: v.optional(v.string()),
    }),
  )
  .output(DeletePermissionVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
