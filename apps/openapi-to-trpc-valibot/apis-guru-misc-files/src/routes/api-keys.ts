import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApiKeyEntitySchema } from '../components'

const t = initTRPC.create()

export const apiKeysRouter = t.router({
  getApiKeys: t.procedure
    .input(
      v.partial(
        v.object({
          user_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          cursor: v.string(),
          per_page: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort_by: v.object({}),
          filter: v.object({}),
          filter_gt: v.object({}),
          filter_gteq: v.object({}),
          filter_like: v.object({}),
          filter_lt: v.object({}),
          filter_lteq: v.object({}),
        }),
      ),
    )
    .output(v.array(ApiKeyEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeys: t.procedure.output(ApiKeyEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiKeysId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ApiKeyEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeysId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiKeysId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ApiKeyEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
