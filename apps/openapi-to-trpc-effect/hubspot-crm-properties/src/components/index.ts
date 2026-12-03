import { Schema } from 'effect'

export const OptionInputSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the option.',
      jsonSchemaExamples: [null],
    }),
  ),
  displayOrder: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'Options are shown in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
    jsonSchemaExamples: [null],
  }),
  hidden: Schema.Boolean.annotate({
    description: "Hidden options won't be shown in HubSpot.",
    jsonSchemaExamples: [null],
  }),
  label: Schema.String.annotate({
    description: 'A human-readable option label that will be shown in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.String.annotate({
    description:
      'The internal value of the option, which must be used when setting the property value through the API.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type OptionInputSchema = Schema.Schema.Type<typeof OptionInputSchema>

export const PropertyCreateSchema = Schema.Struct({
  calculationFormula: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Represents a formula that is used to compute a calculated property.',
      jsonSchemaExamples: [null],
    }),
  ),
  currencyPropertyName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the name of the currency property.',
      jsonSchemaExamples: [null],
    }),
  ),
  dataSensitivity: Schema.optionalKey(
    Schema.Literals(['highly_sensitive', 'non_sensitive', 'sensitive']).annotate({
      description:
        'Indicates the sensitivity level of the property, with options: highly_sensitive, non_sensitive, or sensitive.',
      jsonSchemaExamples: [null],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the property that will be shown as help text in HubSpot.',
      jsonSchemaExamples: [null],
    }),
  ),
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property to be displayed after any positive values.',
      jsonSchemaExamples: [null],
    }),
  ),
  externalOptions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Applicable only for 'enumeration' type properties.  Should be set to true in conjunction with a 'referencedObjectType' of 'OWNER'.  Otherwise false.",
      jsonSchemaExamples: [null],
    }),
  ),
  fieldType: Schema.Literals([
    'booleancheckbox',
    'calculation_equation',
    'checkbox',
    'date',
    'file',
    'html',
    'number',
    'phonenumber',
    'radio',
    'select',
    'text',
    'textarea',
  ]).annotate({
    description: 'Controls how the property appears in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  formField: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the property can be used in a HubSpot form.',
      jsonSchemaExamples: [null],
    }),
  ),
  groupName: Schema.String.annotate({
    description: 'The name of the property group the property belongs to.',
    jsonSchemaExamples: [null],
  }),
  hasUniqueValue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether or not the property's value must be unique. Once set, this can't be changed.",
      jsonSchemaExamples: [null],
    }),
  ),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "If true, the property won't be visible and can't be used in HubSpot.",
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.String.annotate({
    description: 'A human-readable property label that will be shown in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description:
      'The internal property name, which must be used when referencing the property via the API.',
    jsonSchemaExamples: [null],
  }),
  numberDisplayHint: Schema.optionalKey(
    Schema.Literals([
      'currency',
      'duration',
      'formatted',
      'percentage',
      'probability',
      'unformatted',
    ]).annotate({
      description:
        "A string providing a hint on how to display numbers. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', 'probability'.",
      jsonSchemaExamples: [null],
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(OptionInputSchema).annotate({
      description:
        'A list of valid options for the property. This field is required for enumerated properties.',
      jsonSchemaExamples: [null],
    }),
  ),
  referencedObjectType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Should be set to 'OWNER' when 'externalOptions' is true, which causes the property to dynamically pull option values from the current HubSpot users.",
      jsonSchemaExamples: [null],
    }),
  ),
  showCurrencySymbol: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether to show the currency symbol for currency fields.',
      jsonSchemaExamples: [null],
    }),
  ),
  textDisplayHint: Schema.optionalKey(
    Schema.Literals([
      'domain_name',
      'email',
      'ip_address',
      'multi_line',
      'phone_number',
      'physical_address',
      'postal_code',
      'unformatted_single_line',
    ]).annotate({
      description:
        "A string providing a hint on how to display text. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', 'postal_code'.",
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literals([
    'bool',
    'date',
    'datetime',
    'enumeration',
    'number',
    'phone_number',
    'string',
  ]).annotate({ description: 'The data type of the property.', jsonSchemaExamples: [null] }),
}).annotate({ jsonSchemaExamples: [null] })

export type PropertyCreateSchema = Schema.Schema.Type<typeof PropertyCreateSchema>

export const BatchInputPropertyCreateSchema = Schema.Struct({
  inputs: Schema.Array(PropertyCreateSchema).annotate({
    description:
      'An array of PropertyCreate objects, each representing a property to be created. This field is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPropertyCreateSchema = Schema.Schema.Type<
  typeof BatchInputPropertyCreateSchema
>

export const PropertyNameSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the property to read or modify.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PropertyNameSchema = Schema.Schema.Type<typeof PropertyNameSchema>

export const BatchInputPropertyNameSchema = Schema.Struct({
  inputs: Schema.Array(PropertyNameSchema).annotate({
    description:
      'An array of property names to be processed in the batch operation. Each item in the array is a reference to a PropertyName object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPropertyNameSchema = Schema.Schema.Type<typeof BatchInputPropertyNameSchema>

export const BatchReadInputPropertyNameSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'Specifies whether the property is archived.',
    jsonSchemaExamples: [null],
  }),
  dataSensitivity: Schema.Literals(['highly_sensitive', 'non_sensitive', 'sensitive']).annotate({
    description:
      "Indicates the sensitivity level of the data, such as 'non_sensitive', 'sensitive', or 'highly_sensitive'.",
    jsonSchemaExamples: [null],
  }),
  inputs: Schema.Array(PropertyNameSchema).annotate({
    description:
      'An array of property names to be included in the batch read operation. Each item in the array is a reference to a PropertyName object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchReadInputPropertyNameSchema = Schema.Schema.Type<
  typeof BatchReadInputPropertyNameSchema
>

export const PropertyModificationMetadataSchema = Schema.Struct({
  archivable: Schema.Boolean.annotate({
    description: 'Specifies whether the property can be archived.',
    jsonSchemaExamples: [null],
  }),
  readOnlyDefinition: Schema.Boolean.annotate({
    description: "Indicates whether the property's definition is read-only and cannot be modified.",
    jsonSchemaExamples: [null],
  }),
  readOnlyOptions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates whether the property's options are read-only and cannot be modified.",
      jsonSchemaExamples: [null],
    }),
  ),
  readOnlyValue: Schema.Boolean.annotate({
    description: "Indicates whether the property's value is read-only and cannot be modified.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PropertyModificationMetadataSchema = Schema.Schema.Type<
  typeof PropertyModificationMetadataSchema
>

export const OptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the option.',
      jsonSchemaExamples: [null],
    }),
  ),
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Options are displayed in order starting with the lowest positive integer value. Values of -1 will cause the option to be displayed after any positive values.',
      jsonSchemaExamples: [null],
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description: 'Hidden options will not be displayed in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.String.annotate({
    description: 'A human-readable option label that will be shown in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.String.annotate({
    description:
      'The internal value of the option, which must be used when setting the property value through the API.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ description: 'A HubSpot property option', jsonSchemaExamples: [null] })

export type OptionSchema = Schema.Schema.Type<typeof OptionSchema>

export const PropertySchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the property is archived.',
      jsonSchemaExamples: [null],
    }),
  ),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the property was archived.', jsonSchemaExamples: [null] }),
  ),
  calculated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For default properties, true indicates that the property is calculated by a HubSpot process. It has no effect for custom properties.',
      jsonSchemaExamples: [null],
    }),
  ),
  calculationFormula: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Represents a formula that is used to compute a calculated property.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the property was created, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdUserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The internal user ID of the user who created the property in HubSpot. This field may not exist if the property was created outside of HubSpot.',
      jsonSchemaExamples: [null],
    }),
  ),
  currencyPropertyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the currency property associated with this property, if applicable.',
      jsonSchemaExamples: [null],
    }),
  ),
  dataSensitivity: Schema.optionalKey(
    Schema.Literals(['highly_sensitive', 'non_sensitive', 'sensitive']).annotate({
      description:
        "The sensitivity level of the data. Valid values include 'non_sensitive', 'sensitive', and 'highly_sensitive'.",
      jsonSchemaExamples: [null],
    }),
  ),
  dateDisplayHint: Schema.optionalKey(
    Schema.Literals(['absolute', 'absolute_with_relative', 'time_since', 'time_until']).annotate({
      description:
        "Indicates how date values should be displayed, with options such as 'absolute', 'absolute_with_relative', 'time_since', or 'time_until'.",
      jsonSchemaExamples: [null],
    }),
  ),
  description: Schema.String.annotate({
    description: 'A description of the property that will be shown as help text in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Properties are shown in order, starting with the lowest positive integer value.',
      jsonSchemaExamples: [null],
    }),
  ),
  externalOptions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For default properties, true indicates that the options are stored externally to the property settings.',
      jsonSchemaExamples: [null],
    }),
  ),
  fieldType: Schema.String.annotate({
    description: 'Controls how the property appears in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  formField: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the property can be used in a HubSpot form.',
      jsonSchemaExamples: [null],
    }),
  ),
  groupName: Schema.String.annotate({
    description: 'The name of the property group the property belongs to.',
    jsonSchemaExamples: [null],
  }),
  hasUniqueValue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether or not the property's value must be unique. Once set, this can't be changed.",
      jsonSchemaExamples: [null],
    }),
  ),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether or not the property will be hidden from the HubSpot UI. It's recommended this be set to false for custom properties.",
      jsonSchemaExamples: [false],
    }),
  ),
  hubspotDefined: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'This will be true for default object properties built into HubSpot.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.String.annotate({
    description: 'A human-readable property label that will be shown in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  modificationMetadata: Schema.optionalKey(PropertyModificationMetadataSchema),
  name: Schema.String.annotate({
    description:
      'The internal property name, which must be used when referencing the property via the API.',
    jsonSchemaExamples: [null],
  }),
  numberDisplayHint: Schema.optionalKey(
    Schema.Literals([
      'currency',
      'duration',
      'formatted',
      'percentage',
      'probability',
      'unformatted',
    ]).annotate({
      description:
        "A hint for displaying number properties. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
      jsonSchemaExamples: [null],
    }),
  ),
  options: Schema.Array(OptionSchema).annotate({
    description:
      'A list of valid options for the property. This field is required for enumerated properties, but will be empty for other property types.',
    jsonSchemaExamples: [null],
  }),
  referencedObjectType: Schema.optionalKey(
    Schema.String.annotate({
      description: "If this property is related to other object(s), they'll be listed here.",
      jsonSchemaExamples: [null],
    }),
  ),
  sensitiveDataCategories: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An array of categories indicating the sensitivity of the data contained in the property.',
      jsonSchemaExamples: [null],
    }),
  ),
  showCurrencySymbol: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not the property will display the currency symbol set in the account settings.',
      jsonSchemaExamples: [null],
    }),
  ),
  textDisplayHint: Schema.optionalKey(
    Schema.Literals([
      'domain_name',
      'email',
      'ip_address',
      'multi_line',
      'phone_number',
      'physical_address',
      'postal_code',
      'unformatted_single_line',
    ]).annotate({
      description:
        "A hint for displaying text properties. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.String.annotate({
    description: 'The property data type.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the property was last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedUserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The internal user ID of the user who updated the property in HubSpot. This field may not exist if the property was updated outside of HubSpot.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ description: 'A HubSpot property', jsonSchemaExamples: [null] })

export type PropertySchema = Schema.Schema.Type<typeof PropertySchema>

export const BatchResponsePropertySchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp indicating when the batch operation was completed.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A collection of URLs linking to documentation or resources related to the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp indicating when the batch operation was requested.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PropertySchema).annotate({
    description: 'An array of Property objects representing the results of the batch operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp indicating when the batch operation began processing.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The current status of the batch operation, with possible values being CANCELED, COMPLETE, PENDING, or PROCESSING.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePropertySchema = Schema.Schema.Type<typeof BatchResponsePropertySchema>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetailSchema = Schema.Schema.Type<typeof ErrorDetailSchema>

export const StandardErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The main category of the error.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description: 'Additional context-specific information related to the error.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.Array(ErrorDetailSchema).annotate({
    description: 'The detailed error objects.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique ID for the error instance.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'URLs linking to documentation or resources associated with the error.',
    jsonSchemaExamples: [null],
  }),
  message: Schema.String.annotate({
    description: 'A human-readable string describing the error and possible remediation steps.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.String.annotate({
    description: 'The HTTP status code associated with the error.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'A more specific error category within each main category.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
  jsonSchemaExamples: [null],
})

export type StandardErrorSchema = Schema.Schema.Type<typeof StandardErrorSchema>

export const BatchResponsePropertyWithErrorsSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of errors encountered during the batch operation, each represented by a StandardError object.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to their associated URIs, providing additional information or actions related to the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors encountered during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was requested, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PropertySchema).annotate({
    description: 'An array of properties that were processed in the batch operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePropertyWithErrorsSchema = Schema.Schema.Type<
  typeof BatchResponsePropertyWithErrorsSchema
>

export const PropertyGroupSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'Indicates whether the property group is archived.',
    jsonSchemaExamples: [null],
  }),
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.String.annotate({
    description: 'A human-readable label that will be shown in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description:
      'The internal property group name, which must be used when referencing the property group via the API.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PropertyGroupSchema = Schema.Schema.Type<typeof PropertyGroupSchema>

export const CollectionResponsePropertyGroupNoPagingSchema = Schema.Struct({
  results: Schema.Array(PropertyGroupSchema).annotate({
    description:
      'An array of property groups, where each group is represented by a PropertyGroup object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePropertyGroupNoPagingSchema = Schema.Schema.Type<
  typeof CollectionResponsePropertyGroupNoPagingSchema
>

export const CollectionResponsePropertyNoPagingSchema = Schema.Struct({
  results: Schema.Array(PropertySchema).annotate({
    description:
      'An array of Property objects, each representing a specific property associated with the object type. This array contains the details of each property such as name, label, type, and other metadata.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePropertyNoPagingSchema = Schema.Schema.Type<
  typeof CollectionResponsePropertyNoPagingSchema
>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>

export const PropertyGroupCreateSchema = Schema.Struct({
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.String.annotate({
    description: 'A human-readable label that will be shown in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description:
      'The internal property group name, which must be used when referencing the property group via the API.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PropertyGroupCreateSchema = Schema.Schema.Type<typeof PropertyGroupCreateSchema>

export const PropertyGroupUpdateSchema = Schema.Struct({
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable label that will be shown in HubSpot.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PropertyGroupUpdateSchema = Schema.Schema.Type<typeof PropertyGroupUpdateSchema>

export const PropertyUpdateSchema = Schema.Struct({
  calculationFormula: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Represents a formula that is used to compute a calculated property.',
      jsonSchemaExamples: [null],
    }),
  ),
  currencyPropertyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string specifying the name of the property that holds the currency information, applicable when showCurrencySymbol is true.',
      jsonSchemaExamples: [null],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the property that will be shown as help text in HubSpot.',
      jsonSchemaExamples: [null],
    }),
  ),
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the Property to be displayed after any positive values.',
      jsonSchemaExamples: [null],
    }),
  ),
  fieldType: Schema.optionalKey(
    Schema.Literals([
      'booleancheckbox',
      'calculation_equation',
      'checkbox',
      'date',
      'file',
      'html',
      'number',
      'phonenumber',
      'radio',
      'select',
      'text',
      'textarea',
    ]).annotate({
      description: 'Controls how the property appears in HubSpot.',
      jsonSchemaExamples: [null],
    }),
  ),
  formField: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the property can be used in a HubSpot form.',
      jsonSchemaExamples: [null],
    }),
  ),
  groupName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the property group the property belongs to.',
      jsonSchemaExamples: [null],
    }),
  ),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "If true, the property won't be visible and can't be used in HubSpot.",
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable property label that will be shown in HubSpot.',
      jsonSchemaExamples: [null],
    }),
  ),
  numberDisplayHint: Schema.optionalKey(
    Schema.Literals([
      'currency',
      'duration',
      'formatted',
      'percentage',
      'probability',
      'unformatted',
    ]).annotate({
      description:
        "A string providing a hint for displaying number values. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
      jsonSchemaExamples: [null],
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(OptionInputSchema).annotate({
      description: 'A list of valid options for the property.',
      jsonSchemaExamples: [null],
    }),
  ),
  showCurrencySymbol: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A boolean indicating whether to display a currency symbol for number fields formatted as currency.',
      jsonSchemaExamples: [null],
    }),
  ),
  textDisplayHint: Schema.optionalKey(
    Schema.Literals([
      'domain_name',
      'email',
      'ip_address',
      'multi_line',
      'phone_number',
      'physical_address',
      'postal_code',
      'unformatted_single_line',
    ]).annotate({
      description:
        "A string providing a hint for displaying text values. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'bool',
      'date',
      'datetime',
      'enumeration',
      'number',
      'phone_number',
      'string',
    ]).annotate({ description: 'The data type of the property.', jsonSchemaExamples: [null] }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PropertyUpdateSchema = Schema.Schema.Type<typeof PropertyUpdateSchema>
