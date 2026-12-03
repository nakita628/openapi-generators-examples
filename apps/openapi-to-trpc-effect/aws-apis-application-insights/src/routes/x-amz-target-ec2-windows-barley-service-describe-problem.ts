import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeProblemRequestSchema, DescribeProblemResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDescribeProblemRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceDescribeProblem: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeProblemRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeProblemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
