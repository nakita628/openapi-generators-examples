import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReplicationConfigurationSchema } from '../components'

const t = initTRPC.create()

export const GetReplicationConfigurationRouter = t.router({
  postGetReplicationConfiguration: t.procedure
    .input(
      z.object({
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'Request to get Replication Configuration by Source Server ID.' }),
      }),
    )
    .output(ReplicationConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
