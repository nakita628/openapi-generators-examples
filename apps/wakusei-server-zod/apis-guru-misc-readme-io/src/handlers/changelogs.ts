import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ slug: z.string() }))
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
    z.object({
      slug: z.string(),
      body: z.string().meta({ description: 'Body content of the changelog' }),
      hidden: z
        .boolean()
        .default(true)
        .meta({ description: 'Visibility of the changelog' })
        .exactOptional(),
      title: z.string().meta({ description: 'Title of the changelog' }),
      type: z
        .enum(['', 'added', 'fixed', 'improved', 'deprecated', 'removed'])
        .default('')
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
    description: 'Delete the changelog with this slug',
    successStatus: 204,
    successDescription: 'The changelog has successfully been updated',
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
