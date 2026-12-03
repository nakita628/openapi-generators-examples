import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SourceServerSchema } from '../components'

const t = initTRPC.create()

export const StartReplicationRouter = t.router({
  postStartReplication: t.procedure
    .input(
      z.object({
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'ID of source server on which to start replication.' }),
      }),
    )
    .output(SourceServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
