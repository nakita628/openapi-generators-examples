import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListProjectsOutputSchema,
  ProjectSortByTypeSchema,
  SortOrderTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ListProjectsRouter = t.router({
  postXAmzTargetCodeBuild20161006ListProjects: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        sortBy: z
          .intersection(
            ProjectSortByTypeSchema,
            z
              .any()
              .meta({
                description:
                  "<p>The criterion to be used to list build project names. Valid values include:</p> <ul> <li> <p> <code>CREATED_TIME</code>: List based on when each build project was created.</p> </li> <li> <p> <code>LAST_MODIFIED_TIME</code>: List based on when information about each build project was last changed.</p> </li> <li> <p> <code>NAME</code>: List based on each build project's name.</p> </li> </ul> <p>Use <code>sortOrder</code> to specify in what order to list the build project names based on the preceding criteria.</p>",
              }),
          )
          .exactOptional(),
        sortOrder: z
          .intersection(
            SortOrderTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The order in which to list build projects. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List in ascending order.</p> </li> <li> <p> <code>DESCENDING</code>: List in descending order.</p> </li> </ul> <p>Use <code>sortBy</code> to specify the criterion to be used to list build project names.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListProjectsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
