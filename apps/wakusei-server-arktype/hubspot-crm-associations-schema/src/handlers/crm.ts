import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema,
  BatchResponsePublicAssociationDefinitionUserConfigurationSchema,
  BatchResponseSchema,
  CollectionResponseAssociationSpecWithLabelNoPagingSchema,
  CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema,
  PublicAssociationDefinitionConfigurationCreateRequestSchema,
  PublicAssociationDefinitionConfigurationUpdateRequestSchema,
  PublicAssociationSpecSchema,
} from '../components'

export const getCrmAssociations202609DefinitionsConfigurationsAll = os
  .route({
    method: 'GET',
    path: '/crm/associations/2026-09/definitions/configurations/all',
    tags: ['Limits'],
    summary: 'Retrieve all association limits',
    description:
      'Retrieve all configured association limits between objects, which include details about how different CRM object types are associated with each other.',
    successDescription: 'successful operation',
  })
  .output(CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectType = os
  .route({
    method: 'GET',
    path: '/crm/associations/2026-09/definitions/configurations/{fromObjectType}/{toObjectType}',
    tags: ['Limits'],
    summary: 'Retrieve association limits',
    description:
      'Retrieve the configuration details for associations between two specified CRM object types. Use this endpoint to understand limits that have been set for specific association types.',
    successDescription: 'successful operation',
  })
  .input(type({ fromObjectType: type('string'), toObjectType: type('string') }))
  .output(CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreate =
  os
    .route({
      method: 'POST',
      path: '/crm/associations/2026-09/definitions/configurations/{fromObjectType}/{toObjectType}/batch/create',
      tags: ['Limits'],
      summary: 'Configure association limits',
      description: 'Batch configure association limits between two object types.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      type({
        fromObjectType: type('string'),
        toObjectType: type('string'),
        inputs: type(PublicAssociationDefinitionConfigurationCreateRequestSchema)
          .array()
          .describe(
            'An array of PublicAssociationDefinitionConfigurationCreateRequest objects. Each item in the array specifies the configuration details for creating an association definition.',
          ),
      }),
    )
    .output(BatchResponsePublicAssociationDefinitionUserConfigurationSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurge =
  os
    .route({
      method: 'POST',
      path: '/crm/associations/2026-09/definitions/configurations/{fromObjectType}/{toObjectType}/batch/purge',
      tags: ['Limits'],
      summary: 'Remove association limits',
      description:
        'Batch delete limits that have been defined for association types between two object types.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        fromObjectType: type('string'),
        toObjectType: type('string'),
        inputs: type(PublicAssociationSpecSchema)
          .array()
          .describe(
            'An array of PublicAssociationSpec objects, each defining the specifications for an association. This property is required and allows multiple association specifications to be processed in a single batch operation.',
          ),
      }),
    )
    .output(BatchResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdate =
  os
    .route({
      method: 'POST',
      path: '/crm/associations/2026-09/definitions/configurations/{fromObjectType}/{toObjectType}/batch/update',
      tags: ['Limits'],
      summary: 'Update association limits',
      description:
        'Batch update association limits that have been configured between two object types.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        fromObjectType: type('string'),
        toObjectType: type('string'),
        inputs: type(PublicAssociationDefinitionConfigurationUpdateRequestSchema)
          .array()
          .describe(
            'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects. Each object in the array specifies the configuration details to be updated.',
          ),
      }),
    )
    .output(BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmAssociations202609FromObjectTypeToObjectTypeLabels = os
  .route({
    method: 'GET',
    path: '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/labels',
    tags: ['Labels'],
    summary: 'Retrieve association labels',
    description:
      'Retrieve all labels that describe the relationships between two specified CRM object types. These labels provide context about the nature of the associations.',
    successDescription: 'successful operation',
  })
  .input(type({ fromObjectType: type('string'), toObjectType: type('string') }))
  .output(CollectionResponseAssociationSpecWithLabelNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmAssociations202609FromObjectTypeToObjectTypeLabels = os
  .route({
    method: 'POST',
    path: '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/labels',
    tags: ['Labels'],
    summary: 'Create association label',
    description:
      'Create a new label that describes the relationship between two specified CRM object types. This can help in categorizing and managing associations more effectively.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      fromObjectType: type('string'),
      toObjectType: type('string'),
      'inverseLabel?': type('string').describe(
        'An optional descriptor that clarifies the reverse relationship in the association.',
      ),
      label: type('string').describe(
        'A descriptor that provides context about the relationship between two associated CRM objects.',
      ),
      name: type('string').describe('The unique identifier for the association definition.'),
    }),
  )
  .output(CollectionResponseAssociationSpecWithLabelNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmAssociations202609FromObjectTypeToObjectTypeLabels = os
  .route({
    method: 'PUT',
    path: '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/labels',
    tags: ['Labels'],
    summary: 'Update association label',
    description:
      'Update an existing label that describes the relationship between two specified CRM object types. This allows for modifications to existing association labels to better reflect the nature of the relationship.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      fromObjectType: type('string'),
      toObjectType: type('string'),
      associationTypeId: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The unique identifier for the association type.'),
      'inverseLabel?': type('string').describe(
        'An optional descriptor for the inverse relationship between associated records.',
      ),
      label: type('string').describe(
        'A descriptor that provides context about the relationship between associated records.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeId = os
  .route({
    method: 'DELETE',
    path: '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/labels/{associationTypeId}',
    tags: ['Labels'],
    summary: 'Delete association label',
    description: 'Remove a specific label from the association between two CRM object types.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      associationTypeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      fromObjectType: type('string'),
      toObjectType: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
