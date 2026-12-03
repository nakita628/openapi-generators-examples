import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateFlywheelRequestSchema, UpdateFlywheelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127UpdateFlywheelRouter = t.router({
  postXAmzTargetComprehend20171127UpdateFlywheel: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFlywheelRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateFlywheelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
