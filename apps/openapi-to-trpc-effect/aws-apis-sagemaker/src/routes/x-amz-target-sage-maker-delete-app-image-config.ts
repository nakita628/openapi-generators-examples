import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAppImageConfigRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteAppImageConfigRouter = t.router({
  postXAmzTargetSageMakerDeleteAppImageConfig: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAppImageConfigRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
