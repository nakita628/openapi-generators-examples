import { initTRPC, TRPCError } from '@trpc/server'
import {
  AddAttributesToFindingsRequestSchema,
  AddAttributesToFindingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceAddAttributesToFindingsRouter = t.router({
  postXAmzTargetInspectorServiceAddAttributesToFindings: t.procedure
    .input(AddAttributesToFindingsRequestSchema)
    .output(AddAttributesToFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
