import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MessengerAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const messengerRouter = t.router({
  postMessenger: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessengerExternalId: t.procedure
    .input(v.object({ external_id: v.string() }))
    .output(MessengerAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessengerExternalId: t.procedure
    .input(v.object({ external_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessengerExternalId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
