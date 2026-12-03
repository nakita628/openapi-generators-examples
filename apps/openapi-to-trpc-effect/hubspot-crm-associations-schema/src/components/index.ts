import { Schema } from 'effect'

export const AssociationSpecWithLabelSchema = Schema.Struct({
  category: Schema.Literals([
    'HUBSPOT_DEFINED',
    'INTEGRATOR_DEFINED',
    'USER_DEFINED',
    'WORK',
  ]).annotate({
    description:
      "The category of the association, which can be 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', or 'WORK'.",
    jsonSchemaExamples: [null],
  }),
  fromObjectTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string indicating the object type ID from which the association originates.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the label for the association, which is optional.',
      jsonSchemaExamples: [null],
    }),
  ),
  toObjectTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string indicating the object type ID to which the association points.',
      jsonSchemaExamples: [null],
    }),
  ),
  typeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the unique identifier for the type of association.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Defines the type, direction, and details of the relationship between two CRM objects.',
  jsonSchemaExamples: [null],
})

export type AssociationSpecWithLabelSchema = Schema.Schema.Type<
  typeof AssociationSpecWithLabelSchema
>

export const PublicAssociationDefinitionConfigurationCreateRequestSchema = Schema.Struct({
  category: Schema.Literals([
    'HUBSPOT_DEFINED',
    'INTEGRATOR_DEFINED',
    'USER_DEFINED',
    'WORK',
  ]).annotate({
    description:
      'Specifies the category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
    jsonSchemaExamples: [null],
  }),
  maxToObjectIds: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The maximum number of target object IDs that can be associated with a single source object.',
    jsonSchemaExamples: [null],
  }),
  typeId: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer used to uniquely identify a specific association type within its category.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationDefinitionConfigurationCreateRequestSchema = Schema.Schema.Type<
  typeof PublicAssociationDefinitionConfigurationCreateRequestSchema
>

export const BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema = Schema.Struct({
  inputs: Schema.Array(PublicAssociationDefinitionConfigurationCreateRequestSchema).annotate({
    description:
      'An array of PublicAssociationDefinitionConfigurationCreateRequest objects. Each item in the array specifies the configuration details for creating an association definition.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema =
  Schema.Schema.Type<typeof BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema>

export const PublicAssociationDefinitionConfigurationUpdateRequestSchema = Schema.Struct({
  category: Schema.Literals([
    'HUBSPOT_DEFINED',
    'INTEGRATOR_DEFINED',
    'USER_DEFINED',
    'WORK',
  ]).annotate({
    description:
      'Specifies the category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
    jsonSchemaExamples: [null],
  }),
  maxToObjectIds: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Defines the maximum number of target object IDs that can be associated.',
    jsonSchemaExamples: [null],
  }),
  typeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'A unique identifier for the association type.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationDefinitionConfigurationUpdateRequestSchema = Schema.Schema.Type<
  typeof PublicAssociationDefinitionConfigurationUpdateRequestSchema
>

export const BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema = Schema.Struct({
  inputs: Schema.Array(PublicAssociationDefinitionConfigurationUpdateRequestSchema).annotate({
    description:
      'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects. Each object in the array specifies the configuration details to be updated.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema =
  Schema.Schema.Type<typeof BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema>

export const PublicAssociationSpecSchema = Schema.Struct({
  category: Schema.String.annotate({
    description:
      'Specifies the category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
    jsonSchemaExamples: [null],
  }),
  typeId: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'A unique integer identifier for the specific association type within its category.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationSpecSchema = Schema.Schema.Type<typeof PublicAssociationSpecSchema>

export const BatchInputPublicAssociationSpecSchema = Schema.Struct({
  inputs: Schema.Array(PublicAssociationSpecSchema).annotate({
    description:
      'An array of PublicAssociationSpec objects, each defining the specifications for an association. This property is required and allows multiple association specifications to be processed in a single batch operation.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPublicAssociationSpecSchema = Schema.Schema.Type<
  typeof BatchInputPublicAssociationSpecSchema
>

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
    description: 'A string that categorizes the error.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description:
      'An object containing additional context about the error condition, with each key mapping to an array of strings.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.Array(ErrorDetailSchema).annotate({
    description: 'An array of ErrorDetail objects providing further information about the error.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the unique identifier for this error.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
    jsonSchemaExamples: [null],
  }),
  message: Schema.String.annotate({
    description: 'A string containing a human-readable message describing the error.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.String.annotate({
    description: 'A string indicating the status of the error.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'An object providing more specific details about the error category.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
  jsonSchemaExamples: [null],
})

export type StandardErrorSchema = Schema.Schema.Type<typeof StandardErrorSchema>

export const BatchResponseSchema = Schema.Struct({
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
        'An array of errors encountered during the batch operation. Each error provides details about the issue.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs, providing additional information about the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors that occurred during the batch operation.',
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
  results: Schema.Array(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array containing the results of the batch operation. Each result corresponds to an object processed in the batch.',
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

export type BatchResponseSchema = Schema.Schema.Type<typeof BatchResponseSchema>

export const PublicAssociationDefinitionConfigurationUpdateResultSchema = Schema.Struct({
  category: Schema.Literals([
    'HUBSPOT_DEFINED',
    'INTEGRATOR_DEFINED',
    'USER_DEFINED',
    'WORK',
  ]).annotate({
    description:
      'The category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
    jsonSchemaExamples: [null],
  }),
  typeId: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer value used to uniquely identify a specific association type within its Association Category.',
    jsonSchemaExamples: [null],
  }),
  userEnforcedMaxToObjectIds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum number of object IDs that a user can enforce for associations.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationDefinitionConfigurationUpdateResultSchema = Schema.Schema.Type<
  typeof PublicAssociationDefinitionConfigurationUpdateResultSchema
>

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema =
  Schema.Struct({
    completedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch update operation was completed.',
      jsonSchemaExamples: [null],
    }),
    links: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate(
        {
          description:
            'URLs linking to documentation or resources associated with the batch update operation.',
          jsonSchemaExamples: [null],
        },
      ),
    ),
    requestedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date and time when the batch update operation was requested.',
        jsonSchemaExamples: [null],
      }),
    ),
    results: Schema.Array(PublicAssociationDefinitionConfigurationUpdateResultSchema).annotate({
      description:
        'An array of results from the batch update operation. Each item in the array is a PublicAssociationDefinitionConfigurationUpdateResult object.',
      jsonSchemaExamples: [null],
    }),
    startedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch update operation started.',
      jsonSchemaExamples: [null],
    }),
    status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
      description:
        'The current status of the batch update operation, which can be CANCELED, COMPLETE, PENDING, or PROCESSING.',
      jsonSchemaExamples: [null],
    }),
  }).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema =
  Schema.Schema.Type<typeof BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema>

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema =
  Schema.Struct({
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
          'An array of errors encountered during the batch operation, each detailing a specific issue that occurred.',
        jsonSchemaExamples: [null],
      }),
    ),
    links: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate(
        {
          description:
            'A map of link names to associated URIs, providing additional information or resources related to the batch operation.',
          jsonSchemaExamples: [null],
        },
      ),
    ),
    numErrors: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of errors encountered during the batch operation.',
        jsonSchemaExamples: [null],
      }),
    ),
    requestedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        jsonSchemaExamples: [null],
      }),
    ),
    results: Schema.Array(PublicAssociationDefinitionConfigurationUpdateResultSchema).annotate({
      description:
        'An array of results from the batch operation, each representing an update result for a public association definition configuration.',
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

export type BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema =
  Schema.Schema.Type<
    typeof BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema
  >

export const PublicAssociationDefinitionUserConfigurationSchema = Schema.Struct({
  category: Schema.Literals([
    'HUBSPOT_DEFINED',
    'INTEGRATOR_DEFINED',
    'USER_DEFINED',
    'WORK',
  ]).annotate({
    description:
      'The category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A descriptor providing context about the relationship between associated records.',
      jsonSchemaExamples: [null],
    }),
  ),
  typeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'A unique integer identifier for the association type within its category.',
    jsonSchemaExamples: [null],
  }),
  userEnforcedMaxToObjectIds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of target object IDs that a user can enforce in an association.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationDefinitionUserConfigurationSchema = Schema.Schema.Type<
  typeof PublicAssociationDefinitionUserConfigurationSchema
>

export const BatchResponsePublicAssociationDefinitionUserConfigurationSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A collection of URLs linking to related documentation or resources associated with the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was requested.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PublicAssociationDefinitionUserConfigurationSchema).annotate({
    description:
      'An array of user configurations for public association definitions, representing the outcome of the batch operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The current status of the batch operation, which can be CANCELED, COMPLETE, PENDING, or PROCESSING.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePublicAssociationDefinitionUserConfigurationSchema = Schema.Schema.Type<
  typeof BatchResponsePublicAssociationDefinitionUserConfigurationSchema
>

export const BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema =
  Schema.Struct({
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
          'An array of errors encountered during the batch operation, each item detailing a specific error.',
        jsonSchemaExamples: [null],
      }),
    ),
    links: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate(
        {
          description:
            'An object containing key-value pairs where each key is a link name and each value is a URI string related to the operation.',
          jsonSchemaExamples: [null],
        },
      ),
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
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        jsonSchemaExamples: [null],
      }),
    ),
    results: Schema.Array(PublicAssociationDefinitionUserConfigurationSchema).annotate({
      description:
        'An array of results from the batch operation, each item representing a public association definition user configuration.',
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

export type BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema =
  Schema.Schema.Type<
    typeof BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema
  >

export const CollectionResponseAssociationSpecWithLabelNoPagingSchema = Schema.Struct({
  results: Schema.Array(AssociationSpecWithLabelSchema).annotate({
    description:
      'An array of association specifications with labels, where each item defines a specific association type between two object types. Each specification includes details such as category, typeId, and labels.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseAssociationSpecWithLabelNoPagingSchema = Schema.Schema.Type<
  typeof CollectionResponseAssociationSpecWithLabelNoPagingSchema
>

export const CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema =
  Schema.Struct({
    results: Schema.Array(PublicAssociationDefinitionUserConfigurationSchema).annotate({
      description:
        'An array of PublicAssociationDefinitionUserConfiguration objects, each representing a user configuration for an association definition.',
      jsonSchemaExamples: [null],
    }),
  }).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema =
  Schema.Schema.Type<
    typeof CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema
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

export const PublicAssociationDefinitionCreateRequestSchema = Schema.Struct({
  inverseLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional descriptor that clarifies the reverse relationship in the association.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.String.annotate({
    description:
      'A descriptor that provides context about the relationship between two associated CRM objects.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The unique identifier for the association definition.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationDefinitionCreateRequestSchema = Schema.Schema.Type<
  typeof PublicAssociationDefinitionCreateRequestSchema
>

export const PublicAssociationDefinitionUpdateRequestSchema = Schema.Struct({
  associationTypeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The unique identifier for the association type.',
    jsonSchemaExamples: [null],
  }),
  inverseLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional descriptor for the inverse relationship between associated records.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.String.annotate({
    description:
      'A descriptor that provides context about the relationship between associated records.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationDefinitionUpdateRequestSchema = Schema.Schema.Type<
  typeof PublicAssociationDefinitionUpdateRequestSchema
>
