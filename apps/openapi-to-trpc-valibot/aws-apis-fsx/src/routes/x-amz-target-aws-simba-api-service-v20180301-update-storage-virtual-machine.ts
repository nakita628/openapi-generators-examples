import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateStorageVirtualMachineRequestSchema,
  UpdateStorageVirtualMachineResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301UpdateStorageVirtualMachineRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301UpdateStorageVirtualMachine: t.procedure
    .input(UpdateStorageVirtualMachineRequestSchema)
    .output(UpdateStorageVirtualMachineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
