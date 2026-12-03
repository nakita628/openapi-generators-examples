import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateRelationalDatabaseRequestSchema,
  UpdateRelationalDatabaseResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UpdateRelationalDatabaseRouter = t.router({
  postXAmzTargetLightsail20161128UpdateRelationalDatabase: t.procedure
    .input(UpdateRelationalDatabaseRequestSchema)
    .output(UpdateRelationalDatabaseResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
