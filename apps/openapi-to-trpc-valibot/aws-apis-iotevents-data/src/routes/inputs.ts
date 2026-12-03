import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BatchPutMessageResponseSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const inputsRouter = t.router({
  postInputsMessages: t.procedure
    .input(
      v.object({
        messages: v.pipe(
          v.pipe(v.array(MessageSchema), v.minLength(1)),
          v.description(
            'The list of messages to send. Each message has the following format: <code>\'{ "messageId": "string", "inputName": "string", "payload": "string"}\'</code> ',
          ),
        ),
      }),
    )
    .output(BatchPutMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
