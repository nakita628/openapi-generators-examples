import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateBuildInputSchema, UpdateBuildOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateBuildRouter = t.router({
  postXAmzTargetGameLiftUpdateBuild: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateBuildInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateBuildOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
