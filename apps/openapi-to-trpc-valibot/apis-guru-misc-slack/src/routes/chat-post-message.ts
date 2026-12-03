import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsChannelSchema, DefsOkTrueSchema, DefsTsSchema, ObjsMessageSchema } from '../components'

const t = initTRPC.create()

export const chatPostMessageRouter = t.router({
  postChatPostMessage: t.procedure
    .output(
      v.pipe(
        v.strictObject({
          channel: DefsChannelSchema,
          message: ObjsMessageSchema,
          ok: DefsOkTrueSchema,
          ts: DefsTsSchema,
        }),
        v.description('Schema for successful response of chat.postMessage method'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
