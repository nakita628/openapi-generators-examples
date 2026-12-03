import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateManagedInstanceRoleRequestSchema,
  UpdateManagedInstanceRoleResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateManagedInstanceRoleRouter = t.router({
  postXAmzTargetAmazonSSMUpdateManagedInstanceRole: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateManagedInstanceRoleRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateManagedInstanceRoleResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
