import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeOrganizationConformancePacksResponseSchema,
  OrganizationConformancePackNamesSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacksRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacks: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          OrganizationConformancePackNames: v.intersect([
            OrganizationConformancePackNamesSchema,
            v.pipe(
              v.any(),
              v.description('The name that you assign to an organization conformance pack.'),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeOrganizationConformancePacksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
