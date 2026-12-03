import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListOrdersOutputSchema } from '../components'

const t = initTRPC.create()

export const listOrdersRouter = t.router({
  getListOrders: t.procedure
    .input(
      z.object({
        OutpostIdentifierFilter: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .min(1)
          .max(180)
          .exactOptional(),
        NextToken: z
          .string()
          .regex(/^(\d+)##(\S+)$/)
          .min(1)
          .max(2048)
          .meta({ description: 'The pagination token.' })
          .exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'The maximum page size.' })
          .exactOptional(),
      }),
    )
    .output(ListOrdersOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
