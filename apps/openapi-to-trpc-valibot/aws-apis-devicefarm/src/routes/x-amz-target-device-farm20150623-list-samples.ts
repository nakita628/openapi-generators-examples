import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AmazonResourceNameSchema, ListSamplesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListSamplesRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListSamples: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        arn: v.intersect([
          AmazonResourceNameSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the job used to list samples.'),
          ),
        ]),
      }),
    )
    .output(ListSamplesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
