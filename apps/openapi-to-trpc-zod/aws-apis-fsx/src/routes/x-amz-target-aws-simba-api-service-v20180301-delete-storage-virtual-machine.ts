import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteStorageVirtualMachineRequestSchema,
  DeleteStorageVirtualMachineResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DeleteStorageVirtualMachineRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DeleteStorageVirtualMachine: t.procedure
    .input(DeleteStorageVirtualMachineRequestSchema)
    .output(DeleteStorageVirtualMachineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
