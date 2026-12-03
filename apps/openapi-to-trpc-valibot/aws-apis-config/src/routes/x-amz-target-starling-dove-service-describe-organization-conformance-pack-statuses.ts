import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeOrganizationConformancePackStatusesResponseSchema,
  OrganizationConformancePackNamesSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatusesRouter =
  t.router({
    postXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatuses: t.procedure
      .input(
        v.partial(
          v.object({
            Limit: v.string(),
            NextToken: v.string(),
            OrganizationConformancePackNames: v.intersect([
              OrganizationConformancePackNamesSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The names of organization conformance packs for which you want status details. If you do not specify any names, Config returns details for all your organization conformance packs. ',
                ),
              ),
            ]),
          }),
        ),
      )
      .output(DescribeOrganizationConformancePackStatusesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
