import { os } from '@orpc/server'
import * as v from 'valibot'
import { CategorySchema, KeywordSchema } from '../components'

export const getCategories = os
  .route({
    method: 'GET',
    path: '/categories',
    tags: ['Banks'],
    summary: 'Get all categories',
    description: 'Ressource to get all existing categories<br><br>',
    successDescription: 'categories',
  })
  .input(v.object({ expand: v.optional(v.string()) }))
  .output(
    v.object({
      categories: v.array(CategorySchema),
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCategoriesKeywords = os
  .route({
    method: 'POST',
    path: '/categories/keywords',
    tags: ['Banks'],
    summary: 'Add a new keyword associated with a category in the database.',
    description:
      'If the keyword already exists the keyword is not added. Used for the categorization of transactions.<br><br>Form params: - id_category (integer): a reference towards the category associated with the keyword - keyword (string): the searched keyword - income (bool): 1 if the associated category represents an income else 0 - priority (integer): sets the priority for the keyword, used when categorizing<br><br>',
    successDescription: 'Successful POST on Keyword resource',
  })
  .input(v.object({ expand: v.optional(v.string()) }))
  .output(KeywordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCategoriesKeywordsIdKeyword = os
  .route({
    method: 'DELETE',
    path: '/categories/keywords/{id_keyword}',
    tags: ['Banks'],
    summary: 'Delete a particular key-value pair on a transaction.',
    successDescription: 'Successful DELETE on Keyword resource',
  })
  .input(
    v.object({
      id_keyword: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(KeywordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
