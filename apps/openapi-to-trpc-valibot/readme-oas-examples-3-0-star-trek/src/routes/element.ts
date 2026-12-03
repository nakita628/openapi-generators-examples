import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ElementBaseResponseSchema, ElementFullResponseSchema } from '../components'

const t = initTRPC.create()

export const elementRouter = t.router({
  getElement: t.procedure
    .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
    .output(ElementFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getElementSearch: t.procedure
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
    .output(ElementBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postElementSearch: t.procedure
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
    .output(ElementBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
