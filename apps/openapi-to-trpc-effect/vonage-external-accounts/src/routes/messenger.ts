import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MessengerAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const messengerRouter = t.router({
  postMessenger: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String.annotate({
            description:
              'This is the Facebook Business Page token. You can obtain the token using one of the following methods:\n\n* Linking your Facebook Business Page to your account [with our Dashboard tool](https://dashboard.nexmo.com/messages/social-channels/facebook-connect)\n* Requesting a Page Access Token using the steps in the [Facebook token reference](https://developers.facebook.com/docs/pages/access-tokens/)\n',
            jsonSchemaExamples: ['myAccessToken'],
          }),
          applications: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMinLength(0), Schema.isMaxLength(1))
              .annotate({
                description:
                  'Contains a list of application IDs which are linked to the account. <ul> <li>There is just one application allowed per an account.</li> <li>The application type must be type "messages".</li> </ul> For more information see [Application API spec](https://developer.nexmo.com/api/application.v2)',
                jsonSchemaExamples: [['optionalApplicationId']],
              }),
          ),
          external_id: Schema.String.annotate({
            description:
              'This is the unique identifier within the provider\'s domain. In this case it is the Page ID for your Facebook Page. Go to your Facebook Page, click "Settings", click "Messenger platform " scroll down to "Messenger link" to find your Page ID.',
            jsonSchemaExamples: ['12345678'],
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom account name',
              jsonSchemaExamples: ['optionalName'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessengerAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessengerExternalId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MessengerAccountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessengerExternalId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessengerExternalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String,
          access_token: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['updatedAccessToken'] }),
          ),
          applications: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['newApplicationId']] }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new account name',
              jsonSchemaExamples: ['newName'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String.annotate({
            description: 'The provider access token',
            jsonSchemaExamples: ['updatedAccessToken'],
          }),
          api_key: Schema.String.annotate({
            description: 'The external api key for this account',
            jsonSchemaExamples: ['abcd1234'],
          }),
          applications: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The array of associated application ids',
              jsonSchemaExamples: [['newApplicationId']],
            }),
          ),
          external_id: Schema.String.annotate({
            description:
              'The external identifier for this account. In this case it is the Facebook Page ID.',
            jsonSchemaExamples: ['12345678'],
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The account name',
              jsonSchemaExamples: ['newName'],
            }),
          ),
          provider: Schema.String.annotate({
            description: 'The provider (will be `messenger`).',
            jsonSchemaExamples: ['messenger'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
