import { os } from '@orpc/server'
import * as z from 'zod'
import { CategorySchema } from '../components'

export const getCategories = os
  .route({
    method: 'GET',
    path: '/categories',
    tags: ['Categories'],
    summary: 'Get all categories',
    description: 'Returns all the categories for a specified version.',
    successDescription: 'The list of categories.',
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

export const postCategories = os
  .route({
    method: 'POST',
    path: '/categories',
    tags: ['Categories'],
    summary: 'Create category',
    description: 'Create a new category inside of this project.',
    successStatus: 201,
    successDescription: 'The category has successfully been created.',
  })
  .input(z.intersection(CategorySchema, z.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesSlug = os
  .route({
    method: 'GET',
    path: '/categories/{slug}',
    tags: ['Categories'],
    summary: 'Get category',
    description: 'Returns the category with this slug.',
    successDescription: 'The category exists and has been returned.',
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCategoriesSlug = os
  .route({
    method: 'PUT',
    path: '/categories/{slug}',
    tags: ['Categories'],
    summary: 'Update category',
    description: 'Change the properties of a category.',
    successDescription: 'The category was successfully updated.',
  })
  .input(
    z.object({
      slug: z.string(),
      title: z
        .string()
        .meta({
          description: 'A short title for the category. This is what will show in the sidebar.',
        })
        .exactOptional(),
      type: z
        .enum(['reference', 'guide'])
        .default('guide')
        .meta({
          description:
            'A category can be part of your reference or guide documentation, which is determined by this field.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCategoriesSlug = os
  .route({
    method: 'DELETE',
    path: '/categories/{slug}',
    tags: ['Categories'],
    summary: 'Delete category',
    description:
      'Delete the category with this slug.\n>⚠️Heads Up!\n> This will also delete all of the docs within this category.',
    successStatus: 204,
    successDescription: 'The category was deleted.',
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesSlugDocs = os
  .route({
    method: 'GET',
    path: '/categories/{slug}/docs',
    tags: ['Categories'],
    summary: 'Get docs for category',
    description: 'Returns the docs and children docs within this category.',
    successDescription: 'The category exists and all of the docs have been returned.',
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
