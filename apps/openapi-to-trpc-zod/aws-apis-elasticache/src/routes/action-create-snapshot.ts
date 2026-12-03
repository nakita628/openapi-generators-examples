import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateSnapshotRouter = t.router({
  getActionCreateSnapshot: t.procedure
    .input(
      z.object({
        ReplicationGroupId: z.string().exactOptional(),
        CacheClusterId: z.string().exactOptional(),
        SnapshotName: z.string(),
        KmsKeyId: z.string().exactOptional(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('CreateSnapshot'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSnapshot: t.procedure
    .input(z.object({ Action: z.literal('CreateSnapshot'), Version: z.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
