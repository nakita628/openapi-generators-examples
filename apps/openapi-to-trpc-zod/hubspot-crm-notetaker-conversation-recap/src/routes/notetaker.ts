import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConversationRecapResponseSchema } from '../components'

const t = initTRPC.create()

export const notetakerRouter = t.router({
  getNotetaker202609ConversationRecapObjectTypeIdObjectId: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        objectTypeId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(ConversationRecapResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
