import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenerateRandomRequestSchema, GenerateRandomResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceGenerateRandomRouter = t.router({
  postXAmzTargetTrentServiceGenerateRandom: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateRandomRequestSchema))
    .output(Schema.toStandardSchemaV1(GenerateRandomResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
