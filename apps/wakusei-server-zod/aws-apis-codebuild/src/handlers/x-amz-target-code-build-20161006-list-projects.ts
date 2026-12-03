import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListProjectsOutputSchema,
  ProjectSortByTypeSchema,
  SortOrderTypeSchema,
} from '../components'

export const postXAmzTargetCodeBuild20161006ListProjects = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.ListProjects',
    description:
      'Gets a list of build project names, with each build project name representing a single build project.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
