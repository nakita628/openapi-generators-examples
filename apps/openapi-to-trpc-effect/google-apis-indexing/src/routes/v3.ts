import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PublishUrlNotificationResponseSchema, UrlNotificationMetadataSchema } from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3UrlNotificationsMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UrlNotificationMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3UrlNotificationsPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          notifyTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Creation timestamp for this notification. Users should _not_ specify it, the field is ignored at the request time.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'URL_NOTIFICATION_TYPE_UNSPECIFIED',
              'URL_UPDATED',
              'URL_DELETED',
            ]).annotate({
              description: 'The URL life cycle event that Google is being notified about.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The object of this notification. The URL must be owned by the publisher of this notification and, in case of `URL_UPDATED` notifications, it _must_ be crawlable by Google.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublishUrlNotificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
