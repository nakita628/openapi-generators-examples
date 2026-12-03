import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RemoveAttributesFromFindingsRequestSchema,
  RemoveAttributesFromFindingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceRemoveAttributesFromFindingsRouter = t.router({
  postXAmzTargetInspectorServiceRemoveAttributesFromFindings: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveAttributesFromFindingsRequestSchema))
    .output(Schema.toStandardSchemaV1(RemoveAttributesFromFindingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
