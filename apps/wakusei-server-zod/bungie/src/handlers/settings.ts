import { os } from '@orpc/server'
import * as z from 'zod'
import { CommonModelsCoreSettingsConfigurationSchema } from '../components'

export const getSettings = os
  .route({
    method: 'GET',
    path: '/Settings/',
    tags: [''],
    description: 'Get the common settings used by the Bungie.Net environment.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .output(
    z.object({
      Response: CommonModelsCoreSettingsConfigurationSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
