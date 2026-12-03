import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SourceServerSchema } from '../components'

const t = initTRPC.create()

export const UpdateSourceServerReplicationTypeRouter = t.router({
  postUpdateSourceServerReplicationType: t.procedure
    .input(
      z.object({
        replicationType: z
          .enum(['AGENT_BASED', 'SNAPSHOT_SHIPPING'])
          .meta({ description: 'Replication type to which to update source server.' }),
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'ID of source server on which to update replication type.' }),
      }),
    )
    .output(SourceServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
