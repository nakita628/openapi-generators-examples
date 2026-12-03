import { initTRPC, TRPCError } from '@trpc/server'
import { LinkCollectionSchema, LinkSchema } from '../components'

const t = initTRPC.create()

export const JournalInstructionsRouter = t.router({
  getJournalInstructions: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postJournalInstructions: t.procedure.output(LinkSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
