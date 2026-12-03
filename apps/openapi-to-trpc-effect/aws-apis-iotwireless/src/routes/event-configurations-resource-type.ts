import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListEventConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const eventConfigurationsResourceTypeRouter = t.router({
  getEventConfigurationsResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceType: Schema.Literals(['SidewalkAccount', 'WirelessDevice', 'WirelessGateway']),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(250),
            ).annotate({
              description: 'The maximum number of results to return in this operation.',
            }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEventConfigurationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
