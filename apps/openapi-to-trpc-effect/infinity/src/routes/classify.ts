import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ClassifyInputSchema, ClassifyResultSchema } from '../components'

const t = initTRPC.create()

export const classifyRouter = t.router({
  postClassify: t.procedure
    .input(Schema.toStandardSchemaV1(ClassifyInputSchema))
    .output(Schema.toStandardSchemaV1(ClassifyResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
