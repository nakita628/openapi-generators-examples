import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RequestEntitySchema } from '../components'

const t = initTRPC.create()

export const requestsRouter = t.router({
  getRequests: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort_by: v.object({}),
          mine: v.boolean(),
          path: v.string(),
        }),
      ),
    )
    .output(v.array(RequestEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequests: t.procedure.output(RequestEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRequestsFoldersPath: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sort_by: v.optional(v.object({})),
        mine: v.optional(v.boolean()),
        path: v.string(),
      }),
    )
    .output(v.array(RequestEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRequestsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
