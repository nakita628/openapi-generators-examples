import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { S3ObjectTagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateStoreImageTaskRouter = t.router({
  getActionCreateStoreImageTask: t.procedure
    .input(
      v.object({
        ImageId: v.string(),
        Bucket: v.string(),
        S3ObjectTag: v.optional(v.array(v.intersect([S3ObjectTagSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CreateStoreImageTask'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateStoreImageTask: t.procedure
    .input(
      v.object({ Action: v.literal('CreateStoreImageTask'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
