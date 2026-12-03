import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateSnapshotCopyGrantRouter = t.router({
  getActionCreateSnapshotCopyGrant: t.procedure
    .input(
      z.object({
        SnapshotCopyGrantName: z.string().max(2147483647),
        KmsKeyId: z.string().max(2147483647).exactOptional(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('CreateSnapshotCopyGrant'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSnapshotCopyGrant: t.procedure
    .input(
      z.object({ Action: z.literal('CreateSnapshotCopyGrant'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
