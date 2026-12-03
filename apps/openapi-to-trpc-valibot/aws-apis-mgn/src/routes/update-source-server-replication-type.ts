import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SourceServerSchema } from '../components'

const t = initTRPC.create()

export const UpdateSourceServerReplicationTypeRouter = t.router({
  postUpdateSourceServerReplicationType: t.procedure
    .input(
      v.object({
        replicationType: v.pipe(
          v.picklist(['AGENT_BASED', 'SNAPSHOT_SHIPPING']),
          v.description('Replication type to which to update source server.'),
        ),
        sourceServerID: v.pipe(
          v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
          v.description('ID of source server on which to update replication type.'),
        ),
      }),
    )
    .output(SourceServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
