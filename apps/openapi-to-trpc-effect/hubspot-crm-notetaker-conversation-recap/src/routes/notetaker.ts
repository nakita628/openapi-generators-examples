import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConversationRecapResponseSchema } from '../components'

const t = initTRPC.create()

export const notetakerRouter = t.router({
  getNotetaker202609ConversationRecapObjectTypeIdObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationRecapResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
