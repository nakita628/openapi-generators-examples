import { os } from '@orpc/server'
import * as z from 'zod'
import { JsonSuccessBaseSchema } from '../components'

export const postRegisterClientDevice = os
  .route({
    method: 'POST',
    path: '/register_client_device',
    tags: ['mobile'],
    summary: 'Register a logged-in device',
    description:
      'Logged-in mobile devices use this endpoint as an initial step to\nregister themselves, before registering for E2EE push notifications.\n\nThis endpoint is currently not useful for clients other than mobile.\n\n**Changes**: New in Zulip 12.0 (feature level 468).\n',
    successDescription: 'Success.',
  })
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({
          result: z.any().exactOptional(),
          msg: z.any().exactOptional(),
          ignored_parameters_unsupported: z.any().exactOptional(),
          device_id: z.int().meta({ description: 'The ID of the newly registered device.\n' }),
        })
        .meta({ examples: [{ msg: '', device_id: 2, result: 'success' }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
