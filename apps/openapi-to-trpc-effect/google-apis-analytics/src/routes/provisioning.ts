import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AccountSchema,
  AccountTicketSchema,
  AccountTreeResponseSchema,
  ProfileSchema,
  WebpropertySchema,
} from '../components'

const t = initTRPC.create()

export const provisioningRouter = t.router({
  postProvisioningCreateAccountTicket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          account: Schema.optionalKey(
            AccountSchema.annotate({ description: 'Account for this ticket.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Account ticket ID used to access the account ticket.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#accountTicket')),
          ).annotate({ description: 'Resource type for account ticket.' }),
          profile: Schema.optionalKey(
            ProfileSchema.annotate({ description: 'View (Profile) for the account.' }),
          ),
          redirectUri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in APIs console as a callback URL.',
            }),
          ),
          webproperty: Schema.optionalKey(
            WebpropertySchema.annotate({ description: 'Web property for the account.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTicketSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvisioningCreateAccountTree: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountName: Schema.optionalKey(Schema.String),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#accountTreeRequest')),
          ).annotate({ description: 'Resource type for account ticket.' }),
          profileName: Schema.optionalKey(Schema.String),
          timezone: Schema.optionalKey(Schema.String),
          webpropertyName: Schema.optionalKey(Schema.String),
          websiteUrl: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTreeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
