import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(FormFieldSetEntitySchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      form_fields: z
        .array(
          z.object({
            default_option: z
              .string()
              .meta({ description: 'Default option to be preselected in the dropdown or radio.' })
              .exactOptional(),
            field_type: z
              .string()
              .meta({ description: 'Type of field: text, text_area, dropdown, or radio' })
              .exactOptional(),
            help_text: z.string().meta({ description: 'Help text of field' }).exactOptional(),
            id: z.int32().meta({ description: 'Id of existing Form Field' }).exactOptional(),
            label: z.string().meta({ description: 'Label of Field' }).exactOptional(),
            options_for_select: z
              .string()
              .meta({ description: 'List of options for dropdown or radio' })
              .exactOptional(),
            required: z
              .boolean()
              .meta({ description: 'Is this a required field? (default true)' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      skip_company: z.boolean().meta({ description: 'Skip validating company' }).exactOptional(),
      skip_email: z.boolean().meta({ description: 'Skip validating form email' }).exactOptional(),
      skip_name: z.boolean().meta({ description: 'Skip validating form name' }).exactOptional(),
      title: z.string().meta({ description: 'Title to be displayed' }).exactOptional(),
    }),
  )
  .output(FormFieldSetEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
