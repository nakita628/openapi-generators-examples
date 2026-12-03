import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EnrollmentFiltersSchema,
  GetEnrollmentStatusesForOrganizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganizationRouter = t.router(
  {
    postXAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganization: t.procedure
      .input(
        v.partial(
          v.object({
            maxResults: v.string(),
            nextToken: v.string(),
            filters: v.intersect([
              EnrollmentFiltersSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An array of objects to specify a filter that returns a more specific list of account enrollment statuses.',
                ),
              ),
            ]),
          }),
        ),
      )
      .output(GetEnrollmentStatusesForOrganizationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
