import { os } from '@orpc/server'
import { type } from 'arktype'
import { CustomFieldSchema, PosStringOrNumberSchema, TrelloIDSchema } from '../components'

export const postCustomFields = os
  .route({
    method: 'POST',
    path: '/customFields',
    summary: 'Create a new Custom Field on a Board',
    description: 'Create a new Custom Field on a board.',
    successDescription: 'Success',
  })
  .input(
    type({
      idModel: TrelloIDSchema.describe(
        'The ID of the model for which the Custom Field is being defined. This should always be the ID of a board.',
      ),
      modelType: type("'board'").describe(
        'The type of model that the Custom Field is being defined on. This should always be `board`.',
      ),
      name: type('string').describe('The name of the Custom Field'),
      type: type("'checkbox' | 'list' | 'number' | 'text' | 'date'").describe(
        'The type of Custom Field to create.',
      ),
      'options?': type('string').describe('If the type is `checkbox` '),
      pos: PosStringOrNumberSchema.describe(''),
      'display_cardFront?': type('boolean').describe(
        'Whether this Custom Field should be shown on the front of Cards',
      ),
    }),
  )
  .output(CustomFieldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomFieldsId = os
  .route({
    method: 'GET',
    path: '/customFields/{id}',
    summary: 'Get a Custom Field',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .output(CustomFieldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomFieldsId = os
  .route({
    method: 'PUT',
    path: '/customFields/{id}',
    summary: 'Update a Custom Field definition',
    description: 'Update a Custom Field definition.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: TrelloIDSchema,
      'name?': type('string').describe('The name of the Custom Field'),
      'pos?': PosStringOrNumberSchema,
      'display/cardFront?': type('boolean').describe(
        'Whether to display this custom field on the front of cards',
      ),
    }),
  )
  .output(CustomFieldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomFieldsId = os
  .route({
    method: 'DELETE',
    path: '/customFields/{id}',
    summary: 'Delete a Custom Field definition',
    description: 'Delete a Custom Field from a board.',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomFieldsIdOptions = os
  .route({
    method: 'GET',
    path: '/customFields/{id}/options',
    summary: 'Get Options of Custom Field drop down',
    description: 'Get the options of a drop down Custom Field',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomFieldsIdOptions = os
  .route({
    method: 'POST',
    path: '/customFields/{id}/options',
    summary: 'Add Option to Custom Field dropdown',
    description: 'Add an option to a dropdown Custom Field',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomFieldsIdOptionsIdCustomFieldOption = os
  .route({
    method: 'GET',
    path: '/customFields/{id}/options/{idCustomFieldOption}',
    summary: 'Get Option of Custom Field dropdown',
    description: 'Retrieve a specific, existing Option on a given dropdown-type Custom Field',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomFieldsIdOptionsIdCustomFieldOption = os
  .route({
    method: 'DELETE',
    path: '/customFields/{id}/options/{idCustomFieldOption}',
    summary: 'Delete Option of Custom Field dropdown',
    description: 'Delete an option from a Custom Field dropdown.',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
