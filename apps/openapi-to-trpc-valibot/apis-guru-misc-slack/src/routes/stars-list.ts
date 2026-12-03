import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsPagingSchema } from '../components'

const t = initTRPC.create()

export const starsListRouter = t.router({
  getStarsList: t.procedure
    .input(
      v.partial(
        v.object({
          token: v.string(),
          count: v.string(),
          page: v.string(),
          cursor: v.string(),
          limit: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.pipe(
        v.strictObject({
          items: v.array(v.any()),
          ok: DefsOkTrueSchema,
          paging: v.optional(ObjsPagingSchema),
        }),
        v.description('Schema for successful response from stars.list method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
