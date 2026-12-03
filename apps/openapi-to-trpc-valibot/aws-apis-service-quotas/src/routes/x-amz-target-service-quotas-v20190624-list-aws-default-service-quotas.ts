import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAWSDefaultServiceQuotasResponseSchema, ServiceCodeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotasRouter = t.router({
  postXAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotas: t.procedure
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
    .output(ListAWSDefaultServiceQuotasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
