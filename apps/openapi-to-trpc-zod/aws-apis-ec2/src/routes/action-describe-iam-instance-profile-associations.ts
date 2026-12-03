import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, IamInstanceProfileAssociationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeIamInstanceProfileAssociationsRouter = t.router({
  getActionDescribeIamInstanceProfileAssociations: t.procedure
    .input(
      z.object({
        AssociationId: z
          .array(z.intersection(IamInstanceProfileAssociationIdSchema, z.any()))
          .exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeIamInstanceProfileAssociations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeIamInstanceProfileAssociations: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeIamInstanceProfileAssociations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
