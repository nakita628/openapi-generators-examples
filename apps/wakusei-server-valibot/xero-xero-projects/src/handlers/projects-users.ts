import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', examples: [1] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500, examples: [100] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '50',
          ),
          v.metadata({ examples: [100], default: 50 }),
        ),
      ),
    }),
  )
  .output(ProjectUsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
