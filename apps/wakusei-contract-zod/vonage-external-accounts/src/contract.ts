import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        provider: z.enum(['messenger', 'viber_service_msg', 'whatsapp']).exactOptional(),
        page_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        _embedded: z.array(GetAllAccountResponseSchema).exactOptional(),
        _links: z
          .object({
            first: z
              .object({
                href: z
                  .string()
                  .meta({
                    examples: [
                      'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            last: z
              .object({
                href: z
                  .string()
                  .meta({
                    examples: [
                      'https://api.nexmo.com/beta/chatapp-accounts?page_number=4&page_size=10',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            next: z
              .object({
                href: z
                  .string()
                  .meta({
                    examples: [
                      'https://api.nexmo.com/beta/chatapp-accounts?page_number=3&page_size=10',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            prev: z
              .object({
                href: z
                  .string()
                  .meta({
                    examples: [
                      'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            self: z
              .object({
                href: z
                  .string()
                  .meta({
                    examples: [
                      'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                    ],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        page_number: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        page_size: z
          .int()
          .meta({ examples: [10] })
          .exactOptional(),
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
      z.object({
        access_token: z
          .string()
          .meta({
            description:
              'This is the Facebook Business Page token. You can obtain the token using one of the following methods:\n\n* Linking your Facebook Business Page to your account [with our Dashboard tool](https://dashboard.nexmo.com/messages/social-channels/facebook-connect)\n* Requesting a Page Access Token using the steps in the [Facebook token reference](https://developers.facebook.com/docs/pages/access-tokens/)\n',
            examples: ['myAccessToken'],
          }),
        applications: z
          .array(z.string())
          .min(0)
          .max(1)
          .meta({
            description:
              'Contains a list of application IDs which are linked to the account. <ul> <li>There is just one application allowed per an account.</li> <li>The application type must be type "messages".</li> </ul> For more information see [Application API spec](https://developer.nexmo.com/api/application.v2)',
            examples: [['optionalApplicationId']],
          })
          .exactOptional(),
        external_id: z
          .string()
          .meta({
            description:
              'This is the unique identifier within the provider\'s domain. In this case it is the Page ID for your Facebook Page. Go to your Facebook Page, click "Settings", click "Messenger platform " scroll down to "Messenger link" to find your Page ID.',
            examples: ['12345678'],
          }),
        name: z
          .string()
          .meta({ description: 'Custom account name', examples: ['optionalName'] })
          .exactOptional(),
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
    .input(z.object({ external_id: z.string() }))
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
    .input(z.object({ external_id: z.string() })),
  patchMessengerExternalId: oc
    .route({
      method: 'PATCH',
      path: '/messenger/{external_id}',
      tags: ['Facebook Messenger'],
      summary: 'Update a Messenger account',
      successDescription: 'OK.',
    })
    .input(
      z.object({
        external_id: z.string(),
        access_token: z
          .string()
          .meta({ examples: ['updatedAccessToken'] })
          .exactOptional(),
        applications: z
          .array(z.string())
          .meta({ examples: [['newApplicationId']] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The new account name', examples: ['newName'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        access_token: z
          .string()
          .meta({ description: 'The provider access token', examples: ['updatedAccessToken'] }),
        api_key: z
          .string()
          .meta({ description: 'The external api key for this account', examples: ['abcd1234'] }),
        applications: z
          .array(z.string())
          .meta({
            description: 'The array of associated application ids',
            examples: [['newApplicationId']],
          })
          .exactOptional(),
        external_id: z
          .string()
          .meta({
            description:
              'The external identifier for this account. In this case it is the Facebook Page ID.',
            examples: ['12345678'],
          }),
        name: z
          .string()
          .meta({ description: 'The account name', examples: ['newName'] })
          .exactOptional(),
        provider: z
          .string()
          .meta({ description: 'The provider (will be `messenger`).', examples: ['messenger'] }),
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
    .input(z.object({ external_id: z.string() }))
    .output(VSMAccountResponseSchema),
  getWhatsappExternalId: oc
    .route({
      method: 'GET',
      path: '/whatsapp/{external_id}',
      tags: ['WhatsApp'],
      summary: 'Retrieve a Whatsapp account',
      successDescription: 'OK.',
    })
    .input(z.object({ external_id: z.string() }))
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
      z.object({
        provider: z.enum(['messenger', 'viber_service_msg', 'whatsapp']),
        external_id: z.string(),
        application: z
          .string()
          .meta({
            description:
              'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
            examples: ['applicationId'],
          }),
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
      z.object({
        provider: z.enum(['messenger', 'viber_service_msg', 'whatsapp']),
        external_id: z.string(),
        application_id: z.string(),
      }),
    ),
}
