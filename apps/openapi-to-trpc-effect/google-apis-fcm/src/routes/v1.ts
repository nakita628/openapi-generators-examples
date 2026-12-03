import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MessageSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1ParentMessagesSend: t.procedure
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
          parent: Schema.String,
          message: Schema.optionalKey(
            MessageSchema.annotate({ description: 'Required. Message to send.' }),
          ),
          validateOnly: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag for testing the request without actually delivering the message.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
