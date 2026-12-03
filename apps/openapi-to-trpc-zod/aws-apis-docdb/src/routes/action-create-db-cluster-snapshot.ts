import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBClusterSnapshotRouter = t.router({
  getActionCreateDBClusterSnapshot: t.procedure
    .input(
      z.object({
        DBClusterSnapshotIdentifier: z.string(),
        DBClusterIdentifier: z.string(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('CreateDBClusterSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBClusterSnapshot: t.procedure
    .input(
      z.object({ Action: z.literal('CreateDBClusterSnapshot'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
