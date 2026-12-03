import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetApplicationInputSchema, GetApplicationOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006GetApplicationRouter = t.router({
  postXAmzTargetCodeDeploy20141006GetApplication: t.procedure
    .input(Schema.toStandardSchemaV1(GetApplicationInputSchema))
    .output(Schema.toStandardSchemaV1(GetApplicationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
