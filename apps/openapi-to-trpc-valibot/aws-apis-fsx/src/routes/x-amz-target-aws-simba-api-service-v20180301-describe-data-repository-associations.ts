import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
        v.partial(
          v.object({
            MaxResults: v.string(),
            NextToken: v.string(),
            AssociationIds: v.intersect([
              DataRepositoryAssociationIdsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'IDs of the data repository associations whose descriptions you want to retrieve (String).',
                ),
              ),
            ]),
            Filters: FiltersSchema,
          }),
        ),
      )
      .output(DescribeDataRepositoryAssociationsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
