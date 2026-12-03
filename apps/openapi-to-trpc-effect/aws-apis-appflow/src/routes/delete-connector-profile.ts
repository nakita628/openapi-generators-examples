import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteConnectorProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteConnectorProfileRouter = t.router({
  postDeleteConnectorProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectorProfileName: Schema.String.check(
            Schema.isPattern(/[\w\/!@#+=.-]+/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ',
          }),
          forceDelete: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                ' Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteConnectorProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
