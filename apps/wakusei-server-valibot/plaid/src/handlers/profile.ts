import { os } from '@orpc/server'
import {
  ProfileNetworkStatusGetRequestSchema,
  ProfileNetworkStatusGetResponseSchema,
} from '../components'

export const postProfileNetworkStatusGet = os
  .route({
    method: 'POST',
    path: '/profile/network_status/get',
    tags: ['plaid'],
    summary: "Check a user's Plaid Network status",
    description:
      'The `/profile/network_status/get` endpoint can be used to check whether Plaid has a matching profile for the user.',
    successDescription: 'success',
  })
  .input(ProfileNetworkStatusGetRequestSchema)
  .output(ProfileNetworkStatusGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
