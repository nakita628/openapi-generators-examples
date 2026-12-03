import { os } from '@orpc/server'
import { type } from 'arktype'
import { FormFieldSetEntitySchema, PostFormFieldSetsSchema } from '../components'

export const getFormFieldSets = os
  .route({
    method: 'GET',
    path: '/form_field_sets',
    tags: ['form_field_sets'],
    summary: 'List Form Field Sets',
    description: 'List Form Field Sets',
    successDescription: 'A list of FormFieldSets objects.',
  })
  .input(
    type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(FormFieldSetEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFormFieldSets = os
  .route({
    method: 'POST',
    path: '/form_field_sets',
    tags: ['form_field_sets'],
    summary: 'Create Form Field Set',
    description: 'Create Form Field Set',
    successStatus: 201,
    successDescription: 'The FormFieldSets object.',
  })
  .input(PostFormFieldSetsSchema)
  .output(FormFieldSetEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormFieldSetsId = os
  .route({
    method: 'GET',
    path: '/form_field_sets/{id}',
    tags: ['form_field_sets'],
    summary: 'Show Form Field Set',
    description: 'Show Form Field Set',
    successDescription: 'The FormFieldSets object.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(FormFieldSetEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFormFieldSetsId = os
  .route({
    method: 'DELETE',
    path: '/form_field_sets/{id}',
    tags: ['form_field_sets'],
    summary: 'Delete Form Field Set',
    description: 'Delete Form Field Set',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFormFieldSetsId = os
  .route({
    method: 'PATCH',
    path: '/form_field_sets/{id}',
    tags: ['form_field_sets'],
    summary: 'Update Form Field Set',
    description: 'Update Form Field Set',
    successDescription: 'The FormFieldSets object.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'form_fields?': type(
        type({
          'default_option?': type('string').describe(
            'Default option to be preselected in the dropdown or radio.',
          ),
          'field_type?': type('string').describe(
            'Type of field: text, text_area, dropdown, or radio',
          ),
          'help_text?': type('string').describe('Help text of field'),
          'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'Id of existing Form Field',
          ),
          'label?': type('string').describe('Label of Field'),
          'options_for_select?': type('string').describe('List of options for dropdown or radio'),
          'required?': type('boolean').describe('Is this a required field? (default true)'),
        }),
      ).array(),
      'skip_company?': type('boolean').describe('Skip validating company'),
      'skip_email?': type('boolean').describe('Skip validating form email'),
      'skip_name?': type('boolean').describe('Skip validating form name'),
      'title?': type('string').describe('Title to be displayed'),
    }),
  )
  .output(FormFieldSetEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
