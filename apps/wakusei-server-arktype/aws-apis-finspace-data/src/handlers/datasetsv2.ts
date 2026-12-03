import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateDatasetResponseSchema,
  DeleteDatasetResponseSchema,
  EmailSchema,
  GetDatasetResponseSchema,
  ListDatasetsResponseSchema,
  OwnerNameSchema,
  PermissionGroupIdSchema,
  PhoneNumberSchema,
  ResourcePermissionsListSchema,
  SchemaDefinitionSchema,
  UpdateDatasetResponseSchema,
} from '../components'

export const getDatasetsv2 = os
  .route({
    method: 'GET',
    path: '/datasetsv2',
    description: 'Lists all of the active Datasets that a user has access to.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(ListDatasetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasetsv2 = os
  .route({
    method: 'POST',
    path: '/datasetsv2',
    description: 'Creates a new FinSpace Dataset.',
    successDescription: 'Success',
  })
  .input(
    type({
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
      datasetTitle: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Title for a given Dataset'),
      kind: type("'TABULAR' | 'NON_TABULAR'").describe('Dataset Kind'),
      'datasetDescription?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Description of a dataset'),
      'ownerInfo?': type({
        'name?': type(OwnerNameSchema).and(
          type('unknown').describe('The name of the Dataset owner.'),
        ),
        'phoneNumber?': type(PhoneNumberSchema).and(
          type('unknown').describe('Phone number for the Dataset owner.'),
        ),
        'email?': type(EmailSchema).and(
          type('unknown').describe('Email address for the Dataset owner.'),
        ),
      }).describe('A structure for Dataset owner info.'),
      permissionGroupParams: type({
        'permissionGroupId?': type(PermissionGroupIdSchema).and(
          type('unknown').describe('The unique identifier for the <code>PermissionGroup</code>.'),
        ),
        'datasetPermissions?': type(ResourcePermissionsListSchema).and(
          type('unknown').describe('List of resource permissions.'),
        ),
      }).describe(
        '<p>Permission group parameters for Dataset permissions.</p> <p>Here is an example of how you could specify the <code>PermissionGroupParams</code>:</p> <p> <code> { "permissionGroupId": "0r6fCRtSTUk4XPfXQe3M0g", "datasetPermissions": [ {"permission": "ViewDatasetDetails"}, {"permission": "AddDatasetData"}, {"permission": "EditDatasetMetadata"}, {"permission": "DeleteDataset"} ] } </code> </p>',
      ),
      'alias?': type('string')
        .and(/^alias\/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The unique resource identifier for a Dataset.'),
      'schemaDefinition?': type({
        'tabularSchemaConfig?': type(SchemaDefinitionSchema).and(
          type('unknown').describe('The configuration for a schema on a tabular Dataset.'),
        ),
      }).describe('A union of schema types.'),
    }),
  )
  .output(CreateDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetsv2DatasetId = os
  .route({
    method: 'GET',
    path: '/datasetsv2/{datasetId}',
    description: 'Returns information about a Dataset.',
    successDescription: 'Success',
  })
  .input(
    type({
      datasetId: type('string')
        .and(/[\s\S]*\S[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('1 - 255 character String'),
    }),
  )
  .output(GetDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDatasetsv2DatasetId = os
  .route({
    method: 'PUT',
    path: '/datasetsv2/{datasetId}',
    description: 'Updates a FinSpace Dataset.',
    successDescription: 'Success',
  })
  .input(
    type({
      datasetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID for a given Dataset'),
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
      datasetTitle: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Title for a given Dataset'),
      kind: type("'TABULAR' | 'NON_TABULAR'").describe('Dataset Kind'),
      'datasetDescription?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Description of a dataset'),
      'alias?': type('string')
        .and(/^alias\/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The unique resource identifier for a Dataset.'),
      'schemaDefinition?': type({
        'tabularSchemaConfig?': type(SchemaDefinitionSchema).and(
          type('unknown').describe('The configuration for a schema on a tabular Dataset.'),
        ),
      }).describe('A union of schema types.'),
    }),
  )
  .output(UpdateDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatasetsv2DatasetId = os
  .route({
    method: 'DELETE',
    path: '/datasetsv2/{datasetId}',
    description: 'Deletes a FinSpace Dataset.',
    successDescription: 'Success',
  })
  .input(
    type({
      datasetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID for a given Dataset'),
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
    }),
  )
  .output(DeleteDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
