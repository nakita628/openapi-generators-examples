import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteBuildInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteBuildRouter = t.router({
  postXAmzTargetGameLiftDeleteBuild: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteBuildInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
