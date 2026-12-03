import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
        z.object({
          Limit: z.string().exactOptional(),
          NextToken: z.string().exactOptional(),
          OrganizationConformancePackName: z.intersection(
            OrganizationConformancePackNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of organization conformance pack for which you want status details for member accounts.',
              }),
          ),
          Filters: z
            .intersection(
              OrganizationResourceDetailedStatusFiltersSchema,
              z
                .any()
                .meta({
                  description: 'An <code>OrganizationResourceDetailedStatusFilters</code> object.',
                }),
            )
            .exactOptional(),
        }),
      )
      .output(GetOrganizationConformancePackDetailedStatusResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
