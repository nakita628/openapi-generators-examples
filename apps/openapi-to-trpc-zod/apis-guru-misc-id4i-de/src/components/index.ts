import * as z from 'zod'

export const AccountCredentialsSchema = z.object({
  login: z.string().exactOptional(),
  password: z.string().exactOptional(),
})

export type AccountCredentialsSchema = z.infer<typeof AccountCredentialsSchema>

export const AddApiKeyPrivilegeRequestSchema = z.object({ privilege: z.string() })

export type AddApiKeyPrivilegeRequestSchema = z.infer<typeof AddApiKeyPrivilegeRequestSchema>

export const AddPartnerRequestSchema = z.object({
  organizationId: z
    .string()
    .meta({
      description: 'The namespace of the partner organization to add',
      examples: ['org.acme'],
    }),
})

export type AddPartnerRequestSchema = z.infer<typeof AddPartnerRequestSchema>

type ApiErrorType = {
  code:
    | 'ERR_REGISTRATION_VERIFICATION_NO_TOKEN'
    | 'ERR_REGISTRATION_VERIFICATION_INVALID_TOKEN'
    | 'ERR_REGISTRATION_VERIFICATION_EXPIRED_TOKEN'
    | 'ERR_AUTHENTICATION_NO_TOKEN'
    | 'ERR_AUTHENTICATION_INVALID_TOKEN'
    | 'ERR_AUTHENTICATION_EXPIRED_TOKEN'
    | 'ERR_AUTHENTICATION_FAILED'
    | 'ERR_AUTHORIZATION_MISSING_PRIVILEGES'
    | 'ERR_AUTHORIZATION_FORBIDDEN'
    | 'ERR_AUTHORIZATION_REQUIRE_USER'
    | 'ERR_INPUT_VALIDATION_FAILED'
    | 'ERR_FIELD_INPUT_VALIDATION_FAILED'
    | 'ERR_VALIDATION_CONSTRAINT_FAILED'
    | 'ERR_INPUT_NOT_READABLE'
    | 'ERR_INVALID_INPUT_PARAMETER'
    | 'ERR_GUID_CREATION'
    | 'ERR_INVALID_ID4N_OBJECT_TYPE'
    | 'ERR_MISSING_BILLING_INFORMATION'
    | 'ERR_COLLECTION_UPDATE_DENIED'
    | 'ERR_ENTITY_NOT_FOUND'
    | 'ERR_ENTITY_TOO_BIG'
    | 'ERR_DUPLICATE'
    | 'ERR_INTERNAL'
    | 'ERR_UNKNOWN'
    | 'ERR_INVALID_ORGANIZATION_USERROLE'
    | 'ERR_ORGANIZATION_ROLE_INCONSISTENCY'
    | 'ERR_ORGANIZATION_NOT_DELETABLE'
    | 'ERR_USER_ALREADY_IN_ORGANIZATION'
    | 'ERR_USER_INVITATION_NEEDS_MINIMUM_ONE_ROLE'
    | 'ERR_USER_INVITATION_SPECIFY_EMAIL_OR_USERNAME'
    | 'ERR_USER_DEACTIVATED'
    | 'ERR_LANGUAGE_NOT_SUPPORTED'
    | 'ERR_EMAIL_MISSING_TEMPLATE_PARAM'
    | 'ERR_EMAIL_TEMPLATE_NOT_AVAILABLE'
    | 'ERR_EMAIL_PREPARATION_FAILED'
    | 'ERR_IMAGE_CONVERSION'
    | 'ERR_UPLOAD_TOO_LARGE'
    | 'ERR_INVALID_ALIAS_TYPE'
    | 'ERR_INVALID_URI_TEMPLATE'
    | 'ERR_INVALID_URI_TEMPLATE_VARIABLE'
    | 'ERR_INVALID_NAMESPACE'
    | 'ERR_INVALID_PROPERTY_KEY'
    | 'ERR_INVALID_FILTER'
    | 'ERR_NAMESPACE_ALREADY_EXISTS'
    | 'ERR_INSECURE_PASSWORD'
    | 'ERR_TRANSFER_DENIED'
    | 'ERR_INVALID_PHYSICAL_STATE'
    | 'ERR_INVALID_HISTORY_PROPERTY_NAMESPACE'
    | 'ERR_INVALID_HISTORY_PROPERTY_VALUE'
    | 'ERR_ORGA_CANNOT_BE_OWN_PARTNER'
    | 'ERR_INVALID_GS1_CODE'
    | 'ERR_INVALID_GS1_CHAR_IN_CODE'
    | 'ERR_INVALID_GS1_CODE_NOT_UNIQUE'
    | 'ERR_INVALID_GS1_GTIN'
    | 'ERR_GS1_CODE_CURRENTLY_UNSUPPORTED'
  errorId: string
  errorList: ApiErrorType[]
  message: string
}

export const ApiErrorSchema: z.ZodType<ApiErrorType> = z.object({
  code: z.enum([
    'ERR_REGISTRATION_VERIFICATION_NO_TOKEN',
    'ERR_REGISTRATION_VERIFICATION_INVALID_TOKEN',
    'ERR_REGISTRATION_VERIFICATION_EXPIRED_TOKEN',
    'ERR_AUTHENTICATION_NO_TOKEN',
    'ERR_AUTHENTICATION_INVALID_TOKEN',
    'ERR_AUTHENTICATION_EXPIRED_TOKEN',
    'ERR_AUTHENTICATION_FAILED',
    'ERR_AUTHORIZATION_MISSING_PRIVILEGES',
    'ERR_AUTHORIZATION_FORBIDDEN',
    'ERR_AUTHORIZATION_REQUIRE_USER',
    'ERR_INPUT_VALIDATION_FAILED',
    'ERR_FIELD_INPUT_VALIDATION_FAILED',
    'ERR_VALIDATION_CONSTRAINT_FAILED',
    'ERR_INPUT_NOT_READABLE',
    'ERR_INVALID_INPUT_PARAMETER',
    'ERR_GUID_CREATION',
    'ERR_INVALID_ID4N_OBJECT_TYPE',
    'ERR_MISSING_BILLING_INFORMATION',
    'ERR_COLLECTION_UPDATE_DENIED',
    'ERR_ENTITY_NOT_FOUND',
    'ERR_ENTITY_TOO_BIG',
    'ERR_DUPLICATE',
    'ERR_INTERNAL',
    'ERR_UNKNOWN',
    'ERR_INVALID_ORGANIZATION_USERROLE',
    'ERR_ORGANIZATION_ROLE_INCONSISTENCY',
    'ERR_ORGANIZATION_NOT_DELETABLE',
    'ERR_USER_ALREADY_IN_ORGANIZATION',
    'ERR_USER_INVITATION_NEEDS_MINIMUM_ONE_ROLE',
    'ERR_USER_INVITATION_SPECIFY_EMAIL_OR_USERNAME',
    'ERR_USER_DEACTIVATED',
    'ERR_LANGUAGE_NOT_SUPPORTED',
    'ERR_EMAIL_MISSING_TEMPLATE_PARAM',
    'ERR_EMAIL_TEMPLATE_NOT_AVAILABLE',
    'ERR_EMAIL_PREPARATION_FAILED',
    'ERR_IMAGE_CONVERSION',
    'ERR_UPLOAD_TOO_LARGE',
    'ERR_INVALID_ALIAS_TYPE',
    'ERR_INVALID_URI_TEMPLATE',
    'ERR_INVALID_URI_TEMPLATE_VARIABLE',
    'ERR_INVALID_NAMESPACE',
    'ERR_INVALID_PROPERTY_KEY',
    'ERR_INVALID_FILTER',
    'ERR_NAMESPACE_ALREADY_EXISTS',
    'ERR_INSECURE_PASSWORD',
    'ERR_TRANSFER_DENIED',
    'ERR_INVALID_PHYSICAL_STATE',
    'ERR_INVALID_HISTORY_PROPERTY_NAMESPACE',
    'ERR_INVALID_HISTORY_PROPERTY_VALUE',
    'ERR_ORGA_CANNOT_BE_OWN_PARTNER',
    'ERR_INVALID_GS1_CODE',
    'ERR_INVALID_GS1_CHAR_IN_CODE',
    'ERR_INVALID_GS1_CODE_NOT_UNIQUE',
    'ERR_INVALID_GS1_GTIN',
    'ERR_GS1_CODE_CURRENTLY_UNSUPPORTED',
  ]),
  errorId: z.string(),
  errorList: z.array(z.lazy(() => ApiErrorSchema)),
  message: z.string(),
})

export type ApiErrorSchema = z.infer<typeof ApiErrorSchema>

export const ApiKeyChangeRequestSchema = z.object({
  active: z.boolean().exactOptional(),
  newLabel: z.string().min(5).max(50),
})

export type ApiKeyChangeRequestSchema = z.infer<typeof ApiKeyChangeRequestSchema>

export const ApiKeyCreationRequestSchema = z.object({
  label: z.string().min(5).max(50),
  organizationId: z.string().meta({ examples: ['de.acme'] }),
  secret: z.string().min(10).max(500),
})

export type ApiKeyCreationRequestSchema = z.infer<typeof ApiKeyCreationRequestSchema>

export const ApiKeyPresentationSchema = z.object({
  active: z.boolean().meta({ description: 'Whether this API key is active', examples: [true] }),
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The UTC unix timestamp of when this api key has been created',
      examples: [1517232722],
    }),
  createdBy: z.string().meta({ examples: ['user123'] }),
  key: z
    .string()
    .meta({
      description: 'The api key identifier',
      examples: ['39978f49-6ff1-4147-bf0f-9910185084b7'],
    }),
  label: z
    .string()
    .meta({ description: 'The label / name of the api key', examples: ['My Api Key'] }),
  organizationId: z
    .string()
    .meta({
      description: 'The organization namespace this api key belongs to',
      examples: ['de.acme'],
    }),
})

export type ApiKeyPresentationSchema = z.infer<typeof ApiKeyPresentationSchema>

export const ApiKeyPrivilegeSchema = z.object({
  id4nAssociated: z.boolean(),
  privilege: z.string(),
})

export type ApiKeyPrivilegeSchema = z.infer<typeof ApiKeyPrivilegeSchema>

export const ApiKeyPrivilegeInfoSchema = z.object({
  allowsBillableOperations: z.boolean().exactOptional(),
  helpText: z.string().exactOptional(),
  id4nAssociated: z.boolean(),
  name: z.string(),
})

export type ApiKeyPrivilegeInfoSchema = z.infer<typeof ApiKeyPrivilegeInfoSchema>

export const AppInfoPresentationSchema = z.object({
  branch: z.string().exactOptional(),
  commitTime: z.string().exactOptional(),
  name: z.string().exactOptional(),
  productionMode: z.boolean().exactOptional(),
  revision: z.string().exactOptional(),
  version: z.string().exactOptional(),
})

export type AppInfoPresentationSchema = z.infer<typeof AppInfoPresentationSchema>

export const BillingPositionSchema = z.object({
  amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  count: z.number(),
  description: z.string(),
  service: z.string(),
  singlePrice: z.number(),
  sum: z.number(),
  unit: z.string(),
})

export type BillingPositionSchema = z.infer<typeof BillingPositionSchema>

export const ChangeLogEntrySchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique id of the changelog entry',
        examples: ['e100123'],
        readOnly: true,
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'The message as template or rendered as plain text',
        examples: ['User {{&user}} has changed the title of {{&object}}'],
        readOnly: true,
      })
      .exactOptional(),
    messageProperties: z
      .record(z.string(), z.object({}))
      .meta({
        description:
          'The values of the properties in the message. May be nested as object with a value field ',
        examples: [{ object: 'nearly every object', user: { type: 'user', value: 'a.vratny' } }],
        readOnly: true,
      })
      .exactOptional(),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The UTC unix timestamp when this change occurred',
        examples: [1517232722],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A changelog entry' })

export type ChangeLogEntrySchema = z.infer<typeof ChangeLogEntrySchema>

export const ChangeRoleRequestSchema = z.object({ roles: z.array(z.string()).exactOptional() })

export type ChangeRoleRequestSchema = z.infer<typeof ChangeRoleRequestSchema>

export const CompleteUserRegistrationRequestSchema = z.object({
  password: z.string().min(8).max(99),
  username: z.string().regex(/[a-zA-Z0-9_.-]{6,50}/),
  verificationToken: z.string(),
})

export type CompleteUserRegistrationRequestSchema = z.infer<
  typeof CompleteUserRegistrationRequestSchema
>

export const CountrySchema = z.object({ code: z.string(), name: z.string() })

export type CountrySchema = z.infer<typeof CountrySchema>

export const CreateCollectionRequestSchema = z.object({
  label: z.string().min(5).max(128).exactOptional(),
  length: z.int32().min(6).max(255),
  organizationId: z.string().meta({ examples: ['de.acme'] }),
  type: z.enum(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION']),
})

export type CreateCollectionRequestSchema = z.infer<typeof CreateCollectionRequestSchema>

export const CreateGuidRequestSchema = z
  .object({
    count: z
      .int32()
      .min(1)
      .max(1000)
      .meta({ description: 'The total number of GUIDs to create', examples: [1] }),
    length: z
      .int32()
      .min(7)
      .max(255)
      .meta({ description: 'The charactersequence length of the GUID', examples: [40] }),
    organizationId: z
      .string()
      .meta({
        description:
          'The namespace of the organization where the generated GUIDs should be assigned.',
        examples: ['de.acme'],
      }),
  })
  .meta({ description: 'GUID creation information' })

export type CreateGuidRequestSchema = z.infer<typeof CreateGuidRequestSchema>

export const VisibilitySchema = z.object({
  public: z
    .boolean()
    .meta({
      description: 'Document is publicly readable (if ID4N is owned by the same organization)',
      examples: [true],
    })
    .exactOptional(),
  sharedOrganizationIds: z
    .array(z.string())
    .meta({
      description: 'Document is readable by these organizations (independend of ID4N ownership)',
      examples: [['de.acme', 'com.porsche', 'de.bluerain']],
    })
    .exactOptional(),
})

export type VisibilitySchema = z.infer<typeof VisibilitySchema>

export const DocumentSchema = z.object({
  filename: z
    .string()
    .meta({ description: 'File Name', examples: ['publicInfo.pdf'] })
    .exactOptional(),
  mimeType: z
    .string()
    .meta({ description: 'Mime Type', examples: ['text/plain'] })
    .exactOptional(),
  ownerOrganizationId: z
    .string()
    .meta({
      description: "The organization's namespace which owns the document",
      examples: ['de.bluerain'],
      readOnly: true,
    })
    .exactOptional(),
  visibility: VisibilitySchema.exactOptional(),
})

export type DocumentSchema = z.infer<typeof DocumentSchema>

export const VisibilityUpdateSchema = z.object({
  public: z
    .boolean()
    .meta({
      description: 'Document is publicly readable (if ID4N is owned by the same organization)',
      examples: [true],
    })
    .exactOptional(),
  sharedWithOrganizationIds: z
    .array(z.string())
    .meta({
      description: 'Document is readable by these organizations (independend of ID4N ownership)',
      examples: [['de.acme', 'com.porsche', 'de.bluerain']],
    })
    .exactOptional(),
})

export type VisibilityUpdateSchema = z.infer<typeof VisibilityUpdateSchema>

export const DocumentUpdateSchema = z.object({
  filename: z
    .string()
    .meta({ description: 'File Name', examples: ['publicInfo.pdf'] })
    .exactOptional(),
  mimeType: z
    .string()
    .meta({ description: 'Mime Type', examples: ['text/plain'] })
    .exactOptional(),
  visibility: VisibilityUpdateSchema.exactOptional(),
})

export type DocumentUpdateSchema = z.infer<typeof DocumentUpdateSchema>

export const GuidSchema = z.object({
  createdTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The UTC unix timestamp of when this GUID has been created',
      examples: [1517232722],
      readOnly: true,
    })
    .exactOptional(),
  holderOrganizationId: z
    .string()
    .meta({ description: 'Organization namespace of the GUID holder', readOnly: true })
    .exactOptional(),
  id4n: z
    .string()
    .meta({ description: 'The ID', examples: ['3THvgrWxqgTFC4'], readOnly: true })
    .exactOptional(),
  ownerOrganizationId: z
    .string()
    .meta({ description: 'Organization namespace of the GUID owner', readOnly: true })
    .exactOptional(),
  physicalState: z
    .enum(['UNATTACHED', 'ATTACHED', 'DETACHED'])
    .meta({ description: 'Physical attachment state of the GUID' })
    .exactOptional(),
  properties: z
    .record(z.string(), z.string())
    .meta({
      description: 'The properties of the organization',
      examples: ['de.example'],
      readOnly: true,
    })
    .exactOptional(),
})

export type GuidSchema = z.infer<typeof GuidSchema>

export const GuidAliasSchema = z.object({
  alias: z
    .string()
    .min(1)
    .max(255)
    .meta({ description: 'An alias', examples: ['alias'] }),
})

export type GuidAliasSchema = z.infer<typeof GuidAliasSchema>

export const GuidCollectionSchema = z.object({
  createdTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The UTC unix timestamp of when this collection has been created',
      readOnly: true,
    })
    .exactOptional(),
  holderOrganizationId: z
    .string()
    .meta({ description: 'Organization namespace of the holder of the collection' })
    .exactOptional(),
  id4n: z.string().meta({ description: 'The ID', readOnly: true }).exactOptional(),
  label: z.string().min(5).max(128).exactOptional(),
  ownerOrganizationId: z
    .string()
    .meta({ description: 'Organization namespace of the collection owner', readOnly: true })
    .exactOptional(),
  physicalState: z
    .enum(['UNATTACHED', 'ATTACHED', 'DETACHED'])
    .meta({ description: 'Physical attachment state of the collection' })
    .exactOptional(),
  type: z
    .enum(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION'])
    .meta({ readOnly: true })
    .exactOptional(),
})

export type GuidCollectionSchema = z.infer<typeof GuidCollectionSchema>

export const HistoryItemSchema = z
  .object({
    additionalProperties: z
      .record(z.string(), z.string())
      .meta({ description: 'History items custom additional properties' })
      .exactOptional(),
    organizationId: z
      .string()
      .meta({ description: 'Originator of the history item', examples: ['org.acme'] }),
    ownerOrganizationId: z
      .string()
      .meta({ description: 'Owner of the history item', examples: ['de.bluerain'], readOnly: true })
      .exactOptional(),
    sequenceId: z
      .int32()
      .meta({
        description:
          'Forms the primary key of the history item together with the GUID and the organizationId',
        examples: [9784],
        readOnly: true,
      })
      .exactOptional(),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'History item timestamp', examples: [1517232722], readOnly: true })
      .exactOptional(),
    type: z
      .enum([
        'CREATED',
        'DESTROYED',
        'RECYCLED',
        'SHIPMENT_PREPARED',
        'STORED',
        'RETRIEVED_FROM_STORAGE',
        'PACKAGED',
        'DISPATCHED',
        'RECEIVED',
        'DELIVERY_REFUSED',
        'REPROCESSING_STARTED',
        'REPROCESSING_STEP_STARTED',
        'REPROCESSING_STEP_CANCELLED',
        'REPROCESSING_STEP_FINISHED',
        'REPROCESSING_CANCELLED',
        'REPROCESSING_FINISHED',
        'DISASSEMBLED',
        'MAINTENANCE_STARTED',
        'MAINTENANCE_STEP_STARTED',
        'MAINTENANCE_STEP_CANCELLED',
        'MAINTENANCE_STEP_FINISHED',
        'MAINTENANCE_CANCELLED',
        'MAINTENANCE_FINISHED',
        'PRODUCTION_STARTED',
        'PRODUCTION_CANCELLED',
        'PRODUCTION_FINISHED',
        'PRODUCTION_STEP_STARTED',
        'PRODUCTION_STEP_CANCELLED',
        'PRODUCTION_STEP_FINISHED',
        'QUALITY_CHECK_PERFORMED',
      ])
      .meta({ description: 'Type of the history item', examples: ['DISPATCHED'] }),
    visibility: VisibilitySchema.exactOptional(),
  })
  .meta({ description: 'GUID history item' })

export type HistoryItemSchema = z.infer<typeof HistoryItemSchema>

export const HistoryItemUpdateSchema = z
  .object({
    organizationId: z
      .string()
      .meta({
        description:
          'New organization id displayed for this item. If given, must match the holder of GUID and the organization the history item is found under.',
        examples: ['de.acme'],
      })
      .exactOptional(),
    visibility: VisibilitySchema.exactOptional(),
  })
  .meta({ description: 'GUID history item update (diff patch)' })

export type HistoryItemUpdateSchema = z.infer<typeof HistoryItemUpdateSchema>

export const Id4nSchema = z.object({
  id4n: z
    .string()
    .meta({ description: 'The ID', examples: ['3THvgrWxqgTFC4'] })
    .exactOptional(),
})

export type Id4nSchema = z.infer<typeof Id4nSchema>

export const Id4nPresentationSchema = z.object({
  createdTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The UTC unix timestamp of when this ID has been created',
      examples: [1517232722],
      readOnly: true,
    })
    .exactOptional(),
  holderOrganizationId: z
    .string()
    .meta({
      description: 'Organization namespace of the holder of the ID',
      examples: ['de.example'],
      readOnly: true,
    })
    .exactOptional(),
  id4n: z
    .string()
    .meta({ description: 'The ID', examples: ['3THvgrWxqgTFC4'], readOnly: true })
    .exactOptional(),
  label: z.string().meta({ readOnly: true }).exactOptional(),
  ownerOrganizationId: z
    .string()
    .meta({
      description: 'Organization namespace of the ID owner',
      examples: ['org.acme'],
      readOnly: true,
    })
    .exactOptional(),
  properties: z
    .record(z.string(), z.string())
    .meta({
      description: 'The properties of the organization',
      examples: ['de.example'],
      readOnly: true,
    })
    .exactOptional(),
  type: z
    .enum(['GUID', 'ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION'])
    .meta({ description: 'The type of ID', readOnly: true })
    .exactOptional(),
})

export type Id4nPresentationSchema = z.infer<typeof Id4nPresentationSchema>

export const Id4nPropertiesSchema = z
  .object({
    id4n: z.string().meta({ description: 'The ID4n' }).exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({ description: 'The properties of the ID4n' })
      .exactOptional(),
  })
  .meta({ description: 'An id4n with its properties' })

export type Id4nPropertiesSchema = z.infer<typeof Id4nPropertiesSchema>

export const ListOfGS1sSchema = z
  .object({
    codes: z.array(z.string()).meta({ description: 'A list of GS1/MAPP codes.' }).exactOptional(),
  })
  .meta({ description: 'A list of GS1/MAPP codes' })

export type ListOfGS1sSchema = z.infer<typeof ListOfGS1sSchema>

export const ImportGS1CodesRequestSchema = z
  .object({
    listOfGS1s: ListOfGS1sSchema,
    organizationId: z
      .string()
      .meta({
        description: 'The organization where the GS1/Mapp code is imported.',
        examples: ['de.acme'],
      }),
  })
  .meta({ description: 'GS1/MAPP codes import information' })

export type ImportGS1CodesRequestSchema = z.infer<typeof ImportGS1CodesRequestSchema>

export const ListOfId4nPropertiesSchema = z
  .object({
    list: z
      .array(Id4nPropertiesSchema)
      .meta({ description: 'A list containing the id4n with its properties.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of id4n properties' })

export type ListOfId4nPropertiesSchema = z.infer<typeof ListOfId4nPropertiesSchema>

export const ListOfId4nsSchema = z
  .object({ id4ns: z.array(z.string()).meta({ description: 'A list of id4ns.' }).exactOptional() })
  .meta({ description: 'A list of id4ns' })

export type ListOfId4nsSchema = z.infer<typeof ListOfId4nsSchema>

export const OrganizationSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The id of the organization ( Deprecated: Use namespace instead. )',
        examples: [100],
        readOnly: true,
      })
      .exactOptional(),
    logoURL: z
      .string()
      .meta({
        description: 'URL to a logo of the organization',
        examples: ['/api/v1/public/images/abcdef'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .min(3)
      .max(254)
      .meta({ description: 'The name of the organization', examples: ['ACME Inc.'] }),
    namespace: z
      .string()
      .min(3)
      .max(255)
      .meta({ description: 'The namespace of the organization', examples: ['de.acme'] }),
  })
  .meta({ description: 'An organization' })

export type OrganizationSchema = z.infer<typeof OrganizationSchema>

export const OrganizationAddressSchema = z.object({
  city: z
    .string()
    .min(2)
    .max(99)
    .meta({ examples: ['MyCity'] }),
  companyName: z
    .string()
    .min(0)
    .max(254)
    .meta({ examples: ['ACME Inc.'] })
    .exactOptional(),
  countryCode: z
    .string()
    .min(0)
    .max(2)
    .meta({ description: 'The ISO 3166 two-letter country code', examples: ['DE'] }),
  countryName: z
    .string()
    .meta({ description: 'The country name', examples: ['Germany'], readOnly: true })
    .exactOptional(),
  firstname: z
    .string()
    .min(0)
    .max(255)
    .meta({ examples: ['Max'] }),
  lastname: z
    .string()
    .min(0)
    .max(255)
    .meta({ examples: ['Muster'] }),
  postCode: z
    .string()
    .min(2)
    .max(40)
    .meta({ examples: [12345] }),
  street: z
    .string()
    .min(3)
    .max(254)
    .meta({ examples: ['Examplestreet 1'] }),
  telephone: z
    .string()
    .min(0)
    .max(99)
    .meta({ description: 'The telephone number e.g.', examples: ['+49 8088 12345'] })
    .exactOptional(),
})

export type OrganizationAddressSchema = z.infer<typeof OrganizationAddressSchema>

export const OrganizationUpdateSchema = z
  .object({
    name: z
      .string()
      .min(3)
      .max(254)
      .meta({ description: 'The name of the organization', examples: ['ACME Inc.'] })
      .exactOptional(),
  })
  .meta({ description: 'An organization' })

export type OrganizationUpdateSchema = z.infer<typeof OrganizationUpdateSchema>

export const OrganizationUserInvitationSchema = z.object({
  email: z.string().exactOptional(),
  roles: z.array(z.string()),
  userName: z.string().exactOptional(),
})

export type OrganizationUserInvitationSchema = z.infer<typeof OrganizationUserInvitationSchema>

export const OrganizationUserInvitationListRequestSchema = z.object({
  invitations: z.array(OrganizationUserInvitationSchema),
})

export type OrganizationUserInvitationListRequestSchema = z.infer<
  typeof OrganizationUserInvitationListRequestSchema
>

export const PaginatedResponseOfApiKeyPresentationSchema = z.object({
  elements: z.array(ApiKeyPresentationSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfApiKeyPresentationSchema = z.infer<
  typeof PaginatedResponseOfApiKeyPresentationSchema
>

export const PaginatedResponseOfApiKeyPrivilegeSchema = z.object({
  elements: z.array(ApiKeyPrivilegeSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfApiKeyPrivilegeSchema = z.infer<
  typeof PaginatedResponseOfApiKeyPrivilegeSchema
>

export const PaginatedResponseOfApiKeyPrivilegeInfoSchema = z.object({
  elements: z.array(ApiKeyPrivilegeInfoSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfApiKeyPrivilegeInfoSchema = z.infer<
  typeof PaginatedResponseOfApiKeyPrivilegeInfoSchema
>

export const PaginatedResponseOfChangeLogEntrySchema = z.object({
  elements: z.array(ChangeLogEntrySchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfChangeLogEntrySchema = z.infer<
  typeof PaginatedResponseOfChangeLogEntrySchema
>

export const PaginatedResponseOfCountrySchema = z.object({
  elements: z.array(CountrySchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfCountrySchema = z.infer<typeof PaginatedResponseOfCountrySchema>

export const PaginatedResponseOfDocumentSchema = z.object({
  elements: z.array(DocumentSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfDocumentSchema = z.infer<typeof PaginatedResponseOfDocumentSchema>

export const PaginatedResponseOfGuidSchema = z.object({
  elements: z.array(GuidSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfGuidSchema = z.infer<typeof PaginatedResponseOfGuidSchema>

export const PaginatedResponseOfGuidCollectionSchema = z.object({
  elements: z.array(GuidCollectionSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfGuidCollectionSchema = z.infer<
  typeof PaginatedResponseOfGuidCollectionSchema
>

export const PaginatedResponseOfHistoryItemSchema = z.object({
  elements: z.array(HistoryItemSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfHistoryItemSchema = z.infer<
  typeof PaginatedResponseOfHistoryItemSchema
>

export const PaginatedResponseOfId4nPresentationSchema = z.object({
  elements: z.array(Id4nPresentationSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfId4nPresentationSchema = z.infer<
  typeof PaginatedResponseOfId4nPresentationSchema
>

export const PaginatedResponseOfOrganizationSchema = z.object({
  elements: z.array(OrganizationSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfOrganizationSchema = z.infer<
  typeof PaginatedResponseOfOrganizationSchema
>

export const PartnerOrganizationSchema = z
  .object({
    logoURL: z
      .string()
      .meta({
        description: 'URL to a logo of the organization',
        examples: ['/api/v1/public/images/abcdef'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .min(3)
      .max(254)
      .meta({
        description: 'The name of the organization',
        examples: ['ACME Inc.'],
        readOnly: true,
      })
      .exactOptional(),
    namespace: z
      .string()
      .min(3)
      .max(255)
      .meta({
        description: 'The namespace of the organization',
        examples: ['de.acme'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A partner organization' })

export type PartnerOrganizationSchema = z.infer<typeof PartnerOrganizationSchema>

export const PaginatedResponseOfPartnerOrganizationSchema = z.object({
  elements: z.array(PartnerOrganizationSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfPartnerOrganizationSchema = z.infer<
  typeof PaginatedResponseOfPartnerOrganizationSchema
>

export const RoleSchema = z.object({
  name: z.string().exactOptional(),
  privileges: z.array(z.string()).exactOptional(),
})

export type RoleSchema = z.infer<typeof RoleSchema>

export const PaginatedResponseOfRoleSchema = z.object({
  elements: z.array(RoleSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfRoleSchema = z.infer<typeof PaginatedResponseOfRoleSchema>

export const UserPresentationSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type UserPresentationSchema = z.infer<typeof UserPresentationSchema>

export const PaginatedResponseOfUserPresentationSchema = z.object({
  elements: z.array(UserPresentationSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfUserPresentationSchema = z.infer<
  typeof PaginatedResponseOfUserPresentationSchema
>

export const UserRolesSchema = z.object({
  roles: z.array(z.string()).exactOptional(),
  user: UserPresentationSchema.exactOptional(),
})

export type UserRolesSchema = z.infer<typeof UserRolesSchema>

export const PaginatedResponseOfUserRolesSchema = z.object({
  elements: z.array(UserRolesSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfUserRolesSchema = z.infer<typeof PaginatedResponseOfUserRolesSchema>

export const PaginatedResponseOfstringSchema = z.object({
  elements: z.array(z.string()),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfstringSchema = z.infer<typeof PaginatedResponseOfstringSchema>

export const PasswordResetRequestSchema = z.object({ username: z.string() })

export type PasswordResetRequestSchema = z.infer<typeof PasswordResetRequestSchema>

export const PasswordResetVerificationRequestSchema = z.object({
  password: z.string(),
  token: z.string(),
})

export type PasswordResetVerificationRequestSchema = z.infer<
  typeof PasswordResetVerificationRequestSchema
>

export const PublicImagePresentationSchema = z.object({
  uri: z
    .string()
    .meta({
      description: 'The uri/url of the image',
      examples: ['/api/v1/public/image/bc671c63-4a9b-46e7-8c59-9bbe1917e6cc'],
      readOnly: true,
    })
    .exactOptional(),
})

export type PublicImagePresentationSchema = z.infer<typeof PublicImagePresentationSchema>

export const QueuePresentationSchema = z.object({
  active: z.boolean().meta({ examples: [true] }),
  id: z.string().meta({ examples: ['<default>'] }),
  waitingMessages: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The count of queued messages', examples: [true] })
    .exactOptional(),
})

export type QueuePresentationSchema = z.infer<typeof QueuePresentationSchema>

export const QueueUpdateRequestSchema = z.object({
  active: z
    .boolean()
    .meta({
      description: 'If this value is set to false the queue will be deleted.',
      examples: [true],
    })
    .exactOptional(),
  id: z
    .string()
    .meta({ examples: ['<default>'] })
    .exactOptional(),
  purgeQueue: z
    .boolean()
    .meta({
      description: 'Set this value to true if you want to purge the queue.',
      examples: [false],
    })
    .exactOptional(),
})

export type QueueUpdateRequestSchema = z.infer<typeof QueueUpdateRequestSchema>

export const RegistrationVerificationTokenPresentationSchema = z.object({ token: z.string() })

export type RegistrationVerificationTokenPresentationSchema = z.infer<
  typeof RegistrationVerificationTokenPresentationSchema
>

export const RemoveApiKeyPrivilegeRequestSchema = z.object({ privilege: z.string() })

export type RemoveApiKeyPrivilegeRequestSchema = z.infer<typeof RemoveApiKeyPrivilegeRequestSchema>

export const RemovePartnerRequestSchema = z.object({
  organizationId: z
    .string()
    .meta({
      description: 'The namespace of the partner organization to remove',
      examples: ['org.acme'],
    }),
})

export type RemovePartnerRequestSchema = z.infer<typeof RemovePartnerRequestSchema>

export const RouteSchema = z.object({
  params: z.record(z.string(), z.string()),
  priority: z.int32().exactOptional(),
  public: z.boolean(),
  type: z.string(),
  validUntil: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type RouteSchema = z.infer<typeof RouteSchema>

export const RoutingOptionsSchema = z.object({ deleteOutdatedRoutes: z.boolean().exactOptional() })

export type RoutingOptionsSchema = z.infer<typeof RoutingOptionsSchema>

export const RoutingFileSchema = z.object({
  options: RoutingOptionsSchema.exactOptional(),
  routes: z.array(RouteSchema),
})

export type RoutingFileSchema = z.infer<typeof RoutingFileSchema>

export const RoutingFileRequestSchema = z.object({
  organizationId: z.string().exactOptional(),
  routing: RoutingFileSchema,
})

export type RoutingFileRequestSchema = z.infer<typeof RoutingFileRequestSchema>

export const SendCustomMessageSchema = z.object({
  data: z
    .record(z.string(), z.string())
    .meta({ description: 'Custom data in a map. You may use JSON content', examples: ['x = y'] }),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description: 'The name of the message (organisation specific)',
      examples: ['<event name>'],
    }),
})

export type SendCustomMessageSchema = z.infer<typeof SendCustomMessageSchema>

export const ServiceCostsSchema = z.object({ listing: z.record(z.string(), z.number()) })

export type ServiceCostsSchema = z.infer<typeof ServiceCostsSchema>

export const SimpleMessageResponseSchema = z.object({ message: z.string() })

export type SimpleMessageResponseSchema = z.infer<typeof SimpleMessageResponseSchema>

export const TransferReceiveInfoSchema = z.object({
  organizationId: z
    .string()
    .meta({
      description:
        'Organization to take the ownership of the ID. If the sender chose to keep the ownership, this organization becomes the holder. Otherwise, it becomes the new owner.',
      examples: ['de.id4i'],
    }),
})

export type TransferReceiveInfoSchema = z.infer<typeof TransferReceiveInfoSchema>

export const TransferSendInfoSchema = z.object({
  holderOrganizationId: z
    .string()
    .meta({
      description: 'The current holder of the object',
      examples: ['de.id4i'],
      readOnly: true,
    })
    .exactOptional(),
  keepOwnership: z
    .boolean()
    .meta({
      description: 'Keep the public ownership while transferring the object',
      examples: [true],
    }),
  openForClaims: z
    .boolean()
    .meta({
      description:
        'Allow anyone who knows (or can scan) the ID4N to claim ownership of this object',
      examples: [false],
    }),
  ownerOrganizationId: z
    .string()
    .meta({
      description: 'The current publicly visible owner of the object',
      examples: ['de.bluerain'],
      readOnly: true,
    })
    .exactOptional(),
  recipientOrganizationIds: z
    .array(z.string())
    .meta({
      description: 'Allow only these organizations to obtain this object',
      examples: [['de.acme', 'com.porsche', 'de.bluerain']],
    }),
})

export type TransferSendInfoSchema = z.infer<typeof TransferSendInfoSchema>

export const UserRegistrationRequestSchema = z.object({
  email: z.string(),
  password: z.string().min(8).max(99),
  username: z.string().regex(/[a-zA-Z0-9_.-]{6,50}/),
})

export type UserRegistrationRequestSchema = z.infer<typeof UserRegistrationRequestSchema>

export const UserRegistrationResponseSchema = z.object({
  email: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  message: z.string().exactOptional(),
  username: z.string().exactOptional(),
})

export type UserRegistrationResponseSchema = z.infer<typeof UserRegistrationResponseSchema>

export const WhoIsResponseSchema = z.object({
  aliases: z.record(z.string(), z.string()).exactOptional(),
  organization: OrganizationSchema.exactOptional(),
  organizationAddress: OrganizationAddressSchema.exactOptional(),
})

export type WhoIsResponseSchema = z.infer<typeof WhoIsResponseSchema>
