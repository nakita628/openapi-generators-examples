import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateStorageVirtualMachineRequestSchema,
  CreateStorageVirtualMachineResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CreateStorageVirtualMachineRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateStorageVirtualMachine: t.procedure
    .input(CreateStorageVirtualMachineRequestSchema)
    .output(CreateStorageVirtualMachineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
