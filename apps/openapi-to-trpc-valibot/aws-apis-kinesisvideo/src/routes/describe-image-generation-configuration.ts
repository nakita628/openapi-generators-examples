import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeImageGenerationConfigurationOutputSchema } from '../components'

const t = initTRPC.create()

export const describeImageGenerationConfigurationRouter = t.router({
  postDescribeImageGenerationConfiguration: t.procedure
    .input(
      v.partial(
        v.object({
          StreamName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description(
              'The name of the stream from which to retrieve the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>. ',
            ),
          ),
          StreamARN: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the Kinesis video stream from which to retrieve the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
            ),
          ),
        }),
      ),
    )
    .output(DescribeImageGenerationConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
