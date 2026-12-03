import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        Response: CommonModelsCoreSettingsConfigurationSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
