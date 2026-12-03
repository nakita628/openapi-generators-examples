import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateBuildInputSchema, CreateBuildOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateBuildRouter = t.router({
  postXAmzTargetGameLiftCreateBuild: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBuildInputSchema))
    .output(Schema.toStandardSchemaV1(CreateBuildOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
