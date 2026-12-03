import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListContactFlowModulesResponseSchema } from '../components'

const t = initTRPC.create()

export const contactFlowModulesSummaryRouter = t.router({
  getContactFlowModulesSummaryInstanceId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        state: v.optional(v.picklist(['ACTIVE', 'ARCHIVED'])),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListContactFlowModulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
