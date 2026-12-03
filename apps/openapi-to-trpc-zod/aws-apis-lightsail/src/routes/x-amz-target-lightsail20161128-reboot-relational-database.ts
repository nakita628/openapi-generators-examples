import { initTRPC, TRPCError } from '@trpc/server'
import {
  RebootRelationalDatabaseRequestSchema,
  RebootRelationalDatabaseResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128RebootRelationalDatabaseRouter = t.router({
  postXAmzTargetLightsail20161128RebootRelationalDatabase: t.procedure
    .input(RebootRelationalDatabaseRequestSchema)
    .output(RebootRelationalDatabaseResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
