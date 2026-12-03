import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema,
  QuotaCodeSchema,
  RequestStatusSchema,
  ServiceCodeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryByQuotaRouter =
  t.router({
    postXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryByQuota: t.procedure
      .input(
        v.object({
          MaxResults: v.optional(v.string()),
          NextToken: v.optional(v.string()),
          ServiceCode: v.intersect([
            ServiceCodeSchema,
            v.pipe(v.any(), v.description('The service identifier.')),
          ]),
          QuotaCode: v.intersect([
            QuotaCodeSchema,
            v.pipe(v.any(), v.description('The quota identifier.')),
          ]),
          Status: v.optional(
            v.intersect([
              RequestStatusSchema,
              v.pipe(v.any(), v.description('The status value of the quota increase request.')),
            ]),
          ),
        }),
      )
      .output(ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
