import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CustomFieldRequestSchema,
  CustomFieldResponseSchema,
  EmptyResponseSchema,
  EnumOptionInsertRequestSchema,
  EnumOptionRequestSchema,
  EnumOptionSchema,
} from '../components'

export const postCustomFields = os
  .route({
    method: 'POST',
    path: '/custom_fields',
    tags: ['Custom fields'],
    summary: 'Create a custom field',
    description:
      'Creates a new custom field in a workspace. Every custom field is required\nto be created in a specific workspace, and this workspace cannot be\nchanged once set.\n\nA custom field’s name must be unique within a workspace and not conflict\nwith names of existing task properties such as `Due Date` or `Assignee`.\nA custom field’s type must be one of `text`, `enum`, `multi_enum`, `number`,\n`date`, or `people`.\n\nReturns the full record of the newly created custom field.',
    successStatus: 201,
    successDescription: 'Custom field successfully created.',
  })
  .input(
    type({
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
      'data?': CustomFieldRequestSchema,
    }),
  )
  .output(type({ 'data?': CustomFieldResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomFieldsCustomFieldGid = os
  .route({
    method: 'GET',
    path: '/custom_fields/{custom_field_gid}',
    tags: ['Custom fields'],
    summary: 'Get a custom field',
    description:
      'Get the complete definition of a custom field’s metadata.\n\nSince custom fields can be defined for one of a number of types, and\nthese types have different data and behaviors, there are fields that are\nrelevant to a particular type. For instance, as noted above, enum_options\nis only relevant for the enum type and defines the set of choices that\nthe enum could represent. The examples below show some of these\ntype-specific custom field definitions.',
    successDescription:
      'Successfully retrieved the complete definition of a custom field’s metadata.',
  })
  .input(
    type({
      custom_field_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ 'data?': CustomFieldResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomFieldsCustomFieldGid = os
  .route({
    method: 'PUT',
    path: '/custom_fields/{custom_field_gid}',
    tags: ['Custom fields'],
    summary: 'Update a custom field',
    description:
      'A specific, existing custom field can be updated by making a PUT request on the URL for that custom field. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged\nWhen using this method, it is best to specify only those fields you wish to change, or else you may overwrite changes made by another user since you last retrieved the custom field.\nA custom field’s `type` cannot be updated.\nAn enum custom field’s `enum_options` cannot be updated with this endpoint. Instead see “Work With Enum Options” for information on how to update `enum_options`.\nLocked custom fields can only be updated by the user who locked the field.\nReturns the complete updated custom field record.',
    successDescription: 'The custom field was successfully updated.',
  })
  .input(
    type({
      custom_field_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'data?': CustomFieldRequestSchema,
    }),
  )
  .output(type({ 'data?': CustomFieldResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomFieldsCustomFieldGid = os
  .route({
    method: 'DELETE',
    path: '/custom_fields/{custom_field_gid}',
    tags: ['Custom fields'],
    summary: 'Delete a custom field',
    description:
      'A specific, existing custom field can be deleted by making a DELETE request on the URL for that custom field.\nLocked custom fields can only be deleted by the user who locked the field.\nReturns an empty data record.',
    successDescription: 'The custom field was successfully deleted.',
  })
  .input(
    type({
      custom_field_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ 'data?': EmptyResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomFieldsCustomFieldGidEnumOptions = os
  .route({
    method: 'POST',
    path: '/custom_fields/{custom_field_gid}/enum_options',
    tags: ['Custom fields'],
    summary: 'Create an enum option',
    description:
      'Creates an enum option and adds it to this custom field’s list of enum options. A custom field can have at most 500 enum options (including disabled options). By default new enum options are inserted at the end of a custom field’s list.\nLocked custom fields can only have enum options added by the user who locked the field.\nReturns the full record of the newly created enum option.',
    successStatus: 201,
    successDescription: 'Custom field enum option successfully created.',
  })
  .input(
    type({
      custom_field_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
      'data?': EnumOptionRequestSchema,
    }),
  )
  .output(type({ 'data?': EnumOptionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomFieldsCustomFieldGidEnumOptionsInsert = os
  .route({
    method: 'POST',
    path: '/custom_fields/{custom_field_gid}/enum_options/insert',
    tags: ['Custom fields'],
    summary: "Reorder a custom field's enum",
    description:
      'Moves a particular enum option to be either before or after another specified enum option in the custom field.\nLocked custom fields can only be reordered by the user who locked the field.',
    successDescription: 'Custom field enum option successfully reordered.',
  })
  .input(
    type({
      custom_field_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'data?': EnumOptionInsertRequestSchema,
    }),
  )
  .output(type({ 'data?': EnumOptionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
