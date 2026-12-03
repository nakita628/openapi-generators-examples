import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateOrganizationRequestSchema, CreateOrganizationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceCreateOrganizationRouter = t.router({
  postXAmzTargetWorkMailServiceCreateOrganization: t.procedure
    .input(Schema.toStandardSchemaV1(CreateOrganizationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateOrganizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
