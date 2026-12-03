import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MessageSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1ParentMessagesSend: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        message: MessageSchema.meta({ description: 'Required. Message to send.' }).exactOptional(),
        validateOnly: z
          .boolean()
          .meta({
            description: 'Flag for testing the request without actually delivering the message.',
          })
          .exactOptional(),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
