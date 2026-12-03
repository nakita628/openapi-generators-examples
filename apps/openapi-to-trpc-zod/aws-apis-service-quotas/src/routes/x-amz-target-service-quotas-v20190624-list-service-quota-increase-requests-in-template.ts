import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
        z.object({
          MaxResults: z.string().exactOptional(),
          NextToken: z.string().exactOptional(),
          ServiceCode: z
            .intersection(
              ServiceCodeSchema,
              z.any().meta({ description: 'The service identifier.' }),
            )
            .exactOptional(),
          AwsRegion: z
            .intersection(AwsRegionSchema, z.any().meta({ description: 'The AWS Region.' }))
            .exactOptional(),
        }),
      )
      .output(ListServiceQuotaIncreaseRequestsInTemplateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
