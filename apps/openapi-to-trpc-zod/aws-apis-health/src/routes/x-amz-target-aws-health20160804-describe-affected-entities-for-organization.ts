import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeAffectedEntitiesForOrganizationResponseSchema,
  LocaleSchema,
  OrganizationEntityFiltersListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganizationRouter = t.router({
  postXAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganization: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        organizationEntityFilters: z.intersection(
          OrganizationEntityFiltersListSchema,
          z
            .any()
            .meta({
              description:
                'A JSON set of elements including the <code>awsAccountId</code> and the <code>eventArn</code>.',
            }),
        ),
        locale: z
          .intersection(
            LocaleSchema,
            z
              .any()
              .meta({
                description:
                  'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeAffectedEntitiesForOrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
