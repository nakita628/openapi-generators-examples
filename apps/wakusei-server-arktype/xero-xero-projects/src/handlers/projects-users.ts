import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
    }),
  )
  .output(ProjectUsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
