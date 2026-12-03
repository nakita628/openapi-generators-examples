import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportSummaryObjectSchema, SetupSchema } from '../components'

const t = initTRPC.create()

export const SetupRouter = t.router({
  postSetup: t.procedure
    .input(Schema.toStandardSchemaV1(SetupSchema))
    .output(Schema.toStandardSchemaV1(ImportSummaryObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
