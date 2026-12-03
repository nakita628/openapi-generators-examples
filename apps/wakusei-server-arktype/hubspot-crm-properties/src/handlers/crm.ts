import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BatchResponsePropertySchema,
  CollectionResponsePropertyGroupNoPagingSchema,
  CollectionResponsePropertyNoPagingSchema,
  OptionInputSchema,
  PropertyCreateSchema,
  PropertyGroupSchema,
  PropertyNameSchema,
  PropertySchema,
} from '../components'

export const getCrmProperties202609ObjectType = os
  .route({
    method: 'GET',
    path: '/crm/properties/2026-09/{objectType}',
    tags: ['Basic'],
    summary: 'Read all properties',
    description: 'Read all existing properties for the specified object type and HubSpot account.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectType: type('string'),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dataSensitivity?': type("'highly_sensitive' | 'non_sensitive' | 'sensitive'"),
      'locale?': type('string'),
      'properties?': type('string'),
    }),
  )
  .output(CollectionResponsePropertyNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmProperties202609ObjectType = os
  .route({
    method: 'POST',
    path: '/crm/properties/2026-09/{objectType}',
    tags: ['Basic'],
    summary: 'Create a property',
    description: 'Create and return a copy of a new property for the specified object type.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectType: type('string'),
      'calculationFormula?': type('string').describe(
        'Represents a formula that is used to compute a calculated property.',
      ),
      'currencyPropertyName?': type('string').describe(
        'A string representing the name of the currency property.',
      ),
      'dataSensitivity?': type("'highly_sensitive' | 'non_sensitive' | 'sensitive'").describe(
        'Indicates the sensitivity level of the property, with options: highly_sensitive, non_sensitive, or sensitive.',
      ),
      'description?': type('string').describe(
        'A description of the property that will be shown as help text in HubSpot.',
      ),
      'displayOrder?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property to be displayed after any positive values.',
      ),
      'externalOptions?': type('boolean').describe(
        "Applicable only for 'enumeration' type properties.  Should be set to true in conjunction with a 'referencedObjectType' of 'OWNER'.  Otherwise false.",
      ),
      fieldType: type(
        "'booleancheckbox' | 'calculation_equation' | 'checkbox' | 'date' | 'file' | 'html' | 'number' | 'phonenumber' | 'radio' | 'select' | 'text' | 'textarea'",
      ).describe('Controls how the property appears in HubSpot.'),
      'formField?': type('boolean').describe(
        'Whether or not the property can be used in a HubSpot form.',
      ),
      groupName: type('string').describe('The name of the property group the property belongs to.'),
      'hasUniqueValue?': type('boolean').describe(
        "Whether or not the property's value must be unique. Once set, this can't be changed.",
      ),
      'hidden?': type('boolean').describe(
        "If true, the property won't be visible and can't be used in HubSpot.",
      ),
      label: type('string').describe(
        'A human-readable property label that will be shown in HubSpot.',
      ),
      name: type('string').describe(
        'The internal property name, which must be used when referencing the property via the API.',
      ),
      'numberDisplayHint?': type(
        "'currency' | 'duration' | 'formatted' | 'percentage' | 'probability' | 'unformatted'",
      ).describe(
        "A string providing a hint on how to display numbers. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', 'probability'.",
      ),
      'options?': type(OptionInputSchema)
        .array()
        .describe(
          'A list of valid options for the property. This field is required for enumerated properties.',
        ),
      'referencedObjectType?': type('string').describe(
        "Should be set to 'OWNER' when 'externalOptions' is true, which causes the property to dynamically pull option values from the current HubSpot users.",
      ),
      'showCurrencySymbol?': type('boolean').describe(
        'A boolean indicating whether to show the currency symbol for currency fields.',
      ),
      'textDisplayHint?': type(
        "'domain_name' | 'email' | 'ip_address' | 'multi_line' | 'phone_number' | 'physical_address' | 'postal_code' | 'unformatted_single_line'",
      ).describe(
        "A string providing a hint on how to display text. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', 'postal_code'.",
      ),
      type: type(
        "'bool' | 'date' | 'datetime' | 'enumeration' | 'number' | 'phone_number' | 'string'",
      ).describe('The data type of the property.'),
    }),
  )
  .output(PropertySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmProperties202609ObjectTypeBatchArchive = os
  .route({
    method: 'POST',
    path: '/crm/properties/2026-09/{objectType}/batch/archive',
    tags: ['Batch'],
    summary: 'Archive a batch of properties',
    description:
      'Archive a provided list of properties. This method will return a 204 No Content response on success regardless of the initial state of the property (e.g. active, already archived, non-existent).',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      objectType: type('string'),
      inputs: type(PropertyNameSchema)
        .array()
        .describe(
          'An array of property names to be processed in the batch operation. Each item in the array is a reference to a PropertyName object.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmProperties202609ObjectTypeBatchCreate = os
  .route({
    method: 'POST',
    path: '/crm/properties/2026-09/{objectType}/batch/create',
    tags: ['Batch'],
    summary: 'Create a batch of properties',
    description:
      'Create a batch of properties using the same rules as when creating an individual property.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectType: type('string'),
      inputs: type(PropertyCreateSchema)
        .array()
        .describe(
          'An array of PropertyCreate objects, each representing a property to be created. This field is required.',
        ),
    }),
  )
  .output(BatchResponsePropertySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmProperties202609ObjectTypeBatchRead = os
  .route({
    method: 'POST',
    path: '/crm/properties/2026-09/{objectType}/batch/read',
    tags: ['Batch'],
    summary: 'Read a batch of properties',
    description: 'Read a provided list of properties.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectType: type('string'),
      'locale?': type('string'),
      archived: type('boolean').describe('Specifies whether the property is archived.'),
      dataSensitivity: type("'highly_sensitive' | 'non_sensitive' | 'sensitive'").describe(
        "Indicates the sensitivity level of the data, such as 'non_sensitive', 'sensitive', or 'highly_sensitive'.",
      ),
      inputs: type(PropertyNameSchema)
        .array()
        .describe(
          'An array of property names to be included in the batch read operation. Each item in the array is a reference to a PropertyName object.',
        ),
    }),
  )
  .output(BatchResponsePropertySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmProperties202609ObjectTypeGroups = os
  .route({
    method: 'GET',
    path: '/crm/properties/2026-09/{objectType}/groups',
    tags: ['Basic'],
    summary: 'Read all property groups',
    description:
      'Read all existing property groups for the specified object type and HubSpot account.',
    successDescription: 'successful operation',
  })
  .input(type({ objectType: type('string'), 'locale?': type('string') }))
  .output(CollectionResponsePropertyGroupNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmProperties202609ObjectTypeGroups = os
  .route({
    method: 'POST',
    path: '/crm/properties/2026-09/{objectType}/groups',
    tags: ['Basic'],
    summary: 'Create a property group',
    description: 'Create and return a copy of a new property group.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectType: type('string'),
      'displayOrder?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
      ),
      label: type('string').describe('A human-readable label that will be shown in HubSpot.'),
      name: type('string').describe(
        'The internal property group name, which must be used when referencing the property group via the API.',
      ),
    }),
  )
  .output(PropertyGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmProperties202609ObjectTypeGroupsGroupName = os
  .route({
    method: 'GET',
    path: '/crm/properties/2026-09/{objectType}/groups/{groupName}',
    tags: ['Basic'],
    summary: 'Read a property group',
    description: 'Read a property group identified by {groupName}.',
    successDescription: 'successful operation',
  })
  .input(type({ groupName: type('string'), objectType: type('string'), 'locale?': type('string') }))
  .output(PropertyGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmProperties202609ObjectTypeGroupsGroupName = os
  .route({
    method: 'DELETE',
    path: '/crm/properties/2026-09/{objectType}/groups/{groupName}',
    tags: ['Basic'],
    summary: 'Archive a property group',
    description: 'Move a property group identified by {groupName} to the recycling bin.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ groupName: type('string'), objectType: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmProperties202609ObjectTypeGroupsGroupName = os
  .route({
    method: 'PATCH',
    path: '/crm/properties/2026-09/{objectType}/groups/{groupName}',
    tags: ['Basic'],
    summary: 'Update a property group',
    description:
      'Perform a partial update of a property group identified by {groupName}. Provided fields will be overwritten.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      groupName: type('string'),
      objectType: type('string'),
      'displayOrder?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
      ),
      'label?': type('string').describe('A human-readable label that will be shown in HubSpot.'),
    }),
  )
  .output(PropertyGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmProperties202609ObjectTypePropertyName = os
  .route({
    method: 'GET',
    path: '/crm/properties/2026-09/{objectType}/{propertyName}',
    tags: ['Basic'],
    summary: 'Read a property',
    description: 'Read a property identified by {propertyName}.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectType: type('string'),
      propertyName: type('string'),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dataSensitivity?': type("'highly_sensitive' | 'non_sensitive' | 'sensitive'"),
      'locale?': type('string'),
      'properties?': type('string'),
    }),
  )
  .output(PropertySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmProperties202609ObjectTypePropertyName = os
  .route({
    method: 'DELETE',
    path: '/crm/properties/2026-09/{objectType}/{propertyName}',
    tags: ['Basic'],
    summary: 'Archive a property',
    description: 'Move a property identified by {propertyName} to the recycling bin.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ objectType: type('string'), propertyName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmProperties202609ObjectTypePropertyName = os
  .route({
    method: 'PATCH',
    path: '/crm/properties/2026-09/{objectType}/{propertyName}',
    tags: ['Basic'],
    summary: 'Update a property',
    description:
      'Perform a partial update of a property identified by { propertyName }. Provided fields will be overwritten.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectType: type('string'),
      propertyName: type('string'),
      'calculationFormula?': type('string').describe(
        'Represents a formula that is used to compute a calculated property.',
      ),
      'currencyPropertyName?': type('string').describe(
        'A string specifying the name of the property that holds the currency information, applicable when showCurrencySymbol is true.',
      ),
      'description?': type('string').describe(
        'A description of the property that will be shown as help text in HubSpot.',
      ),
      'displayOrder?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the Property to be displayed after any positive values.',
      ),
      'fieldType?': type(
        "'booleancheckbox' | 'calculation_equation' | 'checkbox' | 'date' | 'file' | 'html' | 'number' | 'phonenumber' | 'radio' | 'select' | 'text' | 'textarea'",
      ).describe('Controls how the property appears in HubSpot.'),
      'formField?': type('boolean').describe(
        'Whether or not the property can be used in a HubSpot form.',
      ),
      'groupName?': type('string').describe(
        'The name of the property group the property belongs to.',
      ),
      'hidden?': type('boolean').describe(
        "If true, the property won't be visible and can't be used in HubSpot.",
      ),
      'label?': type('string').describe(
        'A human-readable property label that will be shown in HubSpot.',
      ),
      'numberDisplayHint?': type(
        "'currency' | 'duration' | 'formatted' | 'percentage' | 'probability' | 'unformatted'",
      ).describe(
        "A string providing a hint for displaying number values. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
      ),
      'options?': type(OptionInputSchema)
        .array()
        .describe('A list of valid options for the property.'),
      'showCurrencySymbol?': type('boolean').describe(
        'A boolean indicating whether to display a currency symbol for number fields formatted as currency.',
      ),
      'textDisplayHint?': type(
        "'domain_name' | 'email' | 'ip_address' | 'multi_line' | 'phone_number' | 'physical_address' | 'postal_code' | 'unformatted_single_line'",
      ).describe(
        "A string providing a hint for displaying text values. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
      ),
      'type?': type(
        "'bool' | 'date' | 'datetime' | 'enumeration' | 'number' | 'phone_number' | 'string'",
      ).describe('The data type of the property.'),
    }),
  )
  .output(PropertySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
