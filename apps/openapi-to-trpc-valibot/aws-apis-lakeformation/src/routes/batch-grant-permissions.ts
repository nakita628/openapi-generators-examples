import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BatchGrantPermissionsResponseSchema,
  BatchPermissionsRequestEntrySchema,
} from '../components'

const t = initTRPC.create()

export const BatchGrantPermissionsRouter = t.router({
  postBatchGrantPermissions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
