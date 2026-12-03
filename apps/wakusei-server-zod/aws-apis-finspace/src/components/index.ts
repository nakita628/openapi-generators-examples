import * as z from 'zod'

export const IdTypeSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]{1,26}$/)
  .min(1)
  .max(26)

export type IdTypeSchema = z.infer<typeof IdTypeSchema>

export const EnvironmentArnSchema = z
  .string()
  .regex(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/)
  .min(20)
  .max(2048)

export type EnvironmentArnSchema = z.infer<typeof EnvironmentArnSchema>

export const UrlSchema = z
  .string()
  .regex(/^https?:\/\/[-a-zA-Z0-9+&@#\/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#\/%=~_|]/)
  .min(1)
  .max(1000)

export type UrlSchema = z.infer<typeof UrlSchema>

export const CreateEnvironmentResponseSchema = z.object({
  environmentId: z
    .intersection(
      IdTypeSchema,
      z
        .any()
        .meta({ description: 'The unique identifier for FinSpace environment that you created.' }),
    )
    .exactOptional(),
  environmentArn: z
    .intersection(
      EnvironmentArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the FinSpace environment that you created.',
        }),
    )
    .exactOptional(),
  environmentUrl: z
    .intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description:
            'The sign-in url for the web application of the FinSpace environment you created.',
        }),
    )
    .exactOptional(),
})

export type CreateEnvironmentResponseSchema = z.infer<typeof CreateEnvironmentResponseSchema>

export const TagValueSchema = z
  .string()
  .regex(/^[a-zA-Z0-9+-=._:@ ]+$/)
  .min(1)
  .max(256)

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const SamlMetadataDocumentSchema = z.string().regex(/.*/).min(1000).max(10000000)

export type SamlMetadataDocumentSchema = z.infer<typeof SamlMetadataDocumentSchema>

export const UrnSchema = z
  .string()
  .regex(/^[A-Za-z0-9._\-:\/#\+]+$/)
  .min(1)
  .max(255)

export type UrnSchema = z.infer<typeof UrnSchema>

export const FederationProviderNameSchema = z
  .string()
  .regex(/[^_\p{Z}][\p{L}\p{M}\p{S}\p{N}\p{P}][^_\p{Z}]+/u)
  .min(1)
  .max(32)

export type FederationProviderNameSchema = z.infer<typeof FederationProviderNameSchema>

export const AttributeMapSchema = z.record(z.string(), UrlSchema)

export type AttributeMapSchema = z.infer<typeof AttributeMapSchema>

export const EmailIdSchema = z
  .string()
  .regex(/[A-Z0-9a-z._%+-]+@[A-Za-z0-9.-]+[.]+[A-Za-z]+/)
  .min(1)
  .max(128)

export type EmailIdSchema = z.infer<typeof EmailIdSchema>

export const NameStringSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]{1,50}$/)
  .min(1)
  .max(50)

export type NameStringSchema = z.infer<typeof NameStringSchema>

export const DataBundleArnSchema = z
  .string()
  .regex(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d*:data-bundle\/[0-9A-Za-z_-]{1,128}$/)
  .min(20)
  .max(2048)
  .meta({ description: 'The Amazon Resource Name (ARN) of the data bundle.' })

export type DataBundleArnSchema = z.infer<typeof DataBundleArnSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerExceptionSchema = z.infer<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationExceptionSchema = z.infer<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedExceptionSchema = z.infer<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingExceptionSchema = z.infer<typeof ThrottlingExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededExceptionSchema = z.infer<
  typeof ServiceQuotaExceededExceptionSchema
>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededExceptionSchema = z.infer<typeof LimitExceededExceptionSchema>

export const DeleteEnvironmentResponseSchema = z.object({})

export type DeleteEnvironmentResponseSchema = z.infer<typeof DeleteEnvironmentResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const EnvironmentNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$/)
  .min(1)
  .max(255)

export type EnvironmentNameSchema = z.infer<typeof EnvironmentNameSchema>

export const EnvironmentStatusSchema = z.enum([
  'CREATE_REQUESTED',
  'CREATING',
  'CREATED',
  'DELETE_REQUESTED',
  'DELETING',
  'DELETED',
  'FAILED_CREATION',
  'RETRY_DELETION',
  'FAILED_DELETION',
  'SUSPENDED',
])

export type EnvironmentStatusSchema = z.infer<typeof EnvironmentStatusSchema>

export const DescriptionSchema = z
  .string()
  .regex(/^[a-zA-Z0-9. ]{1,1000}$/)
  .min(1)
  .max(1000)

export type DescriptionSchema = z.infer<typeof DescriptionSchema>

export const SmsDomainUrlSchema = z
  .string()
  .regex(/^[a-zA-Z-0-9-:\/.]*$/)
  .min(1)
  .max(1000)

export type SmsDomainUrlSchema = z.infer<typeof SmsDomainUrlSchema>

export const KmsKeyIdSchema = z
  .string()
  .regex(/^[a-zA-Z-0-9-:\/]*$/)
  .min(1)
  .max(1000)

export type KmsKeyIdSchema = z.infer<typeof KmsKeyIdSchema>

export const FederationModeSchema = z.enum(['FEDERATED', 'LOCAL'])

export type FederationModeSchema = z.infer<typeof FederationModeSchema>

export const FederationParametersSchema = z
  .object({
    samlMetadataDocument: z
      .intersection(
        SamlMetadataDocumentSchema,
        z.any().meta({ description: 'SAML 2.0 Metadata document from identity provider (IdP).' }),
      )
      .exactOptional(),
    samlMetadataURL: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'Provide the metadata URL from your SAML 2.0 compliant identity provider (IdP).',
          }),
      )
      .exactOptional(),
    applicationCallBackURL: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'The redirect or sign-in URL that should be entered into the SAML 2.0 compliant identity provider configuration (IdP).',
          }),
      )
      .exactOptional(),
    federationURN: z
      .intersection(
        UrnSchema,
        z
          .any()
          .meta({
            description:
              'The Uniform Resource Name (URN). Also referred as Service Provider URN or Audience URI or Service Provider Entity ID.',
          }),
      )
      .exactOptional(),
    federationProviderName: z
      .intersection(
        FederationProviderNameSchema,
        z.any().meta({ description: 'Name of the identity provider (IdP).' }),
      )
      .exactOptional(),
    attributeMap: z
      .intersection(
        AttributeMapSchema,
        z
          .any()
          .meta({
            description:
              'SAML attribute name and value. The name must always be <code>Email</code> and the value should be set to the attribute definition in which user email is set. For example, name would be <code>Email</code> and value <code>http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress</code>. Please check your SAML 2.0 compliant identity provider (IdP) documentation for details.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration information when authentication mode is FEDERATED.' })

export type FederationParametersSchema = z.infer<typeof FederationParametersSchema>

export const EnvironmentSchema = z
  .object({
    name: z
      .intersection(
        EnvironmentNameSchema,
        z.any().meta({ description: 'The name of the FinSpace environment.' }),
      )
      .exactOptional(),
    environmentId: z
      .intersection(
        IdTypeSchema,
        z.any().meta({ description: 'The identifier of the FinSpace environment.' }),
      )
      .exactOptional(),
    awsAccountId: z
      .intersection(
        IdTypeSchema,
        z
          .any()
          .meta({
            description: 'The ID of the AWS account in which the FinSpace environment is created.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        EnvironmentStatusSchema,
        z
          .any()
          .meta({ description: 'The current status of creation of the FinSpace environment.' }),
      )
      .exactOptional(),
    environmentUrl: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description: 'The sign-in url for the web application of your FinSpace environment.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the FinSpace environment.' }),
      )
      .exactOptional(),
    environmentArn: z
      .intersection(
        EnvironmentArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of your FinSpace environment.' }),
      )
      .exactOptional(),
    sageMakerStudioDomainUrl: z
      .intersection(
        SmsDomainUrlSchema,
        z
          .any()
          .meta({
            description:
              'The url of the integrated FinSpace notebook environment in your web application.',
          }),
      )
      .exactOptional(),
    kmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({ description: 'The KMS key id used to encrypt in the FinSpace environment.' }),
      )
      .exactOptional(),
    dedicatedServiceAccountId: z
      .intersection(
        IdTypeSchema,
        z
          .any()
          .meta({
            description:
              'The AWS account ID of the dedicated service account associated with your FinSpace environment.',
          }),
      )
      .exactOptional(),
    federationMode: z
      .intersection(
        FederationModeSchema,
        z.any().meta({ description: 'The authentication mode for the environment.' }),
      )
      .exactOptional(),
    federationParameters: z
      .intersection(
        FederationParametersSchema,
        z
          .any()
          .meta({
            description: 'Configuration information when authentication mode is FEDERATED.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents an FinSpace environment.' })

export type EnvironmentSchema = z.infer<typeof EnvironmentSchema>

export const GetEnvironmentResponseSchema = z.object({
  environment: z
    .intersection(
      EnvironmentSchema,
      z.any().meta({ description: 'The name of the FinSpace environment.' }),
    )
    .exactOptional(),
})

export type GetEnvironmentResponseSchema = z.infer<typeof GetEnvironmentResponseSchema>

export const EnvironmentListSchema = z.array(EnvironmentSchema)

export type EnvironmentListSchema = z.infer<typeof EnvironmentListSchema>

export const PaginationTokenSchema = z.string().regex(/.*/).min(1).max(1000)

export type PaginationTokenSchema = z.infer<typeof PaginationTokenSchema>

export const ListEnvironmentsResponseSchema = z.object({
  environments: z
    .intersection(
      EnvironmentListSchema,
      z.any().meta({ description: 'A list of all of your FinSpace environments.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that you can use in a subsequent call to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListEnvironmentsResponseSchema = z.infer<typeof ListEnvironmentsResponseSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMapSchema = z.infer<typeof TagMapSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(TagMapSchema, z.any().meta({ description: 'A list of all tags for a resource.' }))
    .exactOptional(),
})

export type ListTagsForResourceResponseSchema = z.infer<typeof ListTagsForResourceResponseSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestExceptionSchema = z.infer<typeof InvalidRequestExceptionSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponseSchema = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponseSchema = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const UpdateEnvironmentResponseSchema = z.object({
  environment: z
    .intersection(
      EnvironmentSchema,
      z.any().meta({ description: 'Returns the FinSpace environment object.' }),
    )
    .exactOptional(),
})

export type UpdateEnvironmentResponseSchema = z.infer<typeof UpdateEnvironmentResponseSchema>

export const SuperuserParametersSchema = z
  .object({
    emailAddress: z.intersection(
      EmailIdSchema,
      z.any().meta({ description: 'The email address of the superuser.' }),
    ),
    firstName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The first name of the superuser.' }),
    ),
    lastName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The last name of the superuser.' }),
    ),
  })
  .meta({ description: 'Configuration information for the superuser.' })

export type SuperuserParametersSchema = z.infer<typeof SuperuserParametersSchema>

export const DataBundleArnsSchema = z.array(DataBundleArnSchema)

export type DataBundleArnsSchema = z.infer<typeof DataBundleArnsSchema>

export const CreateEnvironmentRequestSchema = z.object({
  name: z.intersection(
    EnvironmentNameSchema,
    z.any().meta({ description: 'The name of the FinSpace environment to be created.' }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the FinSpace environment to be created.' }),
    )
    .exactOptional(),
  kmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({ description: 'The KMS key id to encrypt your data in the FinSpace environment.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'Add tags to your FinSpace environment.' }),
    )
    .exactOptional(),
  federationMode: z
    .intersection(
      FederationModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  federationParameters: z
    .intersection(
      FederationParametersSchema,
      z
        .any()
        .meta({ description: 'Configuration information when authentication mode is FEDERATED.' }),
    )
    .exactOptional(),
  superuserParameters: z
    .intersection(
      SuperuserParametersSchema,
      z.any().meta({ description: 'Configuration information for the superuser.' }),
    )
    .exactOptional(),
  dataBundles: z
    .intersection(
      DataBundleArnsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The list of Amazon Resource Names (ARN) of the data bundles to install. Currently supported data bundle ARNs:</p> <ul> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/capital-markets-sample</code> - Contains sample Capital Markets datasets, categories and controlled vocabularies.</p> </li> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/taq</code> (default) - Contains trades and quotes data in addition to sample Capital Markets data.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateEnvironmentRequestSchema = z.infer<typeof CreateEnvironmentRequestSchema>

export const DeleteEnvironmentRequestSchema = z.object({})

export type DeleteEnvironmentRequestSchema = z.infer<typeof DeleteEnvironmentRequestSchema>

export const FederationAttributeKeySchema = z.string().regex(/.*/).min(1).max(32)

export type FederationAttributeKeySchema = z.infer<typeof FederationAttributeKeySchema>

export const GetEnvironmentRequestSchema = z.object({})

export type GetEnvironmentRequestSchema = z.infer<typeof GetEnvironmentRequestSchema>

export const ResultLimitSchema = z.int().min(0).max(100)

export type ResultLimitSchema = z.infer<typeof ResultLimitSchema>

export const ListEnvironmentsRequestSchema = z.object({})

export type ListEnvironmentsRequestSchema = z.infer<typeof ListEnvironmentsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagMapSchema,
    z.any().meta({ description: 'One or more tags to be assigned to the resource.' }),
  ),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>

export const UpdateEnvironmentRequestSchema = z.object({
  name: z
    .intersection(
      EnvironmentNameSchema,
      z.any().meta({ description: 'The name of the environment.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the environment.' }),
    )
    .exactOptional(),
  federationMode: z
    .intersection(
      FederationModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  federationParameters: FederationParametersSchema.exactOptional(),
})

export type UpdateEnvironmentRequestSchema = z.infer<typeof UpdateEnvironmentRequestSchema>
