import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AccountResponseSchema,
  GetAllAccountResponseSchema,
  MessengerAccountResponseSchema,
  VSMAccountResponseSchema,
  WAAccountResponseSchema,
} from './components'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      tags: ['Account'],
      summary: 'Retrieve all accounts you own',
      successDescription: 'OK.',
    })
    .input(
      type({
        'provider?': type("'messenger' | 'viber_service_msg' | 'whatsapp'"),
        'page_number?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        '_embedded?': type(GetAllAccountResponseSchema).array(),
        '_links?': type({
          'first?': type({ 'href?': 'string' }),
          'last?': type({ 'href?': 'string' }),
          'next?': type({ 'href?': 'string' }),
          'prev?': type({ 'href?': 'string' }),
          'self?': type({ 'href?': 'string' }),
        }),
        'page_number?': 'number.integer',
        'page_size?': 'number.integer',
      }),
    ),
  postMessenger: oc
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
    .output(MessengerAccountResponseSchema),
  getMessengerExternalId: oc
    .route({
      method: 'GET',
      path: '/messenger/{external_id}',
      tags: ['Facebook Messenger'],
      summary: 'Retrieve a Messenger account',
      successDescription: 'OK.',
    })
    .input(type({ external_id: type('string') }))
    .output(MessengerAccountResponseSchema),
  deleteMessengerExternalId: oc
    .route({
      method: 'DELETE',
      path: '/messenger/{external_id}',
      tags: ['Facebook Messenger'],
      summary: 'Delete a Messenger account',
      successStatus: 204,
      successDescription: 'No Content.',
    })
    .input(type({ external_id: type('string') })),
  patchMessengerExternalId: oc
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
    ),
  getViberServiceMsgExternalId: oc
    .route({
      method: 'GET',
      path: '/viber_service_msg/{external_id}',
      tags: ['Viber Service Message'],
      summary: 'Retrieve a Viber Service Message account',
      successDescription: 'OK.',
    })
    .input(type({ external_id: type('string') }))
    .output(VSMAccountResponseSchema),
  getWhatsappExternalId: oc
    .route({
      method: 'GET',
      path: '/whatsapp/{external_id}',
      tags: ['WhatsApp'],
      summary: 'Retrieve a Whatsapp account',
      successDescription: 'OK.',
    })
    .input(type({ external_id: type('string') }))
    .output(WAAccountResponseSchema),
  postProviderExternalIdApplications: oc
    .route({
      method: 'POST',
      path: '/{provider}/{external_id}/applications',
      tags: ['Application'],
      summary: 'Link application to an account',
      successDescription: 'OK.',
    })
    .input(
      type({
        provider: type("'messenger' | 'viber_service_msg' | 'whatsapp'"),
        external_id: type('string'),
        application: type('string').describe(
          'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
        ),
      }),
    )
    .output(AccountResponseSchema),
  deleteProviderExternalIdApplicationsApplicationId: oc
    .route({
      method: 'DELETE',
      path: '/{provider}/{external_id}/applications/{application_id}',
      tags: ['Application'],
      summary: 'Unlink application from an account',
      successStatus: 204,
      successDescription: 'No Content.',
    })
    .input(
      type({
        provider: type("'messenger' | 'viber_service_msg' | 'whatsapp'"),
        external_id: type('string'),
        application_id: type('string'),
      }),
    ),
}
