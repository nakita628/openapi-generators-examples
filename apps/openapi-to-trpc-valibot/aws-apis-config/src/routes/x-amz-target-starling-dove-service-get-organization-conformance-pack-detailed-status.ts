import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetOrganizationConformancePackDetailedStatusResponseSchema,
  OrganizationConformancePackNameSchema,
  OrganizationResourceDetailedStatusFiltersSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetOrganizationConformancePackDetailedStatusRouter =
  t.router({
    postXAmzTargetStarlingDoveServiceGetOrganizationConformancePackDetailedStatus: t.procedure
      .input(
        v.object({
          Limit: v.optional(v.string()),
          NextToken: v.optional(v.string()),
          OrganizationConformancePackName: v.intersect([
            OrganizationConformancePackNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of organization conformance pack for which you want status details for member accounts.',
              ),
            ),
          ]),
          Filters: v.optional(
            v.intersect([
              OrganizationResourceDetailedStatusFiltersSchema,
              v.pipe(
                v.any(),
                v.description('An <code>OrganizationResourceDetailedStatusFilters</code> object.'),
              ),
            ]),
          ),
        }),
      )
      .output(GetOrganizationConformancePackDetailedStatusResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
