import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateComponentRequestSchema, UpdateComponentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceUpdateComponentRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceUpdateComponent: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateComponentRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateComponentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
