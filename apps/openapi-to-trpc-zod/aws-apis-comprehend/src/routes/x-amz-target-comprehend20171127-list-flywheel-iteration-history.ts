import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ComprehendFlywheelArnSchema,
  FlywheelIterationFilterSchema,
  ListFlywheelIterationHistoryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListFlywheelIterationHistoryRouter = t.router({
  postXAmzTargetComprehend20171127ListFlywheelIterationHistory: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FlywheelArn: z.intersection(
          ComprehendFlywheelArnSchema,
          z.any().meta({ description: 'The ARN of the flywheel.' }),
        ),
        Filter: z
          .intersection(
            FlywheelIterationFilterSchema,
            z
              .any()
              .meta({
                description: 'Filter the flywheel iteration history based on creation time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListFlywheelIterationHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
