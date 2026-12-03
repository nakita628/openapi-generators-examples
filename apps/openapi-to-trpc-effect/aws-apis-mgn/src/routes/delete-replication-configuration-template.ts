import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteReplicationConfigurationTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteReplicationConfigurationTemplateRouter = t.router({
  postDeleteReplicationConfigurationTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          replicationConfigurationTemplateID: Schema.String.check(
            Schema.isPattern(/^rct-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 21, {
              expected: 'a string of 21 characters',
            }),
          ).annotate({
            description:
              'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteReplicationConfigurationTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
