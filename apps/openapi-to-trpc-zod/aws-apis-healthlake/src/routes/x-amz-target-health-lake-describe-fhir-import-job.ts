import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeFHIRImportJobRequestSchema,
  DescribeFHIRImportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetHealthLakeDescribeFHIRImportJobRouter = t.router({
  postXAmzTargetHealthLakeDescribeFHIRImportJob: t.procedure
    .input(DescribeFHIRImportJobRequestSchema)
    .output(DescribeFHIRImportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
