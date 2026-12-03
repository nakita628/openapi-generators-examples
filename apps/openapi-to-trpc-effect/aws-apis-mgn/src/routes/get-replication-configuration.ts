import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReplicationConfigurationSchema } from '../components'

const t = initTRPC.create()

export const GetReplicationConfigurationRouter = t.router({
  postGetReplicationConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceServerID: Schema.String.check(
            Schema.isPattern(/^s-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 19, {
              expected: 'a string of 19 characters',
            }),
          ).annotate({
            description: 'Request to get Replication Configuration by Source Server ID.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReplicationConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
