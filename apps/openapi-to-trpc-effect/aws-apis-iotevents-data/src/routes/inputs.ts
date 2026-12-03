import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchPutMessageResponseSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const inputsRouter = t.router({
  postInputsMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messages: Schema.Array(MessageSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'The list of messages to send. Each message has the following format: <code>\'{ "messageId": "string", "inputName": "string", "payload": "string"}\'</code> ',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchPutMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
