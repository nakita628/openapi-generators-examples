import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ImageIdSchema } from '../components'

const t = initTRPC.create()

export const ActionListImagesInRecycleBinRouter = t.router({
  getActionListImagesInRecycleBin: t.procedure
    .input(
      v.object({
        ImageId: v.optional(v.array(v.intersect([ImageIdSchema, v.any()]))),
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ListImagesInRecycleBin'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListImagesInRecycleBin: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListImagesInRecycleBin'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
