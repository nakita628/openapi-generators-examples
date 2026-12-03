import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetHypeTrainStatusResponseSchema } from '../components'

export const getHypetrainStatus = os
  .route({
    method: 'GET',
    path: '/hypetrain/status',
    tags: ['Hype Train'],
    summary: 'Gets the status of a Hype Train for the specified broadcaster.',
    description:
      'Get the status of a Hype Train for the specified broadcaster.\n\n__Authorization:__\n\n* Requires an [user access token](https://dev.twitch.tv/docs/authentication/#user-access-tokens).\n* Requires OAuth Scope: `channel:read:hype_train`.\n* Requires that `broadcaster_id` and `user_id` match in the User-Access token.',
    successDescription: 'Successfully retrieved the status object.',
  })
  .input(type({ broadcaster_id: type('string') }))
  .output(GetHypeTrainStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
