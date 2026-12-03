import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateDataIntegrationResponseSchema,
  DeleteDataIntegrationResponseSchema,
  FieldsMapSchema,
  FolderListSchema,
  GetDataIntegrationResponseSchema,
  ListDataIntegrationAssociationsResponseSchema,
  ListDataIntegrationsResponseSchema,
  NonBlankStringSchema,
  ObjectSchema,
  TagValueSchema,
  UpdateDataIntegrationResponseSchema,
} from '../components'

export const getDataIntegrations = os
  .route({
    method: 'GET',
    path: '/dataIntegrations',
    description:
      '<p>Returns a paginated list of DataIntegrations in the account.</p> <note> <p>You cannot create a DataIntegration association for a DataIntegration that has been previously associated. Use a different DataIntegration, or recreate the DataIntegration using the <a href="https://docs.aws.amazon.com/appintegrations/latest/APIReference/API_CreateDataIntegration.html">CreateDataIntegration</a> API.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
    }),
  )
  .output(ListDataIntegrationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataIntegrations = os
  .route({
    method: 'POST',
    path: '/dataIntegrations',
    description:
      '<p>Creates and persists a DataIntegration resource.</p> <note> <p>You cannot create a DataIntegration association for a DataIntegration that has been previously associated. Use a different DataIntegration, or recreate the DataIntegration using the <code>CreateDataIntegration</code> API.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      Name: type('string')
        .and(/^[a-zA-Z0-9\/\._\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the DataIntegration.'),
      'Description?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('A description of the DataIntegration.'),
      KmsKey: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The KMS key for the DataIntegration.'),
      SourceURI: type('string')
        .and(
          /^(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+$)|(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+[\w\/!@#+=.-]+[\w\/!@#+=.,-]+$)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The URI of the data source.'),
      ScheduleConfig: type({
        'FirstExecutionFrom?': type(NonBlankStringSchema).and(
          type('unknown').describe(
            'The start date for objects to import in the first flow run as an Unix/epoch timestamp in milliseconds or in ISO-8601 format.',
          ),
        ),
        'Object?': type(ObjectSchema).and(
          type('unknown').describe('The name of the object to pull from the data source.'),
        ),
        'ScheduleExpression?': type(NonBlankStringSchema).and(
          type('unknown').describe('How often the data should be pulled from data source.'),
        ),
      }).describe('The name of the data and how often it should be pulled from the source.'),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      ),
      'ClientToken?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        ),
      'FileConfiguration?': type({
        'Folders?': type(FolderListSchema).and(
          type('unknown').describe(
            'Identifiers for the source folders to pull all files from recursively.',
          ),
        ),
        'Filters?': type(FieldsMapSchema).and(
          type('unknown').describe('Restrictions for what files should be pulled from the source.'),
        ),
      }).describe('The configuration for what files should be pulled from the source.'),
      'ObjectConfiguration?': type({ '[string]': FieldsMapSchema }).describe(
        'The configuration for what data should be pulled from the source.',
      ),
    }),
  )
  .output(CreateDataIntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataIntegrationsIdentifier = os
  .route({
    method: 'GET',
    path: '/dataIntegrations/{Identifier}',
    description:
      '<p>Returns information about the DataIntegration.</p> <note> <p>You cannot create a DataIntegration association for a DataIntegration that has been previously associated. Use a different DataIntegration, or recreate the DataIntegration using the <a href="https://docs.aws.amazon.com/appintegrations/latest/APIReference/API_CreateDataIntegration.html">CreateDataIntegration</a> API.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      Identifier: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(GetDataIntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataIntegrationsIdentifier = os
  .route({
    method: 'DELETE',
    path: '/dataIntegrations/{Identifier}',
    description:
      '<p>Deletes the DataIntegration. Only DataIntegrations that don\'t have any DataIntegrationAssociations can be deleted. Deleting a DataIntegration also deletes the underlying Amazon AppFlow flow and service linked role. </p> <note> <p>You cannot create a DataIntegration association for a DataIntegration that has been previously associated. Use a different DataIntegration, or recreate the DataIntegration using the <a href="https://docs.aws.amazon.com/appintegrations/latest/APIReference/API_CreateDataIntegration.html">CreateDataIntegration</a> API.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      Identifier: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(DeleteDataIntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDataIntegrationsIdentifier = os
  .route({
    method: 'PATCH',
    path: '/dataIntegrations/{Identifier}',
    description:
      '<p>Updates the description of a DataIntegration.</p> <note> <p>You cannot create a DataIntegration association for a DataIntegration that has been previously associated. Use a different DataIntegration, or recreate the DataIntegration using the <a href="https://docs.aws.amazon.com/appintegrations/latest/APIReference/API_CreateDataIntegration.html">CreateDataIntegration</a> API.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      Identifier: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'Name?': type('string')
        .and(/^[a-zA-Z0-9\/\._\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the DataIntegration.'),
      'Description?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('A description of the DataIntegration.'),
    }),
  )
  .output(UpdateDataIntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataIntegrationsIdentifierAssociations = os
  .route({
    method: 'GET',
    path: '/dataIntegrations/{Identifier}/associations',
    description:
      '<p>Returns a paginated list of DataIntegration associations in the account.</p> <note> <p>You cannot create a DataIntegration association for a DataIntegration that has been previously associated. Use a different DataIntegration, or recreate the DataIntegration using the <a href="https://docs.aws.amazon.com/appintegrations/latest/APIReference/API_CreateDataIntegration.html">CreateDataIntegration</a> API.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      Identifier: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'nextToken?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
    }),
  )
  .output(ListDataIntegrationAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
