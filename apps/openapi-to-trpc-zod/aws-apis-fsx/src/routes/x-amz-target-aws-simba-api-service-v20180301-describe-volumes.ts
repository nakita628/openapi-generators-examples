import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeVolumesResponseSchema, VolumeFiltersSchema, VolumeIdsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeVolumesRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeVolumes: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        VolumeIds: z
          .intersection(
            VolumeIdsSchema,
            z
              .any()
              .meta({
                description: 'The IDs of the volumes whose descriptions you want to retrieve.',
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            VolumeFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'Enter a filter <code>Name</code> and <code>Values</code> pair to view a select set of volumes.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeVolumesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
