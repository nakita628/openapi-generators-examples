import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type(JsonSuccessBaseSchema).and(
      type({
        'result?': 'unknown',
        'msg?': 'unknown',
        'ignored_parameters_unsupported?': 'unknown',
        device_id: type('number.integer').describe('The ID of the newly registered device.\n'),
        '+': 'reject',
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
