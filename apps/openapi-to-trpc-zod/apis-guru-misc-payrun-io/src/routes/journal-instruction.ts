import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JournalInstructionSchema } from '../components'

const t = initTRPC.create()

export const JournalInstructionRouter = t.router({
  getJournalInstructionJournalInstructionId: t.procedure
    .input(z.object({ JournalInstructionId: z.string() }))
    .output(JournalInstructionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putJournalInstructionJournalInstructionId: t.procedure
    .input(z.object({ JournalInstructionId: z.string() }))
    .output(JournalInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJournalInstructionJournalInstructionId: t.procedure
    .input(z.object({ JournalInstructionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
