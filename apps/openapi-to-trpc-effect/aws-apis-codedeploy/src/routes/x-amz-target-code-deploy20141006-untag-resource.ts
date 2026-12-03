import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UntagResourceInputSchema, UntagResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006UntagResourceRouter = t.router({
  postXAmzTargetCodeDeploy20141006UntagResource: t.procedure
    .input(Schema.toStandardSchemaV1(UntagResourceInputSchema))
    .output(Schema.toStandardSchemaV1(UntagResourceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
