import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeOrganizationConformancePackStatusesResponseSchema,
  OrganizationConformancePackNamesSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatusesRouter =
  t.router({
    postXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatuses: t.procedure
      .input(
        z.object({
          Limit: z.string().exactOptional(),
          NextToken: z.string().exactOptional(),
          OrganizationConformancePackNames: z
            .intersection(
              OrganizationConformancePackNamesSchema,
              z
                .any()
                .meta({
                  description:
                    'The names of organization conformance packs for which you want status details. If you do not specify any names, Config returns details for all your organization conformance packs. ',
                }),
            )
            .exactOptional(),
        }),
      )
      .output(DescribeOrganizationConformancePackStatusesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
