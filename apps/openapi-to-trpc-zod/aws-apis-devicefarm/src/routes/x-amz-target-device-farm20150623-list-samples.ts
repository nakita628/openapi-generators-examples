import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AmazonResourceNameSchema, ListSamplesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListSamplesRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListSamples: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        arn: z.intersection(
          AmazonResourceNameSchema,
          z
            .any()
            .meta({
              description: 'The Amazon Resource Name (ARN) of the job used to list samples.',
            }),
        ),
      }),
    )
    .output(ListSamplesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
