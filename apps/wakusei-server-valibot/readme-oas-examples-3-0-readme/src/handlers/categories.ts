import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.intersect([CategorySchema, v.any()]))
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
  .input(v.object({ slug: v.string() }))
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
    v.object({
      slug: v.string(),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description('A short title for the category. This is what will show in the sidebar.'),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.optional(v.picklist(['reference', 'guide']), 'guide'),
          v.description(
            'A category can be part of your reference or guide documentation, which is determined by this field.',
          ),
        ),
      ),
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
  .input(v.object({ slug: v.string() }))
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
  .input(v.object({ slug: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
