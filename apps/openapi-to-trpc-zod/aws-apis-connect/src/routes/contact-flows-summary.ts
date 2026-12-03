import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ContactFlowTypeSchema, ListContactFlowsResponseSchema } from '../components'

const t = initTRPC.create()

export const contactFlowsSummaryRouter = t.router({
  getContactFlowsSummaryInstanceId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        contactFlowTypes: z.array(ContactFlowTypeSchema).max(10).exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListContactFlowsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
