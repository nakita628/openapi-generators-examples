import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImprovementProgramJsonSchema } from '../components'

const t = initTRPC.create()

export const improveRouter = t.router({
  postImprove: t.procedure
    .input(Schema.toStandardSchemaV1(ImprovementProgramJsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
