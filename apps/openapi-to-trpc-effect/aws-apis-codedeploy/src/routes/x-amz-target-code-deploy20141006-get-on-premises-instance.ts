import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetOnPremisesInstanceInputSchema, GetOnPremisesInstanceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006GetOnPremisesInstanceRouter = t.router({
  postXAmzTargetCodeDeploy20141006GetOnPremisesInstance: t.procedure
    .input(Schema.toStandardSchemaV1(GetOnPremisesInstanceInputSchema))
    .output(Schema.toStandardSchemaV1(GetOnPremisesInstanceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
