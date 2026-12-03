import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeAffectedEntitiesResponseSchema,
  EntityFilterSchema,
  LocaleSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeAffectedEntitiesRouter = t.router({
  postXAmzTargetAWSHealth20160804DescribeAffectedEntities: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filter: v.intersect([
          EntityFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'Values to narrow the results returned. At least one event ARN is required.',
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
    .output(DescribeAffectedEntitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
