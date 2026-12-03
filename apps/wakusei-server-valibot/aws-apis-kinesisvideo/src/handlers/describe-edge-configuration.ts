import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeEdgeConfigurationOutputSchema } from '../components'

export const postDescribeEdgeConfiguration = os
  .route({
    method: 'POST',
    path: '/describeEdgeConfiguration',
    description:
      'Describes a stream’s edge configuration that was set using the <code>StartEdgeConfigurationUpdate</code> API. Use this API to get the status of the configuration if the configuration is in sync with the Edge Agent.',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        StreamName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            'The name of the stream whose edge configuration you want to update. Specify either the <code>StreamName</code> or the <code>StreamARN</code>. ',
          ),
        ),
        StreamARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the stream. Specify either the <code>StreamName</code>or the <code>StreamARN</code>.',
          ),
        ),
      }),
    ),
  )
  .output(DescribeEdgeConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
