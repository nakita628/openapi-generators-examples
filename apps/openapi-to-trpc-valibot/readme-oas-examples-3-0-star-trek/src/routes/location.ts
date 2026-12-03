import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LocationBaseResponseSchema, LocationFullResponseSchema } from '../components'

const t = initTRPC.create()

export const locationRouter = t.router({
  getLocation: t.procedure
    .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
    .output(LocationFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationSearch: t.procedure
    .input(
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          apiKey: v.string(),
        }),
      ),
    )
    .output(LocationBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLocationSearch: t.procedure
    .input(
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort: v.string(),
          apiKey: v.string(),
        }),
      ),
    )
    .output(LocationBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
