import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeOrganizationRequestSchema,
  DescribeOrganizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDescribeOrganizationRouter = t.router({
  postXAmzTargetWorkMailServiceDescribeOrganization: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeOrganizationRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeOrganizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
