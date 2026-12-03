import * as z from 'zod'

export const ConnectionIdentifierSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]+$/)
  .min(1)
  .max(20)

export type ConnectionIdentifierSchema = z.infer<typeof ConnectionIdentifierSchema>

export const AssociateConnectionAliasResultSchema = z.object({
  ConnectionIdentifier: z
    .intersection(
      ConnectionIdentifierSchema,
      z
        .any()
        .meta({
          description:
            "The identifier of the connection alias association. You use the connection identifier in the DNS TXT record when you're configuring your DNS routing policies. ",
        }),
    )
    .exactOptional(),
})

export type AssociateConnectionAliasResultSchema = z.infer<
  typeof AssociateConnectionAliasResultSchema
>

export const ConnectionAliasIdSchema = z
  .string()
  .regex(/^wsca-[0-9a-z]{8,63}$/)
  .min(13)
  .max(68)

export type ConnectionAliasIdSchema = z.infer<typeof ConnectionAliasIdSchema>

export const NonEmptyStringSchema = z.string().min(1)

export type NonEmptyStringSchema = z.infer<typeof NonEmptyStringSchema>

export const AssociateConnectionAliasRequestSchema = z.object({
  AliasId: z.intersection(
    ConnectionAliasIdSchema,
    z.any().meta({ description: 'The identifier of the connection alias.' }),
  ),
  ResourceId: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description: 'The identifier of the directory to associate the connection alias with.',
      }),
  ),
})

export type AssociateConnectionAliasRequestSchema = z.infer<
  typeof AssociateConnectionAliasRequestSchema
>

export const ResourceAssociatedExceptionSchema = z.any()

export type ResourceAssociatedExceptionSchema = z.infer<typeof ResourceAssociatedExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedExceptionSchema = z.infer<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InvalidParameterValuesExceptionSchema = z.any()

export type InvalidParameterValuesExceptionSchema = z.infer<
  typeof InvalidParameterValuesExceptionSchema
>

export const InvalidResourceStateExceptionSchema = z.any()

export type InvalidResourceStateExceptionSchema = z.infer<
  typeof InvalidResourceStateExceptionSchema
>

export const OperationNotSupportedExceptionSchema = z.any()

export type OperationNotSupportedExceptionSchema = z.infer<
  typeof OperationNotSupportedExceptionSchema
>

export const AssociateIpGroupsResultSchema = z.object({})

export type AssociateIpGroupsResultSchema = z.infer<typeof AssociateIpGroupsResultSchema>

export const DirectoryIdSchema = z
  .string()
  .regex(/^d-[0-9a-f]{8,63}$/)
  .min(10)
  .max(65)

export type DirectoryIdSchema = z.infer<typeof DirectoryIdSchema>

export const IpGroupIdSchema = z.string().regex(/wsipg-[0-9a-z]{8,63}$/)

export type IpGroupIdSchema = z.infer<typeof IpGroupIdSchema>

export const IpGroupIdListSchema = z.array(IpGroupIdSchema)

export type IpGroupIdListSchema = z.infer<typeof IpGroupIdListSchema>

export const AssociateIpGroupsRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the directory.' }),
  ),
  GroupIds: z.intersection(
    IpGroupIdListSchema,
    z.any().meta({ description: 'The identifiers of one or more IP access control groups.' }),
  ),
})

export type AssociateIpGroupsRequestSchema = z.infer<typeof AssociateIpGroupsRequestSchema>

export const ResourceLimitExceededExceptionSchema = z.any()

export type ResourceLimitExceededExceptionSchema = z.infer<
  typeof ResourceLimitExceededExceptionSchema
>

export const AuthorizeIpRulesResultSchema = z.object({})

export type AuthorizeIpRulesResultSchema = z.infer<typeof AuthorizeIpRulesResultSchema>

export const IpRuleSchema = z.string()

export type IpRuleSchema = z.infer<typeof IpRuleSchema>

export const IpRuleDescSchema = z.string()

export type IpRuleDescSchema = z.infer<typeof IpRuleDescSchema>

export const IpRuleItemSchema = z
  .object({
    ipRule: z
      .intersection(
        IpRuleSchema,
        z.any().meta({ description: 'The IP address range, in CIDR notation.' }),
      )
      .exactOptional(),
    ruleDesc: z
      .intersection(IpRuleDescSchema, z.any().meta({ description: 'The description.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a rule for an IP access control group.' })

export type IpRuleItemSchema = z.infer<typeof IpRuleItemSchema>

export const IpRuleListSchema = z.array(IpRuleItemSchema)

export type IpRuleListSchema = z.infer<typeof IpRuleListSchema>

export const AuthorizeIpRulesRequestSchema = z.object({
  GroupId: z.intersection(
    IpGroupIdSchema,
    z.any().meta({ description: 'The identifier of the group.' }),
  ),
  UserRules: z.intersection(
    IpRuleListSchema,
    z.any().meta({ description: 'The rules to add to the group.' }),
  ),
})

export type AuthorizeIpRulesRequestSchema = z.infer<typeof AuthorizeIpRulesRequestSchema>

export const WorkspaceImageIdSchema = z.string().regex(/wsi-[0-9a-z]{9,63}$/)

export type WorkspaceImageIdSchema = z.infer<typeof WorkspaceImageIdSchema>

export const CopyWorkspaceImageResultSchema = z.object({
  ImageId: z
    .intersection(
      WorkspaceImageIdSchema,
      z.any().meta({ description: 'The identifier of the image.' }),
    )
    .exactOptional(),
})

export type CopyWorkspaceImageResultSchema = z.infer<typeof CopyWorkspaceImageResultSchema>

export const WorkspaceImageNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_.\/()\\-]+$/)
  .min(1)
  .max(64)

export type WorkspaceImageNameSchema = z.infer<typeof WorkspaceImageNameSchema>

export const WorkspaceImageDescriptionSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_.\/() -]+$/)
  .min(1)
  .max(256)

export type WorkspaceImageDescriptionSchema = z.infer<typeof WorkspaceImageDescriptionSchema>

export const RegionSchema = z
  .string()
  .regex(/^[-0-9a-z]{1,31}$/)
  .min(1)
  .max(31)

export type RegionSchema = z.infer<typeof RegionSchema>

export const TagKeySchema = z.string().min(1).max(127)

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().max(255)

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: 'The key of the tag.' })),
    Value: z
      .intersection(TagValueSchema, z.any().meta({ description: 'The value of the tag.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a tag.' })

export type TagSchema = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagListSchema = z.infer<typeof TagListSchema>

export const CopyWorkspaceImageRequestSchema = z.object({
  Name: z.intersection(
    WorkspaceImageNameSchema,
    z.any().meta({ description: 'The name of the image.' }),
  ),
  Description: z
    .intersection(
      WorkspaceImageDescriptionSchema,
      z.any().meta({ description: 'A description of the image.' }),
    )
    .exactOptional(),
  SourceImageId: z.intersection(
    WorkspaceImageIdSchema,
    z.any().meta({ description: 'The identifier of the source image.' }),
  ),
  SourceRegion: z.intersection(
    RegionSchema,
    z.any().meta({ description: 'The identifier of the source Region.' }),
  ),
  Tags: z
    .intersection(TagListSchema, z.any().meta({ description: 'The tags for the image.' }))
    .exactOptional(),
})

export type CopyWorkspaceImageRequestSchema = z.infer<typeof CopyWorkspaceImageRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsExceptionSchema = z.infer<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const ResourceUnavailableExceptionSchema = z.any()

export type ResourceUnavailableExceptionSchema = z.infer<typeof ResourceUnavailableExceptionSchema>

export const AmazonUuidSchema = z
  .string()
  .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)
  .length(36)

export type AmazonUuidSchema = z.infer<typeof AmazonUuidSchema>

export const CreateConnectClientAddInResultSchema = z.object({
  AddInId: z
    .intersection(AmazonUuidSchema, z.any().meta({ description: 'The client add-in identifier.' }))
    .exactOptional(),
})

export type CreateConnectClientAddInResultSchema = z.infer<
  typeof CreateConnectClientAddInResultSchema
>

export const AddInNameSchema = z.string().regex(/^.*$/).min(1).max(64)

export type AddInNameSchema = z.infer<typeof AddInNameSchema>

export const AddInUrlSchema = z
  .string()
  .regex(/^(http|https)\:\/\/\S+/)
  .min(1)
  .max(1024)

export type AddInUrlSchema = z.infer<typeof AddInUrlSchema>

export const CreateConnectClientAddInRequestSchema = z.object({
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({ description: 'The directory identifier for which to configure the client add-in.' }),
  ),
  Name: z.intersection(
    AddInNameSchema,
    z.any().meta({ description: 'The name of the client add-in.' }),
  ),
  URL: z.intersection(
    AddInUrlSchema,
    z.any().meta({ description: 'The endpoint URL of the Amazon Connect client add-in.' }),
  ),
})

export type CreateConnectClientAddInRequestSchema = z.infer<
  typeof CreateConnectClientAddInRequestSchema
>

export const ResourceCreationFailedExceptionSchema = z.any()

export type ResourceCreationFailedExceptionSchema = z.infer<
  typeof ResourceCreationFailedExceptionSchema
>

export const CreateConnectionAliasResultSchema = z.object({
  AliasId: z
    .intersection(
      ConnectionAliasIdSchema,
      z.any().meta({ description: 'The identifier of the connection alias.' }),
    )
    .exactOptional(),
})

export type CreateConnectionAliasResultSchema = z.infer<typeof CreateConnectionAliasResultSchema>

export const ConnectionStringSchema = z
  .string()
  .regex(/^[.0-9a-zA-Z\-]{1,255}$/)
  .min(1)
  .max(255)

export type ConnectionStringSchema = z.infer<typeof ConnectionStringSchema>

export const CreateConnectionAliasRequestSchema = z.object({
  ConnectionString: z.intersection(
    ConnectionStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>A connection string in the form of a fully qualified domain name (FQDN), such as <code>www.example.com</code>.</p> <important> <p>After you create a connection string, it is always associated to your Amazon Web Services account. You cannot recreate the same connection string with a different account, even if you delete all instances of it from the original account. The connection string is globally reserved for your account.</p> </important>',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to associate with the connection alias.' }),
    )
    .exactOptional(),
})

export type CreateConnectionAliasRequestSchema = z.infer<typeof CreateConnectionAliasRequestSchema>

export const CreateIpGroupResultSchema = z.object({
  GroupId: z
    .intersection(IpGroupIdSchema, z.any().meta({ description: 'The identifier of the group.' }))
    .exactOptional(),
})

export type CreateIpGroupResultSchema = z.infer<typeof CreateIpGroupResultSchema>

export const IpGroupNameSchema = z.string()

export type IpGroupNameSchema = z.infer<typeof IpGroupNameSchema>

export const IpGroupDescSchema = z.string()

export type IpGroupDescSchema = z.infer<typeof IpGroupDescSchema>

export const CreateIpGroupRequestSchema = z.object({
  GroupName: z.intersection(
    IpGroupNameSchema,
    z.any().meta({ description: 'The name of the group.' }),
  ),
  GroupDesc: z
    .intersection(IpGroupDescSchema, z.any().meta({ description: 'The description of the group.' }))
    .exactOptional(),
  UserRules: z
    .intersection(IpRuleListSchema, z.any().meta({ description: 'The rules to add to the group.' }))
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({ description: 'The tags. Each WorkSpaces resource can have a maximum of 50 tags.' }),
    )
    .exactOptional(),
})

export type CreateIpGroupRequestSchema = z.infer<typeof CreateIpGroupRequestSchema>

export const WorkspaceIdSchema = z.string().regex(/^ws-[0-9a-z]{8,63}$/)

export type WorkspaceIdSchema = z.infer<typeof WorkspaceIdSchema>

export const VolumeEncryptionKeySchema = z.string()

export type VolumeEncryptionKeySchema = z.infer<typeof VolumeEncryptionKeySchema>

export const StandbyWorkspaceSchema = z
  .object({
    PrimaryWorkspaceId: z.intersection(
      WorkspaceIdSchema,
      z.any().meta({ description: 'The identifier of the standby WorkSpace.' }),
    ),
    VolumeEncryptionKey: z
      .intersection(
        VolumeEncryptionKeySchema,
        z.any().meta({ description: 'The volume encryption key of the standby WorkSpace.' }),
      )
      .exactOptional(),
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z.any().meta({ description: 'The identifier of the directory for the standby WorkSpace.' }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the standby WorkSpace.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a standby WorkSpace.' })

export type StandbyWorkspaceSchema = z.infer<typeof StandbyWorkspaceSchema>

export const WorkspaceErrorCodeSchema = z.string()

export type WorkspaceErrorCodeSchema = z.infer<typeof WorkspaceErrorCodeSchema>

export const DescriptionSchema = z.string()

export type DescriptionSchema = z.infer<typeof DescriptionSchema>

export const FailedCreateStandbyWorkspacesRequestSchema = z
  .object({
    StandbyWorkspaceRequest: z
      .intersection(
        StandbyWorkspaceSchema,
        z
          .any()
          .meta({
            description: 'Information about the standby WorkSpace that could not be created.',
          }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        WorkspaceErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              'The error code that is returned if the standby WorkSpace could not be created.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The text of the error message that is returned if the standby WorkSpace could not be created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the standby WorkSpace that could not be created.' })

export type FailedCreateStandbyWorkspacesRequestSchema = z.infer<
  typeof FailedCreateStandbyWorkspacesRequestSchema
>

export const FailedCreateStandbyWorkspacesRequestListSchema = z.array(
  FailedCreateStandbyWorkspacesRequestSchema,
)

export type FailedCreateStandbyWorkspacesRequestListSchema = z.infer<
  typeof FailedCreateStandbyWorkspacesRequestListSchema
>

export const UserNameSchema = z.string().min(1).max(63)

export type UserNameSchema = z.infer<typeof UserNameSchema>

export const WorkspaceStateSchema = z.enum([
  'PENDING',
  'AVAILABLE',
  'IMPAIRED',
  'UNHEALTHY',
  'REBOOTING',
  'STARTING',
  'REBUILDING',
  'RESTORING',
  'MAINTENANCE',
  'ADMIN_MAINTENANCE',
  'TERMINATING',
  'TERMINATED',
  'SUSPENDED',
  'UPDATING',
  'STOPPING',
  'STOPPED',
  'ERROR',
])

export type WorkspaceStateSchema = z.infer<typeof WorkspaceStateSchema>

export const PendingCreateStandbyWorkspacesRequestSchema = z
  .object({
    UserName: z
      .intersection(
        UserNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the standby WorkSpace that was created.</p> <p>Because this operation is asynchronous, the identifier returned is not immediately available for use with other operations. For example, if you call <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaces.html"> DescribeWorkspaces</a> before the WorkSpace is created, the information returned can be incomplete. </p>',
          }),
      )
      .exactOptional(),
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z.any().meta({ description: 'The identifier of the directory for the standby WorkSpace.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        WorkspaceStateSchema,
        z.any().meta({ description: 'The operational state of the standby WorkSpace.' }),
      )
      .exactOptional(),
    WorkspaceId: z
      .intersection(
        WorkspaceIdSchema,
        z.any().meta({ description: 'The identifier of the standby WorkSpace.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the standby WorkSpace.' })

export type PendingCreateStandbyWorkspacesRequestSchema = z.infer<
  typeof PendingCreateStandbyWorkspacesRequestSchema
>

export const PendingCreateStandbyWorkspacesRequestListSchema = z.array(
  PendingCreateStandbyWorkspacesRequestSchema,
)

export type PendingCreateStandbyWorkspacesRequestListSchema = z.infer<
  typeof PendingCreateStandbyWorkspacesRequestListSchema
>

export const CreateStandbyWorkspacesResultSchema = z.object({
  FailedStandbyRequests: z
    .intersection(
      FailedCreateStandbyWorkspacesRequestListSchema,
      z
        .any()
        .meta({
          description: 'Information about the standby WorkSpace that could not be created. ',
        }),
    )
    .exactOptional(),
  PendingStandbyRequests: z
    .intersection(
      PendingCreateStandbyWorkspacesRequestListSchema,
      z.any().meta({ description: 'Information about the standby WorkSpace that was created.' }),
    )
    .exactOptional(),
})

export type CreateStandbyWorkspacesResultSchema = z.infer<
  typeof CreateStandbyWorkspacesResultSchema
>

export const StandbyWorkspacesListSchema = z.array(StandbyWorkspaceSchema)

export type StandbyWorkspacesListSchema = z.infer<typeof StandbyWorkspacesListSchema>

export const CreateStandbyWorkspacesRequestSchema = z.object({
  PrimaryRegion: z.intersection(
    RegionSchema,
    z.any().meta({ description: 'The Region of the primary WorkSpace.' }),
  ),
  StandbyWorkspaces: z.intersection(
    StandbyWorkspacesListSchema,
    z.any().meta({ description: 'Information about the standby WorkSpace to be created.' }),
  ),
})

export type CreateStandbyWorkspacesRequestSchema = z.infer<
  typeof CreateStandbyWorkspacesRequestSchema
>

export const CreateTagsResultSchema = z.object({})

export type CreateTagsResultSchema = z.infer<typeof CreateTagsResultSchema>

export const CreateTagsRequestSchema = z.object({
  ResourceId: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces, registered directories, images, custom bundles, IP access control groups, and connection aliases.',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({ description: 'The tags. Each WorkSpaces resource can have a maximum of 50 tags.' }),
  ),
})

export type CreateTagsRequestSchema = z.infer<typeof CreateTagsRequestSchema>

export const CreateUpdatedWorkspaceImageResultSchema = z.object({
  ImageId: z
    .intersection(
      WorkspaceImageIdSchema,
      z.any().meta({ description: 'The identifier of the new updated WorkSpace image.' }),
    )
    .exactOptional(),
})

export type CreateUpdatedWorkspaceImageResultSchema = z.infer<
  typeof CreateUpdatedWorkspaceImageResultSchema
>

export const CreateUpdatedWorkspaceImageRequestSchema = z.object({
  Name: z.intersection(
    WorkspaceImageNameSchema,
    z.any().meta({ description: 'The name of the new updated WorkSpace image.' }),
  ),
  Description: z.intersection(
    WorkspaceImageDescriptionSchema,
    z
      .any()
      .meta({
        description: 'A description of whether updates for the WorkSpace image are available.',
      }),
  ),
  SourceImageId: z.intersection(
    WorkspaceImageIdSchema,
    z.any().meta({ description: 'The identifier of the source WorkSpace image.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The tags that you want to add to the new updated WorkSpace image.</p> <note> <p>To add tags at the same time when you're creating the updated image, you must create an IAM policy that grants your IAM user permissions to use <code>workspaces:CreateTags</code>. </p> </note>",
        }),
    )
    .exactOptional(),
})

export type CreateUpdatedWorkspaceImageRequestSchema = z.infer<
  typeof CreateUpdatedWorkspaceImageRequestSchema
>

export const BundleIdSchema = z.string().regex(/^wsb-[0-9a-z]{8,63}$/)

export type BundleIdSchema = z.infer<typeof BundleIdSchema>

export const BundleOwnerSchema = z.string()

export type BundleOwnerSchema = z.infer<typeof BundleOwnerSchema>

export const RootStorageSchema = z
  .object({
    Capacity: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The size of the root volume.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the root volume for a WorkSpace bundle.' })

export type RootStorageSchema = z.infer<typeof RootStorageSchema>

export const UserStorageSchema = z
  .object({
    Capacity: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The size of the user volume.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the user volume for a WorkSpace bundle.' })

export type UserStorageSchema = z.infer<typeof UserStorageSchema>

export const ComputeSchema = z.enum([
  'VALUE',
  'STANDARD',
  'PERFORMANCE',
  'POWER',
  'GRAPHICS',
  'POWERPRO',
  'GRAPHICSPRO',
  'GRAPHICS_G4DN',
  'GRAPHICSPRO_G4DN',
])

export type ComputeSchema = z.infer<typeof ComputeSchema>

export const ComputeTypeSchema = z
  .object({
    Name: z
      .intersection(ComputeSchema, z.any().meta({ description: 'The compute type.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the compute type of the bundle.' })

export type ComputeTypeSchema = z.infer<typeof ComputeTypeSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const WorkspaceBundleStateSchema = z.enum(['AVAILABLE', 'PENDING', 'ERROR'])

export type WorkspaceBundleStateSchema = z.infer<typeof WorkspaceBundleStateSchema>

export const BundleTypeSchema = z.enum(['REGULAR', 'STANDBY'])

export type BundleTypeSchema = z.infer<typeof BundleTypeSchema>

export const WorkspaceBundleSchema = z
  .object({
    BundleId: z
      .intersection(BundleIdSchema, z.any().meta({ description: 'The identifier of the bundle.' }))
      .exactOptional(),
    Name: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The name of the bundle.' }))
      .exactOptional(),
    Owner: z
      .intersection(
        BundleOwnerSchema,
        z
          .any()
          .meta({
            description:
              'The owner of the bundle. This is the account identifier of the owner, or <code>AMAZON</code> if the bundle is provided by Amazon Web Services.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the bundle.' }),
      )
      .exactOptional(),
    ImageId: z
      .intersection(
        WorkspaceImageIdSchema,
        z
          .any()
          .meta({ description: 'The identifier of the image that was used to create the bundle.' }),
      )
      .exactOptional(),
    RootStorage: z
      .intersection(
        RootStorageSchema,
        z.any().meta({ description: 'The size of the root volume.' }),
      )
      .exactOptional(),
    UserStorage: z
      .intersection(
        UserStorageSchema,
        z.any().meta({ description: 'The size of the user volume.' }),
      )
      .exactOptional(),
    ComputeType: z
      .intersection(
        ComputeTypeSchema,
        z
          .any()
          .meta({
            description:
              'The compute type of the bundle. For more information, see <a href="http://aws.amazon.com/workspaces/details/#Amazon_WorkSpaces_Bundles">Amazon WorkSpaces Bundles</a>.',
          }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time that the bundle was updated.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time when the bundle was created.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        WorkspaceBundleStateSchema,
        z.any().meta({ description: 'The state of the WorkSpace bundle.' }),
      )
      .exactOptional(),
    BundleType: z
      .intersection(
        BundleTypeSchema,
        z.any().meta({ description: 'The type of WorkSpace bundle.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a WorkSpace bundle.' })

export type WorkspaceBundleSchema = z.infer<typeof WorkspaceBundleSchema>

export const CreateWorkspaceBundleResultSchema = z.object({
  WorkspaceBundle: WorkspaceBundleSchema.exactOptional(),
})

export type CreateWorkspaceBundleResultSchema = z.infer<typeof CreateWorkspaceBundleResultSchema>

export const WorkspaceBundleNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_.\/()\\-]+$/)
  .min(1)
  .max(64)

export type WorkspaceBundleNameSchema = z.infer<typeof WorkspaceBundleNameSchema>

export const WorkspaceBundleDescriptionSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_.\/() -]+$/)
  .min(1)
  .max(255)

export type WorkspaceBundleDescriptionSchema = z.infer<typeof WorkspaceBundleDescriptionSchema>

export const CreateWorkspaceBundleRequestSchema = z.object({
  BundleName: z.intersection(
    WorkspaceBundleNameSchema,
    z.any().meta({ description: 'The name of the bundle.' }),
  ),
  BundleDescription: z.intersection(
    WorkspaceBundleDescriptionSchema,
    z.any().meta({ description: 'The description of the bundle.' }),
  ),
  ImageId: z.intersection(
    WorkspaceImageIdSchema,
    z.any().meta({ description: 'The identifier of the image that is used to create the bundle.' }),
  ),
  ComputeType: ComputeTypeSchema,
  UserStorage: UserStorageSchema,
  RootStorage: RootStorageSchema.exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The tags associated with the bundle.</p> <note> <p>To add tags at the same time when you're creating the bundle, you must create an IAM policy that grants your IAM user permissions to use <code>workspaces:CreateTags</code>. </p> </note>",
        }),
    )
    .exactOptional(),
})

export type CreateWorkspaceBundleRequestSchema = z.infer<typeof CreateWorkspaceBundleRequestSchema>

export const OperatingSystemTypeSchema = z.enum(['WINDOWS', 'LINUX'])

export type OperatingSystemTypeSchema = z.infer<typeof OperatingSystemTypeSchema>

export const OperatingSystemSchema = z
  .object({
    Type: z
      .intersection(
        OperatingSystemTypeSchema,
        z.any().meta({ description: 'The operating system.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The operating system that the image is running.' })

export type OperatingSystemSchema = z.infer<typeof OperatingSystemSchema>

export const WorkspaceImageStateSchema = z.enum(['AVAILABLE', 'PENDING', 'ERROR'])

export type WorkspaceImageStateSchema = z.infer<typeof WorkspaceImageStateSchema>

export const WorkspaceImageRequiredTenancySchema = z.enum(['DEFAULT', 'DEDICATED'])

export type WorkspaceImageRequiredTenancySchema = z.infer<
  typeof WorkspaceImageRequiredTenancySchema
>

export const AwsAccountSchema = z.string().regex(/^\d{12}$/)

export type AwsAccountSchema = z.infer<typeof AwsAccountSchema>

export const CreateWorkspaceImageResultSchema = z.object({
  ImageId: z
    .intersection(
      WorkspaceImageIdSchema,
      z.any().meta({ description: 'The identifier of the new WorkSpace image.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(WorkspaceImageNameSchema, z.any().meta({ description: 'The name of the image.' }))
    .exactOptional(),
  Description: z
    .intersection(
      WorkspaceImageDescriptionSchema,
      z.any().meta({ description: 'The description of the image.' }),
    )
    .exactOptional(),
  OperatingSystem: z
    .intersection(
      OperatingSystemSchema,
      z.any().meta({ description: 'The operating system that the image is running.' }),
    )
    .exactOptional(),
  State: z
    .intersection(
      WorkspaceImageStateSchema,
      z.any().meta({ description: 'The availability status of the image.' }),
    )
    .exactOptional(),
  RequiredTenancy: z
    .intersection(
      WorkspaceImageRequiredTenancySchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the image is running on dedicated hardware. When Bring Your Own License (BYOL) is enabled, this value is set to DEDICATED. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.htm"> Bring Your Own Windows Desktop Images.</a>.',
        }),
    )
    .exactOptional(),
  Created: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date when the image was created.' }),
    )
    .exactOptional(),
  OwnerAccountId: z
    .intersection(
      AwsAccountSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the Amazon Web Services account that owns the image.',
        }),
    )
    .exactOptional(),
})

export type CreateWorkspaceImageResultSchema = z.infer<typeof CreateWorkspaceImageResultSchema>

export const CreateWorkspaceImageRequestSchema = z.object({
  Name: z.intersection(
    WorkspaceImageNameSchema,
    z.any().meta({ description: 'The name of the new WorkSpace image.' }),
  ),
  Description: z.intersection(
    WorkspaceImageDescriptionSchema,
    z.any().meta({ description: 'The description of the new WorkSpace image.' }),
  ),
  WorkspaceId: z.intersection(
    WorkspaceIdSchema,
    z.any().meta({ description: 'The identifier of the source WorkSpace' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "The tags that you want to add to the new WorkSpace image. To add tags when you're creating the image, you must create an IAM policy that grants your IAM user permission to use <code>workspaces:CreateTags</code>.",
        }),
    )
    .exactOptional(),
})

export type CreateWorkspaceImageRequestSchema = z.infer<typeof CreateWorkspaceImageRequestSchema>

export const BooleanObjectSchema = z.boolean()

export type BooleanObjectSchema = z.infer<typeof BooleanObjectSchema>

export const RunningModeSchema = z.enum(['AUTO_STOP', 'ALWAYS_ON', 'MANUAL'])

export type RunningModeSchema = z.infer<typeof RunningModeSchema>

export const RunningModeAutoStopTimeoutInMinutesSchema = z.int()

export type RunningModeAutoStopTimeoutInMinutesSchema = z.infer<
  typeof RunningModeAutoStopTimeoutInMinutesSchema
>

export const RootVolumeSizeGibSchema = z.int()

export type RootVolumeSizeGibSchema = z.infer<typeof RootVolumeSizeGibSchema>

export const UserVolumeSizeGibSchema = z.int()

export type UserVolumeSizeGibSchema = z.infer<typeof UserVolumeSizeGibSchema>

export const ProtocolSchema = z.enum(['PCOIP', 'WSP'])

export type ProtocolSchema = z.infer<typeof ProtocolSchema>

export const ProtocolListSchema = z.array(ProtocolSchema)

export type ProtocolListSchema = z.infer<typeof ProtocolListSchema>

export const WorkspacePropertiesSchema = z
  .object({
    RunningMode: z
      .intersection(
        RunningModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The running mode. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/running-mode.html">Manage the WorkSpace Running Mode</a>.</p> <note> <p>The <code>MANUAL</code> value is only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use this value. For more information, see <a href="http://aws.amazon.com/workspaces/core/">Amazon WorkSpaces Core</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    RunningModeAutoStopTimeoutInMinutes: z
      .intersection(
        RunningModeAutoStopTimeoutInMinutesSchema,
        z
          .any()
          .meta({
            description:
              'The time after a user logs off when WorkSpaces are automatically stopped. Configured in 60-minute intervals.',
          }),
      )
      .exactOptional(),
    RootVolumeSizeGib: z
      .intersection(
        RootVolumeSizeGibSchema,
        z
          .any()
          .meta({
            description:
              'The size of the root volume. For important information about how to modify the size of the root and user volumes, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/modify-workspaces.html">Modify a WorkSpace</a>.',
          }),
      )
      .exactOptional(),
    UserVolumeSizeGib: z
      .intersection(
        UserVolumeSizeGibSchema,
        z
          .any()
          .meta({
            description:
              'The size of the user storage. For important information about how to modify the size of the root and user volumes, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/modify-workspaces.html">Modify a WorkSpace</a>.',
          }),
      )
      .exactOptional(),
    ComputeTypeName: z
      .intersection(
        ComputeSchema,
        z
          .any()
          .meta({
            description:
              'The compute type. For more information, see <a href="http://aws.amazon.com/workspaces/details/#Amazon_WorkSpaces_Bundles">Amazon WorkSpaces Bundles</a>.',
          }),
      )
      .exactOptional(),
    Protocols: z
      .intersection(
        ProtocolListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The protocol. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces-protocols.html"> Protocols for Amazon WorkSpaces</a>.</p> <note> <ul> <li> <p>Only available for WorkSpaces created with PCoIP bundles.</p> </li> <li> <p>The <code>Protocols</code> property is case sensitive. Ensure you use <code>PCOIP</code> or <code>WSP</code>.</p> </li> <li> <p>Unavailable for Windows 7 WorkSpaces and WorkSpaces using GPU-based bundles (Graphics, GraphicsPro, Graphics.g4dn, and GraphicsPro.g4dn).</p> </li> </ul> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a WorkSpace.' })

export type WorkspacePropertiesSchema = z.infer<typeof WorkspacePropertiesSchema>

export const WorkspaceRequestSchema = z
  .object({
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Directory Service directory for the WorkSpace. You can use <a>DescribeWorkspaceDirectories</a> to list the available directories.',
        }),
    ),
    UserName: z.intersection(
      UserNameSchema,
      z
        .any()
        .meta({
          description:
            'The user name of the user for the WorkSpace. This user name must exist in the Directory Service directory for the WorkSpace.',
        }),
    ),
    BundleId: z.intersection(
      BundleIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the bundle for the WorkSpace. You can use <a>DescribeWorkspaceBundles</a> to list the available bundles.',
        }),
    ),
    VolumeEncryptionKey: z
      .intersection(
        VolumeEncryptionKeySchema,
        z
          .any()
          .meta({
            description:
              'The symmetric KMS key used to encrypt data stored on your WorkSpace. Amazon WorkSpaces does not support asymmetric KMS keys.',
          }),
      )
      .exactOptional(),
    UserVolumeEncryptionEnabled: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether the data stored on the user volume is encrypted.',
          }),
      )
      .exactOptional(),
    RootVolumeEncryptionEnabled: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether the data stored on the root volume is encrypted.',
          }),
      )
      .exactOptional(),
    WorkspaceProperties: z
      .intersection(
        WorkspacePropertiesSchema,
        z.any().meta({ description: 'The WorkSpace properties.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'The tags for the WorkSpace.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the information used to create a WorkSpace.' })

export type WorkspaceRequestSchema = z.infer<typeof WorkspaceRequestSchema>

export const ErrorTypeSchema = z.string()

export type ErrorTypeSchema = z.infer<typeof ErrorTypeSchema>

export const FailedCreateWorkspaceRequestSchema = z
  .object({
    WorkspaceRequest: z
      .intersection(
        WorkspaceRequestSchema,
        z.any().meta({ description: 'Information about the WorkSpace.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ErrorTypeSchema,
        z
          .any()
          .meta({
            description: 'The error code that is returned if the WorkSpace cannot be created.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The text of the error message that is returned if the WorkSpace cannot be created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a WorkSpace that cannot be created.' })

export type FailedCreateWorkspaceRequestSchema = z.infer<typeof FailedCreateWorkspaceRequestSchema>

export const FailedCreateWorkspaceRequestsSchema = z.array(FailedCreateWorkspaceRequestSchema)

export type FailedCreateWorkspaceRequestsSchema = z.infer<
  typeof FailedCreateWorkspaceRequestsSchema
>

export const IpAddressSchema = z.string()

export type IpAddressSchema = z.infer<typeof IpAddressSchema>

export const SubnetIdSchema = z
  .string()
  .regex(/^(subnet-([0-9a-f]{8}|[0-9a-f]{17}))$/)
  .min(15)
  .max(24)

export type SubnetIdSchema = z.infer<typeof SubnetIdSchema>

export const ComputerNameSchema = z.string()

export type ComputerNameSchema = z.infer<typeof ComputerNameSchema>

export const ModificationResourceEnumSchema = z.enum(['ROOT_VOLUME', 'USER_VOLUME', 'COMPUTE_TYPE'])

export type ModificationResourceEnumSchema = z.infer<typeof ModificationResourceEnumSchema>

export const ModificationStateEnumSchema = z.enum(['UPDATE_INITIATED', 'UPDATE_IN_PROGRESS'])

export type ModificationStateEnumSchema = z.infer<typeof ModificationStateEnumSchema>

export const ModificationStateSchema = z
  .object({
    Resource: z
      .intersection(ModificationResourceEnumSchema, z.any().meta({ description: 'The resource.' }))
      .exactOptional(),
    State: z
      .intersection(
        ModificationStateEnumSchema,
        z.any().meta({ description: 'The modification state.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a WorkSpace modification.' })

export type ModificationStateSchema = z.infer<typeof ModificationStateSchema>

export const ModificationStateListSchema = z.array(ModificationStateSchema)

export type ModificationStateListSchema = z.infer<typeof ModificationStateListSchema>

export const StandbyWorkspaceRelationshipTypeSchema = z.enum(['PRIMARY', 'STANDBY'])

export type StandbyWorkspaceRelationshipTypeSchema = z.infer<
  typeof StandbyWorkspaceRelationshipTypeSchema
>

export const RelatedWorkspacePropertiesSchema = z
  .object({
    WorkspaceId: z
      .intersection(
        WorkspaceIdSchema,
        z.any().meta({ description: 'The identifier of the related WorkSpace.' }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        RegionSchema,
        z.any().meta({ description: 'The Region of the related WorkSpace.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        WorkspaceStateSchema,
        z.any().meta({ description: 'Indicates the state of the WorkSpace.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        StandbyWorkspaceRelationshipTypeSchema,
        z.any().meta({ description: 'Indicates the type of WorkSpace.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the related WorkSpace. The related WorkSpace could be a standby WorkSpace or primary WorkSpace related to the specified WorkSpace.',
  })

export type RelatedWorkspacePropertiesSchema = z.infer<typeof RelatedWorkspacePropertiesSchema>

export const RelatedWorkspacesSchema = z.array(RelatedWorkspacePropertiesSchema)

export type RelatedWorkspacesSchema = z.infer<typeof RelatedWorkspacesSchema>

export const WorkspaceSchema = z
  .object({
    WorkspaceId: z
      .intersection(
        WorkspaceIdSchema,
        z.any().meta({ description: 'The identifier of the WorkSpace.' }),
      )
      .exactOptional(),
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the Directory Service directory for the WorkSpace.',
          }),
      )
      .exactOptional(),
    UserName: z
      .intersection(UserNameSchema, z.any().meta({ description: 'The user for the WorkSpace.' }))
      .exactOptional(),
    IpAddress: z
      .intersection(
        IpAddressSchema,
        z.any().meta({ description: 'The IP address of the WorkSpace.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        WorkspaceStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The operational state of the WorkSpace.</p> <note> <p>After a WorkSpace is terminated, the <code>TERMINATED</code> state is returned only briefly before the WorkSpace directory metadata is cleaned up, so this state is rarely returned. To confirm that a WorkSpace is terminated, check for the WorkSpace ID by using <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaces.html"> DescribeWorkSpaces</a>. If the WorkSpace ID isn\'t returned, then the WorkSpace has been successfully terminated.</p> </note>',
          }),
      )
      .exactOptional(),
    BundleId: z
      .intersection(
        BundleIdSchema,
        z.any().meta({ description: 'The identifier of the bundle used to create the WorkSpace.' }),
      )
      .exactOptional(),
    SubnetId: z
      .intersection(
        SubnetIdSchema,
        z.any().meta({ description: 'The identifier of the subnet for the WorkSpace.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The text of the error message that is returned if the WorkSpace cannot be created.',
          }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        WorkspaceErrorCodeSchema,
        z
          .any()
          .meta({
            description: 'The error code that is returned if the WorkSpace cannot be created.',
          }),
      )
      .exactOptional(),
    ComputerName: z
      .intersection(
        ComputerNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the WorkSpace, as seen by the operating system. The format of this name varies. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/launch-workspaces-tutorials.html"> Launch a WorkSpace</a>. ',
          }),
      )
      .exactOptional(),
    VolumeEncryptionKey: z
      .intersection(
        VolumeEncryptionKeySchema,
        z
          .any()
          .meta({
            description:
              'The symmetric KMS key used to encrypt data stored on your WorkSpace. Amazon WorkSpaces does not support asymmetric KMS keys.',
          }),
      )
      .exactOptional(),
    UserVolumeEncryptionEnabled: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether the data stored on the user volume is encrypted.',
          }),
      )
      .exactOptional(),
    RootVolumeEncryptionEnabled: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether the data stored on the root volume is encrypted.',
          }),
      )
      .exactOptional(),
    WorkspaceProperties: z
      .intersection(
        WorkspacePropertiesSchema,
        z.any().meta({ description: 'The properties of the WorkSpace.' }),
      )
      .exactOptional(),
    ModificationStates: z
      .intersection(
        ModificationStateListSchema,
        z.any().meta({ description: 'The modification states of the WorkSpace.' }),
      )
      .exactOptional(),
    RelatedWorkspaces: z
      .intersection(
        RelatedWorkspacesSchema,
        z
          .any()
          .meta({
            description:
              'The standby WorkSpace or primary WorkSpace related to the specified WorkSpace.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a WorkSpace.' })

export type WorkspaceSchema = z.infer<typeof WorkspaceSchema>

export const WorkspaceListSchema = z.array(WorkspaceSchema)

export type WorkspaceListSchema = z.infer<typeof WorkspaceListSchema>

export const CreateWorkspacesResultSchema = z.object({
  FailedRequests: z
    .intersection(
      FailedCreateWorkspaceRequestsSchema,
      z.any().meta({ description: 'Information about the WorkSpaces that could not be created.' }),
    )
    .exactOptional(),
  PendingRequests: z
    .intersection(
      WorkspaceListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Information about the WorkSpaces that were created.</p> <p>Because this operation is asynchronous, the identifier returned is not immediately available for use with other operations. For example, if you call <a>DescribeWorkspaces</a> before the WorkSpace is created, the information returned can be incomplete.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateWorkspacesResultSchema = z.infer<typeof CreateWorkspacesResultSchema>

export const WorkspaceRequestListSchema = z.array(WorkspaceRequestSchema).min(1).max(25)

export type WorkspaceRequestListSchema = z.infer<typeof WorkspaceRequestListSchema>

export const CreateWorkspacesRequestSchema = z.object({
  Workspaces: z.intersection(
    WorkspaceRequestListSchema,
    z.any().meta({ description: 'The WorkSpaces to create. You can specify up to 25 WorkSpaces.' }),
  ),
})

export type CreateWorkspacesRequestSchema = z.infer<typeof CreateWorkspacesRequestSchema>

export const DeleteClientBrandingResultSchema = z.object({})

export type DeleteClientBrandingResultSchema = z.infer<typeof DeleteClientBrandingResultSchema>

export const ClientDeviceTypeSchema = z.enum([
  'DeviceTypeWindows',
  'DeviceTypeOsx',
  'DeviceTypeAndroid',
  'DeviceTypeIos',
  'DeviceTypeLinux',
  'DeviceTypeWeb',
])

export type ClientDeviceTypeSchema = z.infer<typeof ClientDeviceTypeSchema>

export const ClientDeviceTypeListSchema = z.array(ClientDeviceTypeSchema).min(1).max(6)

export type ClientDeviceTypeListSchema = z.infer<typeof ClientDeviceTypeListSchema>

export const DeleteClientBrandingRequestSchema = z.object({
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'The directory identifier of the WorkSpace for which you want to delete client branding.',
      }),
  ),
  Platforms: z.intersection(
    ClientDeviceTypeListSchema,
    z.any().meta({ description: 'The device type for which you want to delete client branding.' }),
  ),
})

export type DeleteClientBrandingRequestSchema = z.infer<typeof DeleteClientBrandingRequestSchema>

export const DeleteConnectClientAddInResultSchema = z.object({})

export type DeleteConnectClientAddInResultSchema = z.infer<
  typeof DeleteConnectClientAddInResultSchema
>

export const DeleteConnectClientAddInRequestSchema = z.object({
  AddInId: z.intersection(
    AmazonUuidSchema,
    z.any().meta({ description: 'The identifier of the client add-in to delete.' }),
  ),
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({ description: 'The directory identifier for which the client add-in is configured.' }),
  ),
})

export type DeleteConnectClientAddInRequestSchema = z.infer<
  typeof DeleteConnectClientAddInRequestSchema
>

export const DeleteConnectionAliasResultSchema = z.object({})

export type DeleteConnectionAliasResultSchema = z.infer<typeof DeleteConnectionAliasResultSchema>

export const DeleteConnectionAliasRequestSchema = z.object({
  AliasId: z.intersection(
    ConnectionAliasIdSchema,
    z.any().meta({ description: 'The identifier of the connection alias to delete.' }),
  ),
})

export type DeleteConnectionAliasRequestSchema = z.infer<typeof DeleteConnectionAliasRequestSchema>

export const DeleteIpGroupResultSchema = z.object({})

export type DeleteIpGroupResultSchema = z.infer<typeof DeleteIpGroupResultSchema>

export const DeleteIpGroupRequestSchema = z.object({
  GroupId: z.intersection(
    IpGroupIdSchema,
    z.any().meta({ description: 'The identifier of the IP access control group.' }),
  ),
})

export type DeleteIpGroupRequestSchema = z.infer<typeof DeleteIpGroupRequestSchema>

export const DeleteTagsResultSchema = z.object({})

export type DeleteTagsResultSchema = z.infer<typeof DeleteTagsResultSchema>

export const TagKeyListSchema = z.array(NonEmptyStringSchema)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const DeleteTagsRequestSchema = z.object({
  ResourceId: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces, registered directories, images, custom bundles, IP access control groups, and connection aliases.',
      }),
  ),
  TagKeys: z.intersection(TagKeyListSchema, z.any().meta({ description: 'The tag keys.' })),
})

export type DeleteTagsRequestSchema = z.infer<typeof DeleteTagsRequestSchema>

export const DeleteWorkspaceBundleResultSchema = z.object({})

export type DeleteWorkspaceBundleResultSchema = z.infer<typeof DeleteWorkspaceBundleResultSchema>

export const DeleteWorkspaceBundleRequestSchema = z.object({
  BundleId: z
    .intersection(BundleIdSchema, z.any().meta({ description: 'The identifier of the bundle.' }))
    .exactOptional(),
})

export type DeleteWorkspaceBundleRequestSchema = z.infer<typeof DeleteWorkspaceBundleRequestSchema>

export const DeleteWorkspaceImageResultSchema = z.object({})

export type DeleteWorkspaceImageResultSchema = z.infer<typeof DeleteWorkspaceImageResultSchema>

export const DeleteWorkspaceImageRequestSchema = z.object({
  ImageId: z.intersection(
    WorkspaceImageIdSchema,
    z.any().meta({ description: 'The identifier of the image.' }),
  ),
})

export type DeleteWorkspaceImageRequestSchema = z.infer<typeof DeleteWorkspaceImageRequestSchema>

export const DeregisterWorkspaceDirectoryResultSchema = z.object({})

export type DeregisterWorkspaceDirectoryResultSchema = z.infer<
  typeof DeregisterWorkspaceDirectoryResultSchema
>

export const DeregisterWorkspaceDirectoryRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the directory. If any WorkSpaces are registered to this directory, you must remove them before you deregister the directory, or you will receive an OperationNotSupportedException error.',
      }),
  ),
})

export type DeregisterWorkspaceDirectoryRequestSchema = z.infer<
  typeof DeregisterWorkspaceDirectoryRequestSchema
>

export const DedicatedTenancySupportResultEnumSchema = z.enum(['ENABLED', 'DISABLED'])

export type DedicatedTenancySupportResultEnumSchema = z.infer<
  typeof DedicatedTenancySupportResultEnumSchema
>

export const DedicatedTenancyManagementCidrRangeSchema = z
  .string()
  .regex(
    /(^([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])\.([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])\.0\.0)(\/(16$))$/,
  )

export type DedicatedTenancyManagementCidrRangeSchema = z.infer<
  typeof DedicatedTenancyManagementCidrRangeSchema
>

export const DescribeAccountResultSchema = z.object({
  DedicatedTenancySupport: z
    .intersection(
      DedicatedTenancySupportResultEnumSchema,
      z.any().meta({ description: 'The status of BYOL (whether BYOL is enabled or disabled).' }),
    )
    .exactOptional(),
  DedicatedTenancyManagementCidrRange: z
    .intersection(
      DedicatedTenancyManagementCidrRangeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The IP address range, specified as an IPv4 CIDR block, used for the management network interface.</p> <p>The management network interface is connected to a secure Amazon WorkSpaces management network. It is used for interactive streaming of the WorkSpace desktop to Amazon WorkSpaces clients, and to allow Amazon WorkSpaces to manage the WorkSpace.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeAccountResultSchema = z.infer<typeof DescribeAccountResultSchema>

export const DescribeAccountRequestSchema = z.object({})

export type DescribeAccountRequestSchema = z.infer<typeof DescribeAccountRequestSchema>

export const DedicatedTenancyModificationStateEnumSchema = z.enum([
  'PENDING',
  'COMPLETED',
  'FAILED',
])

export type DedicatedTenancyModificationStateEnumSchema = z.infer<
  typeof DedicatedTenancyModificationStateEnumSchema
>

export const AccountModificationSchema = z
  .object({
    ModificationState: z
      .intersection(
        DedicatedTenancyModificationStateEnumSchema,
        z
          .any()
          .meta({ description: 'The state of the modification to the configuration of BYOL.' }),
      )
      .exactOptional(),
    DedicatedTenancySupport: z
      .intersection(
        DedicatedTenancySupportResultEnumSchema,
        z
          .any()
          .meta({ description: 'The status of BYOL (whether BYOL is being enabled or disabled).' }),
      )
      .exactOptional(),
    DedicatedTenancyManagementCidrRange: z
      .intersection(
        DedicatedTenancyManagementCidrRangeSchema,
        z
          .any()
          .meta({
            description:
              'The IP address range, specified as an IPv4 CIDR block, for the management network interface used for the account.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp when the modification of the BYOL configuration was started.',
          }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        WorkspaceErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              'The error code that is returned if the configuration of BYOL cannot be modified.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The text of the error message that is returned if the configuration of BYOL cannot be modified.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a modification to the configuration of Bring Your Own License (BYOL) for the specified account. ',
  })

export type AccountModificationSchema = z.infer<typeof AccountModificationSchema>

export const AccountModificationListSchema = z.array(AccountModificationSchema)

export type AccountModificationListSchema = z.infer<typeof AccountModificationListSchema>

export const PaginationTokenSchema = z.string().min(1).max(2048)

export type PaginationTokenSchema = z.infer<typeof PaginationTokenSchema>

export const DescribeAccountModificationsResultSchema = z.object({
  AccountModifications: z
    .intersection(
      AccountModificationListSchema,
      z.any().meta({ description: 'The list of modifications to the configuration of BYOL.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type DescribeAccountModificationsResultSchema = z.infer<
  typeof DescribeAccountModificationsResultSchema
>

export const DescribeAccountModificationsRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeAccountModificationsRequestSchema = z.infer<
  typeof DescribeAccountModificationsRequestSchema
>

export const ClientUrlSchema = z
  .string()
  .regex(/^(http|https)\:\/\/\S+/)
  .min(1)
  .max(200)

export type ClientUrlSchema = z.infer<typeof ClientUrlSchema>

export const ClientEmailSchema = z
  .string()
  .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/)
  .min(6)
  .max(64)

export type ClientEmailSchema = z.infer<typeof ClientEmailSchema>

export const ClientLoginMessageSchema = z.string().regex(/^.*$/).min(0).max(2000)

export type ClientLoginMessageSchema = z.infer<typeof ClientLoginMessageSchema>

export const LoginMessageSchema = z.record(z.string(), ClientLoginMessageSchema)

export type LoginMessageSchema = z.infer<typeof LoginMessageSchema>

export const DefaultClientBrandingAttributesSchema = z
  .object({
    LogoUrl: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              'The logo. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.',
          }),
      )
      .exactOptional(),
    SupportEmail: z
      .intersection(
        ClientEmailSchema,
        z
          .any()
          .meta({
            description:
              "<p>The support email. The company's customer support email address.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
    SupportLink: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              "<p>The support link. The link for the company's customer support page for their WorkSpace.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive.You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
    ForgotPasswordLink: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              'The forgotten password link. This is the web address that users can go to if they forget the password for their WorkSpace.',
          }),
      )
      .exactOptional(),
    LoginMessage: z
      .intersection(
        LoginMessageSchema,
        z
          .any()
          .meta({
            description:
              'The login message. Specified as a key value pair, in which the key is a locale and the value is the localized message for that locale. The only key supported is <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em, i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Returns default client branding attributes that were imported. These attributes display on the client login screen.</p> <important> <p>Client branding attributes are public facing. Ensure that you don't include sensitive information.</p> </important>",
  })

export type DefaultClientBrandingAttributesSchema = z.infer<
  typeof DefaultClientBrandingAttributesSchema
>

export const IosClientBrandingAttributesSchema = z
  .object({
    LogoUrl: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              'The logo. This is the standard-resolution display that has a 1:1 pixel density (or @1x), where one pixel is equal to one point. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.',
          }),
      )
      .exactOptional(),
    Logo2xUrl: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              '<p>The @2x version of the logo. This is the higher resolution display that offers a scale factor of 2.0 (or @2x). The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p> <note> <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface Guidelines</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    Logo3xUrl: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              '<p>The @3x version of the logo. This is the higher resolution display that offers a scale factor of 3.0 (or @3x).The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p> <note> <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface Guidelines</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    SupportEmail: z
      .intersection(
        ClientEmailSchema,
        z
          .any()
          .meta({
            description:
              "<p>The support email. The company's customer support email address.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
    SupportLink: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              "<p>The support link. The link for the company's customer support page for their WorkSpace.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
    ForgotPasswordLink: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              'The forgotten password link. This is the web address that users can go to if they forget the password for their WorkSpace.',
          }),
      )
      .exactOptional(),
    LoginMessage: z
      .intersection(
        LoginMessageSchema,
        z
          .any()
          .meta({
            description:
              'The login message. Specified as a key value pair, in which the key is a locale and the value is the localized message for that locale. The only key supported is <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em, i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The client branding attributes for iOS device types. These attributes are displayed on the iOS client login screen only.</p> <important> <p>Client branding attributes are public facing. Ensure you do not include sensitive information.</p> </important>',
  })

export type IosClientBrandingAttributesSchema = z.infer<typeof IosClientBrandingAttributesSchema>

export const DescribeClientBrandingResultSchema = z.object({
  DeviceTypeWindows: z
    .intersection(
      DefaultClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information for Windows devices.' }),
    )
    .exactOptional(),
  DeviceTypeOsx: z
    .intersection(
      DefaultClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information for macOS devices.' }),
    )
    .exactOptional(),
  DeviceTypeAndroid: z
    .intersection(
      DefaultClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information for Android devices.' }),
    )
    .exactOptional(),
  DeviceTypeIos: z
    .intersection(
      IosClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information for iOS devices.' }),
    )
    .exactOptional(),
  DeviceTypeLinux: z
    .intersection(
      DefaultClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information for Linux devices.' }),
    )
    .exactOptional(),
  DeviceTypeWeb: z
    .intersection(
      DefaultClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information for Web access.' }),
    )
    .exactOptional(),
})

export type DescribeClientBrandingResultSchema = z.infer<typeof DescribeClientBrandingResultSchema>

export const DescribeClientBrandingRequestSchema = z.object({
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'The directory identifier of the WorkSpace for which you want to view client branding information.',
      }),
  ),
})

export type DescribeClientBrandingRequestSchema = z.infer<
  typeof DescribeClientBrandingRequestSchema
>

export const ReconnectEnumSchema = z.enum(['ENABLED', 'DISABLED'])

export type ReconnectEnumSchema = z.infer<typeof ReconnectEnumSchema>

export const LogUploadEnumSchema = z.enum(['ENABLED', 'DISABLED'])

export type LogUploadEnumSchema = z.infer<typeof LogUploadEnumSchema>

export const ClientPropertiesSchema = z
  .object({
    ReconnectEnabled: z
      .intersection(
        ReconnectEnumSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether users can cache their credentials on the Amazon WorkSpaces client. When enabled, users can choose to reconnect to their WorkSpaces without re-entering their credentials. ',
          }),
      )
      .exactOptional(),
    LogUploadEnabled: z
      .intersection(
        LogUploadEnumSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether users can upload diagnostic log files of Amazon WorkSpaces client directly to WorkSpaces to troubleshoot issues when using the WorkSpaces client. When enabled, the log files will be sent to WorkSpaces automatically and will be applied to all users in the specified directory.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Amazon WorkSpaces client.' })

export type ClientPropertiesSchema = z.infer<typeof ClientPropertiesSchema>

export const ClientPropertiesResultSchema = z
  .object({
    ResourceId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The resource identifier, in the form of a directory ID.' }),
      )
      .exactOptional(),
    ClientProperties: z
      .intersection(
        ClientPropertiesSchema,
        z.any().meta({ description: 'Information about the Amazon WorkSpaces client.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the Amazon WorkSpaces client.' })

export type ClientPropertiesResultSchema = z.infer<typeof ClientPropertiesResultSchema>

export const ClientPropertiesListSchema = z.array(ClientPropertiesResultSchema)

export type ClientPropertiesListSchema = z.infer<typeof ClientPropertiesListSchema>

export const DescribeClientPropertiesResultSchema = z.object({
  ClientPropertiesList: z
    .intersection(
      ClientPropertiesListSchema,
      z.any().meta({ description: 'Information about the specified Amazon WorkSpaces clients.' }),
    )
    .exactOptional(),
})

export type DescribeClientPropertiesResultSchema = z.infer<
  typeof DescribeClientPropertiesResultSchema
>

export const ResourceIdListSchema = z.array(NonEmptyStringSchema).min(1).max(25)

export type ResourceIdListSchema = z.infer<typeof ResourceIdListSchema>

export const DescribeClientPropertiesRequestSchema = z.object({
  ResourceIds: z.intersection(
    ResourceIdListSchema,
    z.any().meta({ description: 'The resource identifier, in the form of directory IDs.' }),
  ),
})

export type DescribeClientPropertiesRequestSchema = z.infer<
  typeof DescribeClientPropertiesRequestSchema
>

export const ConnectClientAddInSchema = z
  .object({
    AddInId: z
      .intersection(
        AmazonUuidSchema,
        z.any().meta({ description: 'The client add-in identifier.' }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description: 'The directory identifier for which the client add-in is configured.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        AddInNameSchema,
        z.any().meta({ description: 'The name of the client add in.' }),
      )
      .exactOptional(),
    URL: z
      .intersection(
        AddInUrlSchema,
        z.any().meta({ description: 'The endpoint URL of the client add-in.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Amazon Connect client add-in.' })

export type ConnectClientAddInSchema = z.infer<typeof ConnectClientAddInSchema>

export const ConnectClientAddInListSchema = z.array(ConnectClientAddInSchema)

export type ConnectClientAddInListSchema = z.infer<typeof ConnectClientAddInListSchema>

export const DescribeConnectClientAddInsResultSchema = z.object({
  AddIns: z
    .intersection(
      ConnectClientAddInListSchema,
      z.any().meta({ description: 'Information about client add-ins.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type DescribeConnectClientAddInsResultSchema = z.infer<
  typeof DescribeConnectClientAddInsResultSchema
>

export const LimitSchema = z.int().min(1).max(25)

export type LimitSchema = z.infer<typeof LimitSchema>

export const DescribeConnectClientAddInsRequestSchema = z.object({
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({ description: 'The directory identifier for which the client add-in is configured.' }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of items to return.' }),
    )
    .exactOptional(),
})

export type DescribeConnectClientAddInsRequestSchema = z.infer<
  typeof DescribeConnectClientAddInsRequestSchema
>

export const ConnectionAliasPermissionSchema = z
  .object({
    SharedAccountId: z.intersection(
      AwsAccountSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Web Services account that the connection alias is shared with.',
        }),
    ),
    AllowAssociation: z.intersection(
      BooleanObjectSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the specified Amazon Web Services account is allowed to associate the connection alias with a directory.',
        }),
    ),
  })
  .meta({
    description:
      'Describes the permissions for a connection alias. Connection aliases are used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
  })

export type ConnectionAliasPermissionSchema = z.infer<typeof ConnectionAliasPermissionSchema>

export const ConnectionAliasPermissionsSchema = z
  .array(ConnectionAliasPermissionSchema)
  .min(1)
  .max(25)

export type ConnectionAliasPermissionsSchema = z.infer<typeof ConnectionAliasPermissionsSchema>

export const DescribeConnectionAliasPermissionsResultSchema = z.object({
  AliasId: z
    .intersection(
      ConnectionAliasIdSchema,
      z.any().meta({ description: 'The identifier of the connection alias.' }),
    )
    .exactOptional(),
  ConnectionAliasPermissions: z
    .intersection(
      ConnectionAliasPermissionsSchema,
      z.any().meta({ description: 'The permissions associated with a connection alias.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type DescribeConnectionAliasPermissionsResultSchema = z.infer<
  typeof DescribeConnectionAliasPermissionsResultSchema
>

export const DescribeConnectionAliasPermissionsRequestSchema = z.object({
  AliasId: z.intersection(
    ConnectionAliasIdSchema,
    z.any().meta({ description: 'The identifier of the connection alias.' }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
})

export type DescribeConnectionAliasPermissionsRequestSchema = z.infer<
  typeof DescribeConnectionAliasPermissionsRequestSchema
>

export const ConnectionAliasStateSchema = z.enum(['CREATING', 'CREATED', 'DELETING'])

export type ConnectionAliasStateSchema = z.infer<typeof ConnectionAliasStateSchema>

export const AssociationStatusSchema = z.enum([
  'NOT_ASSOCIATED',
  'ASSOCIATED_WITH_OWNER_ACCOUNT',
  'ASSOCIATED_WITH_SHARED_ACCOUNT',
  'PENDING_ASSOCIATION',
  'PENDING_DISASSOCIATION',
])

export type AssociationStatusSchema = z.infer<typeof AssociationStatusSchema>

export const ConnectionAliasAssociationSchema = z
  .object({
    AssociationStatus: z
      .intersection(
        AssociationStatusSchema,
        z.any().meta({ description: 'The association status of the connection alias.' }),
      )
      .exactOptional(),
    AssociatedAccountId: z
      .intersection(
        AwsAccountSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Amazon Web Services account that associated the connection alias with a directory.',
          }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the directory associated with a connection alias.',
          }),
      )
      .exactOptional(),
    ConnectionIdentifier: z
      .intersection(
        ConnectionIdentifierSchema,
        z
          .any()
          .meta({
            description:
              "The identifier of the connection alias association. You use the connection identifier in the DNS TXT record when you're configuring your DNS routing policies.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a connection alias association that is used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
  })

export type ConnectionAliasAssociationSchema = z.infer<typeof ConnectionAliasAssociationSchema>

export const ConnectionAliasAssociationListSchema = z
  .array(ConnectionAliasAssociationSchema)
  .min(1)
  .max(25)

export type ConnectionAliasAssociationListSchema = z.infer<
  typeof ConnectionAliasAssociationListSchema
>

export const ConnectionAliasSchema = z
  .object({
    ConnectionString: z
      .intersection(
        ConnectionStringSchema,
        z
          .any()
          .meta({
            description:
              'The connection string specified for the connection alias. The connection string must be in the form of a fully qualified domain name (FQDN), such as <code>www.example.com</code>.',
          }),
      )
      .exactOptional(),
    AliasId: z
      .intersection(
        ConnectionAliasIdSchema,
        z.any().meta({ description: 'The identifier of the connection alias.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ConnectionAliasStateSchema,
        z.any().meta({ description: 'The current state of the connection alias.' }),
      )
      .exactOptional(),
    OwnerAccountId: z
      .intersection(
        AwsAccountSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Amazon Web Services account that owns the connection alias.',
          }),
      )
      .exactOptional(),
    Associations: z
      .intersection(
        ConnectionAliasAssociationListSchema,
        z.any().meta({ description: 'The association status of the connection alias.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a connection alias. Connection aliases are used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
  })

export type ConnectionAliasSchema = z.infer<typeof ConnectionAliasSchema>

export const ConnectionAliasListSchema = z.array(ConnectionAliasSchema).min(1).max(25)

export type ConnectionAliasListSchema = z.infer<typeof ConnectionAliasListSchema>

export const DescribeConnectionAliasesResultSchema = z.object({
  ConnectionAliases: z
    .intersection(
      ConnectionAliasListSchema,
      z.any().meta({ description: 'Information about the specified connection aliases.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type DescribeConnectionAliasesResultSchema = z.infer<
  typeof DescribeConnectionAliasesResultSchema
>

export const ConnectionAliasIdListSchema = z.array(ConnectionAliasIdSchema).min(1).max(25)

export type ConnectionAliasIdListSchema = z.infer<typeof ConnectionAliasIdListSchema>

export const DescribeConnectionAliasesRequestSchema = z.object({
  AliasIds: z
    .intersection(
      ConnectionAliasIdListSchema,
      z.any().meta({ description: 'The identifiers of the connection aliases to describe.' }),
    )
    .exactOptional(),
  ResourceId: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the directory associated with the connection alias.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of connection aliases to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type DescribeConnectionAliasesRequestSchema = z.infer<
  typeof DescribeConnectionAliasesRequestSchema
>

export const WorkspacesIpGroupSchema = z
  .object({
    groupId: z
      .intersection(IpGroupIdSchema, z.any().meta({ description: 'The identifier of the group.' }))
      .exactOptional(),
    groupName: z
      .intersection(IpGroupNameSchema, z.any().meta({ description: 'The name of the group.' }))
      .exactOptional(),
    groupDesc: z
      .intersection(
        IpGroupDescSchema,
        z.any().meta({ description: 'The description of the group.' }),
      )
      .exactOptional(),
    userRules: z
      .intersection(IpRuleListSchema, z.any().meta({ description: 'The rules.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes an IP access control group.' })

export type WorkspacesIpGroupSchema = z.infer<typeof WorkspacesIpGroupSchema>

export const WorkspacesIpGroupsListSchema = z.array(WorkspacesIpGroupSchema)

export type WorkspacesIpGroupsListSchema = z.infer<typeof WorkspacesIpGroupsListSchema>

export const DescribeIpGroupsResultSchema = z.object({
  Result: z
    .intersection(
      WorkspacesIpGroupsListSchema,
      z.any().meta({ description: 'Information about the IP access control groups.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type DescribeIpGroupsResultSchema = z.infer<typeof DescribeIpGroupsResultSchema>

export const DescribeIpGroupsRequestSchema = z.object({
  GroupIds: z
    .intersection(
      IpGroupIdListSchema,
      z.any().meta({ description: 'The identifiers of one or more IP access control groups.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of items to return.' }),
    )
    .exactOptional(),
})

export type DescribeIpGroupsRequestSchema = z.infer<typeof DescribeIpGroupsRequestSchema>

export const DescribeTagsResultSchema = z.object({
  TagList: z
    .intersection(TagListSchema, z.any().meta({ description: 'The tags.' }))
    .exactOptional(),
})

export type DescribeTagsResultSchema = z.infer<typeof DescribeTagsResultSchema>

export const DescribeTagsRequestSchema = z.object({
  ResourceId: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces, registered directories, images, custom bundles, IP access control groups, and connection aliases.',
      }),
  ),
})

export type DescribeTagsRequestSchema = z.infer<typeof DescribeTagsRequestSchema>

export const BundleListSchema = z.array(WorkspaceBundleSchema)

export type BundleListSchema = z.infer<typeof BundleListSchema>

export const DescribeWorkspaceBundlesResultSchema = z.object({
  Bundles: z
    .intersection(BundleListSchema, z.any().meta({ description: 'Information about the bundles.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. This token is valid for one day and must be used within that time frame.',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspaceBundlesResultSchema = z.infer<
  typeof DescribeWorkspaceBundlesResultSchema
>

export const BundleIdListSchema = z.array(BundleIdSchema).min(1).max(25)

export type BundleIdListSchema = z.infer<typeof BundleIdListSchema>

export const DescribeWorkspaceBundlesRequestSchema = z.object({
  BundleIds: z
    .intersection(
      BundleIdListSchema,
      z
        .any()
        .meta({
          description:
            'The identifiers of the bundles. You cannot combine this parameter with any other filter.',
        }),
    )
    .exactOptional(),
  Owner: z
    .intersection(
      BundleOwnerSchema,
      z
        .any()
        .meta({
          description:
            "<p>The owner of the bundles. You cannot combine this parameter with any other filter.</p> <p>To describe the bundles provided by Amazon Web Services, specify <code>AMAZON</code>. To describe the bundles that belong to your account, don't specify a value.</p>",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspaceBundlesRequestSchema = z.infer<
  typeof DescribeWorkspaceBundlesRequestSchema
>

export const AliasSchema = z.string()

export type AliasSchema = z.infer<typeof AliasSchema>

export const DirectoryNameSchema = z.string()

export type DirectoryNameSchema = z.infer<typeof DirectoryNameSchema>

export const RegistrationCodeSchema = z.string().min(1).max(20)

export type RegistrationCodeSchema = z.infer<typeof RegistrationCodeSchema>

export const SubnetIdsSchema = z.array(SubnetIdSchema).max(2)

export type SubnetIdsSchema = z.infer<typeof SubnetIdsSchema>

export const DnsIpAddressesSchema = z.array(IpAddressSchema)

export type DnsIpAddressesSchema = z.infer<typeof DnsIpAddressesSchema>

export const ARNSchema = z
  .string()
  .regex(
    /^arn:aws:[A-Za-z0-9][A-za-z0-9_\/.-]{0,62}:[A-za-z0-9_\/.-]{0,63}:[A-za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-za-z0-9_\/.-]{0,127}$/,
  )

export type ARNSchema = z.infer<typeof ARNSchema>

export const WorkspaceDirectoryTypeSchema = z.enum(['SIMPLE_AD', 'AD_CONNECTOR'])

export type WorkspaceDirectoryTypeSchema = z.infer<typeof WorkspaceDirectoryTypeSchema>

export const SecurityGroupIdSchema = z
  .string()
  .regex(/^(sg-([0-9a-f]{8}|[0-9a-f]{17}))$/)
  .min(11)
  .max(20)

export type SecurityGroupIdSchema = z.infer<typeof SecurityGroupIdSchema>

export const WorkspaceDirectoryStateSchema = z.enum([
  'REGISTERING',
  'REGISTERED',
  'DEREGISTERING',
  'DEREGISTERED',
  'ERROR',
])

export type WorkspaceDirectoryStateSchema = z.infer<typeof WorkspaceDirectoryStateSchema>

export const DefaultOuSchema = z.string()

export type DefaultOuSchema = z.infer<typeof DefaultOuSchema>

export const DefaultWorkspaceCreationPropertiesSchema = z
  .object({
    EnableWorkDocs: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({ description: 'Specifies whether the directory is enabled for Amazon WorkDocs.' }),
      )
      .exactOptional(),
    EnableInternetAccess: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether to automatically assign an Elastic public IP address to WorkSpaces in this directory by default. If enabled, the Elastic public IP address allows outbound internet access from your WorkSpaces when you’re using an internet gateway in the Amazon VPC in which your WorkSpaces are located. If you\'re using a Network Address Translation (NAT) gateway for outbound internet access from your VPC, or if your WorkSpaces are in public subnets and you manually assign them Elastic IP addresses, you should disable this setting. This setting applies to new WorkSpaces that you launch or to existing WorkSpaces that you rebuild. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces-vpc.html"> Configure a VPC for Amazon WorkSpaces</a>.',
          }),
      )
      .exactOptional(),
    DefaultOu: z
      .intersection(
        DefaultOuSchema,
        z
          .any()
          .meta({
            description:
              'The organizational unit (OU) in the directory for the WorkSpace machine accounts.',
          }),
      )
      .exactOptional(),
    CustomSecurityGroupId: z
      .intersection(
        SecurityGroupIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the default security group to apply to WorkSpaces when they are created. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces-security-groups.html"> Security Groups for Your WorkSpaces</a>.',
          }),
      )
      .exactOptional(),
    UserEnabledAsLocalAdministrator: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether WorkSpace users are local administrators on their WorkSpaces.',
          }),
      )
      .exactOptional(),
    EnableMaintenanceMode: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether maintenance mode is enabled for WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspace-maintenance.html">WorkSpace Maintenance</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the default values that are used to create WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/update-directory-details.html">Update Directory Details for Your WorkSpaces</a>.',
  })

export type DefaultWorkspaceCreationPropertiesSchema = z.infer<
  typeof DefaultWorkspaceCreationPropertiesSchema
>

export const AccessPropertyValueSchema = z.enum(['ALLOW', 'DENY'])

export type AccessPropertyValueSchema = z.infer<typeof AccessPropertyValueSchema>

export const WorkspaceAccessPropertiesSchema = z
  .object({
    DeviceTypeWindows: z
      .intersection(
        AccessPropertyValueSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether users can use Windows clients to access their WorkSpaces.',
          }),
      )
      .exactOptional(),
    DeviceTypeOsx: z
      .intersection(
        AccessPropertyValueSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether users can use macOS clients to access their WorkSpaces.',
          }),
      )
      .exactOptional(),
    DeviceTypeWeb: z
      .intersection(
        AccessPropertyValueSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether users can access their WorkSpaces through a web browser.',
          }),
      )
      .exactOptional(),
    DeviceTypeIos: z
      .intersection(
        AccessPropertyValueSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether users can use iOS devices to access their WorkSpaces.',
          }),
      )
      .exactOptional(),
    DeviceTypeAndroid: z
      .intersection(
        AccessPropertyValueSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether users can use Android and Android-compatible Chrome OS devices to access their WorkSpaces.',
          }),
      )
      .exactOptional(),
    DeviceTypeChromeOs: z
      .intersection(
        AccessPropertyValueSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether users can use Chromebooks to access their WorkSpaces.',
          }),
      )
      .exactOptional(),
    DeviceTypeZeroClient: z
      .intersection(
        AccessPropertyValueSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether users can use zero client devices to access their WorkSpaces.',
          }),
      )
      .exactOptional(),
    DeviceTypeLinux: z
      .intersection(
        AccessPropertyValueSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether users can use Linux clients to access their WorkSpaces.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The device types and operating systems that can be used to access a WorkSpace. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspaces-network-requirements.html">Amazon WorkSpaces Client Network Requirements</a>.',
  })

export type WorkspaceAccessPropertiesSchema = z.infer<typeof WorkspaceAccessPropertiesSchema>

export const TenancySchema = z.enum(['DEDICATED', 'SHARED'])

export type TenancySchema = z.infer<typeof TenancySchema>

export const SelfservicePermissionsSchema = z
  .object({
    RestartWorkspace: z
      .intersection(
        ReconnectEnumSchema,
        z.any().meta({ description: 'Specifies whether users can restart their WorkSpace.' }),
      )
      .exactOptional(),
    IncreaseVolumeSize: z
      .intersection(
        ReconnectEnumSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether users can increase the volume size of the drives on their WorkSpace.',
          }),
      )
      .exactOptional(),
    ChangeComputeType: z
      .intersection(
        ReconnectEnumSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether users can change the compute type (bundle) for their WorkSpace.',
          }),
      )
      .exactOptional(),
    SwitchRunningMode: z
      .intersection(
        ReconnectEnumSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether users can switch the running mode of their WorkSpace.',
          }),
      )
      .exactOptional(),
    RebuildWorkspace: z
      .intersection(
        ReconnectEnumSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether users can rebuild the operating system of a WorkSpace to its original state.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the self-service permissions for a directory. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/enable-user-self-service-workspace-management.html">Enable Self-Service WorkSpace Management Capabilities for Your Users</a>.',
  })

export type SelfservicePermissionsSchema = z.infer<typeof SelfservicePermissionsSchema>

export const SamlStatusEnumSchema = z.enum([
  'DISABLED',
  'ENABLED',
  'ENABLED_WITH_DIRECTORY_LOGIN_FALLBACK',
])

export type SamlStatusEnumSchema = z.infer<typeof SamlStatusEnumSchema>

export const SamlUserAccessUrlSchema = z
  .string()
  .regex(/^(http|https)\:\/\/\S+$/)
  .min(8)
  .max(200)

export type SamlUserAccessUrlSchema = z.infer<typeof SamlUserAccessUrlSchema>

export const SamlPropertiesSchema = z
  .object({
    Status: z
      .intersection(
        SamlStatusEnumSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates the status of SAML 2.0 authentication. These statuses include the following.</p> <ul> <li> <p>If the setting is <code>DISABLED</code>, end users will be directed to login with their directory credentials.</p> </li> <li> <p>If the setting is <code>ENABLED</code>, end users will be directed to login via the user access URL. Users attempting to connect to WorkSpaces from a client application that does not support SAML 2.0 authentication will not be able to connect.</p> </li> <li> <p>If the setting is <code>ENABLED_WITH_DIRECTORY_LOGIN_FALLBACK</code>, end users will be directed to login via the user access URL on supported client applications, but will not prevent clients that do not support SAML 2.0 authentication from connecting as if SAML 2.0 authentication was disabled.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    UserAccessUrl: z
      .intersection(
        SamlUserAccessUrlSchema,
        z
          .any()
          .meta({
            description:
              'The SAML 2.0 identity provider (IdP) user access URL is the URL a user would navigate to in their web browser in order to federate from the IdP and directly access the application, without any SAML 2.0 service provider (SP) bindings.',
          }),
      )
      .exactOptional(),
    RelayStateParameterName: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The relay state parameter name supported by the SAML 2.0 identity provider (IdP). When the end user is redirected to the user access URL from the WorkSpaces client application, this relay state parameter name is appended as a query parameter to the URL along with the relay state endpoint to return the user to the client application session.</p> <p>To use SAML 2.0 authentication with WorkSpaces, the IdP must support IdP-initiated deep linking for the relay state URL. Consult your IdP documentation for more information.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the enablement status, user access URL, and relay state parameter name that are used for configuring federation with an SAML 2.0 identity provider.',
  })

export type SamlPropertiesSchema = z.infer<typeof SamlPropertiesSchema>

export const CertificateBasedAuthStatusEnumSchema = z.enum(['DISABLED', 'ENABLED'])

export type CertificateBasedAuthStatusEnumSchema = z.infer<
  typeof CertificateBasedAuthStatusEnumSchema
>

export const CertificateAuthorityArnSchema = z
  .string()
  .regex(/arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]*:[\w+=,.@-]+(\/[\w+=,.@-]+)*/)
  .min(5)
  .max(200)

export type CertificateAuthorityArnSchema = z.infer<typeof CertificateAuthorityArnSchema>

export const CertificateBasedAuthPropertiesSchema = z
  .object({
    Status: z
      .intersection(
        CertificateBasedAuthStatusEnumSchema,
        z
          .any()
          .meta({ description: 'The status of the certificate-based authentication properties.' }),
      )
      .exactOptional(),
    CertificateAuthorityArn: z
      .intersection(
        CertificateAuthorityArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon Web Services Certificate Manager Private CA resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the properties of the certificate-based authentication you want to use with your WorkSpaces.',
  })

export type CertificateBasedAuthPropertiesSchema = z.infer<
  typeof CertificateBasedAuthPropertiesSchema
>

export const WorkspaceDirectorySchema = z
  .object({
    DirectoryId: z
      .intersection(DirectoryIdSchema, z.any().meta({ description: 'The directory identifier.' }))
      .exactOptional(),
    Alias: z
      .intersection(AliasSchema, z.any().meta({ description: 'The directory alias.' }))
      .exactOptional(),
    DirectoryName: z
      .intersection(
        DirectoryNameSchema,
        z.any().meta({ description: 'The name of the directory.' }),
      )
      .exactOptional(),
    RegistrationCode: z
      .intersection(
        RegistrationCodeSchema,
        z
          .any()
          .meta({
            description:
              'The registration code for the directory. This is the code that users enter in their Amazon WorkSpaces client application to connect to the directory.',
          }),
      )
      .exactOptional(),
    SubnetIds: z
      .intersection(
        SubnetIdsSchema,
        z.any().meta({ description: 'The identifiers of the subnets used with the directory.' }),
      )
      .exactOptional(),
    DnsIpAddresses: z
      .intersection(
        DnsIpAddressesSchema,
        z.any().meta({ description: 'The IP addresses of the DNS servers for the directory.' }),
      )
      .exactOptional(),
    CustomerUserName: z
      .intersection(
        UserNameSchema,
        z.any().meta({ description: 'The user name for the service account.' }),
      )
      .exactOptional(),
    IamRoleId: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the IAM role. This is the role that allows Amazon WorkSpaces to make calls to other services, such as Amazon EC2, on your behalf.',
          }),
      )
      .exactOptional(),
    DirectoryType: z
      .intersection(
        WorkspaceDirectoryTypeSchema,
        z.any().meta({ description: 'The directory type.' }),
      )
      .exactOptional(),
    WorkspaceSecurityGroupId: z
      .intersection(
        SecurityGroupIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the security group that is assigned to new WorkSpaces.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        WorkspaceDirectoryStateSchema,
        z
          .any()
          .meta({
            description:
              'The state of the directory\'s registration with Amazon WorkSpaces. After a directory is deregistered, the <code>DEREGISTERED</code> state is returned very briefly before the directory metadata is cleaned up, so this state is rarely returned. To confirm that a directory is deregistered, check for the directory ID by using <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceDirectories.html"> DescribeWorkspaceDirectories</a>. If the directory ID isn\'t returned, then the directory has been successfully deregistered.',
          }),
      )
      .exactOptional(),
    WorkspaceCreationProperties: z
      .intersection(
        DefaultWorkspaceCreationPropertiesSchema,
        z
          .any()
          .meta({
            description: 'The default creation properties for all WorkSpaces in the directory.',
          }),
      )
      .exactOptional(),
    ipGroupIds: z
      .intersection(
        IpGroupIdListSchema,
        z
          .any()
          .meta({
            description:
              'The identifiers of the IP access control groups associated with the directory.',
          }),
      )
      .exactOptional(),
    WorkspaceAccessProperties: z
      .intersection(
        WorkspaceAccessPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'The devices and operating systems that users can use to access WorkSpaces.',
          }),
      )
      .exactOptional(),
    Tenancy: z
      .intersection(
        TenancySchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the directory is dedicated or shared. To use Bring Your Own License (BYOL), this value must be set to <code>DEDICATED</code>. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html">Bring Your Own Windows Desktop Images</a>.',
          }),
      )
      .exactOptional(),
    SelfservicePermissions: z
      .intersection(
        SelfservicePermissionsSchema,
        z
          .any()
          .meta({
            description: 'The default self-service permissions for WorkSpaces in the directory.',
          }),
      )
      .exactOptional(),
    SamlProperties: z
      .intersection(
        SamlPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'Describes the enablement status, user access URL, and relay state parameter name that are used for configuring federation with an SAML 2.0 identity provider.',
          }),
      )
      .exactOptional(),
    CertificateBasedAuthProperties: z
      .intersection(
        CertificateBasedAuthPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory for WorkSpaces login.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a directory that is used with Amazon WorkSpaces.' })

export type WorkspaceDirectorySchema = z.infer<typeof WorkspaceDirectorySchema>

export const DirectoryListSchema = z.array(WorkspaceDirectorySchema)

export type DirectoryListSchema = z.infer<typeof DirectoryListSchema>

export const DescribeWorkspaceDirectoriesResultSchema = z.object({
  Directories: z
    .intersection(
      DirectoryListSchema,
      z.any().meta({ description: 'Information about the directories.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspaceDirectoriesResultSchema = z.infer<
  typeof DescribeWorkspaceDirectoriesResultSchema
>

export const DirectoryIdListSchema = z.array(DirectoryIdSchema).min(1).max(25)

export type DirectoryIdListSchema = z.infer<typeof DirectoryIdListSchema>

export const DescribeWorkspaceDirectoriesRequestSchema = z.object({
  DirectoryIds: z
    .intersection(
      DirectoryIdListSchema,
      z
        .any()
        .meta({
          description:
            'The identifiers of the directories. If the value is null, all directories are retrieved.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of directories to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspaceDirectoriesRequestSchema = z.infer<
  typeof DescribeWorkspaceDirectoriesRequestSchema
>

export const ImagePermissionSchema = z
  .object({
    SharedAccountId: z
      .intersection(
        AwsAccountSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Amazon Web Services account that an image has been shared with.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the Amazon Web Services accounts that have been granted permission to use a shared image. For more information about sharing images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/share-custom-image.html"> Share or Unshare a Custom WorkSpaces Image</a>.',
  })

export type ImagePermissionSchema = z.infer<typeof ImagePermissionSchema>

export const ImagePermissionsSchema = z.array(ImagePermissionSchema)

export type ImagePermissionsSchema = z.infer<typeof ImagePermissionsSchema>

export const DescribeWorkspaceImagePermissionsResultSchema = z.object({
  ImageId: z
    .intersection(
      WorkspaceImageIdSchema,
      z.any().meta({ description: 'The identifier of the image.' }),
    )
    .exactOptional(),
  ImagePermissions: z
    .intersection(
      ImagePermissionsSchema,
      z
        .any()
        .meta({
          description:
            'The identifiers of the Amazon Web Services accounts that the image has been shared with.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspaceImagePermissionsResultSchema = z.infer<
  typeof DescribeWorkspaceImagePermissionsResultSchema
>

export const DescribeWorkspaceImagePermissionsRequestSchema = z.object({
  ImageId: z.intersection(
    WorkspaceImageIdSchema,
    z.any().meta({ description: 'The identifier of the image.' }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of items to return.' }),
    )
    .exactOptional(),
})

export type DescribeWorkspaceImagePermissionsRequestSchema = z.infer<
  typeof DescribeWorkspaceImagePermissionsRequestSchema
>

export const WorkspaceImageErrorCodeSchema = z.string()

export type WorkspaceImageErrorCodeSchema = z.infer<typeof WorkspaceImageErrorCodeSchema>

export const UpdateDescriptionSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_.\/() -]+$/)
  .min(1)
  .max(255)

export type UpdateDescriptionSchema = z.infer<typeof UpdateDescriptionSchema>

export const UpdateResultSchema = z
  .object({
    UpdateAvailable: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether updated drivers or other components are available for the specified WorkSpace image.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        UpdateDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'A description of whether updates for the WorkSpace image are pending or available.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes whether a WorkSpace image needs to be updated with the latest drivers and other components required by Amazon WorkSpaces.</p> <note> <p>Only Windows 10 WorkSpace images can be programmatically updated at this time.</p> </note>',
  })

export type UpdateResultSchema = z.infer<typeof UpdateResultSchema>

export const WorkspaceImageSchema = z
  .object({
    ImageId: z
      .intersection(
        WorkspaceImageIdSchema,
        z.any().meta({ description: 'The identifier of the image.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        WorkspaceImageNameSchema,
        z.any().meta({ description: 'The name of the image.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        WorkspaceImageDescriptionSchema,
        z.any().meta({ description: 'The description of the image.' }),
      )
      .exactOptional(),
    OperatingSystem: z
      .intersection(
        OperatingSystemSchema,
        z.any().meta({ description: 'The operating system that the image is running. ' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        WorkspaceImageStateSchema,
        z.any().meta({ description: 'The status of the image.' }),
      )
      .exactOptional(),
    RequiredTenancy: z
      .intersection(
        WorkspaceImageRequiredTenancySchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the image is running on dedicated hardware. When Bring Your Own License (BYOL) is enabled, this value is set to <code>DEDICATED</code>. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html">Bring Your Own Windows Desktop Images</a>.',
          }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        WorkspaceImageErrorCodeSchema,
        z.any().meta({ description: 'The error code that is returned for the image.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({ description: 'The text of the error message that is returned for the image.' }),
      )
      .exactOptional(),
    Created: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date when the image was created. If the image has been shared, the Amazon Web Services account that the image has been shared with sees the original creation date of the image.',
          }),
      )
      .exactOptional(),
    OwnerAccountId: z
      .intersection(
        AwsAccountSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the Amazon Web Services account that owns the image.',
          }),
      )
      .exactOptional(),
    Updates: z
      .intersection(
        UpdateResultSchema,
        z
          .any()
          .meta({
            description: 'The updates (if any) that are available for the specified image.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a WorkSpace image.' })

export type WorkspaceImageSchema = z.infer<typeof WorkspaceImageSchema>

export const WorkspaceImageListSchema = z.array(WorkspaceImageSchema)

export type WorkspaceImageListSchema = z.infer<typeof WorkspaceImageListSchema>

export const DescribeWorkspaceImagesResultSchema = z.object({
  Images: z
    .intersection(
      WorkspaceImageListSchema,
      z.any().meta({ description: 'Information about the images.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspaceImagesResultSchema = z.infer<
  typeof DescribeWorkspaceImagesResultSchema
>

export const WorkspaceImageIdListSchema = z.array(WorkspaceImageIdSchema).min(1).max(25)

export type WorkspaceImageIdListSchema = z.infer<typeof WorkspaceImageIdListSchema>

export const ImageTypeSchema = z.enum(['OWNED', 'SHARED'])

export type ImageTypeSchema = z.infer<typeof ImageTypeSchema>

export const DescribeWorkspaceImagesRequestSchema = z.object({
  ImageIds: z
    .intersection(
      WorkspaceImageIdListSchema,
      z.any().meta({ description: 'The identifier of the image.' }),
    )
    .exactOptional(),
  ImageType: z
    .intersection(
      ImageTypeSchema,
      z.any().meta({ description: 'The type (owned or shared) of the image.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of items to return.' }),
    )
    .exactOptional(),
})

export type DescribeWorkspaceImagesRequestSchema = z.infer<
  typeof DescribeWorkspaceImagesRequestSchema
>

export const SnapshotSchema = z
  .object({
    SnapshotTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time when the snapshot was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a snapshot.' })

export type SnapshotSchema = z.infer<typeof SnapshotSchema>

export const SnapshotListSchema = z.array(SnapshotSchema)

export type SnapshotListSchema = z.infer<typeof SnapshotListSchema>

export const DescribeWorkspaceSnapshotsResultSchema = z.object({
  RebuildSnapshots: z
    .intersection(
      SnapshotListSchema,
      z
        .any()
        .meta({
          description:
            'Information about the snapshots that can be used to rebuild a WorkSpace. These snapshots include the user volume.',
        }),
    )
    .exactOptional(),
  RestoreSnapshots: z
    .intersection(
      SnapshotListSchema,
      z
        .any()
        .meta({
          description:
            'Information about the snapshots that can be used to restore a WorkSpace. These snapshots include both the root volume and the user volume.',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspaceSnapshotsResultSchema = z.infer<
  typeof DescribeWorkspaceSnapshotsResultSchema
>

export const DescribeWorkspaceSnapshotsRequestSchema = z.object({
  WorkspaceId: z.intersection(
    WorkspaceIdSchema,
    z.any().meta({ description: 'The identifier of the WorkSpace.' }),
  ),
})

export type DescribeWorkspaceSnapshotsRequestSchema = z.infer<
  typeof DescribeWorkspaceSnapshotsRequestSchema
>

export const DescribeWorkspacesResultSchema = z.object({
  Workspaces: z
    .intersection(
      WorkspaceListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Information about the WorkSpaces.</p> <p>Because <a>CreateWorkspaces</a> is an asynchronous operation, some of the returned information could be incomplete.</p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspacesResultSchema = z.infer<typeof DescribeWorkspacesResultSchema>

export const WorkspaceIdListSchema = z.array(WorkspaceIdSchema).min(1).max(25)

export type WorkspaceIdListSchema = z.infer<typeof WorkspaceIdListSchema>

export const DescribeWorkspacesRequestSchema = z.object({
  WorkspaceIds: z
    .intersection(
      WorkspaceIdListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifiers of the WorkSpaces. You cannot combine this parameter with any other filter.</p> <p>Because the <a>CreateWorkspaces</a> operation is asynchronous, the identifier it returns is not immediately available. If you immediately call <a>DescribeWorkspaces</a> with this identifier, no information is returned.</p>',
        }),
    )
    .exactOptional(),
  DirectoryId: z
    .intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the directory. In addition, you can optionally specify a specific directory user (see <code>UserName</code>). You cannot combine this parameter with any other filter.',
        }),
    )
    .exactOptional(),
  UserName: z
    .intersection(
      UserNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the directory user. You must specify this parameter with <code>DirectoryId</code>.',
        }),
    )
    .exactOptional(),
  BundleId: z
    .intersection(
      BundleIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the bundle. All WorkSpaces that are created from this bundle are retrieved. You cannot combine this parameter with any other filter.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of items to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspacesRequestSchema = z.infer<typeof DescribeWorkspacesRequestSchema>

export const ConnectionStateSchema = z.enum(['CONNECTED', 'DISCONNECTED', 'UNKNOWN'])

export type ConnectionStateSchema = z.infer<typeof ConnectionStateSchema>

export const WorkspaceConnectionStatusSchema = z
  .object({
    WorkspaceId: z
      .intersection(
        WorkspaceIdSchema,
        z.any().meta({ description: 'The identifier of the WorkSpace.' }),
      )
      .exactOptional(),
    ConnectionState: z
      .intersection(
        ConnectionStateSchema,
        z
          .any()
          .meta({
            description:
              'The connection state of the WorkSpace. The connection state is unknown if the WorkSpace is stopped.',
          }),
      )
      .exactOptional(),
    ConnectionStateCheckTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp of the connection status check.' }),
      )
      .exactOptional(),
    LastKnownUserConnectionTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp of the last known user connection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the connection status of a WorkSpace.' })

export type WorkspaceConnectionStatusSchema = z.infer<typeof WorkspaceConnectionStatusSchema>

export const WorkspaceConnectionStatusListSchema = z.array(WorkspaceConnectionStatusSchema)

export type WorkspaceConnectionStatusListSchema = z.infer<
  typeof WorkspaceConnectionStatusListSchema
>

export const DescribeWorkspacesConnectionStatusResultSchema = z.object({
  WorkspacesConnectionStatus: z
    .intersection(
      WorkspaceConnectionStatusListSchema,
      z.any().meta({ description: 'Information about the connection status of the WorkSpace.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspacesConnectionStatusResultSchema = z.infer<
  typeof DescribeWorkspacesConnectionStatusResultSchema
>

export const DescribeWorkspacesConnectionStatusRequestSchema = z.object({
  WorkspaceIds: z
    .intersection(
      WorkspaceIdListSchema,
      z
        .any()
        .meta({
          description: 'The identifiers of the WorkSpaces. You can specify up to 25 WorkSpaces.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeWorkspacesConnectionStatusRequestSchema = z.infer<
  typeof DescribeWorkspacesConnectionStatusRequestSchema
>

export const DisassociateConnectionAliasResultSchema = z.object({})

export type DisassociateConnectionAliasResultSchema = z.infer<
  typeof DisassociateConnectionAliasResultSchema
>

export const DisassociateConnectionAliasRequestSchema = z.object({
  AliasId: z.intersection(
    ConnectionAliasIdSchema,
    z.any().meta({ description: 'The identifier of the connection alias to disassociate.' }),
  ),
})

export type DisassociateConnectionAliasRequestSchema = z.infer<
  typeof DisassociateConnectionAliasRequestSchema
>

export const DisassociateIpGroupsResultSchema = z.object({})

export type DisassociateIpGroupsResultSchema = z.infer<typeof DisassociateIpGroupsResultSchema>

export const DisassociateIpGroupsRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the directory.' }),
  ),
  GroupIds: z.intersection(
    IpGroupIdListSchema,
    z.any().meta({ description: 'The identifiers of one or more IP access control groups.' }),
  ),
})

export type DisassociateIpGroupsRequestSchema = z.infer<typeof DisassociateIpGroupsRequestSchema>

export const ImportClientBrandingResultSchema = z.object({
  DeviceTypeWindows: z
    .intersection(
      DefaultClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information configured for Windows devices.' }),
    )
    .exactOptional(),
  DeviceTypeOsx: z
    .intersection(
      DefaultClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information configured for macOS devices.' }),
    )
    .exactOptional(),
  DeviceTypeAndroid: z
    .intersection(
      DefaultClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information configured for Android devices.' }),
    )
    .exactOptional(),
  DeviceTypeIos: z
    .intersection(
      IosClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information configured for iOS devices.' }),
    )
    .exactOptional(),
  DeviceTypeLinux: z
    .intersection(
      DefaultClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information configured for Linux devices.' }),
    )
    .exactOptional(),
  DeviceTypeWeb: z
    .intersection(
      DefaultClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information configured for web access.' }),
    )
    .exactOptional(),
})

export type ImportClientBrandingResultSchema = z.infer<typeof ImportClientBrandingResultSchema>

export const DefaultLogoSchema = z.string().min(1).max(1500000)

export type DefaultLogoSchema = z.infer<typeof DefaultLogoSchema>

export const DefaultImportClientBrandingAttributesSchema = z
  .object({
    Logo: z
      .intersection(
        DefaultLogoSchema,
        z
          .any()
          .meta({
            description:
              'The logo. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.',
          }),
      )
      .exactOptional(),
    SupportEmail: z
      .intersection(
        ClientEmailSchema,
        z
          .any()
          .meta({
            description:
              "<p>The support email. The company's customer support email address.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
    SupportLink: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              "<p>The support link. The link for the company's customer support page for their WorkSpace.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
    ForgotPasswordLink: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              'The forgotten password link. This is the web address that users can go to if they forget the password for their WorkSpace.',
          }),
      )
      .exactOptional(),
    LoginMessage: z
      .intersection(
        LoginMessageSchema,
        z
          .any()
          .meta({
            description:
              'The login message. Specified as a key value pair, in which the key is a locale and the value is the localized message for that locale. The only key supported is <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em, i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The default client branding attributes to be imported. These attributes display on the client login screen.</p> <important> <p>Client branding attributes are public facing. Ensure that you do not include sensitive information.</p> </important>',
  })

export type DefaultImportClientBrandingAttributesSchema = z.infer<
  typeof DefaultImportClientBrandingAttributesSchema
>

export const IosLogoSchema = z.string().min(1).max(447000)

export type IosLogoSchema = z.infer<typeof IosLogoSchema>

export const Ios2XLogoSchema = z.string().min(1).max(1770000)

export type Ios2XLogoSchema = z.infer<typeof Ios2XLogoSchema>

export const Ios3XLogoSchema = z.string().min(1).max(1770000)

export type Ios3XLogoSchema = z.infer<typeof Ios3XLogoSchema>

export const IosImportClientBrandingAttributesSchema = z
  .object({
    Logo: z
      .intersection(
        IosLogoSchema,
        z
          .any()
          .meta({
            description:
              'The logo. This is the standard-resolution display that has a 1:1 pixel density (or @1x), where one pixel is equal to one point. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.',
          }),
      )
      .exactOptional(),
    Logo2x: z
      .intersection(
        Ios2XLogoSchema,
        z
          .any()
          .meta({
            description:
              '<p>The @2x version of the logo. This is the higher resolution display that offers a scale factor of 2.0 (or @2x). The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p> <note> <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface Guidelines</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    Logo3x: z
      .intersection(
        Ios3XLogoSchema,
        z
          .any()
          .meta({
            description:
              '<p>The @3x version of the logo. This is the higher resolution display that offers a scale factor of 3.0 (or @3x). The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p> <note> <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface Guidelines</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    SupportEmail: z
      .intersection(
        ClientEmailSchema,
        z
          .any()
          .meta({
            description:
              "<p>The support email. The company's customer support email address.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
    SupportLink: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              "<p>The support link. The link for the company's customer support page for their WorkSpace.</p> <note> <ul> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify one parameter for each platform type, but not both.</p> </li> <li> <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
    ForgotPasswordLink: z
      .intersection(
        ClientUrlSchema,
        z
          .any()
          .meta({
            description:
              'The forgotten password link. This is the web address that users can go to if they forget the password for their WorkSpace.',
          }),
      )
      .exactOptional(),
    LoginMessage: z
      .intersection(
        LoginMessageSchema,
        z
          .any()
          .meta({
            description:
              'The login message. Specified as a key value pair, in which the key is a locale and the value is the localized message for that locale. The only key supported is <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em, i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The client branding attributes to import for iOS device types. These attributes are displayed on the iOS client login screen.</p> <important> <p>Client branding attributes are public facing. Ensure you do not include sensitive information.</p> </important>',
  })

export type IosImportClientBrandingAttributesSchema = z.infer<
  typeof IosImportClientBrandingAttributesSchema
>

export const ImportClientBrandingRequestSchema = z.object({
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'The directory identifier of the WorkSpace for which you want to import client branding.',
      }),
  ),
  DeviceTypeWindows: z
    .intersection(
      DefaultImportClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information to import for Windows devices.' }),
    )
    .exactOptional(),
  DeviceTypeOsx: z
    .intersection(
      DefaultImportClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information to import for macOS devices.' }),
    )
    .exactOptional(),
  DeviceTypeAndroid: z
    .intersection(
      DefaultImportClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information to import for Android devices.' }),
    )
    .exactOptional(),
  DeviceTypeIos: z
    .intersection(
      IosImportClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information to import for iOS devices.' }),
    )
    .exactOptional(),
  DeviceTypeLinux: z
    .intersection(
      DefaultImportClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information to import for Linux devices.' }),
    )
    .exactOptional(),
  DeviceTypeWeb: z
    .intersection(
      DefaultImportClientBrandingAttributesSchema,
      z.any().meta({ description: 'The branding information to import for web access.' }),
    )
    .exactOptional(),
})

export type ImportClientBrandingRequestSchema = z.infer<typeof ImportClientBrandingRequestSchema>

export const ImportWorkspaceImageResultSchema = z.object({
  ImageId: z
    .intersection(
      WorkspaceImageIdSchema,
      z.any().meta({ description: 'The identifier of the WorkSpace image.' }),
    )
    .exactOptional(),
})

export type ImportWorkspaceImageResultSchema = z.infer<typeof ImportWorkspaceImageResultSchema>

export const Ec2ImageIdSchema = z.string().regex(/^ami\-([a-f0-9]{8}|[a-f0-9]{17})$/)

export type Ec2ImageIdSchema = z.infer<typeof Ec2ImageIdSchema>

export const WorkspaceImageIngestionProcessSchema = z.enum([
  'BYOL_REGULAR',
  'BYOL_GRAPHICS',
  'BYOL_GRAPHICSPRO',
  'BYOL_GRAPHICS_G4DN',
  'BYOL_REGULAR_WSP',
  'BYOL_REGULAR_BYOP',
  'BYOL_GRAPHICS_G4DN_BYOP',
])

export type WorkspaceImageIngestionProcessSchema = z.infer<
  typeof WorkspaceImageIngestionProcessSchema
>

export const ApplicationSchema = z.enum(['Microsoft_Office_2016', 'Microsoft_Office_2019'])

export type ApplicationSchema = z.infer<typeof ApplicationSchema>

export const ApplicationListSchema = z.array(ApplicationSchema).min(1).max(5)

export type ApplicationListSchema = z.infer<typeof ApplicationListSchema>

export const ImportWorkspaceImageRequestSchema = z.object({
  Ec2ImageId: z.intersection(
    Ec2ImageIdSchema,
    z.any().meta({ description: 'The identifier of the EC2 image.' }),
  ),
  IngestionProcess: z.intersection(
    WorkspaceImageIngestionProcessSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ingestion process to be used when importing the image, depending on which protocol you want to use for your BYOL Workspace image, either PCoIP, WorkSpaces Streaming Protocol (WSP), or bring your own protocol (BYOP). To use WSP, specify a value that ends in <code>_WSP</code>. To use PCoIP, specify a value that does not end in <code>_WSP</code>. To use BYOP, specify a value that ends in <code>_BYOP</code>.</p> <p>For non-GPU-enabled bundles (bundles other than Graphics or GraphicsPro), specify <code>BYOL_REGULAR</code>, <code>BYOL_REGULAR_WSP</code>, or <code>BYOL_REGULAR_BYOP</code>, depending on the protocol.</p> <note> <p>The <code>BYOL_REGULAR_BYOP</code> and <code>BYOL_GRAPHICS_G4DN_BYOP</code> values are only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use these values. For more information, see <a href="http://aws.amazon.com/workspaces/core/">Amazon WorkSpaces Core</a>.</p> </note>',
      }),
  ),
  ImageName: z.intersection(
    WorkspaceImageNameSchema,
    z.any().meta({ description: 'The name of the WorkSpace image.' }),
  ),
  ImageDescription: z.intersection(
    WorkspaceImageDescriptionSchema,
    z.any().meta({ description: 'The description of the WorkSpace image.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({ description: 'The tags. Each WorkSpaces resource can have a maximum of 50 tags.' }),
    )
    .exactOptional(),
  Applications: z
    .intersection(
      ApplicationListSchema,
      z
        .any()
        .meta({
          description:
            '<p>If specified, the version of Microsoft Office to subscribe to. Valid only for Windows 10 BYOL images. For more information about subscribing to Office for BYOL images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html"> Bring Your Own Windows Desktop Licenses</a>.</p> <note> <p>Although this parameter is an array, only one item is allowed at this time.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type ImportWorkspaceImageRequestSchema = z.infer<typeof ImportWorkspaceImageRequestSchema>

export const DedicatedTenancyCidrRangeListSchema = z.array(
  DedicatedTenancyManagementCidrRangeSchema,
)

export type DedicatedTenancyCidrRangeListSchema = z.infer<
  typeof DedicatedTenancyCidrRangeListSchema
>

export const ListAvailableManagementCidrRangesResultSchema = z.object({
  ManagementCidrRanges: z
    .intersection(
      DedicatedTenancyCidrRangeListSchema,
      z
        .any()
        .meta({
          description: 'The list of available IP address ranges, specified as IPv4 CIDR blocks.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type ListAvailableManagementCidrRangesResultSchema = z.infer<
  typeof ListAvailableManagementCidrRangesResultSchema
>

export const ManagementCidrRangeConstraintSchema = z
  .string()
  .regex(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\/(3[0-2]|[1-2][0-9]|[0-9]))$/,
  )

export type ManagementCidrRangeConstraintSchema = z.infer<
  typeof ManagementCidrRangeConstraintSchema
>

export const ManagementCidrRangeMaxResultsSchema = z.int().min(1).max(5)

export type ManagementCidrRangeMaxResultsSchema = z.infer<
  typeof ManagementCidrRangeMaxResultsSchema
>

export const ListAvailableManagementCidrRangesRequestSchema = z.object({
  ManagementCidrRangeConstraint: z.intersection(
    ManagementCidrRangeConstraintSchema,
    z
      .any()
      .meta({
        description:
          'The IP address range to search. Specify an IP address range that is compatible with your network and in CIDR notation (that is, specify the range as an IPv4 CIDR block).',
      }),
  ),
  MaxResults: z
    .intersection(
      ManagementCidrRangeMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of items to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListAvailableManagementCidrRangesRequestSchema = z.infer<
  typeof ListAvailableManagementCidrRangesRequestSchema
>

export const MigrateWorkspaceResultSchema = z.object({
  SourceWorkspaceId: z
    .intersection(
      WorkspaceIdSchema,
      z
        .any()
        .meta({ description: 'The original identifier of the WorkSpace that is being migrated.' }),
    )
    .exactOptional(),
  TargetWorkspaceId: z
    .intersection(
      WorkspaceIdSchema,
      z
        .any()
        .meta({
          description:
            'The new identifier of the WorkSpace that is being migrated. If the migration does not succeed, the target WorkSpace ID will not be used, and the WorkSpace will still have the original WorkSpace ID.',
        }),
    )
    .exactOptional(),
})

export type MigrateWorkspaceResultSchema = z.infer<typeof MigrateWorkspaceResultSchema>

export const MigrateWorkspaceRequestSchema = z.object({
  SourceWorkspaceId: z.intersection(
    WorkspaceIdSchema,
    z.any().meta({ description: 'The identifier of the WorkSpace to migrate from.' }),
  ),
  BundleId: z.intersection(
    BundleIdSchema,
    z
      .any()
      .meta({
        description: 'The identifier of the target bundle type to migrate the WorkSpace to.',
      }),
  ),
})

export type MigrateWorkspaceRequestSchema = z.infer<typeof MigrateWorkspaceRequestSchema>

export const OperationInProgressExceptionSchema = z.any()

export type OperationInProgressExceptionSchema = z.infer<typeof OperationInProgressExceptionSchema>

export const ModifyAccountResultSchema = z.object({})

export type ModifyAccountResultSchema = z.infer<typeof ModifyAccountResultSchema>

export const DedicatedTenancySupportEnumSchema = z.literal('ENABLED')

export type DedicatedTenancySupportEnumSchema = z.infer<typeof DedicatedTenancySupportEnumSchema>

export const ModifyAccountRequestSchema = z.object({
  DedicatedTenancySupport: z
    .intersection(
      DedicatedTenancySupportEnumSchema,
      z.any().meta({ description: 'The status of BYOL.' }),
    )
    .exactOptional(),
  DedicatedTenancyManagementCidrRange: z
    .intersection(
      DedicatedTenancyManagementCidrRangeSchema,
      z
        .any()
        .meta({
          description:
            'The IP address range, specified as an IPv4 CIDR block, for the management network interface. Specify an IP address range that is compatible with your network and in CIDR notation (that is, specify the range as an IPv4 CIDR block). The CIDR block size must be /16 (for example, 203.0.113.25/16). It must also be specified as available by the <code>ListAvailableManagementCidrRanges</code> operation.',
        }),
    )
    .exactOptional(),
})

export type ModifyAccountRequestSchema = z.infer<typeof ModifyAccountRequestSchema>

export const ModifyCertificateBasedAuthPropertiesResultSchema = z.object({})

export type ModifyCertificateBasedAuthPropertiesResultSchema = z.infer<
  typeof ModifyCertificateBasedAuthPropertiesResultSchema
>

export const DeletableCertificateBasedAuthPropertySchema = z.literal(
  'CERTIFICATE_BASED_AUTH_PROPERTIES_CERTIFICATE_AUTHORITY_ARN',
)

export type DeletableCertificateBasedAuthPropertySchema = z.infer<
  typeof DeletableCertificateBasedAuthPropertySchema
>

export const DeletableCertificateBasedAuthPropertiesListSchema = z.array(
  DeletableCertificateBasedAuthPropertySchema,
)

export type DeletableCertificateBasedAuthPropertiesListSchema = z.infer<
  typeof DeletableCertificateBasedAuthPropertiesListSchema
>

export const ModifyCertificateBasedAuthPropertiesRequestSchema = z.object({
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The resource identifiers, in the form of directory IDs.' }),
  ),
  CertificateBasedAuthProperties: z
    .intersection(
      CertificateBasedAuthPropertiesSchema,
      z.any().meta({ description: 'The properties of the certificate-based authentication.' }),
    )
    .exactOptional(),
  PropertiesToDelete: z
    .intersection(
      DeletableCertificateBasedAuthPropertiesListSchema,
      z
        .any()
        .meta({
          description: 'The properties of the certificate-based authentication you want to delete.',
        }),
    )
    .exactOptional(),
})

export type ModifyCertificateBasedAuthPropertiesRequestSchema = z.infer<
  typeof ModifyCertificateBasedAuthPropertiesRequestSchema
>

export const ModifyClientPropertiesResultSchema = z.object({})

export type ModifyClientPropertiesResultSchema = z.infer<typeof ModifyClientPropertiesResultSchema>

export const ModifyClientPropertiesRequestSchema = z.object({
  ResourceId: z.intersection(
    NonEmptyStringSchema,
    z.any().meta({ description: 'The resource identifiers, in the form of directory IDs.' }),
  ),
  ClientProperties: z.intersection(
    ClientPropertiesSchema,
    z.any().meta({ description: 'Information about the Amazon WorkSpaces client.' }),
  ),
})

export type ModifyClientPropertiesRequestSchema = z.infer<
  typeof ModifyClientPropertiesRequestSchema
>

export const ModifySamlPropertiesResultSchema = z.object({})

export type ModifySamlPropertiesResultSchema = z.infer<typeof ModifySamlPropertiesResultSchema>

export const DeletableSamlPropertySchema = z.enum([
  'SAML_PROPERTIES_USER_ACCESS_URL',
  'SAML_PROPERTIES_RELAY_STATE_PARAMETER_NAME',
])

export type DeletableSamlPropertySchema = z.infer<typeof DeletableSamlPropertySchema>

export const DeletableSamlPropertiesListSchema = z.array(DeletableSamlPropertySchema)

export type DeletableSamlPropertiesListSchema = z.infer<typeof DeletableSamlPropertiesListSchema>

export const ModifySamlPropertiesRequestSchema = z.object({
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description: 'The directory identifier for which you want to configure SAML properties.',
      }),
  ),
  SamlProperties: z
    .intersection(
      SamlPropertiesSchema,
      z.any().meta({ description: 'The properties for configuring SAML 2.0 authentication.' }),
    )
    .exactOptional(),
  PropertiesToDelete: z
    .intersection(
      DeletableSamlPropertiesListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The SAML properties to delete as part of your request.</p> <p>Specify one of the following options:</p> <ul> <li> <p> <code>SAML_PROPERTIES_USER_ACCESS_URL</code> to delete the user access URL.</p> </li> <li> <p> <code>SAML_PROPERTIES_RELAY_STATE_PARAMETER_NAME</code> to delete the relay state parameter name.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ModifySamlPropertiesRequestSchema = z.infer<typeof ModifySamlPropertiesRequestSchema>

export const ModifySelfservicePermissionsResultSchema = z.object({})

export type ModifySelfservicePermissionsResultSchema = z.infer<
  typeof ModifySelfservicePermissionsResultSchema
>

export const ModifySelfservicePermissionsRequestSchema = z.object({
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the directory.' }),
  ),
  SelfservicePermissions: z.intersection(
    SelfservicePermissionsSchema,
    z
      .any()
      .meta({ description: 'The permissions to enable or disable self-service capabilities.' }),
  ),
})

export type ModifySelfservicePermissionsRequestSchema = z.infer<
  typeof ModifySelfservicePermissionsRequestSchema
>

export const ModifyWorkspaceAccessPropertiesResultSchema = z.object({})

export type ModifyWorkspaceAccessPropertiesResultSchema = z.infer<
  typeof ModifyWorkspaceAccessPropertiesResultSchema
>

export const ModifyWorkspaceAccessPropertiesRequestSchema = z.object({
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the directory.' }),
  ),
  WorkspaceAccessProperties: z.intersection(
    WorkspaceAccessPropertiesSchema,
    z
      .any()
      .meta({
        description: 'The device types and operating systems to enable or disable for access.',
      }),
  ),
})

export type ModifyWorkspaceAccessPropertiesRequestSchema = z.infer<
  typeof ModifyWorkspaceAccessPropertiesRequestSchema
>

export const ModifyWorkspaceCreationPropertiesResultSchema = z.object({})

export type ModifyWorkspaceCreationPropertiesResultSchema = z.infer<
  typeof ModifyWorkspaceCreationPropertiesResultSchema
>

export const WorkspaceCreationPropertiesSchema = z
  .object({
    EnableWorkDocs: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether Amazon WorkDocs is enabled for your WorkSpaces.</p> <note> <p>If WorkDocs is already enabled for a WorkSpaces directory and you disable it, new WorkSpaces launched in the directory will not have WorkDocs enabled. However, WorkDocs remains enabled for any existing WorkSpaces, unless you either disable users\' access to WorkDocs or you delete the WorkDocs site. To disable users\' access to WorkDocs, see <a href="https://docs.aws.amazon.com/workdocs/latest/adminguide/inactive-user.html">Disabling Users</a> in the <i>Amazon WorkDocs Administration Guide</i>. To delete a WorkDocs site, see <a href="https://docs.aws.amazon.com/workdocs/latest/adminguide/manage-sites.html">Deleting a Site</a> in the <i>Amazon WorkDocs Administration Guide</i>.</p> <p>If you enable WorkDocs on a directory that already has existing WorkSpaces, the existing WorkSpaces and any new WorkSpaces that are launched in the directory will have WorkDocs enabled.</p> </note>',
          }),
      )
      .exactOptional(),
    EnableInternetAccess: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether internet access is enabled for your WorkSpaces.',
          }),
      )
      .exactOptional(),
    DefaultOu: z
      .intersection(
        DefaultOuSchema,
        z
          .any()
          .meta({
            description:
              '<p>The default organizational unit (OU) for your WorkSpaces directories. This string must be the full Lightweight Directory Access Protocol (LDAP) distinguished name for the target domain and OU. It must be in the form <code>"OU=<i>value</i>,DC=<i>value</i>,DC=<i>value</i>"</code>, where <i>value</i> is any string of characters, and the number of domain components (DCs) is two or more. For example, <code>OU=WorkSpaces_machines,DC=machines,DC=example,DC=com</code>. </p> <important> <ul> <li> <p>To avoid errors, certain characters in the distinguished name must be escaped. For more information, see <a href="https://docs.microsoft.com/previous-versions/windows/desktop/ldap/distinguished-names"> Distinguished Names</a> in the Microsoft documentation.</p> </li> <li> <p>The API doesn\'t validate whether the OU exists.</p> </li> </ul> </important>',
          }),
      )
      .exactOptional(),
    CustomSecurityGroupId: z
      .intersection(
        SecurityGroupIdSchema,
        z.any().meta({ description: 'The identifier of your custom security group.' }),
      )
      .exactOptional(),
    UserEnabledAsLocalAdministrator: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether users are local administrators of their WorkSpaces.',
          }),
      )
      .exactOptional(),
    EnableMaintenanceMode: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether maintenance mode is enabled for your WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspace-maintenance.html">WorkSpace Maintenance</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the default properties that are used for creating WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/update-directory-details.html">Update Directory Details for Your WorkSpaces</a>. ',
  })

export type WorkspaceCreationPropertiesSchema = z.infer<typeof WorkspaceCreationPropertiesSchema>

export const ModifyWorkspaceCreationPropertiesRequestSchema = z.object({
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the directory.' }),
  ),
  WorkspaceCreationProperties: z.intersection(
    WorkspaceCreationPropertiesSchema,
    z.any().meta({ description: 'The default properties for creating WorkSpaces.' }),
  ),
})

export type ModifyWorkspaceCreationPropertiesRequestSchema = z.infer<
  typeof ModifyWorkspaceCreationPropertiesRequestSchema
>

export const ModifyWorkspacePropertiesResultSchema = z.object({})

export type ModifyWorkspacePropertiesResultSchema = z.infer<
  typeof ModifyWorkspacePropertiesResultSchema
>

export const ModifyWorkspacePropertiesRequestSchema = z.object({
  WorkspaceId: z.intersection(
    WorkspaceIdSchema,
    z.any().meta({ description: 'The identifier of the WorkSpace.' }),
  ),
  WorkspaceProperties: z.intersection(
    WorkspacePropertiesSchema,
    z.any().meta({ description: 'The properties of the WorkSpace.' }),
  ),
})

export type ModifyWorkspacePropertiesRequestSchema = z.infer<
  typeof ModifyWorkspacePropertiesRequestSchema
>

export const UnsupportedWorkspaceConfigurationExceptionSchema = z.any()

export type UnsupportedWorkspaceConfigurationExceptionSchema = z.infer<
  typeof UnsupportedWorkspaceConfigurationExceptionSchema
>

export const ModifyWorkspaceStateResultSchema = z.object({})

export type ModifyWorkspaceStateResultSchema = z.infer<typeof ModifyWorkspaceStateResultSchema>

export const TargetWorkspaceStateSchema = z.enum(['AVAILABLE', 'ADMIN_MAINTENANCE'])

export type TargetWorkspaceStateSchema = z.infer<typeof TargetWorkspaceStateSchema>

export const ModifyWorkspaceStateRequestSchema = z.object({
  WorkspaceId: z.intersection(
    WorkspaceIdSchema,
    z.any().meta({ description: 'The identifier of the WorkSpace.' }),
  ),
  WorkspaceState: z.intersection(
    TargetWorkspaceStateSchema,
    z.any().meta({ description: 'The WorkSpace state.' }),
  ),
})

export type ModifyWorkspaceStateRequestSchema = z.infer<typeof ModifyWorkspaceStateRequestSchema>

export const FailedWorkspaceChangeRequestSchema = z
  .object({
    WorkspaceId: z
      .intersection(
        WorkspaceIdSchema,
        z.any().meta({ description: 'The identifier of the WorkSpace.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ErrorTypeSchema,
        z
          .any()
          .meta({
            description: 'The error code that is returned if the WorkSpace cannot be rebooted.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The text of the error message that is returned if the WorkSpace cannot be rebooted.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a WorkSpace that could not be rebooted. (<a>RebootWorkspaces</a>), rebuilt (<a>RebuildWorkspaces</a>), restored (<a>RestoreWorkspace</a>), terminated (<a>TerminateWorkspaces</a>), started (<a>StartWorkspaces</a>), or stopped (<a>StopWorkspaces</a>).',
  })

export type FailedWorkspaceChangeRequestSchema = z.infer<typeof FailedWorkspaceChangeRequestSchema>

export const FailedRebootWorkspaceRequestsSchema = z.array(FailedWorkspaceChangeRequestSchema)

export type FailedRebootWorkspaceRequestsSchema = z.infer<
  typeof FailedRebootWorkspaceRequestsSchema
>

export const RebootWorkspacesResultSchema = z.object({
  FailedRequests: z
    .intersection(
      FailedRebootWorkspaceRequestsSchema,
      z.any().meta({ description: 'Information about the WorkSpaces that could not be rebooted.' }),
    )
    .exactOptional(),
})

export type RebootWorkspacesResultSchema = z.infer<typeof RebootWorkspacesResultSchema>

export const RebootRequestSchema = z
  .object({
    WorkspaceId: z.intersection(
      WorkspaceIdSchema,
      z.any().meta({ description: 'The identifier of the WorkSpace.' }),
    ),
  })
  .meta({ description: 'Describes the information used to reboot a WorkSpace.' })

export type RebootRequestSchema = z.infer<typeof RebootRequestSchema>

export const RebootWorkspaceRequestsSchema = z.array(RebootRequestSchema).min(1).max(25)

export type RebootWorkspaceRequestsSchema = z.infer<typeof RebootWorkspaceRequestsSchema>

export const RebootWorkspacesRequestSchema = z.object({
  RebootWorkspaceRequests: z.intersection(
    RebootWorkspaceRequestsSchema,
    z.any().meta({ description: 'The WorkSpaces to reboot. You can specify up to 25 WorkSpaces.' }),
  ),
})

export type RebootWorkspacesRequestSchema = z.infer<typeof RebootWorkspacesRequestSchema>

export const FailedRebuildWorkspaceRequestsSchema = z.array(FailedWorkspaceChangeRequestSchema)

export type FailedRebuildWorkspaceRequestsSchema = z.infer<
  typeof FailedRebuildWorkspaceRequestsSchema
>

export const RebuildWorkspacesResultSchema = z.object({
  FailedRequests: z
    .intersection(
      FailedRebuildWorkspaceRequestsSchema,
      z.any().meta({ description: 'Information about the WorkSpace that could not be rebuilt.' }),
    )
    .exactOptional(),
})

export type RebuildWorkspacesResultSchema = z.infer<typeof RebuildWorkspacesResultSchema>

export const RebuildRequestSchema = z
  .object({
    WorkspaceId: z.intersection(
      WorkspaceIdSchema,
      z.any().meta({ description: 'The identifier of the WorkSpace.' }),
    ),
  })
  .meta({ description: 'Describes the information used to rebuild a WorkSpace.' })

export type RebuildRequestSchema = z.infer<typeof RebuildRequestSchema>

export const RebuildWorkspaceRequestsSchema = z.array(RebuildRequestSchema).length(1)

export type RebuildWorkspaceRequestsSchema = z.infer<typeof RebuildWorkspaceRequestsSchema>

export const RebuildWorkspacesRequestSchema = z.object({
  RebuildWorkspaceRequests: z.intersection(
    RebuildWorkspaceRequestsSchema,
    z.any().meta({ description: 'The WorkSpace to rebuild. You can specify a single WorkSpace.' }),
  ),
})

export type RebuildWorkspacesRequestSchema = z.infer<typeof RebuildWorkspacesRequestSchema>

export const RegisterWorkspaceDirectoryResultSchema = z.object({})

export type RegisterWorkspaceDirectoryResultSchema = z.infer<
  typeof RegisterWorkspaceDirectoryResultSchema
>

export const RegisterWorkspaceDirectoryRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the directory. You cannot register a directory if it does not have a status of Active. If the directory does not have a status of Active, you will receive an InvalidResourceStateException error. If you have already registered the maximum number of directories that you can register with Amazon WorkSpaces, you will receive a ResourceLimitExceededException error. Deregister directories that you are not using for WorkSpaces, and try again.',
      }),
  ),
  SubnetIds: z
    .intersection(
      SubnetIdsSchema,
      z
        .any()
        .meta({
          description:
            'The identifiers of the subnets for your virtual private cloud (VPC). Make sure that the subnets are in supported Availability Zones. The subnets must also be in separate Availability Zones. If these conditions are not met, you will receive an OperationNotSupportedException error.',
        }),
    )
    .exactOptional(),
  EnableWorkDocs: z.intersection(
    BooleanObjectSchema,
    z
      .any()
      .meta({
        description:
          'Indicates whether Amazon WorkDocs is enabled or disabled. If you have enabled this parameter and WorkDocs is not available in the Region, you will receive an OperationNotSupportedException error. Set <code>EnableWorkDocs</code> to disabled, and try again.',
      }),
  ),
  EnableSelfService: z
    .intersection(
      BooleanObjectSchema,
      z
        .any()
        .meta({
          description: 'Indicates whether self-service capabilities are enabled or disabled.',
        }),
    )
    .exactOptional(),
  Tenancy: z
    .intersection(
      TenancySchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether your WorkSpace directory is dedicated or shared. To use Bring Your Own License (BYOL) images, this value must be set to <code>DEDICATED</code> and your Amazon Web Services account must be enabled for BYOL. If your account has not been enabled for BYOL, you will receive an InvalidParameterValuesException error. For more information about BYOL images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html">Bring Your Own Windows Desktop Images</a>.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags associated with the directory.' }),
    )
    .exactOptional(),
})

export type RegisterWorkspaceDirectoryRequestSchema = z.infer<
  typeof RegisterWorkspaceDirectoryRequestSchema
>

export const WorkspacesDefaultRoleNotFoundExceptionSchema = z.any()

export type WorkspacesDefaultRoleNotFoundExceptionSchema = z.infer<
  typeof WorkspacesDefaultRoleNotFoundExceptionSchema
>

export const UnsupportedNetworkConfigurationExceptionSchema = z.any()

export type UnsupportedNetworkConfigurationExceptionSchema = z.infer<
  typeof UnsupportedNetworkConfigurationExceptionSchema
>

export const RestoreWorkspaceResultSchema = z.object({})

export type RestoreWorkspaceResultSchema = z.infer<typeof RestoreWorkspaceResultSchema>

export const RestoreWorkspaceRequestSchema = z.object({
  WorkspaceId: z.intersection(
    WorkspaceIdSchema,
    z.any().meta({ description: 'The identifier of the WorkSpace.' }),
  ),
})

export type RestoreWorkspaceRequestSchema = z.infer<typeof RestoreWorkspaceRequestSchema>

export const RevokeIpRulesResultSchema = z.object({})

export type RevokeIpRulesResultSchema = z.infer<typeof RevokeIpRulesResultSchema>

export const IpRevokedRuleListSchema = z.array(IpRuleSchema)

export type IpRevokedRuleListSchema = z.infer<typeof IpRevokedRuleListSchema>

export const RevokeIpRulesRequestSchema = z.object({
  GroupId: z.intersection(
    IpGroupIdSchema,
    z.any().meta({ description: 'The identifier of the group.' }),
  ),
  UserRules: z.intersection(
    IpRevokedRuleListSchema,
    z.any().meta({ description: 'The rules to remove from the group.' }),
  ),
})

export type RevokeIpRulesRequestSchema = z.infer<typeof RevokeIpRulesRequestSchema>

export const FailedStartWorkspaceRequestsSchema = z.array(FailedWorkspaceChangeRequestSchema)

export type FailedStartWorkspaceRequestsSchema = z.infer<typeof FailedStartWorkspaceRequestsSchema>

export const StartWorkspacesResultSchema = z.object({
  FailedRequests: z
    .intersection(
      FailedStartWorkspaceRequestsSchema,
      z.any().meta({ description: 'Information about the WorkSpaces that could not be started.' }),
    )
    .exactOptional(),
})

export type StartWorkspacesResultSchema = z.infer<typeof StartWorkspacesResultSchema>

export const StartRequestSchema = z
  .object({
    WorkspaceId: z
      .intersection(
        WorkspaceIdSchema,
        z.any().meta({ description: 'The identifier of the WorkSpace.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information used to start a WorkSpace.' })

export type StartRequestSchema = z.infer<typeof StartRequestSchema>

export const StartWorkspaceRequestsSchema = z.array(StartRequestSchema).min(1).max(25)

export type StartWorkspaceRequestsSchema = z.infer<typeof StartWorkspaceRequestsSchema>

export const StartWorkspacesRequestSchema = z.object({
  StartWorkspaceRequests: z.intersection(
    StartWorkspaceRequestsSchema,
    z.any().meta({ description: 'The WorkSpaces to start. You can specify up to 25 WorkSpaces.' }),
  ),
})

export type StartWorkspacesRequestSchema = z.infer<typeof StartWorkspacesRequestSchema>

export const FailedStopWorkspaceRequestsSchema = z.array(FailedWorkspaceChangeRequestSchema)

export type FailedStopWorkspaceRequestsSchema = z.infer<typeof FailedStopWorkspaceRequestsSchema>

export const StopWorkspacesResultSchema = z.object({
  FailedRequests: z
    .intersection(
      FailedStopWorkspaceRequestsSchema,
      z.any().meta({ description: 'Information about the WorkSpaces that could not be stopped.' }),
    )
    .exactOptional(),
})

export type StopWorkspacesResultSchema = z.infer<typeof StopWorkspacesResultSchema>

export const StopRequestSchema = z
  .object({
    WorkspaceId: z
      .intersection(
        WorkspaceIdSchema,
        z.any().meta({ description: 'The identifier of the WorkSpace.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the information used to stop a WorkSpace.' })

export type StopRequestSchema = z.infer<typeof StopRequestSchema>

export const StopWorkspaceRequestsSchema = z.array(StopRequestSchema).min(1).max(25)

export type StopWorkspaceRequestsSchema = z.infer<typeof StopWorkspaceRequestsSchema>

export const StopWorkspacesRequestSchema = z.object({
  StopWorkspaceRequests: z.intersection(
    StopWorkspaceRequestsSchema,
    z.any().meta({ description: 'The WorkSpaces to stop. You can specify up to 25 WorkSpaces.' }),
  ),
})

export type StopWorkspacesRequestSchema = z.infer<typeof StopWorkspacesRequestSchema>

export const FailedTerminateWorkspaceRequestsSchema = z.array(FailedWorkspaceChangeRequestSchema)

export type FailedTerminateWorkspaceRequestsSchema = z.infer<
  typeof FailedTerminateWorkspaceRequestsSchema
>

export const TerminateWorkspacesResultSchema = z.object({
  FailedRequests: z
    .intersection(
      FailedTerminateWorkspaceRequestsSchema,
      z
        .any()
        .meta({ description: 'Information about the WorkSpaces that could not be terminated.' }),
    )
    .exactOptional(),
})

export type TerminateWorkspacesResultSchema = z.infer<typeof TerminateWorkspacesResultSchema>

export const TerminateRequestSchema = z
  .object({
    WorkspaceId: z.intersection(
      WorkspaceIdSchema,
      z.any().meta({ description: 'The identifier of the WorkSpace.' }),
    ),
  })
  .meta({ description: 'Describes the information used to terminate a WorkSpace.' })

export type TerminateRequestSchema = z.infer<typeof TerminateRequestSchema>

export const TerminateWorkspaceRequestsSchema = z.array(TerminateRequestSchema).min(1).max(25)

export type TerminateWorkspaceRequestsSchema = z.infer<typeof TerminateWorkspaceRequestsSchema>

export const TerminateWorkspacesRequestSchema = z.object({
  TerminateWorkspaceRequests: z.intersection(
    TerminateWorkspaceRequestsSchema,
    z
      .any()
      .meta({ description: 'The WorkSpaces to terminate. You can specify up to 25 WorkSpaces.' }),
  ),
})

export type TerminateWorkspacesRequestSchema = z.infer<typeof TerminateWorkspacesRequestSchema>

export const UpdateConnectClientAddInResultSchema = z.object({})

export type UpdateConnectClientAddInResultSchema = z.infer<
  typeof UpdateConnectClientAddInResultSchema
>

export const UpdateConnectClientAddInRequestSchema = z.object({
  AddInId: z.intersection(
    AmazonUuidSchema,
    z.any().meta({ description: 'The identifier of the client add-in to update.' }),
  ),
  ResourceId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({ description: 'The directory identifier for which the client add-in is configured.' }),
  ),
  Name: z
    .intersection(AddInNameSchema, z.any().meta({ description: 'The name of the client add-in.' }))
    .exactOptional(),
  URL: z
    .intersection(
      AddInUrlSchema,
      z.any().meta({ description: 'The endpoint URL of the Amazon Connect client add-in.' }),
    )
    .exactOptional(),
})

export type UpdateConnectClientAddInRequestSchema = z.infer<
  typeof UpdateConnectClientAddInRequestSchema
>

export const UpdateConnectionAliasPermissionResultSchema = z.object({})

export type UpdateConnectionAliasPermissionResultSchema = z.infer<
  typeof UpdateConnectionAliasPermissionResultSchema
>

export const UpdateConnectionAliasPermissionRequestSchema = z.object({
  AliasId: z.intersection(
    ConnectionAliasIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the connection alias that you want to update permissions for.',
      }),
  ),
  ConnectionAliasPermission: z.intersection(
    ConnectionAliasPermissionSchema,
    z
      .any()
      .meta({
        description:
          'Indicates whether to share or unshare the connection alias with the specified Amazon Web Services account.',
      }),
  ),
})

export type UpdateConnectionAliasPermissionRequestSchema = z.infer<
  typeof UpdateConnectionAliasPermissionRequestSchema
>

export const UpdateRulesOfIpGroupResultSchema = z.object({})

export type UpdateRulesOfIpGroupResultSchema = z.infer<typeof UpdateRulesOfIpGroupResultSchema>

export const UpdateRulesOfIpGroupRequestSchema = z.object({
  GroupId: z.intersection(
    IpGroupIdSchema,
    z.any().meta({ description: 'The identifier of the group.' }),
  ),
  UserRules: z.intersection(IpRuleListSchema, z.any().meta({ description: 'One or more rules.' })),
})

export type UpdateRulesOfIpGroupRequestSchema = z.infer<typeof UpdateRulesOfIpGroupRequestSchema>

export const UpdateWorkspaceBundleResultSchema = z.object({})

export type UpdateWorkspaceBundleResultSchema = z.infer<typeof UpdateWorkspaceBundleResultSchema>

export const UpdateWorkspaceBundleRequestSchema = z.object({
  BundleId: z
    .intersection(BundleIdSchema, z.any().meta({ description: 'The identifier of the bundle.' }))
    .exactOptional(),
  ImageId: z
    .intersection(
      WorkspaceImageIdSchema,
      z.any().meta({ description: 'The identifier of the image.' }),
    )
    .exactOptional(),
})

export type UpdateWorkspaceBundleRequestSchema = z.infer<typeof UpdateWorkspaceBundleRequestSchema>

export const UpdateWorkspaceImagePermissionResultSchema = z.object({})

export type UpdateWorkspaceImagePermissionResultSchema = z.infer<
  typeof UpdateWorkspaceImagePermissionResultSchema
>

export const UpdateWorkspaceImagePermissionRequestSchema = z.object({
  ImageId: z.intersection(
    WorkspaceImageIdSchema,
    z.any().meta({ description: 'The identifier of the image.' }),
  ),
  AllowCopyImage: z.intersection(
    BooleanObjectSchema,
    z
      .any()
      .meta({
        description:
          'The permission to copy the image. This permission can be revoked only after an image has been shared.',
      }),
  ),
  SharedAccountId: z.intersection(
    AwsAccountSchema,
    z
      .any()
      .meta({
        description:
          '<p>The identifier of the Amazon Web Services account to share or unshare the image with.</p> <important> <p>Before sharing the image, confirm that you are sharing to the correct Amazon Web Services account ID.</p> </important>',
      }),
  ),
})

export type UpdateWorkspaceImagePermissionRequestSchema = z.infer<
  typeof UpdateWorkspaceImagePermissionRequestSchema
>

export const ClientLocaleSchema = z
  .string()
  .regex(/^[a-z]{2}_[A-Z]{2}$/)
  .length(5)

export type ClientLocaleSchema = z.infer<typeof ClientLocaleSchema>
