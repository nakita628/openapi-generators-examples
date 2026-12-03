import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateManagedInstanceRoleRequestSchema,
  UpdateManagedInstanceRoleResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateManagedInstanceRoleRouter = t.router({
  postXAmzTargetAmazonSSMUpdateManagedInstanceRole: t.procedure
    .input(UpdateManagedInstanceRoleRequestSchema)
    .output(UpdateManagedInstanceRoleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
