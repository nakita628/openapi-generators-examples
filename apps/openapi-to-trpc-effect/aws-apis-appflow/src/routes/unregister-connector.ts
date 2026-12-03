import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UnregisterConnectorResponseSchema } from '../components'

const t = initTRPC.create()

export const unregisterConnectorRouter = t.router({
  postUnregisterConnector: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectorLabel: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][\w!@#.-]+/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
          }),
          forceDelete: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether Amazon AppFlow should unregister the connector, even if it is currently in use in one or more connector profiles. The default value is false.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnregisterConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
