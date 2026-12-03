import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListServiceQuotasResponseSchema, ServiceCodeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624ListServiceQuotasRouter = t.router({
  postXAmzTargetServiceQuotasV20190624ListServiceQuotas: t.procedure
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
    .output(ListServiceQuotasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
