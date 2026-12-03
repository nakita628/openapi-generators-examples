import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListServiceQuotasResponseSchema, ServiceCodeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624ListServiceQuotasRouter = t.router({
  postXAmzTargetServiceQuotasV20190624ListServiceQuotas: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ServiceCode: v.intersect([
          ServiceCodeSchema,
          v.pipe(v.any(), v.description('The service identifier.')),
        ]),
      }),
    )
    .output(ListServiceQuotasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
