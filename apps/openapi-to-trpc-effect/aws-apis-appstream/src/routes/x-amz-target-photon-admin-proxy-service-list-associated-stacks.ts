import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListAssociatedStacksRequestSchema, ListAssociatedStacksResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceListAssociatedStacksRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceListAssociatedStacks: t.procedure
    .input(Schema.toStandardSchemaV1(ListAssociatedStacksRequestSchema))
    .output(Schema.toStandardSchemaV1(ListAssociatedStacksResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
