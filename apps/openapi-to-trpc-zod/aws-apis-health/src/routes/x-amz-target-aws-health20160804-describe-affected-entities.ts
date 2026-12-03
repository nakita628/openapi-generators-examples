import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeAffectedEntitiesResponseSchema,
  EntityFilterSchema,
  LocaleSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeAffectedEntitiesRouter = t.router({
  postXAmzTargetAWSHealth20160804DescribeAffectedEntities: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filter: z.intersection(
          EntityFilterSchema,
          z
            .any()
            .meta({
              description:
                'Values to narrow the results returned. At least one event ARN is required.',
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
    .output(DescribeAffectedEntitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
