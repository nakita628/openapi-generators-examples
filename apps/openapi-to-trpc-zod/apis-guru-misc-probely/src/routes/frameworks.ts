import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        length: z.int().default(10).exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z
          .array(FrameworkSchema)
          .meta({ description: 'Framework objects' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFrameworksId: t.procedure
    .input(z.object({ id: IdSchema }))
    .output(FrameworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
