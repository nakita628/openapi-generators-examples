import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BatchPermissionsRequestEntrySchema,
  BatchRevokePermissionsResponseSchema,
} from '../components'

export const postBatchRevokePermissions = os
  .route({
    method: 'POST',
    path: '/BatchRevokePermissions',
    description: 'Batch operation to revoke permissions from the principal.',
    successDescription: 'Success',
  })
  .input(
    type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      Entries: type(BatchPermissionsRequestEntrySchema)
        .array()
        .describe(
          'A list of up to 20 entries for resource permissions to be revoked by batch operation to the principal.',
        ),
    }),
  )
  .output(BatchRevokePermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
