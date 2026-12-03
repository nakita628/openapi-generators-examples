import { os } from '@orpc/server'
import * as z from 'zod'
import { GetRecordingConfigurationResponseSchema } from '../components'

export const postGetRecordingConfiguration = os
  .route({
    method: 'POST',
    path: '/GetRecordingConfiguration',
    description: 'Gets the recording configuration for the specified ARN.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      arn: z
        .string()
        .regex(/^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
        .min(0)
        .max(128)
        .meta({ description: 'ARN of the recording configuration to be retrieved.' }),
    }),
  )
  .output(GetRecordingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
