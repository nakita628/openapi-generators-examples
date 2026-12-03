import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AwsRegionSchema,
  ListServiceQuotaIncreaseRequestsInTemplateResponseSchema,
  ServiceCodeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplateRouter =
  t.router({
    postXAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplate: t.procedure
      .input(
        v.partial(
          v.object({
            MaxResults: v.string(),
            NextToken: v.string(),
            ServiceCode: v.intersect([
              ServiceCodeSchema,
              v.pipe(v.any(), v.description('The service identifier.')),
            ]),
            AwsRegion: v.intersect([
              AwsRegionSchema,
              v.pipe(v.any(), v.description('The AWS Region.')),
            ]),
          }),
        ),
      )
      .output(ListServiceQuotaIncreaseRequestsInTemplateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
