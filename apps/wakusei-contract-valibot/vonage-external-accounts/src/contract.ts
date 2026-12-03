import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        provider: v.optional(v.picklist(['messenger', 'viber_service_msg', 'whatsapp'])),
        page_number: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.metadata({ examples: [1], default: 20 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          _embedded: v.array(GetAllAccountResponseSchema),
          _links: v.partial(
            v.object({
              first: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                      ],
                    }),
                  ),
                }),
              ),
              last: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://api.nexmo.com/beta/chatapp-accounts?page_number=4&page_size=10',
                      ],
                    }),
                  ),
                }),
              ),
              next: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://api.nexmo.com/beta/chatapp-accounts?page_number=3&page_size=10',
                      ],
                    }),
                  ),
                }),
              ),
              prev: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                      ],
                    }),
                  ),
                }),
              ),
              self: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                      ],
                    }),
                  ),
                }),
              ),
            }),
          ),
          page_number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          page_size: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
        }),
      ),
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
    .output(MessengerAccountResponseSchema),
  getMessengerExternalId: oc
    .route({
      method: 'GET',
      path: '/messenger/{external_id}',
      tags: ['Facebook Messenger'],
      summary: 'Retrieve a Messenger account',
      successDescription: 'OK.',
    })
    .input(v.object({ external_id: v.string() }))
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
    .input(v.object({ external_id: v.string() })),
  patchMessengerExternalId: oc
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
    ),
  getViberServiceMsgExternalId: oc
    .route({
      method: 'GET',
      path: '/viber_service_msg/{external_id}',
      tags: ['Viber Service Message'],
      summary: 'Retrieve a Viber Service Message account',
      successDescription: 'OK.',
    })
    .input(v.object({ external_id: v.string() }))
    .output(VSMAccountResponseSchema),
  getWhatsappExternalId: oc
    .route({
      method: 'GET',
      path: '/whatsapp/{external_id}',
      tags: ['WhatsApp'],
      summary: 'Retrieve a Whatsapp account',
      successDescription: 'OK.',
    })
    .input(v.object({ external_id: v.string() }))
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
      v.object({
        provider: v.picklist(['messenger', 'viber_service_msg', 'whatsapp']),
        external_id: v.string(),
        application: v.pipe(
          v.string(),
          v.description(
            'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
          ),
          v.metadata({ examples: ['applicationId'] }),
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
      v.object({
        provider: v.picklist(['messenger', 'viber_service_msg', 'whatsapp']),
        external_id: v.string(),
        application_id: v.string(),
      }),
    ),
}
