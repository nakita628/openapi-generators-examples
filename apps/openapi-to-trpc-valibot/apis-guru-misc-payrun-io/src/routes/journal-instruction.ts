import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JournalInstructionSchema } from '../components'

const t = initTRPC.create()

export const JournalInstructionRouter = t.router({
  getJournalInstructionJournalInstructionId: t.procedure
    .input(v.object({ JournalInstructionId: v.string() }))
    .output(JournalInstructionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putJournalInstructionJournalInstructionId: t.procedure
    .input(v.object({ JournalInstructionId: v.string() }))
    .output(JournalInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJournalInstructionJournalInstructionId: t.procedure
    .input(v.object({ JournalInstructionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
