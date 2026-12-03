import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApiGetProfile = os
  .route({
    method: 'GET',
    path: '/api/get_profile',
    summary: 'Get Profile',
    description:
      'get_profile Private API: Request confirmed profile data for your unique member ID',
  })
  .input(type({ 'id?': type('string'), 'service?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRequestToken = os
  .route({
    method: 'GET',
    path: '/api/request_token',
    summary: 'Get Token',
    description:
      'request_token Private API: Request a Proof token to let the member confirm in a popup interface\n\n        {"id":"qjgblv72bzzio","type":"Proof","active":true,"name":"New Proof"}\n\nStep 2. Create a verifyProfile Public Web link: Use the Proof token id as the token argument in your public URL used to open a new target popup. This activity is where members may confirm immediately.\n    \n        https://staging.truanon.com/verifyProfile?id=john_doe&service=securecannabisalliance&token=qjgblv72bzzio',
  })
  .input(type({ 'id?': type('string'), 'service?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
