import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListContactFlowModulesResponseSchema } from '../components'

const t = initTRPC.create()

export const contactFlowModulesSummaryRouter = t.router({
  getContactFlowModulesSummaryInstanceId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        state: z.enum(['ACTIVE', 'ARCHIVED']).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListContactFlowModulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
