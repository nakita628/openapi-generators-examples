import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListS3BucketsResponseSchema } from '../components'

const t = initTRPC.create()

export const s3BucketsRouter = t.router({
  postS3Buckets: t.procedure
    .input(
      v.partial(
        v.object({ nextToken: v.pipe(v.string(), v.description('Reserved for future use.')) }),
      ),
    )
    .output(ListS3BucketsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
