import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteOrganizationRequestSchema, DeleteOrganizationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteOrganizationRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteOrganization: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteOrganizationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteOrganizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
