import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeProductAsAdminInputSchema,
  DescribeProductAsAdminOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdminRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdmin: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeProductAsAdminInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeProductAsAdminOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
