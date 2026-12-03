import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListRequestedServiceQuotaChangeHistoryResponseSchema,
  RequestStatusSchema,
  ServiceCodeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryRouter =
  t.router({
    postXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistory: t.procedure
      .input(
        z.object({
          MaxResults: z.string().exactOptional(),
          NextToken: z.string().exactOptional(),
          ServiceCode: z
            .intersection(
              ServiceCodeSchema,
              z.any().meta({ description: 'The service identifier.' }),
            )
            .exactOptional(),
          Status: z
            .intersection(
              RequestStatusSchema,
              z.any().meta({ description: 'The status of the quota increase request.' }),
            )
            .exactOptional(),
        }),
      )
      .output(ListRequestedServiceQuotaChangeHistoryResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
