import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeMappedResourceConfigurationOutputSchema } from '../components'

export const postDescribeMappedResourceConfiguration = os
  .route({
    method: 'POST',
    path: '/describeMappedResourceConfiguration',
    description:
      '<p>Returns the most current information about the stream. Either streamName or streamARN should be provided in the input.</p> <p>Returns the most current information about the stream. The <code>streamName</code> or <code>streamARN</code> should be provided in the input.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      StreamName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the stream.'),
        ),
      ),
      StreamARN: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description('The Amazon Resource Name (ARN) of the stream.'),
        ),
      ),
    }),
  )
  .output(DescribeMappedResourceConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
