import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FrameworkSchema,
  IdSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../components'

const t = initTRPC.create()

export const frameworksRouter = t.router({
  getFrameworks: t.procedure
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
          results: v.pipe(v.array(FrameworkSchema), v.description('Framework objects')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFrameworksId: t.procedure
    .input(v.object({ id: IdSchema }))
    .output(FrameworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
