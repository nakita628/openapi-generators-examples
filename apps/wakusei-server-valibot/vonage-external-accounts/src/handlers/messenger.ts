import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      access_token: v.pipe(
        v.string(),
        v.description(
          'This is the Facebook Business Page token. You can obtain the token using one of the following methods:\n\n* Linking your Facebook Business Page to your account [with our Dashboard tool](https://dashboard.nexmo.com/messages/social-channels/facebook-connect)\n* Requesting a Page Access Token using the steps in the [Facebook token reference](https://developers.facebook.com/docs/pages/access-tokens/)\n',
        ),
        v.metadata({ examples: ['myAccessToken'] }),
      ),
      applications: v.optional(
        v.pipe(
          v.pipe(v.array(v.string()), v.minLength(0), v.maxLength(1)),
          v.description(
            'Contains a list of application IDs which are linked to the account. <ul> <li>There is just one application allowed per an account.</li> <li>The application type must be type "messages".</li> </ul> For more information see [Application API spec](https://developer.nexmo.com/api/application.v2)',
          ),
          v.metadata({ examples: [['optionalApplicationId']] }),
        ),
      ),
      external_id: v.pipe(
        v.string(),
        v.description(
          'This is the unique identifier within the provider\'s domain. In this case it is the Page ID for your Facebook Page. Go to your Facebook Page, click "Settings", click "Messenger platform " scroll down to "Messenger link" to find your Page ID.',
        ),
        v.metadata({ examples: ['12345678'] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('Custom account name'),
          v.metadata({ examples: ['optionalName'] }),
        ),
      ),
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
  .input(v.object({ external_id: v.string() }))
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
  .input(v.object({ external_id: v.string() }))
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
    v.object({
      external_id: v.string(),
      access_token: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['updatedAccessToken'] })),
      ),
      applications: v.optional(
        v.pipe(v.array(v.string()), v.metadata({ examples: [['newApplicationId']] })),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The new account name'),
          v.metadata({ examples: ['newName'] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      access_token: v.pipe(
        v.string(),
        v.description('The provider access token'),
        v.metadata({ examples: ['updatedAccessToken'] }),
      ),
      api_key: v.pipe(
        v.string(),
        v.description('The external api key for this account'),
        v.metadata({ examples: ['abcd1234'] }),
      ),
      applications: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('The array of associated application ids'),
          v.metadata({ examples: [['newApplicationId']] }),
        ),
      ),
      external_id: v.pipe(
        v.string(),
        v.description(
          'The external identifier for this account. In this case it is the Facebook Page ID.',
        ),
        v.metadata({ examples: ['12345678'] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The account name'),
          v.metadata({ examples: ['newName'] }),
        ),
      ),
      provider: v.pipe(
        v.string(),
        v.description('The provider (will be `messenger`).'),
        v.metadata({ examples: ['messenger'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
