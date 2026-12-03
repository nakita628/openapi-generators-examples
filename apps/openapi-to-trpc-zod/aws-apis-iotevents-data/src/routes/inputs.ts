import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BatchPutMessageResponseSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const inputsRouter = t.router({
  postInputsMessages: t.procedure
    .input(
      z.object({
        messages: z
          .array(MessageSchema)
          .min(1)
          .meta({
            description:
              'The list of messages to send. Each message has the following format: <code>\'{ "messageId": "string", "inputName": "string", "payload": "string"}\'</code> ',
          }),
      }),
    )
    .output(BatchPutMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
