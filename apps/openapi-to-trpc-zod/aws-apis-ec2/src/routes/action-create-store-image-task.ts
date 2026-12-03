import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { S3ObjectTagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateStoreImageTaskRouter = t.router({
  getActionCreateStoreImageTask: t.procedure
    .input(
      z.object({
        ImageId: z.string(),
        Bucket: z.string(),
        S3ObjectTag: z.array(z.intersection(S3ObjectTagSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateStoreImageTask'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateStoreImageTask: t.procedure
    .input(
      z.object({ Action: z.literal('CreateStoreImageTask'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
