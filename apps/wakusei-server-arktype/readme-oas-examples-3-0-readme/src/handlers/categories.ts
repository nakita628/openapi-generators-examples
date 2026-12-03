import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type(CategorySchema).and('unknown'))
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
  .input(type({ slug: type('string') }))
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
    type({
      slug: type('string'),
      'title?': type('string').describe(
        'A short title for the category. This is what will show in the sidebar.',
      ),
      'type?': type("'reference' | 'guide'").describe(
        'A category can be part of your reference or guide documentation, which is determined by this field.',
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
  .input(type({ slug: type('string') }))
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
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
