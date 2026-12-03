import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SpacecraftBaseResponseSchema, SpacecraftFullResponseSchema } from '../components'

const t = initTRPC.create()

export const spacecraftRouter = t.router({
  getSpacecraft: t.procedure
    .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
    .output(SpacecraftFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacecraftSearch: t.procedure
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
    .output(SpacecraftBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacecraftSearch: t.procedure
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
    .output(SpacecraftBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
