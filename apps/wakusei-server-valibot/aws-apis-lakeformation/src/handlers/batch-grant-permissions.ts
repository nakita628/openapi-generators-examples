import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BatchGrantPermissionsResponseSchema,
  BatchPermissionsRequestEntrySchema,
} from '../components'

export const postBatchGrantPermissions = os
  .route({
    method: 'POST',
    path: '/BatchGrantPermissions',
    description: 'Batch operation to grant permissions to the principal.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CatalogId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ),
      Entries: v.pipe(
        v.array(BatchPermissionsRequestEntrySchema),
        v.description(
          'A list of up to 20 entries for resource permissions to be granted by batch operation to the principal.',
        ),
      ),
    }),
  )
  .output(BatchGrantPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
