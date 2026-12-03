import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAppRequestSchema, DeleteAppResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024DeleteAppRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024DeleteApp: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAppRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteAppResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
