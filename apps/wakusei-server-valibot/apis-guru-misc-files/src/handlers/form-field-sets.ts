import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(FormFieldSetEntitySchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      form_fields: v.optional(
        v.array(
          v.partial(
            v.object({
              default_option: v.pipe(
                v.string(),
                v.description('Default option to be preselected in the dropdown or radio.'),
              ),
              field_type: v.pipe(
                v.string(),
                v.description('Type of field: text, text_area, dropdown, or radio'),
              ),
              help_text: v.pipe(v.string(), v.description('Help text of field')),
              id: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('Id of existing Form Field'),
              ),
              label: v.pipe(v.string(), v.description('Label of Field')),
              options_for_select: v.pipe(
                v.string(),
                v.description('List of options for dropdown or radio'),
              ),
              required: v.pipe(
                v.boolean(),
                v.description('Is this a required field? (default true)'),
              ),
            }),
          ),
        ),
      ),
      skip_company: v.optional(v.pipe(v.boolean(), v.description('Skip validating company'))),
      skip_email: v.optional(v.pipe(v.boolean(), v.description('Skip validating form email'))),
      skip_name: v.optional(v.pipe(v.boolean(), v.description('Skip validating form name'))),
      title: v.optional(v.pipe(v.string(), v.description('Title to be displayed'))),
    }),
  )
  .output(FormFieldSetEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
