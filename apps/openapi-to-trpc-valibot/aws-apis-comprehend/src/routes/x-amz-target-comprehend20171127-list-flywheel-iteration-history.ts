import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ComprehendFlywheelArnSchema,
  FlywheelIterationFilterSchema,
  ListFlywheelIterationHistoryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListFlywheelIterationHistoryRouter = t.router({
  postXAmzTargetComprehend20171127ListFlywheelIterationHistory: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        FlywheelArn: v.intersect([
          ComprehendFlywheelArnSchema,
          v.pipe(v.any(), v.description('The ARN of the flywheel.')),
        ]),
        Filter: v.optional(
          v.intersect([
            FlywheelIterationFilterSchema,
            v.pipe(
              v.any(),
              v.description('Filter the flywheel iteration history based on creation time.'),
            ),
          ]),
        ),
      }),
    )
    .output(ListFlywheelIterationHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
