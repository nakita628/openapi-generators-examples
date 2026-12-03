import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      StreamName: z
        .string()
        .regex(/[a-zA-Z0-9_.-]+/)
        .min(1)
        .max(256)
        .meta({ description: 'The name of the stream.' })
        .exactOptional(),
      StreamARN: z
        .string()
        .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .min(1)
        .max(1024)
        .meta({ description: 'The Amazon Resource Name (ARN) of the stream.' })
        .exactOptional(),
    }),
  )
  .output(DescribeStreamOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
