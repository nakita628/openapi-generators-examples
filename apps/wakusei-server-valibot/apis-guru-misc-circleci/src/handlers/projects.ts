import { os } from '@orpc/server'
import { ProjectsSchema } from '../components'

export const getProjects = os
  .route({
    method: 'GET',
    path: '/projects',
    description:
      "List of all the projects you're following on CircleCI, with build information organized by branch.\n",
    successDescription: "List of all the projects you're following on CircleCI\n",
  })
  .output(ProjectsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
