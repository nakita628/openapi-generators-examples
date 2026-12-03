import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateStorageVirtualMachineRequestSchema,
  CreateStorageVirtualMachineResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CreateStorageVirtualMachineRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateStorageVirtualMachine: t.procedure
    .input(Schema.toStandardSchemaV1(CreateStorageVirtualMachineRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateStorageVirtualMachineResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
