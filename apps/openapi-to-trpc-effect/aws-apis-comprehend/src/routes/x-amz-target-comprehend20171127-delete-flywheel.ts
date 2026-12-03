import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteFlywheelRequestSchema, DeleteFlywheelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DeleteFlywheelRouter = t.router({
  postXAmzTargetComprehend20171127DeleteFlywheel: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFlywheelRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteFlywheelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
