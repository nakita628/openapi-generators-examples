import { os } from '@orpc/server'
import * as z from 'zod'
import { FieldsSchema } from '../components'

export const getFields = os
  .route({
    method: 'GET',
    path: '/fields',
    tags: ['Fields'],
    summary: 'List All Fields',
    description: 'Returns a list of the fields available in the project.',
    successDescription: 'Successful request',
  })
  .output(z.object({ data: z.array(FieldsSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFieldsCollection = os
  .route({
    method: 'GET',
    path: '/fields/{collection}',
    tags: ['Fields'],
    summary: 'List Fields in Collection',
    description: 'Returns a list of the fields available in the given collection.',
    successDescription: 'Successful request',
  })
  .input(z.object({ collection: z.string() }))
  .output(z.object({ data: z.array(FieldsSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFieldsCollection = os
  .route({
    method: 'POST',
    path: '/fields/{collection}',
    tags: ['Fields'],
    summary: 'Create Field in Collection',
    description: 'Create a new field in a given collection.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      collection: z.string(),
      field: z
        .string()
        .meta({
          description: 'Unique name of the field. Field name is unique within the collection.',
          examples: ['id'],
        }),
      type: z
        .string()
        .meta({
          description: 'Directus specific data type. Used to cast values in the API.',
          examples: ['integer'],
        }),
      schema: z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the field.', examples: ['title'] })
            .exactOptional(),
          table: z
            .string()
            .meta({ description: 'The collection of the field.', examples: ['posts'] })
            .exactOptional(),
          type: z
            .string()
            .meta({ description: 'The type of the field.', examples: ['string'] })
            .exactOptional(),
          default_value: z
            .string()
            .nullable()
            .meta({ description: 'The default value of the field.', examples: [null] })
            .exactOptional(),
          max_length: z
            .int()
            .nullable()
            .meta({ description: 'The max length of the field.', examples: [null] })
            .exactOptional(),
          is_nullable: z
            .boolean()
            .meta({ description: 'If the field is nullable.', examples: [false] })
            .exactOptional(),
          is_primary_key: z
            .boolean()
            .meta({ description: 'If the field is primary key.', examples: [false] })
            .exactOptional(),
          has_auto_increment: z
            .boolean()
            .meta({ description: 'If the field has auto increment.', examples: [false] })
            .exactOptional(),
          foreign_key_column: z
            .string()
            .nullable()
            .meta({
              description: 'Related column from the foreign key constraint.',
              examples: [null],
            })
            .exactOptional(),
          foreign_key_table: z
            .string()
            .nullable()
            .meta({
              description: 'Related table from the foreign key constraint.',
              examples: [null],
            })
            .exactOptional(),
          comment: z
            .string()
            .nullable()
            .meta({ description: 'Comment as saved in the database.', examples: [null] })
            .exactOptional(),
          schema: z
            .string()
            .meta({ description: 'Database schema (pg only).', examples: ['public'] })
            .exactOptional(),
          foreign_key_schema: z
            .string()
            .nullable()
            .meta({
              description: 'Related schema from the foreign key constraint (pg only).',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ description: 'The schema info.' })
        .exactOptional(),
      meta: z
        .object({
          id: z
            .int()
            .meta({
              description: 'Unique identifier for the field in the `directus_fields` collection.',
              examples: [3],
            })
            .exactOptional(),
          collection: z
            .string()
            .meta({
              description: 'Unique name of the collection this field is in.',
              examples: ['posts'],
            })
            .exactOptional(),
          field: z
            .string()
            .meta({
              description: 'Unique name of the field. Field name is unique within the collection.',
              examples: ['title'],
            })
            .exactOptional(),
          special: z
            .array(z.string())
            .nullable()
            .meta({ description: 'Transformation flag for field', examples: [null] })
            .exactOptional(),
          'system-interface': z
            .string()
            .nullable()
            .meta({
              description:
                'What interface is used in the admin app to edit the value for this field.',
              examples: ['primary-key'],
            })
            .exactOptional(),
          options: z
            .object({})
            .nullable()
            .meta({
              description:
                "Options for the interface that's used. This format is based on the individual interface.",
              examples: [null],
            })
            .exactOptional(),
          display: z
            .string()
            .nullable()
            .meta({
              description:
                'What display is used in the admin app to display the value for this field.',
              examples: [null],
            })
            .exactOptional(),
          display_options: z
            .object({})
            .nullable()
            .meta({
              description:
                "Options for the display that's used. This format is based on the individual display.",
              examples: [null],
            })
            .exactOptional(),
          locked: z
            .boolean()
            .meta({
              description:
                'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
              examples: [true],
            })
            .exactOptional(),
          readonly: z
            .boolean()
            .meta({
              description: 'Prevents the user from editing the value in the field.',
              examples: [false],
            })
            .exactOptional(),
          hidden: z
            .boolean()
            .meta({ description: 'If this field should be hidden.', examples: [true] })
            .exactOptional(),
          sort: z
            .int()
            .nullable()
            .meta({
              description: 'Sort order of this field on the edit page of the admin app.',
              examples: [1],
            })
            .exactOptional(),
          width: z
            .enum(['half', 'half-left', 'half-right', 'full', 'fill'])
            .nullable()
            .meta({ description: 'Width of the field on the edit form.', examples: [null] })
            .exactOptional(),
          group: z
            .int()
            .nullable()
            .meta({ description: 'What field group this field is part of.', examples: [null] })
            .exactOptional(),
          translation: z
            .object({})
            .nullable()
            .meta({
              description:
                'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
              examples: [null],
            })
            .exactOptional(),
          note: z
            .string()
            .nullable()
            .meta({
              description:
                'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
              examples: [''],
            })
            .exactOptional(),
        })
        .nullable()
        .meta({ description: 'The meta info.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: FieldsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFieldsCollectionId = os
  .route({
    method: 'GET',
    path: '/fields/{collection}/{id}',
    tags: ['Fields'],
    summary: 'Retrieve a Field',
    description: 'Retrieves the details of a single field in a given collection.',
    successDescription: 'Successful request',
  })
  .input(z.object({ collection: z.string(), id: z.string() }))
  .output(z.object({ data: FieldsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFieldsCollectionId = os
  .route({
    method: 'DELETE',
    path: '/fields/{collection}/{id}',
    tags: ['Fields'],
    summary: 'Delete a Field',
    description: 'Delete an existing field.',
    successDescription: 'Successful request',
  })
  .input(z.object({ collection: z.string(), id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFieldsCollectionId = os
  .route({
    method: 'PATCH',
    path: '/fields/{collection}/{id}',
    tags: ['Fields'],
    summary: 'Update a Field',
    description: 'Update an existing field.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      collection: z.string(),
      id: z.string(),
      field: z
        .string()
        .meta({
          description: 'Unique name of the field. Field name is unique within the collection.',
          examples: ['id'],
        })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description: 'Directus specific data type. Used to cast values in the API.',
          examples: ['integer'],
        })
        .exactOptional(),
      schema: z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the field.', examples: ['title'] })
            .exactOptional(),
          table: z
            .string()
            .meta({ description: 'The collection of the field.', examples: ['posts'] })
            .exactOptional(),
          type: z
            .string()
            .meta({ description: 'The type of the field.', examples: ['string'] })
            .exactOptional(),
          default_value: z
            .string()
            .nullable()
            .meta({ description: 'The default value of the field.', examples: [null] })
            .exactOptional(),
          max_length: z
            .int()
            .nullable()
            .meta({ description: 'The max length of the field.', examples: [null] })
            .exactOptional(),
          is_nullable: z
            .boolean()
            .meta({ description: 'If the field is nullable.', examples: [false] })
            .exactOptional(),
          is_primary_key: z
            .boolean()
            .meta({ description: 'If the field is primary key.', examples: [false] })
            .exactOptional(),
          has_auto_increment: z
            .boolean()
            .meta({ description: 'If the field has auto increment.', examples: [false] })
            .exactOptional(),
          foreign_key_column: z
            .string()
            .nullable()
            .meta({
              description: 'Related column from the foreign key constraint.',
              examples: [null],
            })
            .exactOptional(),
          foreign_key_table: z
            .string()
            .nullable()
            .meta({
              description: 'Related table from the foreign key constraint.',
              examples: [null],
            })
            .exactOptional(),
          comment: z
            .string()
            .nullable()
            .meta({ description: 'Comment as saved in the database.', examples: [null] })
            .exactOptional(),
          schema: z
            .string()
            .meta({ description: 'Database schema (pg only).', examples: ['public'] })
            .exactOptional(),
          foreign_key_schema: z
            .string()
            .nullable()
            .meta({
              description: 'Related schema from the foreign key constraint (pg only).',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ description: 'The schema info.' })
        .exactOptional(),
      meta: z
        .object({
          id: z
            .int()
            .meta({
              description: 'Unique identifier for the field in the `directus_fields` collection.',
              examples: [3],
            })
            .exactOptional(),
          collection: z
            .string()
            .meta({
              description: 'Unique name of the collection this field is in.',
              examples: ['posts'],
            })
            .exactOptional(),
          field: z
            .string()
            .meta({
              description: 'Unique name of the field. Field name is unique within the collection.',
              examples: ['title'],
            })
            .exactOptional(),
          special: z
            .array(z.string())
            .nullable()
            .meta({ description: 'Transformation flag for field', examples: [null] })
            .exactOptional(),
          'system-interface': z
            .string()
            .nullable()
            .meta({
              description:
                'What interface is used in the admin app to edit the value for this field.',
              examples: ['primary-key'],
            })
            .exactOptional(),
          options: z
            .object({})
            .nullable()
            .meta({
              description:
                "Options for the interface that's used. This format is based on the individual interface.",
              examples: [null],
            })
            .exactOptional(),
          display: z
            .string()
            .nullable()
            .meta({
              description:
                'What display is used in the admin app to display the value for this field.',
              examples: [null],
            })
            .exactOptional(),
          display_options: z
            .object({})
            .nullable()
            .meta({
              description:
                "Options for the display that's used. This format is based on the individual display.",
              examples: [null],
            })
            .exactOptional(),
          locked: z
            .boolean()
            .meta({
              description:
                'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
              examples: [true],
            })
            .exactOptional(),
          readonly: z
            .boolean()
            .meta({
              description: 'Prevents the user from editing the value in the field.',
              examples: [false],
            })
            .exactOptional(),
          hidden: z
            .boolean()
            .meta({ description: 'If this field should be hidden.', examples: [true] })
            .exactOptional(),
          sort: z
            .int()
            .nullable()
            .meta({
              description: 'Sort order of this field on the edit page of the admin app.',
              examples: [1],
            })
            .exactOptional(),
          width: z
            .enum(['half', 'half-left', 'half-right', 'full', 'fill'])
            .nullable()
            .meta({ description: 'Width of the field on the edit form.', examples: [null] })
            .exactOptional(),
          group: z
            .int()
            .nullable()
            .meta({ description: 'What field group this field is part of.', examples: [null] })
            .exactOptional(),
          translation: z
            .object({})
            .nullable()
            .meta({
              description:
                'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
              examples: [null],
            })
            .exactOptional(),
          note: z
            .string()
            .nullable()
            .meta({
              description:
                'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
              examples: [''],
            })
            .exactOptional(),
        })
        .nullable()
        .meta({ description: 'The meta info.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: FieldsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
