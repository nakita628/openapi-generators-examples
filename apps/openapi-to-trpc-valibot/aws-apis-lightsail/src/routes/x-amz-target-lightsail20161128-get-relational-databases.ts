import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRelationalDatabasesRequestSchema,
  GetRelationalDatabasesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabasesRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabases: t.procedure
    .input(GetRelationalDatabasesRequestSchema)
    .output(GetRelationalDatabasesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
