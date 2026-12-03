import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeCrossAccountAccessRoleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDescribeCrossAccountAccessRoleRouter = t.router({
  postXAmzTargetInspectorServiceDescribeCrossAccountAccessRole: t.procedure
    .output(Schema.toStandardSchemaV1(DescribeCrossAccountAccessRoleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
