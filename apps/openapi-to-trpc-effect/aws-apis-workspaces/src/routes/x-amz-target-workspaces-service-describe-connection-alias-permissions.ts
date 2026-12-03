import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeConnectionAliasPermissionsRequestSchema,
  DescribeConnectionAliasPermissionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeConnectionAliasPermissionsRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeConnectionAliasPermissions: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeConnectionAliasPermissionsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeConnectionAliasPermissionsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
