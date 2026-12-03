import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeBuildInputSchema, DescribeBuildOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeBuildRouter = t.router({
  postXAmzTargetGameLiftDescribeBuild: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeBuildInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeBuildOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
