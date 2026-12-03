import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAWSDefaultServiceQuotasResponseSchema, ServiceCodeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotasRouter = t.router({
  postXAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotas: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServiceCode: z.intersection(
          ServiceCodeSchema,
          z.any().meta({ description: 'The service identifier.' }),
        ),
      }),
    )
    .output(ListAWSDefaultServiceQuotasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
