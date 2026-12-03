import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteComponentRequestSchema, DeleteComponentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDeleteComponentRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceDeleteComponent: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteComponentRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteComponentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
