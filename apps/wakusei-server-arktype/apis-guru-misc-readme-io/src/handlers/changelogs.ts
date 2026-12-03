import { os } from '@orpc/server'
import { type } from 'arktype'
import { ChangelogSchema } from '../components'

export const getChangelogs = os
  .route({
    method: 'GET',
    path: '/changelogs',
    tags: ['Changelog'],
    summary: 'Get changelogs',
    description: 'Returns a list of changelogs associated with the project API key',
  })
  .input(
    type({
      'perPage?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChangelogs = os
  .route({
    method: 'POST',
    path: '/changelogs',
    tags: ['Changelog'],
    summary: 'Create changelog',
    description: 'Create a new changelog inside of this project',
    successStatus: 201,
    successDescription: 'The changelog has successfully been created',
  })
  .input(ChangelogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChangelogsSlug = os
  .route({
    method: 'GET',
    path: '/changelogs/{slug}',
    tags: ['Changelog'],
    summary: 'Get changelog',
    description: 'Returns the changelog with this slug',
    successDescription: 'The changelog exists and has been returned',
  })
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChangelogsSlug = os
  .route({
    method: 'PUT',
    path: '/changelogs/{slug}',
    tags: ['Changelog'],
    summary: 'Update changelog',
    description: 'Update a changelog with this slug',
    successDescription: 'The changelog has successfully been updated',
  })
  .input(
    type({
      slug: type('string'),
      body: type('string').describe('Body content of the changelog'),
      'hidden?': type('boolean').describe('Visibility of the changelog'),
      title: type('string').describe('Title of the changelog'),
      'type?': type("'' | 'added' | 'fixed' | 'improved' | 'deprecated' | 'removed'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChangelogsSlug = os
  .route({
    method: 'DELETE',
    path: '/changelogs/{slug}',
    tags: ['Changelog'],
    summary: 'Delete changelog',
    description: 'Delete the changelog with this slug',
    successStatus: 204,
    successDescription: 'The changelog has successfully been updated',
  })
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
