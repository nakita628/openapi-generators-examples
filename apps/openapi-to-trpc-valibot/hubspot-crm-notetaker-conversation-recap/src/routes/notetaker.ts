import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConversationRecapResponseSchema } from '../components'

const t = initTRPC.create()

export const notetakerRouter = t.router({
  getNotetaker202609ConversationRecapObjectTypeIdObjectId: t.procedure
    .input(
      v.object({
        objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(ConversationRecapResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
