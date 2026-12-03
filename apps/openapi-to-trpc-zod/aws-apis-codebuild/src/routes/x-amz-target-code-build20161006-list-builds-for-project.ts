import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListBuildsForProjectOutputSchema,
  NonEmptyStringSchema,
  SortOrderTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ListBuildsForProjectRouter = t.router({
  postXAmzTargetCodeBuild20161006ListBuildsForProject: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        projectName: z.intersection(
          NonEmptyStringSchema,
          z.any().meta({ description: 'The name of the CodeBuild project.' }),
        ),
        sortOrder: z
          .intersection(
            SortOrderTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The order to sort the results in. The results are sorted by build number, not the build identifier. If this is not specified, the results are sorted in descending order.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the build identifiers in ascending order, by build number.</p> </li> <li> <p> <code>DESCENDING</code>: List the build identifiers in descending order, by build number.</p> </li> </ul> <p>If the project has more than 100 builds, setting the sort order will result in an error. </p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListBuildsForProjectOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
