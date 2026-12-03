import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LFTagValueSchema, UpdateLFTagResponseSchema } from '../components'

const t = initTRPC.create()

export const UpdateLFTagRouter = t.router({
  postUpdateLFTag: t.procedure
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
          v.description('The key-name for the LF-tag for which to add or delete values.'),
        ),
        TagValuesToDelete: v.optional(
          v.pipe(
            v.pipe(v.array(LFTagValueSchema), v.minLength(1), v.maxLength(50)),
            v.description('A list of LF-tag values to delete from the LF-tag.'),
          ),
        ),
        TagValuesToAdd: v.optional(
          v.pipe(
            v.pipe(v.array(LFTagValueSchema), v.minLength(1), v.maxLength(50)),
            v.description('A list of LF-tag values to add from the LF-tag.'),
          ),
        ),
      }),
    )
    .output(UpdateLFTagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
