import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeMediaStorageConfigurationOutputSchema } from '../components'

export const postDescribeMediaStorageConfiguration = os
  .route({
    method: 'POST',
    path: '/describeMediaStorageConfiguration',
    description:
      'Returns the most current information about the channel. Specify the <code>ChannelName</code> or <code>ChannelARN</code> in the input.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ChannelName: z
        .string()
        .regex(/[a-zA-Z0-9_.-]+/)
        .min(1)
        .max(256)
        .meta({ description: 'The name of the channel.' })
        .exactOptional(),
      ChannelARN: z
        .string()
        .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .min(1)
        .max(1024)
        .meta({ description: 'The Amazon Resource Name (ARN) of the channel.' })
        .exactOptional(),
    }),
  )
  .output(DescribeMediaStorageConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
