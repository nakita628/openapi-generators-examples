import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
        v.partial(
          v.object({
            MaxResults: v.string(),
            NextToken: v.string(),
            ServiceCode: v.intersect([
              ServiceCodeSchema,
              v.pipe(v.any(), v.description('The service identifier.')),
            ]),
            Status: v.intersect([
              RequestStatusSchema,
              v.pipe(v.any(), v.description('The status of the quota increase request.')),
            ]),
          }),
        ),
      )
      .output(ListRequestedServiceQuotaChangeHistoryResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
