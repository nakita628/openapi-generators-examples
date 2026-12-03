import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FlywheelFilterSchema, ListFlywheelsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListFlywheelsRouter = t.router({
  postXAmzTargetComprehend20171127ListFlywheels: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filter: v.intersect([
            FlywheelFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters the flywheels that are returned. You can filter flywheels on their status, or the date and time that they were submitted. You can only set one filter at a time. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListFlywheelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
