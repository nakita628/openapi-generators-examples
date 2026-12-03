import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeOrganizationConformancePacksResponseSchema,
  OrganizationConformancePackNamesSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacksRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacks: t.procedure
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
                description: 'The name that you assign to an organization conformance pack.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeOrganizationConformancePacksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
