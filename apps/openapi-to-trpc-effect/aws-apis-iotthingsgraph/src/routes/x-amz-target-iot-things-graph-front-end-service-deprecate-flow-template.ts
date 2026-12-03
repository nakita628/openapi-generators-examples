import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeprecateFlowTemplateRequestSchema,
  DeprecateFlowTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplateRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(DeprecateFlowTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(DeprecateFlowTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
