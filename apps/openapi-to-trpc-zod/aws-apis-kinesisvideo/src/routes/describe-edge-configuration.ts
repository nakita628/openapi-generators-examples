import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeEdgeConfigurationOutputSchema } from '../components'

const t = initTRPC.create()

export const describeEdgeConfigurationRouter = t.router({
  postDescribeEdgeConfiguration: t.procedure
    .input(
      z.object({
        StreamName: z
          .string()
          .regex(/[a-zA-Z0-9_.-]+/)
          .min(1)
          .max(256)
          .meta({
            description:
              'The name of the stream whose edge configuration you want to update. Specify either the <code>StreamName</code> or the <code>StreamARN</code>. ',
          })
          .exactOptional(),
        StreamARN: z
          .string()
          .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .min(1)
          .max(1024)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the stream. Specify either the <code>StreamName</code>or the <code>StreamARN</code>.',
          })
          .exactOptional(),
      }),
    )
    .output(DescribeEdgeConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
