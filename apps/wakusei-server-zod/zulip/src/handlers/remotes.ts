import { os } from '@orpc/server'
import { JsonSuccessSchema } from '../components'

export const postRemotesPushE2eeRegister = os
  .route({
    method: 'POST',
    path: '/remotes/push/e2ee/register',
    tags: ['mobile'],
    summary: 'Register E2EE push device to bouncer',
    description:
      'Register a push device to bouncer to receive end-to-end encrypted\nmobile push notifications.\n\nSelf-hosted servers use this endpoint to asynchronously register\na push device to the bouncer server after receiving a request from\nthe mobile client to [register E2EE push device](/api/register-push-device).\n\nIt is not meant to be used by mobile clients directly.\n\n**Changes**: New in Zulip 11.0 (feature level 406).\n',
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
