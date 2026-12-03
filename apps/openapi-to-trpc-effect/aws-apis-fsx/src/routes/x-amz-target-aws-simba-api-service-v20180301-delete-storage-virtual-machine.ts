import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteStorageVirtualMachineRequestSchema,
  DeleteStorageVirtualMachineResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DeleteStorageVirtualMachineRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DeleteStorageVirtualMachine: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteStorageVirtualMachineRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteStorageVirtualMachineResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
