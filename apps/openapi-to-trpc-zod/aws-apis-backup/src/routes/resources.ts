import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeProtectedResourceOutputSchema,
  ListProtectedResourcesOutputSchema,
  ListRecoveryPointsByResourceOutputSchema,
} from '../components'

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResourcesResourceArn: t.procedure
    .input(z.object({ resourceArn: z.string() }))
    .output(DescribeProtectedResourceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResources: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListProtectedResourcesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesResourceArnRecoveryPoints: t.procedure
    .input(
      z.object({
        resourceArn: z.string(),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListRecoveryPointsByResourceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
