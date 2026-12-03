import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListWorkforcesResponseSchema,
  ListWorkforcesSortByOptionsSchema,
  SortOrderSchema,
  WorkforceNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListWorkforcesRouter = t.router({
  postXAmzTargetSageMakerListWorkforces: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SortBy: z
          .intersection(
            ListWorkforcesSortByOptionsSchema,
            z
              .any()
              .meta({ description: 'Sort workforces using the workforce name or creation date.' }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z.any().meta({ description: 'Sort workforces in ascending or descending order.' }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            WorkforceNameSchema,
            z
              .any()
              .meta({
                description:
                  'A filter you can use to search for workforces using part of the workforce name.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListWorkforcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
