import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GetItemSchemaSchema,
  GetListSchemaSchema,
  LogRestApiGetListSchema,
  LogRestApiGetSchema,
  LogRestApiPostSchema,
} from '../components'

export const getLog = os
  .route({
    method: 'GET',
    path: '/log/',
    tags: ['LogRestApi'],
    description: 'Get a list of models',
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
      'result?': type(LogRestApiGetListSchema)
        .array()
        .describe('The result from the get list query'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLog = os
  .route({
    method: 'POST',
    path: '/log/',
    tags: ['LogRestApi'],
    successStatus: 201,
    successDescription: 'Item inserted',
  })
  .input(LogRestApiPostSchema)
  .output(type({ 'id?': 'string', 'result?': LogRestApiPostSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogPk = os
  .route({
    method: 'GET',
    path: '/log/{pk}',
    tags: ['LogRestApi'],
    description: 'Get an item model',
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
      'result?': LogRestApiGetSchema,
      'show_columns?': type('string[]').describe('A list of columns'),
      'show_title?': type('string').describe('A title to render. Will be translated by babel'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
