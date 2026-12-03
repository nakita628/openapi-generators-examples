import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTableRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101DeleteTableRouter = t.router({
  postXAmzTargetTimestream20181101DeleteTable: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTableRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
