import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDatabaseRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101DeleteDatabaseRouter = t.router({
  postXAmzTargetTimestream20181101DeleteDatabase: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDatabaseRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
