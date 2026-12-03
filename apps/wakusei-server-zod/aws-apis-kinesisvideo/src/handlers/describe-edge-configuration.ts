import { os } from '@orpc/server'
import * as z from 'zod'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
