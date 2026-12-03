import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      fromObjectType: z.string().meta({ examples: [null] }),
      toObjectType: z.string().meta({ examples: [null] }),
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
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
        inputs: z
          .array(PublicAssociationDefinitionConfigurationCreateRequestSchema)
          .meta({
            description:
              'An array of PublicAssociationDefinitionConfigurationCreateRequest objects. Each item in the array specifies the configuration details for creating an association definition.',
            examples: [null],
          }),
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
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
        inputs: z
          .array(PublicAssociationSpecSchema)
          .meta({
            description:
              'An array of PublicAssociationSpec objects, each defining the specifications for an association. This property is required and allows multiple association specifications to be processed in a single batch operation.',
            examples: [null],
          }),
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
      z.object({
        fromObjectType: z.string().meta({ examples: [null] }),
        toObjectType: z.string().meta({ examples: [null] }),
        inputs: z
          .array(PublicAssociationDefinitionConfigurationUpdateRequestSchema)
          .meta({
            description:
              'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects. Each object in the array specifies the configuration details to be updated.',
            examples: [null],
          }),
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
    z.object({
      fromObjectType: z.string().meta({ examples: [null] }),
      toObjectType: z.string().meta({ examples: [null] }),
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
    z.object({
      fromObjectType: z.string().meta({ examples: [null] }),
      toObjectType: z.string().meta({ examples: [null] }),
      inverseLabel: z
        .string()
        .meta({
          description:
            'An optional descriptor that clarifies the reverse relationship in the association.',
          examples: [null],
        })
        .exactOptional(),
      label: z
        .string()
        .meta({
          description:
            'A descriptor that provides context about the relationship between two associated CRM objects.',
          examples: [null],
        }),
      name: z
        .string()
        .meta({
          description: 'The unique identifier for the association definition.',
          examples: [null],
        }),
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
    z.object({
      fromObjectType: z.string().meta({ examples: [null] }),
      toObjectType: z.string().meta({ examples: [null] }),
      associationTypeId: z
        .int32()
        .meta({ description: 'The unique identifier for the association type.', examples: [null] }),
      inverseLabel: z
        .string()
        .meta({
          description:
            'An optional descriptor for the inverse relationship between associated records.',
          examples: [null],
        })
        .exactOptional(),
      label: z
        .string()
        .meta({
          description:
            'A descriptor that provides context about the relationship between associated records.',
          examples: [null],
        }),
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
    z.object({
      associationTypeId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      fromObjectType: z.string().meta({ examples: [null] }),
      toObjectType: z.string().meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
