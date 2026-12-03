import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EnrollmentFiltersSchema,
  GetEnrollmentStatusesForOrganizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganizationRouter = t.router(
  {
    postXAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganization: t.procedure
      .input(
        z.object({
          maxResults: z.string().exactOptional(),
          nextToken: z.string().exactOptional(),
          filters: z
            .intersection(
              EnrollmentFiltersSchema,
              z
                .any()
                .meta({
                  description:
                    'An array of objects to specify a filter that returns a more specific list of account enrollment statuses.',
                }),
            )
            .exactOptional(),
        }),
      )
      .output(GetEnrollmentStatusesForOrganizationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
