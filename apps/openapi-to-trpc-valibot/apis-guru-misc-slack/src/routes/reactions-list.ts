import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsPagingSchema, ObjsResponseMetadataSchema } from '../components'

const t = initTRPC.create()

export const reactionsListRouter = t.router({
  getReactionsList: t.procedure
    .input(
      v.object({
        token: v.string(),
        user: v.optional(v.string()),
        full: v.optional(v.boolean()),
        count: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        cursor: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          items: v.array(v.any()),
          ok: DefsOkTrueSchema,
          paging: v.optional(ObjsPagingSchema),
          response_metadata: v.optional(ObjsResponseMetadataSchema),
        }),
        v.description('Schema for successful response from reactions.list method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
