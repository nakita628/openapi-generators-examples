import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ expand: z.string().exactOptional() }))
  .output(
    z.object({
      categories: z.array(CategorySchema),
      total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
  .input(z.object({ expand: z.string().exactOptional() }))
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
    z.object({
      id_keyword: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      expand: z.string().exactOptional(),
    }),
  )
  .output(KeywordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
