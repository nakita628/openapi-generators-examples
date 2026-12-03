import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  APIKeySchema,
  IdSchema,
  KeySchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../components'

const t = initTRPC.create()

export const keysRouter = t.router({
  getKeys: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
        length: v.optional(v.pipe(v.number(), v.integer()), 10),
        ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
        search: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          count: PaginationCountSchema,
          length: PaginationLengthSchema,
          page: PaginationPageSchema,
          page_total: PaginationPageTotalSchema,
          results: v.pipe(v.array(KeySchema), v.description('API key objects')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeys: t.procedure
    .input(APIKeySchema)
    .output(APIKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysId: t.procedure
    .input(v.object({ id: IdSchema }))
    .output(APIKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeysId: t.procedure.input(v.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
