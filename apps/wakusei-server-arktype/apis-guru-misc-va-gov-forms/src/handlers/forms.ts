import { os } from '@orpc/server'
import { type } from 'arktype'
import { FormShowSchema, FormsIndexSchema } from '../components'

export const getForms = os
  .route({
    method: 'GET',
    path: '/forms',
    tags: ['Forms'],
    summary: 'Returns all VA Forms and their last revision date',
    description:
      'Returns an index of all available VA forms. Optionally, pass a query parameter to filter forms by form number or title.',
    successDescription: 'VA Forms index response',
  })
  .input(type({ 'query?': type('string') }))
  .output(type({ data: type(FormsIndexSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormsFormName = os
  .route({
    method: 'GET',
    path: '/forms/{form_name}',
    tags: ['Forms'],
    summary: 'Find form by form name',
    description: 'Returns a single form and the full revision history',
    successDescription: 'VA Form Show response',
  })
  .input(type({ form_name: type('string') }))
  .output(type({ data: FormShowSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
