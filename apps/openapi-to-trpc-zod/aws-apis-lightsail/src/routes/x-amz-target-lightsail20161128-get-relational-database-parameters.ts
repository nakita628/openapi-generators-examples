import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRelationalDatabaseParametersRequestSchema,
  GetRelationalDatabaseParametersResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseParametersRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabaseParameters: t.procedure
    .input(GetRelationalDatabaseParametersRequestSchema)
    .output(GetRelationalDatabaseParametersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
