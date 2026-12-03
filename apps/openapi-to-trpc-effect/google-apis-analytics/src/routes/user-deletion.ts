import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { UserDeletionRequestSchema } from '../components'

const t = initTRPC.create()

export const userDeletionRouter = t.router({
  postUserDeletionUserDeletionRequestsUpsert: t.procedure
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
          deletionRequestTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'This marks the point in time for which all user data before should be deleted',
              readOnly: true,
            }),
          ),
          firebaseProjectId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Firebase Project Id' }),
          ),
          id: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of user' })),
              userId: Schema.optionalKey(Schema.String.annotate({ description: "The User's id" })),
            }).annotate({ description: 'User ID.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#userDeletionRequest')),
          ).annotate({ description: 'Value is "analytics#userDeletionRequest".' }),
          propertyId: Schema.optionalKey(Schema.String.annotate({ description: 'Property ID' })),
          webPropertyId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Web property ID of the form UA-XXXXX-YY.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserDeletionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
