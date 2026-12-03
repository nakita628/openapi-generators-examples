import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DataRepositoryAssociationIdsSchema,
  DescribeDataRepositoryAssociationsResponseSchema,
  FiltersSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryAssociationsRouter =
  t.router({
    postXAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryAssociations: t.procedure
      .input(
        z.object({
          MaxResults: z.string().exactOptional(),
          NextToken: z.string().exactOptional(),
          AssociationIds: z
            .intersection(
              DataRepositoryAssociationIdsSchema,
              z
                .any()
                .meta({
                  description:
                    'IDs of the data repository associations whose descriptions you want to retrieve (String).',
                }),
            )
            .exactOptional(),
          Filters: FiltersSchema.exactOptional(),
        }),
      )
      .output(DescribeDataRepositoryAssociationsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
