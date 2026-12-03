import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteApplicationRequestSchema, DeleteApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDeleteApplicationRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceDeleteApplication: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
