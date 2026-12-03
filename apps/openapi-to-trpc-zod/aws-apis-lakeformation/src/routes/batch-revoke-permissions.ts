import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BatchPermissionsRequestEntrySchema,
  BatchRevokePermissionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const BatchRevokePermissionsRouter = t.router({
  postBatchRevokePermissions: t.procedure
    .input(
      z.object({
        CatalogId: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          })
          .exactOptional(),
        Entries: z
          .array(BatchPermissionsRequestEntrySchema)
          .meta({
            description:
              'A list of up to 20 entries for resource permissions to be revoked by batch operation to the principal.',
          }),
      }),
    )
    .output(BatchRevokePermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
