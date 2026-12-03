import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      perPage: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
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
  .input(v.object({ slug: v.string() }))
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
    v.object({
      slug: v.string(),
      body: v.pipe(v.string(), v.description('Body content of the changelog')),
      hidden: v.optional(
        v.pipe(v.optional(v.boolean(), true), v.description('Visibility of the changelog')),
      ),
      title: v.pipe(v.string(), v.description('Title of the changelog')),
      type: v.optional(
        v.optional(v.picklist(['', 'added', 'fixed', 'improved', 'deprecated', 'removed']), ''),
      ),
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
  .input(v.object({ slug: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
