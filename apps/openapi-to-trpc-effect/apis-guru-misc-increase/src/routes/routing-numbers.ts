import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RoutingNumberListSchema } from '../components'

const t = initTRPC.create()

export const routingNumbersRouter = t.router({
  getRoutingNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            }),
          ),
          routing_number: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 9, {
              expected: 'a string of 9 characters',
            }),
          ).annotate({ description: 'Filter financial institutions by routing number.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoutingNumberListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
