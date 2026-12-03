import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenerateMacRequestSchema, GenerateMacResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceGenerateMacRouter = t.router({
  postXAmzTargetTrentServiceGenerateMac: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateMacRequestSchema))
    .output(Schema.toStandardSchemaV1(GenerateMacResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
