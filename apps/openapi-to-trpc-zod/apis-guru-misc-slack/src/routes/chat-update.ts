import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const chatUpdateRouter = t.router({
  postChatUpdate: t.procedure
    .output(
      z
        .strictObject({
          channel: z.string(),
          message: z.object({
            attachments: z.array(z.object({})).exactOptional(),
            blocks: z.object({}).exactOptional(),
            text: z.string(),
          }),
          ok: DefsOkTrueSchema,
          text: z.string(),
          ts: z.string(),
        })
        .meta({ description: 'Schema for successful response of chat.update method' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
