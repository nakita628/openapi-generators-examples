import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BookBaseResponseSchema, BookFullResponseSchema } from '../components'

const t = initTRPC.create()

export const bookRouter = t.router({
  getBook: t.procedure
    .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
    .output(BookFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookSearch: t.procedure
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
    .output(BookBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookSearch: t.procedure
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
    .output(BookBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
