import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const chatUpdateRouter = t.router({
  postChatUpdate: t.procedure
    .output(
      v.pipe(
        v.strictObject({
          channel: v.string(),
          message: v.object({
            attachments: v.optional(v.array(v.object({}))),
            blocks: v.optional(v.object({})),
            text: v.string(),
          }),
          ok: DefsOkTrueSchema,
          text: v.string(),
          ts: v.string(),
        }),
        v.description('Schema for successful response of chat.update method'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
