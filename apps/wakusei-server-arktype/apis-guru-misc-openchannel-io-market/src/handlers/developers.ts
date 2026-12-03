import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDevelopers = os
  .route({
    method: 'GET',
    path: '/developers',
    tags: ['developers : Find and modify developers'],
    summary: 'Returns a paginated list of developers',
    description:
      '- Results are paginated and the default is value is 100 if no limit is provided\n',
  })
  .input(
    type({
      'query?': type('string'),
      'sort?': type('string'),
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevelopersDeveloperId = os
  .route({
    method: 'GET',
    path: '/developers/{developerId}',
    tags: ['developers : Find and modify developers'],
    summary: 'Returns a single developer',
  })
  .input(type({ developerId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevelopersDeveloperId = os
  .route({
    method: 'POST',
    path: '/developers/{developerId}',
    tags: ['developers : Find and modify developers'],
    summary: "Updates the developer record or adds the developer if it doesn't exist",
    successStatus: 201,
  })
  .input(
    type({
      developerId: type('string'),
      'type?': type('string'),
      'email?': type('string'),
      'username?': type('string'),
      'name?': type('string'),
      'customData?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDevelopersDeveloperId = os
  .route({
    method: 'DELETE',
    path: '/developers/{developerId}',
    tags: ['developers : Find and modify developers'],
    summary: 'Removes a single developer',
    successStatus: 204,
  })
  .input(type({ developerId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDevelopersDeveloperId = os
  .route({
    method: 'PATCH',
    path: '/developers/{developerId}',
    tags: ['developers : Find and modify developers'],
    summary: 'Updates the developer fields',
  })
  .input(
    type({
      developerId: type('string'),
      'type?': type('string'),
      'email?': type('string'),
      'username?': type('string'),
      'name?': type('string'),
      'customData?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
