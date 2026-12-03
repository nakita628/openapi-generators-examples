import { os } from '@orpc/server'
import * as z from 'zod'
import { ProjectUsersSchema } from '../components'

export const getProjectsUsers = os
  .route({
    method: 'GET',
    path: '/ProjectsUsers',
    tags: ['Project'],
    summary: 'Retrieves a list of all project users',
    description: 'Allows you to retrieve the users on a projects.',
    successDescription: 'OK/success, returns a list of project users',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .meta({ examples: [1] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(50)
        .meta({ examples: [100] })
        .exactOptional(),
    }),
  )
  .output(ProjectUsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
