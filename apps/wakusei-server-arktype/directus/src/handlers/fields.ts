import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type({ 'data?': type(FieldsSchema).array() }))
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
  .input(type({ collection: type('string') }))
  .output(type({ 'data?': type(FieldsSchema).array() }))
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
    type({
      collection: type('string'),
      field: type('string').describe(
        'Unique name of the field. Field name is unique within the collection.',
      ),
      type: type('string').describe('Directus specific data type. Used to cast values in the API.'),
      'schema?': type({
        'name?': type('string').describe('The name of the field.'),
        'table?': type('string').describe('The collection of the field.'),
        'type?': type('string').describe('The type of the field.'),
        'default_value?': type('string | null').describe('The default value of the field.'),
        'max_length?': type('number.integer | null').describe('The max length of the field.'),
        'is_nullable?': type('boolean').describe('If the field is nullable.'),
        'is_primary_key?': type('boolean').describe('If the field is primary key.'),
        'has_auto_increment?': type('boolean').describe('If the field has auto increment.'),
        'foreign_key_column?': type('string | null').describe(
          'Related column from the foreign key constraint.',
        ),
        'foreign_key_table?': type('string | null').describe(
          'Related table from the foreign key constraint.',
        ),
        'comment?': type('string | null').describe('Comment as saved in the database.'),
        'schema?': type('string').describe('Database schema (pg only).'),
        'foreign_key_schema?': type('string | null').describe(
          'Related schema from the foreign key constraint (pg only).',
        ),
      }).describe('The schema info.'),
      'meta?': type(
        type({
          'id?': type('number.integer').describe(
            'Unique identifier for the field in the `directus_fields` collection.',
          ),
          'collection?': type('string').describe('Unique name of the collection this field is in.'),
          'field?': type('string').describe(
            'Unique name of the field. Field name is unique within the collection.',
          ),
          'special?': type('string[] | null').describe('Transformation flag for field'),
          'system-interface?': type('string | null').describe(
            'What interface is used in the admin app to edit the value for this field.',
          ),
          'options?': type(type({}))
            .or('null')
            .describe(
              "Options for the interface that's used. This format is based on the individual interface.",
            ),
          'display?': type('string | null').describe(
            'What display is used in the admin app to display the value for this field.',
          ),
          'display_options?': type(type({}))
            .or('null')
            .describe(
              "Options for the display that's used. This format is based on the individual display.",
            ),
          'locked?': type('boolean').describe(
            'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
          ),
          'readonly?': type('boolean').describe(
            'Prevents the user from editing the value in the field.',
          ),
          'hidden?': type('boolean').describe('If this field should be hidden.'),
          'sort?': type('number.integer | null').describe(
            'Sort order of this field on the edit page of the admin app.',
          ),
          'width?': type("'half' | 'half-left' | 'half-right' | 'full' | 'fill' | null").describe(
            'Width of the field on the edit form.',
          ),
          'group?': type('number.integer | null').describe(
            'What field group this field is part of.',
          ),
          'translation?': type(type({}))
            .or('null')
            .describe(
              'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
            ),
          'note?': type('string | null').describe(
            'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
          ),
        }),
      )
        .or('null')
        .describe('The meta info.'),
    }),
  )
  .output(type({ 'data?': FieldsSchema }))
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
  .input(type({ collection: type('string'), id: type('string') }))
  .output(type({ 'data?': FieldsSchema }))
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
  .input(type({ collection: type('string'), id: type('string') }))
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
    type({
      collection: type('string'),
      id: type('string'),
      'field?': type('string').describe(
        'Unique name of the field. Field name is unique within the collection.',
      ),
      'type?': type('string').describe(
        'Directus specific data type. Used to cast values in the API.',
      ),
      'schema?': type({
        'name?': type('string').describe('The name of the field.'),
        'table?': type('string').describe('The collection of the field.'),
        'type?': type('string').describe('The type of the field.'),
        'default_value?': type('string | null').describe('The default value of the field.'),
        'max_length?': type('number.integer | null').describe('The max length of the field.'),
        'is_nullable?': type('boolean').describe('If the field is nullable.'),
        'is_primary_key?': type('boolean').describe('If the field is primary key.'),
        'has_auto_increment?': type('boolean').describe('If the field has auto increment.'),
        'foreign_key_column?': type('string | null').describe(
          'Related column from the foreign key constraint.',
        ),
        'foreign_key_table?': type('string | null').describe(
          'Related table from the foreign key constraint.',
        ),
        'comment?': type('string | null').describe('Comment as saved in the database.'),
        'schema?': type('string').describe('Database schema (pg only).'),
        'foreign_key_schema?': type('string | null').describe(
          'Related schema from the foreign key constraint (pg only).',
        ),
      }).describe('The schema info.'),
      'meta?': type(
        type({
          'id?': type('number.integer').describe(
            'Unique identifier for the field in the `directus_fields` collection.',
          ),
          'collection?': type('string').describe('Unique name of the collection this field is in.'),
          'field?': type('string').describe(
            'Unique name of the field. Field name is unique within the collection.',
          ),
          'special?': type('string[] | null').describe('Transformation flag for field'),
          'system-interface?': type('string | null').describe(
            'What interface is used in the admin app to edit the value for this field.',
          ),
          'options?': type(type({}))
            .or('null')
            .describe(
              "Options for the interface that's used. This format is based on the individual interface.",
            ),
          'display?': type('string | null').describe(
            'What display is used in the admin app to display the value for this field.',
          ),
          'display_options?': type(type({}))
            .or('null')
            .describe(
              "Options for the display that's used. This format is based on the individual display.",
            ),
          'locked?': type('boolean').describe(
            'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
          ),
          'readonly?': type('boolean').describe(
            'Prevents the user from editing the value in the field.',
          ),
          'hidden?': type('boolean').describe('If this field should be hidden.'),
          'sort?': type('number.integer | null').describe(
            'Sort order of this field on the edit page of the admin app.',
          ),
          'width?': type("'half' | 'half-left' | 'half-right' | 'full' | 'fill' | null").describe(
            'Width of the field on the edit form.',
          ),
          'group?': type('number.integer | null').describe(
            'What field group this field is part of.',
          ),
          'translation?': type(type({}))
            .or('null')
            .describe(
              'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
            ),
          'note?': type('string | null').describe(
            'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
          ),
        }),
      )
        .or('null')
        .describe('The meta info.'),
    }),
  )
  .output(type({ 'data?': FieldsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
