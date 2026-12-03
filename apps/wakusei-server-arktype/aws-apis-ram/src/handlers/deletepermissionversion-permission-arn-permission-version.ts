import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      permissionArn: type('string'),
      permissionVersion: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'clientToken?': type('string'),
    }),
  )
  .output(DeletePermissionVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
