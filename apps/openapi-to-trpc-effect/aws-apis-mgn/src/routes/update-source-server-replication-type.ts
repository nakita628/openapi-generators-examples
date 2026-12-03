import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SourceServerSchema } from '../components'

const t = initTRPC.create()

export const UpdateSourceServerReplicationTypeRouter = t.router({
  postUpdateSourceServerReplicationType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          replicationType: Schema.Literals(['AGENT_BASED', 'SNAPSHOT_SHIPPING']).annotate({
            description: 'Replication type to which to update source server.',
          }),
          sourceServerID: Schema.String.check(
            Schema.isPattern(/^s-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 19, {
              expected: 'a string of 19 characters',
            }),
          ).annotate({ description: 'ID of source server on which to update replication type.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
