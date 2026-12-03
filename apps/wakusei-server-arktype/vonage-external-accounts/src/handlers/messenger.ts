import { os } from '@orpc/server'
import { type } from 'arktype'
import { MessengerAccountResponseSchema } from '../components'

export const postMessenger = os
  .route({
    method: 'POST',
    path: '/messenger',
    tags: ['Facebook Messenger'],
    summary: 'Create a Messenger account',
    successStatus: 201,
    successDescription: 'Created.',
  })
  .input(
    type({
      access_token: type('string').describe(
        'This is the Facebook Business Page token. You can obtain the token using one of the following methods:\n\n* Linking your Facebook Business Page to your account [with our Dashboard tool](https://dashboard.nexmo.com/messages/social-channels/facebook-connect)\n* Requesting a Page Access Token using the steps in the [Facebook token reference](https://developers.facebook.com/docs/pages/access-tokens/)\n',
      ),
      'applications?': type('string[]')
        .and(type('0 <= unknown[] <= 1'))
        .describe(
          'Contains a list of application IDs which are linked to the account. <ul> <li>There is just one application allowed per an account.</li> <li>The application type must be type "messages".</li> </ul> For more information see [Application API spec](https://developer.nexmo.com/api/application.v2)',
        ),
      external_id: type('string').describe(
        'This is the unique identifier within the provider\'s domain. In this case it is the Page ID for your Facebook Page. Go to your Facebook Page, click "Settings", click "Messenger platform " scroll down to "Messenger link" to find your Page ID.',
      ),
      'name?': type('string').describe('Custom account name'),
    }),
  )
  .output(MessengerAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessengerExternalId = os
  .route({
    method: 'GET',
    path: '/messenger/{external_id}',
    tags: ['Facebook Messenger'],
    summary: 'Retrieve a Messenger account',
    successDescription: 'OK.',
  })
  .input(type({ external_id: type('string') }))
  .output(MessengerAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMessengerExternalId = os
  .route({
    method: 'DELETE',
    path: '/messenger/{external_id}',
    tags: ['Facebook Messenger'],
    summary: 'Delete a Messenger account',
    successStatus: 204,
    successDescription: 'No Content.',
  })
  .input(type({ external_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMessengerExternalId = os
  .route({
    method: 'PATCH',
    path: '/messenger/{external_id}',
    tags: ['Facebook Messenger'],
    summary: 'Update a Messenger account',
    successDescription: 'OK.',
  })
  .input(
    type({
      external_id: type('string'),
      'access_token?': type('string'),
      'applications?': type('string[]'),
      'name?': type('string').describe('The new account name'),
    }),
  )
  .output(
    type({
      access_token: type('string').describe('The provider access token'),
      api_key: type('string').describe('The external api key for this account'),
      'applications?': type('string[]').describe('The array of associated application ids'),
      external_id: type('string').describe(
        'The external identifier for this account. In this case it is the Facebook Page ID.',
      ),
      'name?': type('string').describe('The account name'),
      provider: type('string').describe('The provider (will be `messenger`).'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
