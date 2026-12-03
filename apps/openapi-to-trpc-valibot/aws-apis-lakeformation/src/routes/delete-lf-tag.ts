import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteLFTagResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteLFTagRouter = t.router({
  postDeleteLFTag: t.procedure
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
        TagKey: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('The key-name for the LF-tag to delete.'),
        ),
      }),
    )
    .output(DeleteLFTagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
