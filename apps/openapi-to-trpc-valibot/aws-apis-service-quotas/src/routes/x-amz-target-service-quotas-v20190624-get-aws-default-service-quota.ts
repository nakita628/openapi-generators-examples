import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetAWSDefaultServiceQuotaRequestSchema,
  GetAWSDefaultServiceQuotaResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624GetAWSDefaultServiceQuotaRouter = t.router({
  postXAmzTargetServiceQuotasV20190624GetAWSDefaultServiceQuota: t.procedure
    .input(GetAWSDefaultServiceQuotaRequestSchema)
    .output(GetAWSDefaultServiceQuotaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
