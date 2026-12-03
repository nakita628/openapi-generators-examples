import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateRelationalDatabaseParametersRequestSchema,
  UpdateRelationalDatabaseParametersResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UpdateRelationalDatabaseParametersRouter = t.router({
  postXAmzTargetLightsail20161128UpdateRelationalDatabaseParameters: t.procedure
    .input(UpdateRelationalDatabaseParametersRequestSchema)
    .output(UpdateRelationalDatabaseParametersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
