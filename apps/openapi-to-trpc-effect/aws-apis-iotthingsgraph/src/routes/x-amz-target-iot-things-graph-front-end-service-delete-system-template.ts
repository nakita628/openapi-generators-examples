import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteSystemTemplateRequestSchema,
  DeleteSystemTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplateRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSystemTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteSystemTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
