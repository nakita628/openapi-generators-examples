import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListAvailableManagementCidrRangesRequestSchema,
  ListAvailableManagementCidrRangesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceListAvailableManagementCidrRangesRouter = t.router({
  postXAmzTargetWorkspacesServiceListAvailableManagementCidrRanges: t.procedure
    .input(Schema.toStandardSchemaV1(ListAvailableManagementCidrRangesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListAvailableManagementCidrRangesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
