import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListS3BucketsResponseSchema } from '../components'

const t = initTRPC.create()

export const s3BucketsRouter = t.router({
  postS3Buckets: t.procedure
    .input(
      z.object({
        nextToken: z.string().meta({ description: 'Reserved for future use.' }).exactOptional(),
      }),
    )
    .output(ListS3BucketsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
