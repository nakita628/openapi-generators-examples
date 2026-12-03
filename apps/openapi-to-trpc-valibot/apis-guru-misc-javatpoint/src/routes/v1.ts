import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MessageSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1ParentMessagesSend: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        message: v.optional(v.pipe(MessageSchema, v.description('Required. Message to send.'))),
        validateOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag for testing the request without actually delivering the message.'),
          ),
        ),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
