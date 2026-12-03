import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeAffectedEntitiesForOrganizationResponseSchema,
  LocaleSchema,
  OrganizationEntityFiltersListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganizationRouter = t.router({
  postXAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganization: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        organizationEntityFilters: v.intersect([
          OrganizationEntityFiltersListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A JSON set of elements including the <code>awsAccountId</code> and the <code>eventArn</code>.',
            ),
          ),
        ]),
        locale: v.optional(
          v.intersect([
            LocaleSchema,
            v.pipe(
              v.any(),
              v.description(
                'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeAffectedEntitiesForOrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
