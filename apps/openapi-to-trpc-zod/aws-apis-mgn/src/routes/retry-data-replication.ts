import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SourceServerSchema } from '../components'

const t = initTRPC.create()

export const RetryDataReplicationRouter = t.router({
  postRetryDataReplication: t.procedure
    .input(
      z.object({
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'Retry data replication for Source Server ID.' }),
      }),
    )
    .output(SourceServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
