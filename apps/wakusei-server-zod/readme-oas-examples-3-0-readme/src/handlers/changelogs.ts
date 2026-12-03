import { os } from '@orpc/server'
import * as z from 'zod'
import { ChangelogSchema } from '../components'

export const getChangelogs = os
  .route({
    method: 'GET',
    path: '/changelogs',
    tags: ['Changelog'],
    summary: 'Get changelogs',
    description: 'Returns a list of changelogs.',
    successDescription: 'The list of changelogs.',
  })
  .input(
    z.object({
      perPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChangelogs = os
  .route({
    method: 'POST',
    path: '/changelogs',
    tags: ['Changelog'],
    summary: 'Create changelog',
    description: 'Create a new changelog entry.',
    successStatus: 201,
    successDescription: 'The changelog was successfully created.',
  })
  .input(ChangelogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChangelogsSlug = os
  .route({
    method: 'GET',
    path: '/changelogs/{slug}',
    tags: ['Changelog'],
    summary: 'Get changelog',
    description: 'Returns the changelog with this slug.',
    successDescription: 'The changelog exists and has been returned.',
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChangelogsSlug = os
  .route({
    method: 'PUT',
    path: '/changelogs/{slug}',
    tags: ['Changelog'],
    summary: 'Update changelog',
    description: 'Update a changelog with this slug.',
    successDescription: 'The changelog was successfully updated.',
  })
  .input(
    z.object({
      slug: z.string(),
      title: z.string().meta({ description: 'Title of the changelog.' }),
      type: z
        .enum(['', 'added', 'fixed', 'improved', 'deprecated', 'removed'])
        .default('')
        .exactOptional(),
      body: z.string().meta({ description: 'Body content of the changelog.' }),
      hidden: z
        .boolean()
        .default(true)
        .meta({ description: 'Visibility of the changelog.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChangelogsSlug = os
  .route({
    method: 'DELETE',
    path: '/changelogs/{slug}',
    tags: ['Changelog'],
    summary: 'Delete changelog',
    description: 'Delete the changelog with this slug.',
    successStatus: 204,
    successDescription: 'The changelog was successfully updated.',
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
