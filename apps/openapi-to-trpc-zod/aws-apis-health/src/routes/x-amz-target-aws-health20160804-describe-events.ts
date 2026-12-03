import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeEventsResponseSchema, EventFilterSchema, LocaleSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeEventsRouter = t.router({
  postXAmzTargetAWSHealth20160804DescribeEvents: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filter: z
          .intersection(
            EventFilterSchema,
            z.any().meta({ description: 'Values to narrow the results returned.' }),
          )
          .exactOptional(),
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
    .output(DescribeEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
