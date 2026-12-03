import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterApplicationRevisionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006RegisterApplicationRevisionRouter = t.router({
  postXAmzTargetCodeDeploy20141006RegisterApplicationRevision: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterApplicationRevisionInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
