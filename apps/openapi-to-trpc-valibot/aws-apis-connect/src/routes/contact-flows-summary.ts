import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ContactFlowTypeSchema, ListContactFlowsResponseSchema } from '../components'

const t = initTRPC.create()

export const contactFlowsSummaryRouter = t.router({
  getContactFlowsSummaryInstanceId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        contactFlowTypes: v.optional(v.pipe(v.array(ContactFlowTypeSchema), v.maxLength(10))),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListContactFlowsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
