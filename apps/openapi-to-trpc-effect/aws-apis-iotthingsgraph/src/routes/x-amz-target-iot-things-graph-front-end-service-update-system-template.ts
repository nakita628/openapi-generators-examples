import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateSystemTemplateRequestSchema,
  UpdateSystemTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplateRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSystemTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateSystemTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
