import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { FormShowSchema, FormsIndexSchema } from './components'

export const contract = {
  getForms: oc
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
    .output(type({ data: type(FormsIndexSchema).array() })),
  getFormsFormName: oc
    .route({
      method: 'GET',
      path: '/forms/{form_name}',
      tags: ['Forms'],
      summary: 'Find form by form name',
      description: 'Returns a single form and the full revision history',
      successDescription: 'VA Form Show response',
    })
    .input(type({ form_name: type('string') }))
    .output(type({ data: FormShowSchema })),
}
