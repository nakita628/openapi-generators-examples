import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateStorageVirtualMachineRequestSchema,
  UpdateStorageVirtualMachineResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301UpdateStorageVirtualMachineRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301UpdateStorageVirtualMachine: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateStorageVirtualMachineRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateStorageVirtualMachineResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
