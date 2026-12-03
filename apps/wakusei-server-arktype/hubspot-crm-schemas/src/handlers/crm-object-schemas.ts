import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AssociationDefinitionSchema,
  CollectionResponseObjectSchemaNoPagingSchema,
  ObjectSchemaBatchReadRequestSchema,
  ObjectSchemaEggSchema,
  ObjectSchemaSchema,
  ObjectTypeDefinitionLabelsSchema,
  ObjectTypeDefinitionSchema,
} from '../components'

export const getCrmObjectSchemas202609Schemas = os
  .route({
    method: 'GET',
    path: '/crm-object-schemas/2026-09/schemas',
    tags: ['Basic'],
    summary: 'Retrieve all custom object schemas.',
    description:
      'Retrieve all custom object schemas, with options to include property definitions, association definitions, and audit metadata.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeAssociationDefinitions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeAuditMetadata?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includePropertyDefinitions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(CollectionResponseObjectSchemaNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjectSchemas202609Schemas = os
  .route({
    method: 'POST',
    path: '/crm-object-schemas/2026-09/schemas',
    tags: ['Basic'],
    summary: 'Create a new custom object schema.',
    description: 'Create a new custom object schema by defining its properties and associations.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(ObjectSchemaEggSchema)
  .output(ObjectSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjectSchemas202609SchemasBatchRead = os
  .route({
    method: 'POST',
    path: '/crm-object-schemas/2026-09/schemas/batch/read',
    tags: ['Batch'],
    summary: 'Retrieve multiple custom object schemas in a batch request.',
    description:
      'Retrieve details of multiple custom object schemas by providing a batch request with specified inputs. This operation allows you to fetch schema information, including properties and associations, for multiple custom objects in a single API call.',
    successDescription: 'successful operation',
  })
  .input(ObjectSchemaBatchReadRequestSchema)
  .output(CollectionResponseObjectSchemaNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmObjectSchemas202609SchemasObjectType = os
  .route({
    method: 'GET',
    path: '/crm-object-schemas/2026-09/schemas/{objectType}',
    tags: ['Basic'],
    summary: 'Retrieve the schema of a specified custom object.',
    description:
      'Retrieve details of a custom object schema, including its properties and associations, using the object type ID or fully qualified name.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectType: type('string'),
      'includeAssociationDefinitions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeAuditMetadata?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includePropertyDefinitions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(ObjectSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmObjectSchemas202609SchemasObjectType = os
  .route({
    method: 'DELETE',
    path: '/crm-object-schemas/2026-09/schemas/{objectType}',
    tags: ['Basic'],
    summary: 'Delete the schema of a specified custom object.',
    description:
      'Remove a custom object schema from the account using its object type ID or fully qualified name.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      objectType: type('string'),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmObjectSchemas202609SchemasObjectType = os
  .route({
    method: 'PATCH',
    path: '/crm-object-schemas/2026-09/schemas/{objectType}',
    tags: ['Basic'],
    summary: 'Update the schema of a specified custom object.',
    description:
      'Update attributes of a custom object schema, such as properties and labels, using the object type ID or fully qualified name.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectType: type('string'),
      'allowsSensitiveProperties?': type('boolean').describe(
        'Determines if the object type can include properties that are marked as sensitive.',
      ),
      clearDescription: type('boolean').describe(
        'Indicates whether the description of the object type should be cleared.',
      ),
      'description?': type('string').describe('A brief explanation of the object type.'),
      'labels?': ObjectTypeDefinitionLabelsSchema,
      'primaryDisplayProperty?': type('string').describe(
        'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
      ),
      'requiredProperties?': type('string[]').describe(
        'The names of properties that should be **required** when creating an object of this type.',
      ),
      'restorable?': type('boolean').describe(
        'Specifies if the object type can be restored after being deleted.',
      ),
      'searchableProperties?': type('string[]').describe(
        "Names of properties that will be indexed for this object type in by HubSpot's product search.",
      ),
      'secondaryDisplayProperties?': type('string[]').describe(
        'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
      ),
    }),
  )
  .output(ObjectTypeDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmObjectSchemas202609SchemasObjectTypeAssociations = os
  .route({
    method: 'POST',
    path: '/crm-object-schemas/2026-09/schemas/{objectType}/associations',
    tags: ['Advanced'],
    summary: 'Create an association for a specified object type.',
    description:
      'Create a new association between the specified object type and another object type. This operation requires the definition of the association attributes, such as the primary and target object type IDs.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectType: type('string'),
      fromObjectTypeId: type('string').describe('ID of the primary object type to link from.'),
      'name?': type('string').describe('A unique name for this association.'),
      toObjectTypeId: type('string').describe('ID of the target object type ID to link to.'),
    }),
  )
  .output(AssociationDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifier = os
  .route({
    method: 'DELETE',
    path: '/crm-object-schemas/2026-09/schemas/{objectType}/associations/{associationIdentifier}',
    tags: ['Basic'],
    summary: 'Delete an existing association for a specified object type.',
    description:
      'Remove an association between two object types identified by the association identifier and object type. This operation is irreversible and will permanently delete the specified association.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ associationIdentifier: type('string'), objectType: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
