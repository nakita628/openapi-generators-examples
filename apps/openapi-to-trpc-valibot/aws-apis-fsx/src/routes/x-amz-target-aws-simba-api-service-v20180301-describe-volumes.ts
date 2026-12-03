import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeVolumesResponseSchema, VolumeFiltersSchema, VolumeIdsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeVolumesRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeVolumes: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          VolumeIds: v.intersect([
            VolumeIdsSchema,
            v.pipe(
              v.any(),
              v.description('The IDs of the volumes whose descriptions you want to retrieve.'),
            ),
          ]),
          Filters: v.intersect([
            VolumeFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'Enter a filter <code>Name</code> and <code>Values</code> pair to view a select set of volumes.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeVolumesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
