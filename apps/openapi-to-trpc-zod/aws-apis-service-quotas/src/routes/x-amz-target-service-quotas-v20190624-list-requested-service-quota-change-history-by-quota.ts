import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
        z.object({
          MaxResults: z.string().exactOptional(),
          NextToken: z.string().exactOptional(),
          ServiceCode: z.intersection(
            ServiceCodeSchema,
            z.any().meta({ description: 'The service identifier.' }),
          ),
          QuotaCode: z.intersection(
            QuotaCodeSchema,
            z.any().meta({ description: 'The quota identifier.' }),
          ),
          Status: z
            .intersection(
              RequestStatusSchema,
              z.any().meta({ description: 'The status value of the quota increase request.' }),
            )
            .exactOptional(),
        }),
      )
      .output(ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
