import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddAttributesToFindingsRequestSchema,
  AddAttributesToFindingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceAddAttributesToFindingsRouter = t.router({
  postXAmzTargetInspectorServiceAddAttributesToFindings: t.procedure
    .input(Schema.toStandardSchemaV1(AddAttributesToFindingsRequestSchema))
    .output(Schema.toStandardSchemaV1(AddAttributesToFindingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
