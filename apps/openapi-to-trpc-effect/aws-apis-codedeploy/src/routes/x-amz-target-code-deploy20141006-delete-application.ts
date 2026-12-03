import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteApplicationInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006DeleteApplicationRouter = t.router({
  postXAmzTargetCodeDeploy20141006DeleteApplication: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteApplicationInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
