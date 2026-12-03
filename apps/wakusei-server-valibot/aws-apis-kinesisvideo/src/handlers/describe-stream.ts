import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeStreamOutputSchema } from '../components'

export const postDescribeStream = os
  .route({
    method: 'POST',
    path: '/describeStream',
    description:
      'Returns the most current information about the specified stream. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>. ',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        StreamName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the stream.'),
        ),
        StreamARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description('The Amazon Resource Name (ARN) of the stream.'),
        ),
      }),
    ),
  )
  .output(DescribeStreamOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
