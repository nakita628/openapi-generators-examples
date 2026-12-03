import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRequestedServiceQuotaChangeRequestSchema,
  GetRequestedServiceQuotaChangeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChangeRouter = t.router({
  postXAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChange: t.procedure
    .input(GetRequestedServiceQuotaChangeRequestSchema)
    .output(GetRequestedServiceQuotaChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
