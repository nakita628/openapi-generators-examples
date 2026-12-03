import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ElasticGpuIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeElasticGpusRouter = t.router({
  getActionDescribeElasticGpus: t.procedure
    .input(
      z.object({
        ElasticGpuId: z.array(z.intersection(ElasticGpuIdSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().min(10).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeElasticGpus'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeElasticGpus: t.procedure
    .input(z.object({ Action: z.literal('DescribeElasticGpus'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
