import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RoutingNumberListSchema } from '../components'

const t = initTRPC.create()

export const routingNumbersRouter = t.router({
  getRoutingNumbers: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        routing_number: v.pipe(
          v.pipe(v.string(), v.codePoints(9)),
          v.description('Filter financial institutions by routing number.'),
        ),
      }),
    )
    .output(RoutingNumberListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
