import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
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
      v.object({
        fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(PublicAssociationDefinitionConfigurationCreateRequestSchema),
          v.description(
            'An array of PublicAssociationDefinitionConfigurationCreateRequest objects. Each item in the array specifies the configuration details for creating an association definition.',
          ),
          v.metadata({ examples: [null] }),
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
      v.object({
        fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(PublicAssociationSpecSchema),
          v.description(
            'An array of PublicAssociationSpec objects, each defining the specifications for an association. This property is required and allows multiple association specifications to be processed in a single batch operation.',
          ),
          v.metadata({ examples: [null] }),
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
      v.object({
        fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(PublicAssociationDefinitionConfigurationUpdateRequestSchema),
          v.description(
            'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects. Each object in the array specifies the configuration details to be updated.',
          ),
          v.metadata({ examples: [null] }),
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
  .input(
    v.object({
      fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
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
    v.object({
      fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      inverseLabel: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An optional descriptor that clarifies the reverse relationship in the association.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      label: v.pipe(
        v.string(),
        v.description(
          'A descriptor that provides context about the relationship between two associated CRM objects.',
        ),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The unique identifier for the association definition.'),
        v.metadata({ examples: [null] }),
      ),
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
    v.object({
      fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      associationTypeId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The unique identifier for the association type.'),
        v.metadata({ examples: [null] }),
      ),
      inverseLabel: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An optional descriptor for the inverse relationship between associated records.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      label: v.pipe(
        v.string(),
        v.description(
          'A descriptor that provides context about the relationship between associated records.',
        ),
        v.metadata({ examples: [null] }),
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
    v.object({
      associationTypeId: v.pipe(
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
        v.metadata({ examples: [null] }),
      ),
      fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
