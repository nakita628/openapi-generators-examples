import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RoutingNumberListSchema } from '../components'

const t = initTRPC.create()

export const routingNumbersRouter = t.router({
  getRoutingNumbers: t.procedure
    .input(
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .int()
          .min(0)
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
        routing_number: z
          .string()
          .length(9)
          .meta({ description: 'Filter financial institutions by routing number.' }),
      }),
    )
    .output(RoutingNumberListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
