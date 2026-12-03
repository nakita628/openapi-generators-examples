import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeUserStackAssociationsRequestSchema,
  DescribeUserStackAssociationsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociationsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociations: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeUserStackAssociationsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeUserStackAssociationsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
