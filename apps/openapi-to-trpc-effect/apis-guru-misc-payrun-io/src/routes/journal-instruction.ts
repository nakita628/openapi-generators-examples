import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JournalInstructionSchema } from '../components'

const t = initTRPC.create()

export const JournalInstructionRouter = t.router({
  getJournalInstructionJournalInstructionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JournalInstructionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(JournalInstructionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putJournalInstructionJournalInstructionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JournalInstructionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(JournalInstructionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJournalInstructionJournalInstructionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ JournalInstructionId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
