import * as v from 'valibot'

export const ApplicationArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[a-z0-9]+/,
  ),
)

export type ApplicationArnSchema = v.InferOutput<typeof ApplicationArnSchema>

export const AttributeGroupArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+/,
  ),
)

export type AttributeGroupArnSchema = v.InferOutput<typeof AttributeGroupArnSchema>

export const AssociateAttributeGroupResponseSchema = v.partial(
  v.object({
    applicationArn: v.intersect([
      ApplicationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon resource name (ARN) of the application that was augmented with attributes.',
        ),
      ),
    ]),
    attributeGroupArn: v.intersect([
      AttributeGroupArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon resource name (ARN) of the attribute group that contains the application's new attributes.",
        ),
      ),
    ]),
  }),
)

export type AssociateAttributeGroupResponseSchema = v.InferOutput<
  typeof AssociateAttributeGroupResponseSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationExceptionSchema = v.InferOutput<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerExceptionSchema = v.InferOutput<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededExceptionSchema = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ConflictExceptionSchema = v.any()

export type ConflictExceptionSchema = v.InferOutput<typeof ConflictExceptionSchema>

export const ArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type ArnSchema = v.InferOutput<typeof ArnSchema>

export const AssociateResourceResponseSchema = v.partial(
  v.object({
    applicationArn: v.intersect([
      ApplicationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon resource name (ARN) of the application that was augmented with attributes.',
        ),
      ),
    ]),
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon resource name (ARN) that specifies the resource.')),
    ]),
  }),
)

export type AssociateResourceResponseSchema = v.InferOutput<typeof AssociateResourceResponseSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingExceptionSchema = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ApplicationIdSchema = v.pipe(v.string(), v.regex(/[a-z0-9]+/), v.codePoints(26))

export type ApplicationIdSchema = v.InferOutput<typeof ApplicationIdSchema>

export const NameSchema = v.pipe(
  v.string(),
  v.regex(/[-.\w]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type NameSchema = v.InferOutput<typeof NameSchema>

export const DescriptionSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type DescriptionSchema = v.InferOutput<typeof DescriptionSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampSchema = v.InferOutput<typeof TimestampSchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u),
  v.maxCodePoints(256),
)

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagsSchema = v.record(v.string(), TagValueSchema)

export type TagsSchema = v.InferOutput<typeof TagsSchema>

export const ApplicationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        ApplicationIdSchema,
        v.pipe(v.any(), v.description('The identifier of the application.')),
      ]),
      arn: v.intersect([
        ApplicationArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon resource name (ARN) that specifies the application across services.',
          ),
        ),
      ]),
      name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the application. The name must be unique in the region in which you are creating the application.',
          ),
        ),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the application.')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ISO-8601 formatted timestamp of the moment when the application was created.',
          ),
        ),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The ISO-8601 formatted timestamp of the moment when the application was last updated.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('Key-value pairs you can use to associate with the application.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a Amazon Web Services Service Catalog AppRegistry application that is the top-level node in a hierarchy of related cloud resource abstractions.',
  ),
)

export type ApplicationSchema = v.InferOutput<typeof ApplicationSchema>

export const CreateApplicationResponseSchema = v.partial(
  v.object({
    application: v.intersect([
      ApplicationSchema,
      v.pipe(v.any(), v.description('Information about the application.')),
    ]),
  }),
)

export type CreateApplicationResponseSchema = v.InferOutput<typeof CreateApplicationResponseSchema>

export const AttributeGroupIdSchema = v.pipe(
  v.string(),
  v.regex(/[-.\w]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type AttributeGroupIdSchema = v.InferOutput<typeof AttributeGroupIdSchema>

export const AttributeGroupSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        AttributeGroupIdSchema,
        v.pipe(
          v.any(),
          v.description('The globally unique attribute group identifier of the attribute group.'),
        ),
      ]),
      arn: v.intersect([
        AttributeGroupArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon resource name (ARN) that specifies the attribute group across services.',
          ),
        ),
      ]),
      name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the attribute group.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description('The description of the attribute group that the user provides.'),
        ),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ISO-8601 formatted timestamp of the moment the attribute group was created.',
          ),
        ),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ISO-8601 formatted timestamp of the moment the attribute group was last updated. This time is the same as the creationTime for a newly created attribute group.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('Key-value pairs you can use to associate with the attribute group.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a Amazon Web Services Service Catalog AppRegistry attribute group that is rich metadata which describes an application and its components.',
  ),
)

export type AttributeGroupSchema = v.InferOutput<typeof AttributeGroupSchema>

export const CreateAttributeGroupResponseSchema = v.partial(
  v.object({
    attributeGroup: v.intersect([
      AttributeGroupSchema,
      v.pipe(v.any(), v.description('Information about the attribute group.')),
    ]),
  }),
)

export type CreateAttributeGroupResponseSchema = v.InferOutput<
  typeof CreateAttributeGroupResponseSchema
>

export const ApplicationSummarySchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        ApplicationIdSchema,
        v.pipe(v.any(), v.description('The identifier of the application.')),
      ]),
      arn: v.intersect([
        ApplicationArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon resource name (ARN) that specifies the application across services.',
          ),
        ),
      ]),
      name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the application. The name must be unique in the region in which you are creating the application.',
          ),
        ),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the application.')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ISO-8601 formatted timestamp of the moment when the application was created.',
          ),
        ),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The ISO-8601 formatted timestamp of the moment when the application was last updated.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Summary of a Amazon Web Services Service Catalog AppRegistry application.'),
)

export type ApplicationSummarySchema = v.InferOutput<typeof ApplicationSummarySchema>

export const DeleteApplicationResponseSchema = v.partial(
  v.object({
    application: v.intersect([
      ApplicationSummarySchema,
      v.pipe(v.any(), v.description('Information about the deleted application.')),
    ]),
  }),
)

export type DeleteApplicationResponseSchema = v.InferOutput<typeof DeleteApplicationResponseSchema>

export const CreatedBySchema = v.pipe(
  v.string(),
  v.regex(/^(?!-)([a-z0-9-]+\.)+(aws\.internal|amazonaws\.com(\.cn)?)$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type CreatedBySchema = v.InferOutput<typeof CreatedBySchema>

export const AttributeGroupSummarySchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        AttributeGroupIdSchema,
        v.pipe(
          v.any(),
          v.description('The globally unique attribute group identifier of the attribute group.'),
        ),
      ]),
      arn: v.intersect([
        AttributeGroupArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon resource name (ARN) that specifies the attribute group across services.',
          ),
        ),
      ]),
      name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the attribute group.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description('The description of the attribute group that the user provides.'),
        ),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ISO-8601 formatted timestamp of the moment the attribute group was created.',
          ),
        ),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ISO-8601 formatted timestamp of the moment the attribute group was last updated. This time is the same as the creationTime for a newly created attribute group.',
          ),
        ),
      ]),
      createdBy: v.intersect([
        CreatedBySchema,
        v.pipe(v.any(), v.description('The service principal that created the attribute group.')),
      ]),
    }),
  ),
  v.description('Summary of a Amazon Web Services Service Catalog AppRegistry attribute group.'),
)

export type AttributeGroupSummarySchema = v.InferOutput<typeof AttributeGroupSummarySchema>

export const DeleteAttributeGroupResponseSchema = v.partial(
  v.object({
    attributeGroup: v.intersect([
      AttributeGroupSummarySchema,
      v.pipe(v.any(), v.description('Information about the deleted attribute group.')),
    ]),
  }),
)

export type DeleteAttributeGroupResponseSchema = v.InferOutput<
  typeof DeleteAttributeGroupResponseSchema
>

export const DisassociateAttributeGroupResponseSchema = v.partial(
  v.object({
    applicationArn: v.intersect([
      ApplicationArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon resource name (ARN) that specifies the application.'),
      ),
    ]),
    attributeGroupArn: v.intersect([
      AttributeGroupArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon resource name (ARN) that specifies the attribute group.'),
      ),
    ]),
  }),
)

export type DisassociateAttributeGroupResponseSchema = v.InferOutput<
  typeof DisassociateAttributeGroupResponseSchema
>

export const DisassociateResourceResponseSchema = v.partial(
  v.object({
    applicationArn: v.intersect([
      ApplicationArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon resource name (ARN) that specifies the application.'),
      ),
    ]),
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon resource name (ARN) that specifies the resource.')),
    ]),
  }),
)

export type DisassociateResourceResponseSchema = v.InferOutput<
  typeof DisassociateResourceResponseSchema
>

export const AssociationCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type AssociationCountSchema = v.InferOutput<typeof AssociationCountSchema>

export const ResourceGroupStateSchema = v.picklist([
  'CREATING',
  'CREATE_COMPLETE',
  'CREATE_FAILED',
  'UPDATING',
  'UPDATE_COMPLETE',
  'UPDATE_FAILED',
])

export type ResourceGroupStateSchema = v.InferOutput<typeof ResourceGroupStateSchema>

export const StringSchema = v.string()

export type StringSchema = v.InferOutput<typeof StringSchema>

export const ResourceGroupSchema = v.pipe(
  v.partial(
    v.object({
      state: v.intersect([
        ResourceGroupStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of the propagation process for the resource group. The states includes:</p> <p> <code>CREATING </code>if the resource group is in the process of being created.</p> <p> <code>CREATE_COMPLETE</code> if the resource group was created successfully.</p> <p> <code>CREATE_FAILED</code> if the resource group failed to be created.</p> <p> <code>UPDATING</code> if the resource group is in the process of being updated.</p> <p> <code>UPDATE_COMPLETE</code> if the resource group updated successfully.</p> <p> <code>UPDATE_FAILED</code> if the resource group could not update successfully.</p>',
          ),
        ),
      ]),
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon resource name (ARN) of the resource group.')),
      ]),
      errorMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The error message that generates when the propagation process for the resource group fails.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The information about the resource group integration.'),
)

export type ResourceGroupSchema = v.InferOutput<typeof ResourceGroupSchema>

export const IntegrationsSchema = v.pipe(
  v.partial(
    v.object({
      resourceGroup: v.intersect([
        ResourceGroupSchema,
        v.pipe(v.any(), v.description(' The information about the resource group integration.')),
      ]),
    }),
  ),
  v.description(' The information about the service integration.'),
)

export type IntegrationsSchema = v.InferOutput<typeof IntegrationsSchema>

export const GetApplicationResponseSchema = v.partial(
  v.object({
    id: v.intersect([
      ApplicationIdSchema,
      v.pipe(v.any(), v.description('The identifier of the application.')),
    ]),
    arn: v.intersect([
      ApplicationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon resource name (ARN) that specifies the application across services.',
        ),
      ),
    ]),
    name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the application. The name must be unique in the region in which you are creating the application.',
        ),
      ),
    ]),
    description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the application.')),
    ]),
    creationTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ISO-8601 formatted timestamp of the moment when the application was created.',
        ),
      ),
    ]),
    lastUpdateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ISO-8601 formatted timestamp of the moment when the application was last updated.',
        ),
      ),
    ]),
    associatedResourceCount: v.intersect([
      AssociationCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of top-level resources that were registered as part of this application.',
        ),
      ),
    ]),
    tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Key-value pairs associated with the application.')),
    ]),
    integrations: v.intersect([
      IntegrationsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The information about the integration of the application with other services, such as Resource Groups. ',
        ),
      ),
    ]),
  }),
)

export type GetApplicationResponseSchema = v.InferOutput<typeof GetApplicationResponseSchema>

export const ResourceSpecifierSchema = v.pipe(
  v.string(),
  v.regex(/\S+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ResourceSpecifierSchema = v.InferOutput<typeof ResourceSpecifierSchema>

export const StackArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws[-a-z]*:cloudformation:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:stack\/[a-zA-Z][-A-Za-z0-9]{0,127}\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}/,
  ),
)

export type StackArnSchema = v.InferOutput<typeof StackArnSchema>

export const ResourceIntegrationsSchema = v.pipe(
  v.partial(
    v.object({
      resourceGroup: v.intersect([
        ResourceGroupSchema,
        v.pipe(v.any(), v.description('The information about the integration of Resource Groups.')),
      ]),
    }),
  ),
  v.description('The service integration information about the resource.'),
)

export type ResourceIntegrationsSchema = v.InferOutput<typeof ResourceIntegrationsSchema>

export const ResourceSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceSpecifierSchema,
        v.pipe(v.any(), v.description('The name of the resource.')),
      ]),
      arn: v.intersect([
        StackArnSchema,
        v.pipe(v.any(), v.description('The Amazon resource name (ARN) of the resource.')),
      ]),
      associationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time the resource was associated with the application.'),
        ),
      ]),
      integrations: v.intersect([
        ResourceIntegrationsSchema,
        v.pipe(v.any(), v.description('The service integration information about the resource. ')),
      ]),
    }),
  ),
  v.description(' The information about the resource.'),
)

export type ResourceSchema = v.InferOutput<typeof ResourceSchema>

export const GetAssociatedResourceResponseSchema = v.partial(
  v.object({
    resource: v.intersect([
      ResourceSchema,
      v.pipe(v.any(), v.description('The resource associated with the application.')),
    ]),
  }),
)

export type GetAssociatedResourceResponseSchema = v.InferOutput<
  typeof GetAssociatedResourceResponseSchema
>

export const AttributesSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(8000),
)

export type AttributesSchema = v.InferOutput<typeof AttributesSchema>

export const GetAttributeGroupResponseSchema = v.partial(
  v.object({
    id: v.intersect([
      AttributeGroupIdSchema,
      v.pipe(v.any(), v.description('The identifier of the attribute group.')),
    ]),
    arn: v.intersect([
      AttributeGroupArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon resource name (ARN) that specifies the attribute group across services.',
        ),
      ),
    ]),
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the attribute group.')),
    ]),
    description: v.intersect([
      DescriptionSchema,
      v.pipe(
        v.any(),
        v.description('The description of the attribute group that the user provides.'),
      ),
    ]),
    attributes: v.intersect([
      AttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
        ),
      ),
    ]),
    creationTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ISO-8601 formatted timestamp of the moment the attribute group was created.',
        ),
      ),
    ]),
    lastUpdateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ISO-8601 formatted timestamp of the moment the attribute group was last updated. This time is the same as the creationTime for a newly created attribute group.',
        ),
      ),
    ]),
    tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Key-value pairs associated with the attribute group.')),
    ]),
    createdBy: v.intersect([
      CreatedBySchema,
      v.pipe(v.any(), v.description('The service principal that created the attribute group.')),
    ]),
  }),
)

export type GetAttributeGroupResponseSchema = v.InferOutput<typeof GetAttributeGroupResponseSchema>

export const TagKeyConfigSchema = v.pipe(
  v.string(),
  v.regex(/^(?!\s+$)[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u),
  v.minCodePoints(0),
  v.maxCodePoints(128),
)

export type TagKeyConfigSchema = v.InferOutput<typeof TagKeyConfigSchema>

export const TagQueryConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      tagKey: v.intersect([
        TagKeyConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Condition in the IAM policy that associates resources to an application. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' The definition of <code>tagQuery</code>. Specifies which resources are associated with an application. ',
  ),
)

export type TagQueryConfigurationSchema = v.InferOutput<typeof TagQueryConfigurationSchema>

export const AppRegistryConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      tagQueryConfiguration: v.intersect([
        TagQueryConfigurationSchema,
        v.pipe(v.any(), v.description(' Includes the definition of a <code>tagQuery</code>. ')),
      ]),
    }),
  ),
  v.description(' Includes all of the AppRegistry settings. '),
)

export type AppRegistryConfigurationSchema = v.InferOutput<typeof AppRegistryConfigurationSchema>

export const GetConfigurationResponseSchema = v.partial(
  v.object({
    configuration: v.intersect([
      AppRegistryConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(' Retrieves <code>TagKey</code> configuration from an account. '),
      ),
    ]),
  }),
)

export type GetConfigurationResponseSchema = v.InferOutput<typeof GetConfigurationResponseSchema>

export const ApplicationSummariesSchema = v.array(ApplicationSummarySchema)

export type ApplicationSummariesSchema = v.InferOutput<typeof ApplicationSummariesSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9+\/=]+/),
  v.minCodePoints(1),
  v.maxCodePoints(2024),
)

export type NextTokenSchema = v.InferOutput<typeof NextTokenSchema>

export const ListApplicationsResponseSchema = v.partial(
  v.object({
    applications: v.intersect([
      ApplicationSummariesSchema,
      v.pipe(v.any(), v.description('This list of applications.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next page of results after a previous API call. ',
        ),
      ),
    ]),
  }),
)

export type ListApplicationsResponseSchema = v.InferOutput<typeof ListApplicationsResponseSchema>

export const AttributeGroupIdsSchema = v.array(AttributeGroupIdSchema)

export type AttributeGroupIdsSchema = v.InferOutput<typeof AttributeGroupIdsSchema>

export const ListAssociatedAttributeGroupsResponseSchema = v.partial(
  v.object({
    attributeGroups: v.intersect([
      AttributeGroupIdsSchema,
      v.pipe(v.any(), v.description('A list of attribute group IDs.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next page of results after a previous API call. ',
        ),
      ),
    ]),
  }),
)

export type ListAssociatedAttributeGroupsResponseSchema = v.InferOutput<
  typeof ListAssociatedAttributeGroupsResponseSchema
>

export const ResourceTypeSchema = v.picklist(['CFN_STACK', 'RESOURCE_TAG_VALUE'])

export type ResourceTypeSchema = v.InferOutput<typeof ResourceTypeSchema>

export const ResourceDetailsSchema = v.pipe(
  v.partial(
    v.object({
      tagValue: v.intersect([
        TagValueSchema,
        v.pipe(v.any(), v.description('The value of the tag.')),
      ]),
    }),
  ),
  v.description(' The details related to the resource. '),
)

export type ResourceDetailsSchema = v.InferOutput<typeof ResourceDetailsSchema>

export const ResourceInfoSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceSpecifierSchema,
        v.pipe(v.any(), v.description('The name of the resource.')),
      ]),
      arn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon resource name (ARN) that specifies the resource across services.',
          ),
        ),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Provides information about the Service Catalog App Registry resource type. ',
          ),
        ),
      ]),
      resourceDetails: v.intersect([
        ResourceDetailsSchema,
        v.pipe(v.any(), v.description(' The details related to the resource. ')),
      ]),
    }),
  ),
  v.description('The information about the resource.'),
)

export type ResourceInfoSchema = v.InferOutput<typeof ResourceInfoSchema>

export const ResourcesSchema = v.array(ResourceInfoSchema)

export type ResourcesSchema = v.InferOutput<typeof ResourcesSchema>

export const ListAssociatedResourcesResponseSchema = v.partial(
  v.object({
    resources: v.intersect([
      ResourcesSchema,
      v.pipe(v.any(), v.description('Information about the resources.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next page of results after a previous API call. ',
        ),
      ),
    ]),
  }),
)

export type ListAssociatedResourcesResponseSchema = v.InferOutput<
  typeof ListAssociatedResourcesResponseSchema
>

export const AttributeGroupSummariesSchema = v.array(AttributeGroupSummarySchema)

export type AttributeGroupSummariesSchema = v.InferOutput<typeof AttributeGroupSummariesSchema>

export const ListAttributeGroupsResponseSchema = v.partial(
  v.object({
    attributeGroups: v.intersect([
      AttributeGroupSummariesSchema,
      v.pipe(v.any(), v.description('This list of attribute groups.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next page of results after a previous API call. ',
        ),
      ),
    ]),
  }),
)

export type ListAttributeGroupsResponseSchema = v.InferOutput<
  typeof ListAttributeGroupsResponseSchema
>

export const AttributeGroupDetailsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        AttributeGroupIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the attribute group.')),
      ]),
      arn: v.intersect([
        AttributeGroupArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon resource name (ARN) that specifies the attribute group.'),
        ),
      ]),
      name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<important> <p> This field is no longer supported. We recommend you don't use the field when using <code>ListAttributeGroupsForApplication</code>. </p> </important> <p> The name of the attribute group. </p>This field is deprecated. We recommend not using the field when using ListAttributeGroupsForApplication.",
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      createdBy: v.intersect([
        CreatedBySchema,
        v.pipe(v.any(), v.description('The service principal that created the attribute group.')),
      ]),
    }),
  ),
  v.description(' The details related to a specific AttributeGroup. '),
)

export type AttributeGroupDetailsSchema = v.InferOutput<typeof AttributeGroupDetailsSchema>

export const AttributeGroupDetailsListSchema = v.array(AttributeGroupDetailsSchema)

export type AttributeGroupDetailsListSchema = v.InferOutput<typeof AttributeGroupDetailsListSchema>

export const ListAttributeGroupsForApplicationResponseSchema = v.partial(
  v.object({
    attributeGroupsDetails: v.intersect([
      AttributeGroupDetailsListSchema,
      v.pipe(v.any(), v.description(' The details related to a specific attribute group. ')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next page of results after a previous API call.',
        ),
      ),
    ]),
  }),
)

export type ListAttributeGroupsForApplicationResponseSchema = v.InferOutput<
  typeof ListAttributeGroupsForApplicationResponseSchema
>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([TagsSchema, v.pipe(v.any(), v.description('The tags on the resource.'))]),
  }),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const SyncActionSchema = v.picklist(['START_SYNC', 'NO_ACTION'])

export type SyncActionSchema = v.InferOutput<typeof SyncActionSchema>

export const SyncResourceResponseSchema = v.partial(
  v.object({
    applicationArn: v.intersect([
      ApplicationArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon resource name (ARN) that specifies the application.'),
      ),
    ]),
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon resource name (ARN) that specifies the resource.')),
    ]),
    actionTaken: v.intersect([
      SyncActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The results of the output if an application is associated with an ARN value, which could be <code>syncStarted</code> or None.',
        ),
      ),
    ]),
  }),
)

export type SyncResourceResponseSchema = v.InferOutput<typeof SyncResourceResponseSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponseSchema = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponseSchema = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z+-=._:\/]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const UpdateApplicationResponseSchema = v.partial(
  v.object({
    application: v.intersect([
      ApplicationSchema,
      v.pipe(v.any(), v.description('The updated information of the application.')),
    ]),
  }),
)

export type UpdateApplicationResponseSchema = v.InferOutput<typeof UpdateApplicationResponseSchema>

export const UpdateAttributeGroupResponseSchema = v.partial(
  v.object({
    attributeGroup: v.intersect([
      AttributeGroupSchema,
      v.pipe(v.any(), v.description('The updated information of the attribute group.')),
    ]),
  }),
)

export type UpdateAttributeGroupResponseSchema = v.InferOutput<
  typeof UpdateAttributeGroupResponseSchema
>

export const ApplicationSpecifierSchema = v.pipe(
  v.string(),
  v.regex(
    /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ApplicationSpecifierSchema = v.InferOutput<typeof ApplicationSpecifierSchema>

export const AttributeGroupSpecifierSchema = v.pipe(
  v.string(),
  v.regex(
    /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type AttributeGroupSpecifierSchema = v.InferOutput<typeof AttributeGroupSpecifierSchema>

export const AssociateAttributeGroupRequestSchema = v.partial(v.object({}))

export type AssociateAttributeGroupRequestSchema = v.InferOutput<
  typeof AssociateAttributeGroupRequestSchema
>

export const AssociateResourceRequestSchema = v.partial(v.object({}))

export type AssociateResourceRequestSchema = v.InferOutput<typeof AssociateResourceRequestSchema>

export const ClientTokenSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ClientTokenSchema = v.InferOutput<typeof ClientTokenSchema>

export const CreateApplicationRequestSchema = v.object({
  name: v.intersect([
    NameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the application. The name must be unique in the region in which you are creating the application.',
      ),
    ),
  ]),
  description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the application.')),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description('Key-value pairs you can use to associate with the application.'),
      ),
    ]),
  ),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
      ),
    ),
  ]),
})

export type CreateApplicationRequestSchema = v.InferOutput<typeof CreateApplicationRequestSchema>

export const CreateAttributeGroupRequestSchema = v.object({
  name: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The name of the attribute group.')),
  ]),
  description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(
        v.any(),
        v.description('The description of the attribute group that the user provides.'),
      ),
    ]),
  ),
  attributes: v.intersect([
    AttributesSchema,
    v.pipe(
      v.any(),
      v.description(
        'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description('Key-value pairs you can use to associate with the attribute group.'),
      ),
    ]),
  ),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
      ),
    ),
  ]),
})

export type CreateAttributeGroupRequestSchema = v.InferOutput<
  typeof CreateAttributeGroupRequestSchema
>

export const DeleteApplicationRequestSchema = v.partial(v.object({}))

export type DeleteApplicationRequestSchema = v.InferOutput<typeof DeleteApplicationRequestSchema>

export const DeleteAttributeGroupRequestSchema = v.partial(v.object({}))

export type DeleteAttributeGroupRequestSchema = v.InferOutput<
  typeof DeleteAttributeGroupRequestSchema
>

export const DisassociateAttributeGroupRequestSchema = v.partial(v.object({}))

export type DisassociateAttributeGroupRequestSchema = v.InferOutput<
  typeof DisassociateAttributeGroupRequestSchema
>

export const DisassociateResourceRequestSchema = v.partial(v.object({}))

export type DisassociateResourceRequestSchema = v.InferOutput<
  typeof DisassociateResourceRequestSchema
>

export const GetApplicationRequestSchema = v.partial(v.object({}))

export type GetApplicationRequestSchema = v.InferOutput<typeof GetApplicationRequestSchema>

export const GetAssociatedResourceRequestSchema = v.partial(v.object({}))

export type GetAssociatedResourceRequestSchema = v.InferOutput<
  typeof GetAssociatedResourceRequestSchema
>

export const GetAttributeGroupRequestSchema = v.partial(v.object({}))

export type GetAttributeGroupRequestSchema = v.InferOutput<typeof GetAttributeGroupRequestSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const ListApplicationsRequestSchema = v.partial(v.object({}))

export type ListApplicationsRequestSchema = v.InferOutput<typeof ListApplicationsRequestSchema>

export const ListAssociatedAttributeGroupsRequestSchema = v.partial(v.object({}))

export type ListAssociatedAttributeGroupsRequestSchema = v.InferOutput<
  typeof ListAssociatedAttributeGroupsRequestSchema
>

export const ListAssociatedResourcesRequestSchema = v.partial(v.object({}))

export type ListAssociatedResourcesRequestSchema = v.InferOutput<
  typeof ListAssociatedResourcesRequestSchema
>

export const ListAttributeGroupsForApplicationRequestSchema = v.partial(v.object({}))

export type ListAttributeGroupsForApplicationRequestSchema = v.InferOutput<
  typeof ListAttributeGroupsForApplicationRequestSchema
>

export const ListAttributeGroupsRequestSchema = v.partial(v.object({}))

export type ListAttributeGroupsRequestSchema = v.InferOutput<
  typeof ListAttributeGroupsRequestSchema
>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const PutConfigurationRequestSchema = v.object({
  configuration: v.intersect([
    AppRegistryConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(' Associates a <code>TagKey</code> configuration to an account. '),
    ),
  ]),
})

export type PutConfigurationRequestSchema = v.InferOutput<typeof PutConfigurationRequestSchema>

export const SyncResourceRequestSchema = v.partial(v.object({}))

export type SyncResourceRequestSchema = v.InferOutput<typeof SyncResourceRequestSchema>

export const TagKeysSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(50))

export type TagKeysSchema = v.InferOutput<typeof TagKeysSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagsSchema,
    v.pipe(v.any(), v.description('The new or modified tags for the resource.')),
  ]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateApplicationRequestSchema = v.partial(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Deprecated: The new name of the application. The name must be unique in the region in which you are updating the application. Please do not use this field as we have stopped supporting name updates.Name update for application is deprecated.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The new description of the application.')),
    ]),
  }),
)

export type UpdateApplicationRequestSchema = v.InferOutput<typeof UpdateApplicationRequestSchema>

export const UpdateAttributeGroupRequestSchema = v.partial(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Deprecated: The new name of the attribute group. The name must be unique in the region in which you are updating the attribute group. Please do not use this field as we have stopped supporting name updates.Name update for attribute group is deprecated.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    description: v.intersect([
      DescriptionSchema,
      v.pipe(
        v.any(),
        v.description('The description of the attribute group that the user provides.'),
      ),
    ]),
    attributes: v.intersect([
      AttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
        ),
      ),
    ]),
  }),
)

export type UpdateAttributeGroupRequestSchema = v.InferOutput<
  typeof UpdateAttributeGroupRequestSchema
>
