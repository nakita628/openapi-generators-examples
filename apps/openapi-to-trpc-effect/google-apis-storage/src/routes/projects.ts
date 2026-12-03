import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  HmacKeyMetadataSchema,
  HmacKeySchema,
  HmacKeysMetadataSchema,
  ServiceAccountSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjectsProjectIdHmacKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          serviceAccountEmail: Schema.optionalKey(Schema.String),
          showDeletedKeys: Schema.optionalKey(Schema.Boolean),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HmacKeysMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdHmacKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          serviceAccountEmail: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HmacKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdHmacKeysAccessId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          accessId: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HmacKeyMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectIdHmacKeysAccessId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          accessId: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'HTTP 1.1 Entity tag for the HMAC key.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the HMAC key, including the Project ID and the Access ID.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#hmacKeyMetadata')),
          ).annotate({
            description:
              'The kind of item this is. For HMAC Key metadata, this is always storage#hmacKeyMetadata.',
          }),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to this resource.' }),
          ),
          serviceAccountEmail: Schema.optionalKey(
            Schema.String.annotate({
              description: "The email address of the key's associated service account.",
            }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The state of the key. Can be one of ACTIVE, INACTIVE, or DELETED.',
            }),
          ),
          timeCreated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The creation time of the HMAC key in RFC 3339 format.' }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The last modification time of the HMAC key metadata in RFC 3339 format.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HmacKeyMetadataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdHmacKeysAccessId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          accessId: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdServiceAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
