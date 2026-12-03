import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConnectorTypeSchema, DescribeConnectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const describeConnectorsRouter = t.router({
  postDescribeConnectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          connectorTypes: Schema.optionalKey(
            Schema.Array(ConnectorTypeSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(100))
              .annotate({
                description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeConnectorsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
