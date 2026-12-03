import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CssTemplateRestApiGetListSchema,
  CssTemplateRestApiGetSchema,
  CssTemplateRestApiPostSchema,
  CssTemplateRestApiPutSchema,
  GetDeleteIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
  RelatedResponseSchemaSchema,
} from '../components'

export const getCssTemplate = os
  .route({
    method: 'GET',
    path: '/css_template/',
    tags: ['CSS Templates'],
    description:
      'Get a list of CSS templates, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
    successDescription: 'Items from Model',
  })
  .input(type({ 'q?': GetListSchemaSchema }))
  .output(
    type({
      'count?': type('number').describe('The total record count on the backend'),
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'ids?': type('string[]').describe(
        "A list of item ids, useful when you don't know the column id",
      ),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'list_columns?': type('string[]').describe('A list of columns'),
      'list_title?': type('string').describe('A title to render. Will be translated by babel'),
      'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
      'result?': type(CssTemplateRestApiGetListSchema)
        .array()
        .describe('The result from the get list query'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCssTemplate = os
  .route({
    method: 'POST',
    path: '/css_template/',
    tags: ['CSS Templates'],
    description: 'Create a CSS template',
    successStatus: 201,
    successDescription: 'Item inserted',
  })
  .input(CssTemplateRestApiPostSchema)
  .output(type({ 'id?': 'string', 'result?': CssTemplateRestApiPostSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCssTemplate = os
  .route({
    method: 'DELETE',
    path: '/css_template/',
    tags: ['CSS Templates'],
    description: 'Deletes multiple css templates in a bulk operation.',
    successDescription: 'CSS templates bulk delete',
  })
  .input(type({ 'q?': GetDeleteIdsSchemaSchema }))
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCssTemplateInfo = os
  .route({
    method: 'GET',
    path: '/css_template/_info',
    tags: ['CSS Templates'],
    description: 'Get metadata information about this API resource',
    successDescription: 'Item from Model',
  })
  .input(type({ 'q?': GetInfoSchemaSchema }))
  .output(
    type({
      'add_columns?': type({}),
      'edit_columns?': type({}),
      'filters?': type({
        'column_name?': type(
          type({
            'name?': type('string').describe('The filter name. Will be translated by babel'),
            'operator?': type('string').describe('The filter operation key to use on list filters'),
          }),
        ).array(),
      }),
      'permissions?': type('string[]').describe('The user permissions for this API resource'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCssTemplateRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/css_template/related/{column_name}',
    tags: ['CSS Templates'],
    successDescription: 'Related column data',
  })
  .input(type({ column_name: type('string'), 'q?': GetRelatedSchemaSchema }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCssTemplatePk = os
  .route({
    method: 'GET',
    path: '/css_template/{pk}',
    tags: ['CSS Templates'],
    description: 'Get a CSS template',
    successDescription: 'Item from Model',
  })
  .input(
    type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': GetItemSchemaSchema,
    }),
  )
  .output(
    type({
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'id?': type('string').describe('The item id'),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'result?': CssTemplateRestApiGetSchema,
      'show_columns?': type('string[]').describe('A list of columns'),
      'show_title?': type('string').describe('A title to render. Will be translated by babel'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCssTemplatePk = os
  .route({
    method: 'PUT',
    path: '/css_template/{pk}',
    tags: ['CSS Templates'],
    description: 'Update a CSS template',
    successDescription: 'Item changed',
  })
  .input(
    type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'css?': type('string | null'),
      'template_name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
    }),
  )
  .output(type({ 'result?': CssTemplateRestApiPutSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCssTemplatePk = os
  .route({
    method: 'DELETE',
    path: '/css_template/{pk}',
    tags: ['CSS Templates'],
    description: 'Delete CSS template',
    successDescription: 'Item deleted',
  })
  .input(
    type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
