import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ImageIdSchema } from '../components'

const t = initTRPC.create()

export const ActionListImagesInRecycleBinRouter = t.router({
  getActionListImagesInRecycleBin: t.procedure
    .input(
      z.object({
        ImageId: z.array(z.intersection(ImageIdSchema, z.any())).exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(1).max(1000).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ListImagesInRecycleBin'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListImagesInRecycleBin: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListImagesInRecycleBin'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
