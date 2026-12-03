import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FlywheelFilterSchema, ListFlywheelsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListFlywheelsRouter = t.router({
  postXAmzTargetComprehend20171127ListFlywheels: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            FlywheelFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the flywheels that are returned. You can filter flywheels on their status, or the date and time that they were submitted. You can only set one filter at a time. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListFlywheelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
