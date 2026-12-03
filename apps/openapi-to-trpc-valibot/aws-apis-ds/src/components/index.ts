import * as v from 'valibot'

export const CustomerIdSchema = v.pipe(v.string(), v.regex(/^(\d{12})$/))

export type CustomerIdSchema = v.InferOutput<typeof CustomerIdSchema>

export const DirectoryIdSchema = v.pipe(v.string(), v.regex(/^d-[0-9a-f]{10}$/))

export type DirectoryIdSchema = v.InferOutput<typeof DirectoryIdSchema>

export const ShareMethodSchema = v.picklist(['ORGANIZATIONS', 'HANDSHAKE'])

export type ShareMethodSchema = v.InferOutput<typeof ShareMethodSchema>

export const ShareStatusSchema = v.picklist([
  'Shared',
  'PendingAcceptance',
  'Rejected',
  'Rejecting',
  'RejectFailed',
  'Sharing',
  'ShareFailed',
  'Deleted',
  'Deleting',
])

export type ShareStatusSchema = v.InferOutput<typeof ShareStatusSchema>

export const NotesSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type NotesSchema = v.InferOutput<typeof NotesSchema>

export const CreatedDateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreatedDateTimeSchema = v.InferOutput<typeof CreatedDateTimeSchema>

export const LastUpdatedDateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastUpdatedDateTimeSchema = v.InferOutput<typeof LastUpdatedDateTimeSchema>

export const SharedDirectorySchema = v.pipe(
  v.partial(
    v.object({
      OwnerAccountId: v.intersect([
        CustomerIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifier of the directory owner account, which contains the directory that has been shared to the consumer account.',
          ),
        ),
      ]),
      OwnerDirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description('Identifier of the directory in the directory owner account. '),
        ),
      ]),
      ShareMethod: v.intersect([
        ShareMethodSchema,
        v.pipe(
          v.any(),
          v.description(
            'The method used when sharing a directory to determine whether the directory should be shared within your Amazon Web Services organization (<code>ORGANIZATIONS</code>) or with any Amazon Web Services account by sending a shared directory request (<code>HANDSHAKE</code>).',
          ),
        ),
      ]),
      SharedAccountId: v.intersect([
        CustomerIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifier of the directory consumer account that has access to the shared directory (<code>OwnerDirectoryId</code>) in the directory owner account.',
          ),
        ),
      ]),
      SharedDirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifier of the shared directory in the directory consumer account. This identifier is different for each directory owner account.',
          ),
        ),
      ]),
      ShareStatus: v.intersect([
        ShareStatusSchema,
        v.pipe(
          v.any(),
          v.description('Current directory status of the shared Managed Microsoft AD directory.'),
        ),
      ]),
      ShareNotes: v.intersect([
        NotesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A directory share request that is sent by the directory owner to the directory consumer. The request includes a typed message to help the directory consumer administrator determine whether to approve or reject the share invitation.',
          ),
        ),
      ]),
      CreatedDateTime: v.intersect([
        CreatedDateTimeSchema,
        v.pipe(v.any(), v.description('The date and time that the shared directory was created.')),
      ]),
      LastUpdatedDateTime: v.intersect([
        LastUpdatedDateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that the shared directory was last updated.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Details about the shared directory in the directory owner account for which the share request in the directory consumer account has been accepted.',
  ),
)

export type SharedDirectorySchema = v.InferOutput<typeof SharedDirectorySchema>

export const AcceptSharedDirectoryResultSchema = v.partial(
  v.object({
    SharedDirectory: v.intersect([
      SharedDirectorySchema,
      v.pipe(v.any(), v.description('The shared directory in the directory consumer account.')),
    ]),
  }),
)

export type AcceptSharedDirectoryResultSchema = v.InferOutput<
  typeof AcceptSharedDirectoryResultSchema
>

export const AcceptSharedDirectoryRequestSchema = v.object({
  SharedDirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Identifier of the shared directory in the directory consumer account. This identifier is different for each directory owner account. ',
      ),
    ),
  ]),
})

export type AcceptSharedDirectoryRequestSchema = v.InferOutput<
  typeof AcceptSharedDirectoryRequestSchema
>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterExceptionSchema = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const EntityDoesNotExistExceptionSchema = v.any()

export type EntityDoesNotExistExceptionSchema = v.InferOutput<
  typeof EntityDoesNotExistExceptionSchema
>

export const DirectoryAlreadySharedExceptionSchema = v.any()

export type DirectoryAlreadySharedExceptionSchema = v.InferOutput<
  typeof DirectoryAlreadySharedExceptionSchema
>

export const ClientExceptionSchema = v.any()

export type ClientExceptionSchema = v.InferOutput<typeof ClientExceptionSchema>

export const ServiceExceptionSchema = v.any()

export type ServiceExceptionSchema = v.InferOutput<typeof ServiceExceptionSchema>

export const AddIpRoutesResultSchema = v.partial(v.object({}))

export type AddIpRoutesResultSchema = v.InferOutput<typeof AddIpRoutesResultSchema>

export const CidrIpSchema = v.pipe(
  v.string(),
  v.regex(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\/([1-9]|[1-2][0-9]|3[0-2]))$/,
  ),
)

export type CidrIpSchema = v.InferOutput<typeof CidrIpSchema>

export const DescriptionSchema = v.pipe(
  v.string(),
  v.regex(/^([a-zA-Z0-9_])[\\a-zA-Z0-9_@#%*+=:?.\/!\s-]*$/),
  v.minCodePoints(0),
  v.maxCodePoints(128),
)

export type DescriptionSchema = v.InferOutput<typeof DescriptionSchema>

export const IpRouteSchema = v.pipe(
  v.partial(
    v.object({
      CidrIp: v.intersect([
        CidrIpSchema,
        v.pipe(
          v.any(),
          v.description(
            'IP address block using CIDR format, for example 10.0.0.0/24. This is often the address block of the DNS server used for your self-managed domain. For a single IP address use a CIDR address block with /32. For example 10.0.0.0/32.',
          ),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('Description of the address block.')),
      ]),
    }),
  ),
  v.description(
    'IP address block. This is often the address block of the DNS server used for your self-managed domain. ',
  ),
)

export type IpRouteSchema = v.InferOutput<typeof IpRouteSchema>

export const IpRoutesSchema = v.array(IpRouteSchema)

export type IpRoutesSchema = v.InferOutput<typeof IpRoutesSchema>

export const UpdateSecurityGroupForDirectoryControllersSchema = v.boolean()

export type UpdateSecurityGroupForDirectoryControllersSchema = v.InferOutput<
  typeof UpdateSecurityGroupForDirectoryControllersSchema
>

export const AddIpRoutesRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description('Identifier (ID) of the directory to which to add the address block.'),
    ),
  ]),
  IpRoutes: v.intersect([
    IpRoutesSchema,
    v.pipe(
      v.any(),
      v.description(
        'IP address blocks, using CIDR format, of the traffic to route. This is often the IP address block of the DNS server used for your self-managed domain.',
      ),
    ),
  ]),
  UpdateSecurityGroupForDirectoryControllers: v.optional(
    v.intersect([
      UpdateSecurityGroupForDirectoryControllersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If set to true, updates the inbound and outbound rules of the security group that has the description: "Amazon Web Services created security group for <i>directory ID</i> directory controllers." Following are the new rules: </p> <p>Inbound:</p> <ul> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 88, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 123, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 138, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 389, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 464, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 445, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 88, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 135, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 445, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 464, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 636, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 1024-65535, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 3268-33269, Source: 0.0.0.0/0</p> </li> <li> <p>Type: DNS (UDP), Protocol: UDP, Range: 53, Source: 0.0.0.0/0</p> </li> <li> <p>Type: DNS (TCP), Protocol: TCP, Range: 53, Source: 0.0.0.0/0</p> </li> <li> <p>Type: LDAP, Protocol: TCP, Range: 389, Source: 0.0.0.0/0</p> </li> <li> <p>Type: All ICMP, Protocol: All, Range: N/A, Source: 0.0.0.0/0</p> </li> </ul> <p/> <p>Outbound:</p> <ul> <li> <p>Type: All traffic, Protocol: All, Range: All, Destination: 0.0.0.0/0</p> </li> </ul> <p>These security rules impact an internal network interface that is not exposed publicly.</p>',
        ),
      ),
    ]),
  ),
})

export type AddIpRoutesRequestSchema = v.InferOutput<typeof AddIpRoutesRequestSchema>

export const EntityAlreadyExistsExceptionSchema = v.any()

export type EntityAlreadyExistsExceptionSchema = v.InferOutput<
  typeof EntityAlreadyExistsExceptionSchema
>

export const DirectoryUnavailableExceptionSchema = v.any()

export type DirectoryUnavailableExceptionSchema = v.InferOutput<
  typeof DirectoryUnavailableExceptionSchema
>

export const IpRouteLimitExceededExceptionSchema = v.any()

export type IpRouteLimitExceededExceptionSchema = v.InferOutput<
  typeof IpRouteLimitExceededExceptionSchema
>

export const AddRegionResultSchema = v.partial(v.object({}))

export type AddRegionResultSchema = v.InferOutput<typeof AddRegionResultSchema>

export const RegionNameSchema = v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(32))

export type RegionNameSchema = v.InferOutput<typeof RegionNameSchema>

export const VpcIdSchema = v.pipe(v.string(), v.regex(/^(vpc-[0-9a-f]{8}|vpc-[0-9a-f]{17})$/))

export type VpcIdSchema = v.InferOutput<typeof VpcIdSchema>

export const SubnetIdSchema = v.pipe(
  v.string(),
  v.regex(/^(subnet-[0-9a-f]{8}|subnet-[0-9a-f]{17})$/),
)

export type SubnetIdSchema = v.InferOutput<typeof SubnetIdSchema>

export const SubnetIdsSchema = v.array(SubnetIdSchema)

export type SubnetIdsSchema = v.InferOutput<typeof SubnetIdsSchema>

export const DirectoryVpcSettingsSchema = v.pipe(
  v.object({
    VpcId: v.intersect([
      VpcIdSchema,
      v.pipe(v.any(), v.description('The identifier of the VPC in which to create the directory.')),
    ]),
    SubnetIds: v.intersect([
      SubnetIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifiers of the subnets for the directory servers. The two subnets must be in different Availability Zones. Directory Service creates a directory server and a DNS server in each of these subnets.',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains VPC information for the <a>CreateDirectory</a> or <a>CreateMicrosoftAD</a> operation.',
  ),
)

export type DirectoryVpcSettingsSchema = v.InferOutput<typeof DirectoryVpcSettingsSchema>

export const AddRegionRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier of the directory to which you want to add Region replication.'),
    ),
  ]),
  RegionName: v.intersect([
    RegionNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the Region where you want to add domain controllers for replication. For example, <code>us-east-1</code>.',
      ),
    ),
  ]),
  VPCSettings: DirectoryVpcSettingsSchema,
})

export type AddRegionRequestSchema = v.InferOutput<typeof AddRegionRequestSchema>

export const DirectoryAlreadyInRegionExceptionSchema = v.any()

export type DirectoryAlreadyInRegionExceptionSchema = v.InferOutput<
  typeof DirectoryAlreadyInRegionExceptionSchema
>

export const UnsupportedOperationExceptionSchema = v.any()

export type UnsupportedOperationExceptionSchema = v.InferOutput<
  typeof UnsupportedOperationExceptionSchema
>

export const DirectoryDoesNotExistExceptionSchema = v.any()

export type DirectoryDoesNotExistExceptionSchema = v.InferOutput<
  typeof DirectoryDoesNotExistExceptionSchema
>

export const RegionLimitExceededExceptionSchema = v.any()

export type RegionLimitExceededExceptionSchema = v.InferOutput<
  typeof RegionLimitExceededExceptionSchema
>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedExceptionSchema = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const AddTagsToResourceResultSchema = v.partial(v.object({}))

export type AddTagsToResourceResultSchema = v.InferOutput<typeof AddTagsToResourceResultSchema>

export const ResourceIdSchema = v.pipe(v.string(), v.regex(/^[d]-[0-9a-f]{10}$/))

export type ResourceIdSchema = v.InferOutput<typeof ResourceIdSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          "Required name of the tag. The string value can be Unicode characters and cannot be prefixed with \"aws:\". The string can contain only the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
        ),
      ),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          "The optional value of the tag. The string value can be Unicode characters. The string can contain only the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
        ),
      ),
    ]),
  }),
  v.description('Metadata assigned to a directory consisting of a key-value pair.'),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.array(TagSchema)

export type TagsSchema = v.InferOutput<typeof TagsSchema>

export const AddTagsToResourceRequestSchema = v.object({
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('Identifier (ID) for the directory to which to add the tag.')),
  ]),
  Tags: v.intersect([
    TagsSchema,
    v.pipe(v.any(), v.description('The tags to be assigned to the directory.')),
  ]),
})

export type AddTagsToResourceRequestSchema = v.InferOutput<typeof AddTagsToResourceRequestSchema>

export const TagLimitExceededExceptionSchema = v.any()

export type TagLimitExceededExceptionSchema = v.InferOutput<typeof TagLimitExceededExceptionSchema>

export const CancelSchemaExtensionResultSchema = v.partial(v.object({}))

export type CancelSchemaExtensionResultSchema = v.InferOutput<
  typeof CancelSchemaExtensionResultSchema
>

export const SchemaExtensionIdSchema = v.pipe(v.string(), v.regex(/^e-[0-9a-f]{10}$/))

export type SchemaExtensionIdSchema = v.InferOutput<typeof SchemaExtensionIdSchema>

export const CancelSchemaExtensionRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier of the directory whose schema extension will be canceled.'),
    ),
  ]),
  SchemaExtensionId: v.intersect([
    SchemaExtensionIdSchema,
    v.pipe(v.any(), v.description('The identifier of the schema extension that will be canceled.')),
  ]),
})

export type CancelSchemaExtensionRequestSchema = v.InferOutput<
  typeof CancelSchemaExtensionRequestSchema
>

export const ConnectDirectoryResultSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(v.any(), v.description('The identifier of the new directory.')),
      ]),
    }),
  ),
  v.description('Contains the results of the <a>ConnectDirectory</a> operation.'),
)

export type ConnectDirectoryResultSchema = v.InferOutput<typeof ConnectDirectoryResultSchema>

export const DirectoryNameSchema = v.pipe(
  v.string(),
  v.regex(/^([a-zA-Z0-9]+[\\.-])+([a-zA-Z0-9])+$/),
)

export type DirectoryNameSchema = v.InferOutput<typeof DirectoryNameSchema>

export const DirectoryShortNameSchema = v.pipe(
  v.string(),
  v.regex(/^[^\\/:*?"<>|.]+[^\\/:*?"<>|]*$/),
)

export type DirectoryShortNameSchema = v.InferOutput<typeof DirectoryShortNameSchema>

export const ConnectPasswordSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type ConnectPasswordSchema = v.InferOutput<typeof ConnectPasswordSchema>

export const DirectorySizeSchema = v.picklist(['Small', 'Large'])

export type DirectorySizeSchema = v.InferOutput<typeof DirectorySizeSchema>

export const IpAddrSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/,
  ),
)

export type IpAddrSchema = v.InferOutput<typeof IpAddrSchema>

export const DnsIpAddrsSchema = v.array(IpAddrSchema)

export type DnsIpAddrsSchema = v.InferOutput<typeof DnsIpAddrsSchema>

export const UserNameSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9._-]+/), v.minCodePoints(1))

export type UserNameSchema = v.InferOutput<typeof UserNameSchema>

export const DirectoryConnectSettingsSchema = v.pipe(
  v.object({
    VpcId: v.intersect([
      VpcIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the VPC in which the AD Connector is created.'),
      ),
    ]),
    SubnetIds: v.intersect([
      SubnetIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of subnet identifiers in the VPC in which the AD Connector is created.',
        ),
      ),
    ]),
    CustomerDnsIps: v.intersect([
      DnsIpAddrsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of one or more IP addresses of DNS servers or domain controllers in your self-managed directory.',
        ),
      ),
    ]),
    CustomerUserName: v.intersect([
      UserNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The user name of an account in your self-managed directory that is used to connect to the directory. This account must have the following permissions:</p> <ul> <li> <p>Read users and groups</p> </li> <li> <p>Create computer objects</p> </li> <li> <p>Join computers to the domain</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains information for the <a>ConnectDirectory</a> operation when an AD Connector directory is being created.',
  ),
)

export type DirectoryConnectSettingsSchema = v.InferOutput<typeof DirectoryConnectSettingsSchema>

export const ConnectDirectoryRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      DirectoryNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The fully qualified name of your self-managed directory, such as <code>corp.example.com</code>.',
        ),
      ),
    ]),
    ShortName: v.optional(
      v.intersect([
        DirectoryShortNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The NetBIOS name of your self-managed directory, such as <code>CORP</code>.',
          ),
        ),
      ]),
    ),
    Password: v.intersect([
      ConnectPasswordSchema,
      v.pipe(v.any(), v.description('The password for your self-managed user account.')),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description for the directory.')),
      ]),
    ),
    Size: v.intersect([
      DirectorySizeSchema,
      v.pipe(v.any(), v.description('The size of the directory.')),
    ]),
    ConnectSettings: v.intersect([
      DirectoryConnectSettingsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <a>DirectoryConnectSettings</a> object that contains additional information for the operation.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The tags to be assigned to AD Connector.')),
      ]),
    ),
  }),
  v.description('Contains the inputs for the <a>ConnectDirectory</a> operation.'),
)

export type ConnectDirectoryRequestSchema = v.InferOutput<typeof ConnectDirectoryRequestSchema>

export const DirectoryLimitExceededExceptionSchema = v.any()

export type DirectoryLimitExceededExceptionSchema = v.InferOutput<
  typeof DirectoryLimitExceededExceptionSchema
>

export const AliasNameSchema = v.pipe(
  v.string(),
  v.regex(/^(?!D-|d-)([\da-zA-Z]+)([-]*[\da-zA-Z])*/),
  v.minCodePoints(1),
  v.maxCodePoints(62),
)

export type AliasNameSchema = v.InferOutput<typeof AliasNameSchema>

export const CreateAliasResultSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(v.any(), v.description('The identifier of the directory.')),
      ]),
      Alias: v.intersect([
        AliasNameSchema,
        v.pipe(v.any(), v.description('The alias for the directory.')),
      ]),
    }),
  ),
  v.description('Contains the results of the <a>CreateAlias</a> operation.'),
)

export type CreateAliasResultSchema = v.InferOutput<typeof CreateAliasResultSchema>

export const CreateAliasRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the directory for which to create the alias.'),
      ),
    ]),
    Alias: v.intersect([
      AliasNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The requested alias.</p> <p>The alias must be unique amongst all aliases in Amazon Web Services. This operation throws an <code>EntityAlreadyExistsException</code> error if the alias already exists.</p>',
        ),
      ),
    ]),
  }),
  v.description('Contains the inputs for the <a>CreateAlias</a> operation.'),
)

export type CreateAliasRequestSchema = v.InferOutput<typeof CreateAliasRequestSchema>

export const SIDSchema = v.pipe(
  v.string(),
  v.regex(/[&\w+-.@]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type SIDSchema = v.InferOutput<typeof SIDSchema>

export const ComputerNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(15))

export type ComputerNameSchema = v.InferOutput<typeof ComputerNameSchema>

export const AttributeNameSchema = v.pipe(v.string(), v.minCodePoints(1))

export type AttributeNameSchema = v.InferOutput<typeof AttributeNameSchema>

export const AttributeValueSchema = v.string()

export type AttributeValueSchema = v.InferOutput<typeof AttributeValueSchema>

export const AttributeSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        AttributeNameSchema,
        v.pipe(v.any(), v.description('The name of the attribute.')),
      ]),
      Value: v.intersect([
        AttributeValueSchema,
        v.pipe(v.any(), v.description('The value of the attribute.')),
      ]),
    }),
  ),
  v.description('Represents a named directory attribute.'),
)

export type AttributeSchema = v.InferOutput<typeof AttributeSchema>

export const AttributesSchema = v.array(AttributeSchema)

export type AttributesSchema = v.InferOutput<typeof AttributesSchema>

export const ComputerSchema = v.pipe(
  v.partial(
    v.object({
      ComputerId: v.intersect([
        SIDSchema,
        v.pipe(v.any(), v.description('The identifier of the computer.')),
      ]),
      ComputerName: v.intersect([
        ComputerNameSchema,
        v.pipe(v.any(), v.description('The computer name.')),
      ]),
      ComputerAttributes: v.intersect([
        AttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <a>Attribute</a> objects containing the LDAP attributes that belong to the computer account.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about a computer account in a directory.'),
)

export type ComputerSchema = v.InferOutput<typeof ComputerSchema>

export const CreateComputerResultSchema = v.pipe(
  v.partial(
    v.object({
      Computer: v.intersect([
        ComputerSchema,
        v.pipe(
          v.any(),
          v.description('A <a>Computer</a> object that represents the computer account.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the results for the <a>CreateComputer</a> operation.'),
)

export type CreateComputerResultSchema = v.InferOutput<typeof CreateComputerResultSchema>

export const ComputerPasswordSchema = v.pipe(
  v.string(),
  v.regex(/[\u0020-\u00FF]+/),
  v.minCodePoints(8),
  v.maxCodePoints(64),
)

export type ComputerPasswordSchema = v.InferOutput<typeof ComputerPasswordSchema>

export const OrganizationalUnitDNSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2000),
)

export type OrganizationalUnitDNSchema = v.InferOutput<typeof OrganizationalUnitDNSchema>

export const CreateComputerRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the directory in which to create the computer account.'),
      ),
    ]),
    ComputerName: v.intersect([
      ComputerNameSchema,
      v.pipe(v.any(), v.description('The name of the computer account.')),
    ]),
    Password: v.intersect([
      ComputerPasswordSchema,
      v.pipe(
        v.any(),
        v.description(
          'A one-time password that is used to join the computer to the directory. You should generate a random, strong password to use for this parameter.',
        ),
      ),
    ]),
    OrganizationalUnitDistinguishedName: v.optional(
      v.intersect([
        OrganizationalUnitDNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The fully-qualified distinguished name of the organizational unit to place the computer account in.',
          ),
        ),
      ]),
    ),
    ComputerAttributes: v.optional(
      v.intersect([
        AttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <a>Attribute</a> objects that contain any LDAP attributes to apply to the computer account.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the inputs for the <a>CreateComputer</a> operation.'),
)

export type CreateComputerRequestSchema = v.InferOutput<typeof CreateComputerRequestSchema>

export const AuthenticationFailedExceptionSchema = v.any()

export type AuthenticationFailedExceptionSchema = v.InferOutput<
  typeof AuthenticationFailedExceptionSchema
>

export const CreateConditionalForwarderResultSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The result of a CreateConditinalForwarder request.'),
)

export type CreateConditionalForwarderResultSchema = v.InferOutput<
  typeof CreateConditionalForwarderResultSchema
>

export const RemoteDomainNameSchema = v.pipe(
  v.string(),
  v.regex(/^([a-zA-Z0-9]+[\\.-])+([a-zA-Z0-9])+[.]?$/),
)

export type RemoteDomainNameSchema = v.InferOutput<typeof RemoteDomainNameSchema>

export const CreateConditionalForwarderRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The directory ID of the Amazon Web Services directory for which you are creating the conditional forwarder.',
        ),
      ),
    ]),
    RemoteDomainName: v.intersect([
      RemoteDomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The fully qualified domain name (FQDN) of the remote domain with which you will set up a trust relationship.',
        ),
      ),
    ]),
    DnsIpAddrs: v.intersect([
      DnsIpAddrsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IP addresses of the remote DNS server associated with RemoteDomainName.',
        ),
      ),
    ]),
  }),
  v.description(
    'Initiates the creation of a conditional forwarder for your Directory Service for Microsoft Active Directory. Conditional forwarders are required in order to set up a trust relationship with another domain.',
  ),
)

export type CreateConditionalForwarderRequestSchema = v.InferOutput<
  typeof CreateConditionalForwarderRequestSchema
>

export const CreateDirectoryResultSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(v.any(), v.description('The identifier of the directory that was created.')),
      ]),
    }),
  ),
  v.description('Contains the results of the <a>CreateDirectory</a> operation.'),
)

export type CreateDirectoryResultSchema = v.InferOutput<typeof CreateDirectoryResultSchema>

export const PasswordSchema = v.pipe(
  v.string(),
  v.regex(
    /(?=^.{8,64}$)((?=.*\d)(?=.*[A-Z])(?=.*[a-z])|(?=.*\d)(?=.*[^A-Za-z0-9\s])(?=.*[a-z])|(?=.*[^A-Za-z0-9\s])(?=.*[A-Z])(?=.*[a-z])|(?=.*\d)(?=.*[A-Z])(?=.*[^A-Za-z0-9\s]))^.*/,
  ),
)

export type PasswordSchema = v.InferOutput<typeof PasswordSchema>

export const CreateDirectoryRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      DirectoryNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The fully qualified name for the directory, such as <code>corp.example.com</code>.',
        ),
      ),
    ]),
    ShortName: v.optional(
      v.intersect([
        DirectoryShortNameSchema,
        v.pipe(
          v.any(),
          v.description('The NetBIOS name of the directory, such as <code>CORP</code>.'),
        ),
      ]),
    ),
    Password: v.intersect([
      PasswordSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The password for the directory administrator. The directory creation process creates a directory administrator account with the user name <code>Administrator</code> and this password.</p> <p>If you need to change the password for the administrator account, you can use the <a>ResetUserPassword</a> API call.</p> <p>The regex pattern for this string is made up of the following conditions:</p> <ul> <li> <p>Length (?=^.{8,64}$) – Must be between 8 and 64 characters</p> </li> </ul> <p>AND any 3 of the following password complexity rules required by Active Directory:</p> <ul> <li> <p>Numbers and upper case and lowercase (?=.*\\d)(?=.*[A-Z])(?=.*[a-z])</p> </li> <li> <p>Numbers and special characters and lower case (?=.*\\d)(?=.*[^A-Za-z0-9\\s])(?=.*[a-z])</p> </li> <li> <p>Special characters and upper case and lower case (?=.*[^A-Za-z0-9\\s])(?=.*[A-Z])(?=.*[a-z])</p> </li> <li> <p>Numbers and upper case and special characters (?=.*\\d)(?=.*[A-Z])(?=.*[^A-Za-z0-9\\s])</p> </li> </ul> <p>For additional information about how Active Directory passwords are enforced, see <a href="https://docs.microsoft.com/en-us/windows/security/threat-protection/security-policy-settings/password-must-meet-complexity-requirements">Password must meet complexity requirements</a> on the Microsoft website.</p>',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description for the directory.')),
      ]),
    ),
    Size: v.intersect([
      DirectorySizeSchema,
      v.pipe(v.any(), v.description('The size of the directory.')),
    ]),
    VpcSettings: v.optional(
      v.intersect([
        DirectoryVpcSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <a>DirectoryVpcSettings</a> object that contains additional information for the operation.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The tags to be assigned to the Simple AD directory.')),
      ]),
    ),
  }),
  v.description('Contains the inputs for the <a>CreateDirectory</a> operation. '),
)

export type CreateDirectoryRequestSchema = v.InferOutput<typeof CreateDirectoryRequestSchema>

export const CreateLogSubscriptionResultSchema = v.partial(v.object({}))

export type CreateLogSubscriptionResultSchema = v.InferOutput<
  typeof CreateLogSubscriptionResultSchema
>

export const LogGroupNameSchema = v.pipe(
  v.string(),
  v.regex(/[-._\/#A-Za-z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type LogGroupNameSchema = v.InferOutput<typeof LogGroupNameSchema>

export const CreateLogSubscriptionRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Identifier of the directory to which you want to subscribe and receive real-time logs to your specified CloudWatch log group.',
      ),
    ),
  ]),
  LogGroupName: v.intersect([
    LogGroupNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the CloudWatch log group where the real-time domain controller logs are forwarded.',
      ),
    ),
  ]),
})

export type CreateLogSubscriptionRequestSchema = v.InferOutput<
  typeof CreateLogSubscriptionRequestSchema
>

export const InsufficientPermissionsExceptionSchema = v.any()

export type InsufficientPermissionsExceptionSchema = v.InferOutput<
  typeof InsufficientPermissionsExceptionSchema
>

export const CreateMicrosoftADResultSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(v.any(), v.description('The identifier of the directory that was created.')),
      ]),
    }),
  ),
  v.description('Result of a CreateMicrosoftAD request.'),
)

export type CreateMicrosoftADResultSchema = v.InferOutput<typeof CreateMicrosoftADResultSchema>

export const DirectoryEditionSchema = v.picklist(['Enterprise', 'Standard'])

export type DirectoryEditionSchema = v.InferOutput<typeof DirectoryEditionSchema>

export const CreateMicrosoftADRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      DirectoryNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The fully qualified domain name for the Managed Microsoft AD directory, such as <code>corp.example.com</code>. This name will resolve inside your VPC only. It does not need to be publicly resolvable.',
        ),
      ),
    ]),
    ShortName: v.optional(
      v.intersect([
        DirectoryShortNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The NetBIOS name for your domain, such as <code>CORP</code>. If you don't specify a NetBIOS name, it will default to the first part of your directory DNS. For example, <code>CORP</code> for the directory DNS <code>corp.example.com</code>. ",
          ),
        ),
      ]),
    ),
    Password: v.intersect([
      PasswordSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The password for the default administrative user named <code>Admin</code>.</p> <p>If you need to change the password for the administrator account, you can use the <a>ResetUserPassword</a> API call.</p>',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description for the directory. This label will appear on the Amazon Web Services console <code>Directory Details</code> page after the directory is created.',
          ),
        ),
      ]),
    ),
    VpcSettings: v.intersect([
      DirectoryVpcSettingsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains VPC information for the <a>CreateDirectory</a> or <a>CreateMicrosoftAD</a> operation.',
        ),
      ),
    ]),
    Edition: v.optional(
      v.intersect([
        DirectoryEditionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Managed Microsoft AD is available in two editions: <code>Standard</code> and <code>Enterprise</code>. <code>Enterprise</code> is the default.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('The tags to be assigned to the Managed Microsoft AD directory.'),
        ),
      ]),
    ),
  }),
  v.description('Creates an Managed Microsoft AD directory.'),
)

export type CreateMicrosoftADRequestSchema = v.InferOutput<typeof CreateMicrosoftADRequestSchema>

export const SnapshotIdSchema = v.pipe(v.string(), v.regex(/^s-[0-9a-f]{10}$/))

export type SnapshotIdSchema = v.InferOutput<typeof SnapshotIdSchema>

export const CreateSnapshotResultSchema = v.pipe(
  v.partial(
    v.object({
      SnapshotId: v.intersect([
        SnapshotIdSchema,
        v.pipe(v.any(), v.description('The identifier of the snapshot that was created.')),
      ]),
    }),
  ),
  v.description('Contains the results of the <a>CreateSnapshot</a> operation.'),
)

export type CreateSnapshotResultSchema = v.InferOutput<typeof CreateSnapshotResultSchema>

export const SnapshotNameSchema = v.pipe(
  v.string(),
  v.regex(/^([a-zA-Z0-9_])[\\a-zA-Z0-9_@#%*+=:?.\/!\s-]*$/),
  v.minCodePoints(0),
  v.maxCodePoints(128),
)

export type SnapshotNameSchema = v.InferOutput<typeof SnapshotNameSchema>

export const CreateSnapshotRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the directory of which to take a snapshot.'),
      ),
    ]),
    Name: v.optional(
      v.intersect([
        SnapshotNameSchema,
        v.pipe(v.any(), v.description('The descriptive name to apply to the snapshot.')),
      ]),
    ),
  }),
  v.description('Contains the inputs for the <a>CreateSnapshot</a> operation.'),
)

export type CreateSnapshotRequestSchema = v.InferOutput<typeof CreateSnapshotRequestSchema>

export const SnapshotLimitExceededExceptionSchema = v.any()

export type SnapshotLimitExceededExceptionSchema = v.InferOutput<
  typeof SnapshotLimitExceededExceptionSchema
>

export const TrustIdSchema = v.pipe(v.string(), v.regex(/^t-[0-9a-f]{10}$/))

export type TrustIdSchema = v.InferOutput<typeof TrustIdSchema>

export const CreateTrustResultSchema = v.pipe(
  v.partial(
    v.object({
      TrustId: v.intersect([
        TrustIdSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the trust relationship that was created.'),
        ),
      ]),
    }),
  ),
  v.description('The result of a CreateTrust request.'),
)

export type CreateTrustResultSchema = v.InferOutput<typeof CreateTrustResultSchema>

export const TrustPasswordSchema = v.pipe(
  v.string(),
  v.regex(/^(\p{LD}|\p{Punct}| )+$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TrustPasswordSchema = v.InferOutput<typeof TrustPasswordSchema>

export const TrustDirectionSchema = v.picklist([
  'One-Way: Outgoing',
  'One-Way: Incoming',
  'Two-Way',
])

export type TrustDirectionSchema = v.InferOutput<typeof TrustDirectionSchema>

export const TrustTypeSchema = v.picklist(['Forest', 'External'])

export type TrustTypeSchema = v.InferOutput<typeof TrustTypeSchema>

export const SelectiveAuthSchema = v.picklist(['Enabled', 'Disabled'])

export type SelectiveAuthSchema = v.InferOutput<typeof SelectiveAuthSchema>

export const CreateTrustRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Directory ID of the Managed Microsoft AD directory for which to establish the trust relationship.',
        ),
      ),
    ]),
    RemoteDomainName: v.intersect([
      RemoteDomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Fully Qualified Domain Name (FQDN) of the external domain for which to create the trust relationship.',
        ),
      ),
    ]),
    TrustPassword: v.intersect([
      TrustPasswordSchema,
      v.pipe(
        v.any(),
        v.description(
          'The trust password. The must be the same password that was used when creating the trust relationship on the external domain.',
        ),
      ),
    ]),
    TrustDirection: v.intersect([
      TrustDirectionSchema,
      v.pipe(v.any(), v.description('The direction of the trust relationship.')),
    ]),
    TrustType: v.optional(
      v.intersect([
        TrustTypeSchema,
        v.pipe(
          v.any(),
          v.description('The trust relationship type. <code>Forest</code> is the default.'),
        ),
      ]),
    ),
    ConditionalForwarderIpAddrs: v.optional(
      v.intersect([
        DnsIpAddrsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP addresses of the remote DNS server associated with RemoteDomainName.',
          ),
        ),
      ]),
    ),
    SelectiveAuth: v.optional(
      v.intersect([
        SelectiveAuthSchema,
        v.pipe(
          v.any(),
          v.description('Optional parameter to enable selective authentication for the trust.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Directory Service for Microsoft Active Directory allows you to configure trust relationships. For example, you can establish a trust between your Managed Microsoft AD directory, and your existing self-managed Microsoft Active Directory. This would allow you to provide users and groups access to resources in either domain, with a single set of credentials.</p> <p>This action initiates the creation of the Amazon Web Services side of a trust relationship between an Managed Microsoft AD directory and an external domain.</p>',
  ),
)

export type CreateTrustRequestSchema = v.InferOutput<typeof CreateTrustRequestSchema>

export const DeleteConditionalForwarderResultSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The result of a DeleteConditionalForwarder request.'),
)

export type DeleteConditionalForwarderResultSchema = v.InferOutput<
  typeof DeleteConditionalForwarderResultSchema
>

export const DeleteConditionalForwarderRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description('The directory ID for which you are deleting the conditional forwarder.'),
      ),
    ]),
    RemoteDomainName: v.intersect([
      RemoteDomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The fully qualified domain name (FQDN) of the remote domain with which you are deleting the conditional forwarder.',
        ),
      ),
    ]),
  }),
  v.description('Deletes a conditional forwarder.'),
)

export type DeleteConditionalForwarderRequestSchema = v.InferOutput<
  typeof DeleteConditionalForwarderRequestSchema
>

export const DeleteDirectoryResultSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(v.any(), v.description('The directory identifier.')),
      ]),
    }),
  ),
  v.description('Contains the results of the <a>DeleteDirectory</a> operation.'),
)

export type DeleteDirectoryResultSchema = v.InferOutput<typeof DeleteDirectoryResultSchema>

export const DeleteDirectoryRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(v.any(), v.description('The identifier of the directory to delete.')),
    ]),
  }),
  v.description('Contains the inputs for the <a>DeleteDirectory</a> operation.'),
)

export type DeleteDirectoryRequestSchema = v.InferOutput<typeof DeleteDirectoryRequestSchema>

export const DeleteLogSubscriptionResultSchema = v.partial(v.object({}))

export type DeleteLogSubscriptionResultSchema = v.InferOutput<
  typeof DeleteLogSubscriptionResultSchema
>

export const DeleteLogSubscriptionRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description('Identifier of the directory whose log subscription you want to delete.'),
    ),
  ]),
})

export type DeleteLogSubscriptionRequestSchema = v.InferOutput<
  typeof DeleteLogSubscriptionRequestSchema
>

export const DeleteSnapshotResultSchema = v.pipe(
  v.partial(
    v.object({
      SnapshotId: v.intersect([
        SnapshotIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the directory snapshot that was deleted.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the results of the <a>DeleteSnapshot</a> operation.'),
)

export type DeleteSnapshotResultSchema = v.InferOutput<typeof DeleteSnapshotResultSchema>

export const DeleteSnapshotRequestSchema = v.pipe(
  v.object({
    SnapshotId: v.intersect([
      SnapshotIdSchema,
      v.pipe(v.any(), v.description('The identifier of the directory snapshot to be deleted.')),
    ]),
  }),
  v.description('Contains the inputs for the <a>DeleteSnapshot</a> operation.'),
)

export type DeleteSnapshotRequestSchema = v.InferOutput<typeof DeleteSnapshotRequestSchema>

export const DeleteTrustResultSchema = v.pipe(
  v.partial(
    v.object({
      TrustId: v.intersect([
        TrustIdSchema,
        v.pipe(v.any(), v.description('The Trust ID of the trust relationship that was deleted.')),
      ]),
    }),
  ),
  v.description('The result of a DeleteTrust request.'),
)

export type DeleteTrustResultSchema = v.InferOutput<typeof DeleteTrustResultSchema>

export const DeleteAssociatedConditionalForwarderSchema = v.boolean()

export type DeleteAssociatedConditionalForwarderSchema = v.InferOutput<
  typeof DeleteAssociatedConditionalForwarderSchema
>

export const DeleteTrustRequestSchema = v.pipe(
  v.object({
    TrustId: v.intersect([
      TrustIdSchema,
      v.pipe(v.any(), v.description('The Trust ID of the trust relationship to be deleted.')),
    ]),
    DeleteAssociatedConditionalForwarder: v.optional(
      v.intersect([
        DeleteAssociatedConditionalForwarderSchema,
        v.pipe(
          v.any(),
          v.description('Delete a conditional forwarder as part of a DeleteTrustRequest.'),
        ),
      ]),
    ),
  }),
  v.description(
    'Deletes the local side of an existing trust relationship between the Managed Microsoft AD directory and the external domain.',
  ),
)

export type DeleteTrustRequestSchema = v.InferOutput<typeof DeleteTrustRequestSchema>

export const DeregisterCertificateResultSchema = v.partial(v.object({}))

export type DeregisterCertificateResultSchema = v.InferOutput<
  typeof DeregisterCertificateResultSchema
>

export const CertificateIdSchema = v.pipe(v.string(), v.regex(/^c-[0-9a-f]{10}$/))

export type CertificateIdSchema = v.InferOutput<typeof CertificateIdSchema>

export const DeregisterCertificateRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(v.any(), v.description('The identifier of the directory.')),
  ]),
  CertificateId: v.intersect([
    CertificateIdSchema,
    v.pipe(v.any(), v.description('The identifier of the certificate.')),
  ]),
})

export type DeregisterCertificateRequestSchema = v.InferOutput<
  typeof DeregisterCertificateRequestSchema
>

export const CertificateDoesNotExistExceptionSchema = v.any()

export type CertificateDoesNotExistExceptionSchema = v.InferOutput<
  typeof CertificateDoesNotExistExceptionSchema
>

export const CertificateInUseExceptionSchema = v.any()

export type CertificateInUseExceptionSchema = v.InferOutput<typeof CertificateInUseExceptionSchema>

export const DeregisterEventTopicResultSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The result of a DeregisterEventTopic request.'),
)

export type DeregisterEventTopicResultSchema = v.InferOutput<
  typeof DeregisterEventTopicResultSchema
>

export const TopicNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type TopicNameSchema = v.InferOutput<typeof TopicNameSchema>

export const DeregisterEventTopicRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Directory ID to remove as a publisher. This directory will no longer send messages to the specified Amazon SNS topic.',
        ),
      ),
    ]),
    TopicName: v.intersect([
      TopicNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Amazon SNS topic from which to remove the directory as a publisher.',
        ),
      ),
    ]),
  }),
  v.description(
    'Removes the specified directory as a publisher to the specified Amazon SNS topic.',
  ),
)

export type DeregisterEventTopicRequestSchema = v.InferOutput<
  typeof DeregisterEventTopicRequestSchema
>

export const CertificateStateSchema = v.picklist([
  'Registering',
  'Registered',
  'RegisterFailed',
  'Deregistering',
  'Deregistered',
  'DeregisterFailed',
])

export type CertificateStateSchema = v.InferOutput<typeof CertificateStateSchema>

export const CertificateStateReasonSchema = v.string()

export type CertificateStateReasonSchema = v.InferOutput<typeof CertificateStateReasonSchema>

export const CertificateCNSchema = v.string()

export type CertificateCNSchema = v.InferOutput<typeof CertificateCNSchema>

export const CertificateRegisteredDateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CertificateRegisteredDateTimeSchema = v.InferOutput<
  typeof CertificateRegisteredDateTimeSchema
>

export const CertificateExpiryDateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CertificateExpiryDateTimeSchema = v.InferOutput<typeof CertificateExpiryDateTimeSchema>

export const CertificateTypeSchema = v.picklist(['ClientCertAuth', 'ClientLDAPS'])

export type CertificateTypeSchema = v.InferOutput<typeof CertificateTypeSchema>

export const OCSPUrlSchema = v.pipe(
  v.string(),
  v.regex(
    /^(https?|ftp|file|ldaps?):\/\/[-a-zA-Z0-9+&@#\/%?=~_|!:,.;()]*[-a-zA-Z0-9+&@#\/%=~_|()]/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type OCSPUrlSchema = v.InferOutput<typeof OCSPUrlSchema>

export const ClientCertAuthSettingsSchema = v.pipe(
  v.partial(
    v.object({
      OCSPUrl: v.intersect([
        OCSPUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the URL of the default OCSP server used to check for revocation status. A secondary value to any OCSP address found in the AIA extension of the user certificate.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about the client certificate authentication settings for the <code>RegisterCertificate</code> and <code>DescribeCertificate</code> operations. ',
  ),
)

export type ClientCertAuthSettingsSchema = v.InferOutput<typeof ClientCertAuthSettingsSchema>

export const CertificateSchema = v.pipe(
  v.partial(
    v.object({
      CertificateId: v.intersect([
        CertificateIdSchema,
        v.pipe(v.any(), v.description('The identifier of the certificate.')),
      ]),
      State: v.intersect([
        CertificateStateSchema,
        v.pipe(v.any(), v.description('The state of the certificate.')),
      ]),
      StateReason: v.intersect([
        CertificateStateReasonSchema,
        v.pipe(v.any(), v.description('Describes a state change for the certificate.')),
      ]),
      CommonName: v.intersect([
        CertificateCNSchema,
        v.pipe(v.any(), v.description('The common name for the certificate.')),
      ]),
      RegisteredDateTime: v.intersect([
        CertificateRegisteredDateTimeSchema,
        v.pipe(v.any(), v.description('The date and time that the certificate was registered.')),
      ]),
      ExpiryDateTime: v.intersect([
        CertificateExpiryDateTimeSchema,
        v.pipe(v.any(), v.description('The date and time when the certificate will expire.')),
      ]),
      Type: v.intersect([
        CertificateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The function that the registered certificate performs. Valid values include <code>ClientLDAPS</code> or <code>ClientCertAuth</code>. The default value is <code>ClientLDAPS</code>.',
          ),
        ),
      ]),
      ClientCertAuthSettings: v.intersect([
        ClientCertAuthSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>ClientCertAuthSettings</code> object that contains client certificate authentication settings.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the certificate.'),
)

export type CertificateSchema = v.InferOutput<typeof CertificateSchema>

export const DescribeCertificateResultSchema = v.partial(
  v.object({
    Certificate: v.intersect([
      CertificateSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the certificate, including registered date time, certificate state, the reason for the state, expiration date time, and certificate common name.',
        ),
      ),
    ]),
  }),
)

export type DescribeCertificateResultSchema = v.InferOutput<typeof DescribeCertificateResultSchema>

export const DescribeCertificateRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(v.any(), v.description('The identifier of the directory.')),
  ]),
  CertificateId: v.intersect([
    CertificateIdSchema,
    v.pipe(v.any(), v.description('The identifier of the certificate.')),
  ]),
})

export type DescribeCertificateRequestSchema = v.InferOutput<
  typeof DescribeCertificateRequestSchema
>

export const ClientAuthenticationTypeSchema = v.picklist(['SmartCard', 'SmartCardOrPassword'])

export type ClientAuthenticationTypeSchema = v.InferOutput<typeof ClientAuthenticationTypeSchema>

export const ClientAuthenticationStatusSchema = v.picklist(['Enabled', 'Disabled'])

export type ClientAuthenticationStatusSchema = v.InferOutput<
  typeof ClientAuthenticationStatusSchema
>

export const ClientAuthenticationSettingInfoSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        ClientAuthenticationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of client authentication for the specified directory. If no type is specified, a list of all client authentication types that are supported for the directory is retrieved. ',
          ),
        ),
      ]),
      Status: v.intersect([
        ClientAuthenticationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the client authentication type is enabled or disabled for the specified directory.',
          ),
        ),
      ]),
      LastUpdatedDateTime: v.intersect([
        LastUpdatedDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the status of the client authentication type was last updated.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about a client authentication method for a directory.'),
)

export type ClientAuthenticationSettingInfoSchema = v.InferOutput<
  typeof ClientAuthenticationSettingInfoSchema
>

export const ClientAuthenticationSettingsInfoSchema = v.array(ClientAuthenticationSettingInfoSchema)

export type ClientAuthenticationSettingsInfoSchema = v.InferOutput<
  typeof ClientAuthenticationSettingsInfoSchema
>

export const NextTokenSchema = v.string()

export type NextTokenSchema = v.InferOutput<typeof NextTokenSchema>

export const DescribeClientAuthenticationSettingsResultSchema = v.partial(
  v.object({
    ClientAuthenticationSettingsInfo: v.intersect([
      ClientAuthenticationSettingsInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the type of client authentication for the specified directory. The following information is retrieved: The date and time when the status of the client authentication type was last updated, whether the client authentication type is enabled or disabled, and the type of client authentication.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The next token used to retrieve the client authentication settings if the number of setting types exceeds page limit and there is another page.',
        ),
      ),
    ]),
  }),
)

export type DescribeClientAuthenticationSettingsResultSchema = v.InferOutput<
  typeof DescribeClientAuthenticationSettingsResultSchema
>

export const PageLimitSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))

export type PageLimitSchema = v.InferOutput<typeof PageLimitSchema>

export const DescribeClientAuthenticationSettingsRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier of the directory for which to retrieve information.'),
    ),
  ]),
  Type: v.optional(
    v.intersect([
      ClientAuthenticationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of client authentication for which to retrieve information. If no type is specified, a list of all client authentication types that are supported for the specified directory is retrieved.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <i>DescribeClientAuthenticationSettingsResult.NextToken</i> value from a previous call to <a>DescribeClientAuthenticationSettings</a>. Pass null if this is the first call.',
        ),
      ),
    ]),
  ),
  Limit: v.optional(
    v.intersect([
      PageLimitSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return. If this value is zero, the maximum number of items is specified by the limitations of the operation. ',
        ),
      ),
    ]),
  ),
})

export type DescribeClientAuthenticationSettingsRequestSchema = v.InferOutput<
  typeof DescribeClientAuthenticationSettingsRequestSchema
>

export const ReplicationScopeSchema = v.literal('Domain')

export type ReplicationScopeSchema = v.InferOutput<typeof ReplicationScopeSchema>

export const ConditionalForwarderSchema = v.pipe(
  v.partial(
    v.object({
      RemoteDomainName: v.intersect([
        RemoteDomainNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The fully qualified domain name (FQDN) of the remote domains pointed to by the conditional forwarder.',
          ),
        ),
      ]),
      DnsIpAddrs: v.intersect([
        DnsIpAddrsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP addresses of the remote DNS server associated with RemoteDomainName. This is the IP address of the DNS server that your conditional forwarder points to.',
          ),
        ),
      ]),
      ReplicationScope: v.intersect([
        ReplicationScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The replication scope of the conditional forwarder. The only allowed value is <code>Domain</code>, which will replicate the conditional forwarder to all of the domain controllers for your Amazon Web Services directory.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Points to a remote domain with which you are setting up a trust relationship. Conditional forwarders are required in order to set up a trust relationship with another domain.',
  ),
)

export type ConditionalForwarderSchema = v.InferOutput<typeof ConditionalForwarderSchema>

export const ConditionalForwardersSchema = v.array(ConditionalForwarderSchema)

export type ConditionalForwardersSchema = v.InferOutput<typeof ConditionalForwardersSchema>

export const DescribeConditionalForwardersResultSchema = v.pipe(
  v.partial(
    v.object({
      ConditionalForwarders: v.intersect([
        ConditionalForwardersSchema,
        v.pipe(
          v.any(),
          v.description('The list of conditional forwarders that have been created.'),
        ),
      ]),
    }),
  ),
  v.description('The result of a DescribeConditionalForwarder request.'),
)

export type DescribeConditionalForwardersResultSchema = v.InferOutput<
  typeof DescribeConditionalForwardersResultSchema
>

export const RemoteDomainNamesSchema = v.array(RemoteDomainNameSchema)

export type RemoteDomainNamesSchema = v.InferOutput<typeof RemoteDomainNamesSchema>

export const DescribeConditionalForwardersRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The directory ID for which to get the list of associated conditional forwarders.',
        ),
      ),
    ]),
    RemoteDomainNames: v.optional(
      v.intersect([
        RemoteDomainNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The fully qualified domain names (FQDN) of the remote domains for which to get the list of associated conditional forwarders. If this member is null, all conditional forwarders are returned.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes a conditional forwarder.'),
)

export type DescribeConditionalForwardersRequestSchema = v.InferOutput<
  typeof DescribeConditionalForwardersRequestSchema
>

export const AccessUrlSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type AccessUrlSchema = v.InferOutput<typeof AccessUrlSchema>

export const DirectoryStageSchema = v.picklist([
  'Requested',
  'Creating',
  'Created',
  'Active',
  'Inoperable',
  'Impaired',
  'Restoring',
  'RestoreFailed',
  'Deleting',
  'Deleted',
  'Failed',
])

export type DirectoryStageSchema = v.InferOutput<typeof DirectoryStageSchema>

export const LaunchTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LaunchTimeSchema = v.InferOutput<typeof LaunchTimeSchema>

export const DirectoryTypeSchema = v.picklist([
  'SimpleAD',
  'ADConnector',
  'MicrosoftAD',
  'SharedMicrosoftAD',
])

export type DirectoryTypeSchema = v.InferOutput<typeof DirectoryTypeSchema>

export const SecurityGroupIdSchema = v.pipe(
  v.string(),
  v.regex(/^(sg-[0-9a-f]{8}|sg-[0-9a-f]{17})$/),
)

export type SecurityGroupIdSchema = v.InferOutput<typeof SecurityGroupIdSchema>

export const AvailabilityZoneSchema = v.string()

export type AvailabilityZoneSchema = v.InferOutput<typeof AvailabilityZoneSchema>

export const AvailabilityZonesSchema = v.array(AvailabilityZoneSchema)

export type AvailabilityZonesSchema = v.InferOutput<typeof AvailabilityZonesSchema>

export const DirectoryVpcSettingsDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      VpcId: v.intersect([
        VpcIdSchema,
        v.pipe(v.any(), v.description('The identifier of the VPC that the directory is in.')),
      ]),
      SubnetIds: v.intersect([
        SubnetIdsSchema,
        v.pipe(v.any(), v.description('The identifiers of the subnets for the directory servers.')),
      ]),
      SecurityGroupId: v.intersect([
        SecurityGroupIdSchema,
        v.pipe(
          v.any(),
          v.description('The domain controller security group identifier for the directory.'),
        ),
      ]),
      AvailabilityZones: v.intersect([
        AvailabilityZonesSchema,
        v.pipe(v.any(), v.description('The list of Availability Zones that the directory is in.')),
      ]),
    }),
  ),
  v.description('Contains information about the directory.'),
)

export type DirectoryVpcSettingsDescriptionSchema = v.InferOutput<
  typeof DirectoryVpcSettingsDescriptionSchema
>

export const IpAddrsSchema = v.array(IpAddrSchema)

export type IpAddrsSchema = v.InferOutput<typeof IpAddrsSchema>

export const DirectoryConnectSettingsDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      VpcId: v.intersect([
        VpcIdSchema,
        v.pipe(v.any(), v.description('The identifier of the VPC that the AD Connector is in.')),
      ]),
      SubnetIds: v.intersect([
        SubnetIdsSchema,
        v.pipe(
          v.any(),
          v.description('A list of subnet identifiers in the VPC that the AD Connector is in.'),
        ),
      ]),
      CustomerUserName: v.intersect([
        UserNameSchema,
        v.pipe(
          v.any(),
          v.description('The user name of the service account in your self-managed directory.'),
        ),
      ]),
      SecurityGroupId: v.intersect([
        SecurityGroupIdSchema,
        v.pipe(
          v.any(),
          v.description('The security group identifier for the AD Connector directory.'),
        ),
      ]),
      AvailabilityZones: v.intersect([
        AvailabilityZonesSchema,
        v.pipe(
          v.any(),
          v.description('A list of the Availability Zones that the directory is in.'),
        ),
      ]),
      ConnectIps: v.intersect([
        IpAddrsSchema,
        v.pipe(v.any(), v.description('The IP addresses of the AD Connector servers.')),
      ]),
    }),
  ),
  v.description('Contains information about an AD Connector directory.'),
)

export type DirectoryConnectSettingsDescriptionSchema = v.InferOutput<
  typeof DirectoryConnectSettingsDescriptionSchema
>

export const ServerSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type ServerSchema = v.InferOutput<typeof ServerSchema>

export const ServersSchema = v.array(ServerSchema)

export type ServersSchema = v.InferOutput<typeof ServersSchema>

export const PortNumberSchema = v.pipe(v.number(), v.integer(), v.minValue(1025), v.maxValue(65535))

export type PortNumberSchema = v.InferOutput<typeof PortNumberSchema>

export const RadiusTimeoutSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20))

export type RadiusTimeoutSchema = v.InferOutput<typeof RadiusTimeoutSchema>

export const RadiusRetriesSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10))

export type RadiusRetriesSchema = v.InferOutput<typeof RadiusRetriesSchema>

export const RadiusSharedSecretSchema = v.pipe(
  v.string(),
  v.regex(/^(\p{LD}|\p{Punct}| )+$/u),
  v.minCodePoints(8),
  v.maxCodePoints(512),
)

export type RadiusSharedSecretSchema = v.InferOutput<typeof RadiusSharedSecretSchema>

export const RadiusAuthenticationProtocolSchema = v.picklist([
  'PAP',
  'CHAP',
  'MS-CHAPv1',
  'MS-CHAPv2',
])

export type RadiusAuthenticationProtocolSchema = v.InferOutput<
  typeof RadiusAuthenticationProtocolSchema
>

export const RadiusDisplayLabelSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type RadiusDisplayLabelSchema = v.InferOutput<typeof RadiusDisplayLabelSchema>

export const UseSameUsernameSchema = v.boolean()

export type UseSameUsernameSchema = v.InferOutput<typeof UseSameUsernameSchema>

export const RadiusSettingsSchema = v.pipe(
  v.partial(
    v.object({
      RadiusServers: v.intersect([
        ServersSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of strings that contains the fully qualified domain name (FQDN) or IP addresses of the RADIUS server endpoints, or the FQDN or IP addresses of your RADIUS server load balancer.',
          ),
        ),
      ]),
      RadiusPort: v.intersect([
        PortNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The port that your RADIUS server is using for communications. Your self-managed network must allow inbound traffic over this port from the Directory Service servers.',
          ),
        ),
      ]),
      RadiusTimeout: v.intersect([
        RadiusTimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time, in seconds, to wait for the RADIUS server to respond.',
          ),
        ),
      ]),
      RadiusRetries: v.intersect([
        RadiusRetriesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of times that communication with the RADIUS server is attempted.',
          ),
        ),
      ]),
      SharedSecret: v.intersect([
        RadiusSharedSecretSchema,
        v.pipe(v.any(), v.description('Required for enabling RADIUS on the directory.')),
      ]),
      AuthenticationProtocol: v.intersect([
        RadiusAuthenticationProtocolSchema,
        v.pipe(v.any(), v.description('The protocol specified for your RADIUS endpoints.')),
      ]),
      DisplayLabel: v.intersect([
        RadiusDisplayLabelSchema,
        v.pipe(v.any(), v.description('Not currently used.')),
      ]),
      UseSameUsername: v.intersect([
        UseSameUsernameSchema,
        v.pipe(v.any(), v.description('Not currently used.')),
      ]),
    }),
  ),
  v.description(
    'Contains information about a Remote Authentication Dial In User Service (RADIUS) server.',
  ),
)

export type RadiusSettingsSchema = v.InferOutput<typeof RadiusSettingsSchema>

export const RadiusStatusSchema = v.picklist(['Creating', 'Completed', 'Failed'])

export type RadiusStatusSchema = v.InferOutput<typeof RadiusStatusSchema>

export const StageReasonSchema = v.string()

export type StageReasonSchema = v.InferOutput<typeof StageReasonSchema>

export const SsoEnabledSchema = v.boolean()

export type SsoEnabledSchema = v.InferOutput<typeof SsoEnabledSchema>

export const DesiredNumberOfDomainControllersSchema = v.pipe(v.number(), v.integer(), v.minValue(2))

export type DesiredNumberOfDomainControllersSchema = v.InferOutput<
  typeof DesiredNumberOfDomainControllersSchema
>

export const OwnerDirectoryDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifier of the Managed Microsoft AD directory in the directory owner account.',
          ),
        ),
      ]),
      AccountId: v.intersect([
        CustomerIdSchema,
        v.pipe(v.any(), v.description('Identifier of the directory owner account.')),
      ]),
      DnsIpAddrs: v.intersect([
        DnsIpAddrsSchema,
        v.pipe(v.any(), v.description('IP address of the directory’s domain controllers.')),
      ]),
      VpcSettings: v.intersect([
        DirectoryVpcSettingsDescriptionSchema,
        v.pipe(v.any(), v.description('Information about the VPC settings for the directory.')),
      ]),
      RadiusSettings: v.intersect([
        RadiusSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <a>RadiusSettings</a> object that contains information about the RADIUS server.',
          ),
        ),
      ]),
      RadiusStatus: v.intersect([
        RadiusStatusSchema,
        v.pipe(v.any(), v.description('Information about the status of the RADIUS server.')),
      ]),
    }),
  ),
  v.description(
    'Describes the directory owner account details that have been shared to the directory consumer account.',
  ),
)

export type OwnerDirectoryDescriptionSchema = v.InferOutput<typeof OwnerDirectoryDescriptionSchema>

export const AdditionalRegionsSchema = v.array(RegionNameSchema)

export type AdditionalRegionsSchema = v.InferOutput<typeof AdditionalRegionsSchema>

export const RegionsInfoSchema = v.pipe(
  v.partial(
    v.object({
      PrimaryRegion: v.intersect([
        RegionNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Region where the Managed Microsoft AD directory was originally created.',
          ),
        ),
      ]),
      AdditionalRegions: v.intersect([
        AdditionalRegionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Lists the Regions where the directory has been replicated, excluding the primary Region.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about the Regions that are configured for multi-Region replication.',
  ),
)

export type RegionsInfoSchema = v.InferOutput<typeof RegionsInfoSchema>

export const OSVersionSchema = v.picklist(['SERVER_2012', 'SERVER_2019'])

export type OSVersionSchema = v.InferOutput<typeof OSVersionSchema>

export const DirectoryDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(v.any(), v.description('The directory identifier.')),
      ]),
      Name: v.intersect([
        DirectoryNameSchema,
        v.pipe(v.any(), v.description('The fully qualified name of the directory.')),
      ]),
      ShortName: v.intersect([
        DirectoryShortNameSchema,
        v.pipe(v.any(), v.description('The short name of the directory.')),
      ]),
      Size: v.intersect([
        DirectorySizeSchema,
        v.pipe(v.any(), v.description('The directory size.')),
      ]),
      Edition: v.intersect([
        DirectoryEditionSchema,
        v.pipe(v.any(), v.description('The edition associated with this directory.')),
      ]),
      Alias: v.intersect([
        AliasNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The alias for the directory. If no alias has been created for the directory, the alias is the directory identifier, such as <code>d-XXXXXXXXXX</code>.',
          ),
        ),
      ]),
      AccessUrl: v.intersect([
        AccessUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The access URL for the directory, such as <code>http://&lt;alias&gt;.awsapps.com</code>. If no alias has been created for the directory, <code>&lt;alias&gt;</code> is the directory identifier, such as <code>d-XXXXXXXXXX</code>.',
          ),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description for the directory.')),
      ]),
      DnsIpAddrs: v.intersect([
        DnsIpAddrsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP addresses of the DNS servers for the directory. For a Simple AD or Microsoft AD directory, these are the IP addresses of the Simple AD or Microsoft AD directory servers. For an AD Connector directory, these are the IP addresses of the DNS servers or domain controllers in your self-managed directory to which the AD Connector is connected.',
          ),
        ),
      ]),
      Stage: v.intersect([
        DirectoryStageSchema,
        v.pipe(v.any(), v.description('The current stage of the directory.')),
      ]),
      ShareStatus: v.intersect([
        ShareStatusSchema,
        v.pipe(
          v.any(),
          v.description('Current directory status of the shared Managed Microsoft AD directory.'),
        ),
      ]),
      ShareMethod: v.intersect([
        ShareMethodSchema,
        v.pipe(
          v.any(),
          v.description(
            'The method used when sharing a directory to determine whether the directory should be shared within your Amazon Web Services organization (<code>ORGANIZATIONS</code>) or with any Amazon Web Services account by sending a shared directory request (<code>HANDSHAKE</code>).',
          ),
        ),
      ]),
      ShareNotes: v.intersect([
        NotesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A directory share request that is sent by the directory owner to the directory consumer. The request includes a typed message to help the directory consumer administrator determine whether to approve or reject the share invitation.',
          ),
        ),
      ]),
      LaunchTime: v.intersect([
        LaunchTimeSchema,
        v.pipe(v.any(), v.description('Specifies when the directory was created.')),
      ]),
      StageLastUpdatedDateTime: v.intersect([
        LastUpdatedDateTimeSchema,
        v.pipe(v.any(), v.description('The date and time that the stage was last updated.')),
      ]),
      Type: v.intersect([
        DirectoryTypeSchema,
        v.pipe(v.any(), v.description('The directory size.')),
      ]),
      VpcSettings: v.intersect([
        DirectoryVpcSettingsDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <a>DirectoryVpcSettingsDescription</a> object that contains additional information about a directory. This member is only present if the directory is a Simple AD or Managed Microsoft AD directory.',
          ),
        ),
      ]),
      ConnectSettings: v.intersect([
        DirectoryConnectSettingsDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <a>DirectoryConnectSettingsDescription</a> object that contains additional information about an AD Connector directory. This member is only present if the directory is an AD Connector directory.',
          ),
        ),
      ]),
      RadiusSettings: v.intersect([
        RadiusSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <a>RadiusSettings</a> object that contains information about the RADIUS server configured for this directory.',
          ),
        ),
      ]),
      RadiusStatus: v.intersect([
        RadiusStatusSchema,
        v.pipe(v.any(), v.description('The status of the RADIUS MFA server connection.')),
      ]),
      StageReason: v.intersect([
        StageReasonSchema,
        v.pipe(v.any(), v.description('Additional information about the directory stage.')),
      ]),
      SsoEnabled: v.intersect([
        SsoEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates if single sign-on is enabled for the directory. For more information, see <a>EnableSso</a> and <a>DisableSso</a>.',
          ),
        ),
      ]),
      DesiredNumberOfDomainControllers: v.intersect([
        DesiredNumberOfDomainControllersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The desired number of domain controllers in the directory if the directory is Microsoft AD.',
          ),
        ),
      ]),
      OwnerDirectoryDescription: v.intersect([
        OwnerDirectoryDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the Managed Microsoft AD directory in the directory owner account.',
          ),
        ),
      ]),
      RegionsInfo: v.intersect([
        RegionsInfoSchema,
        v.pipe(v.any(), v.description('Lists the Regions where the directory has replicated.')),
      ]),
      OsVersion: v.intersect([
        OSVersionSchema,
        v.pipe(v.any(), v.description('The operating system (OS) version of the directory.')),
      ]),
    }),
  ),
  v.description('Contains information about an Directory Service directory.'),
)

export type DirectoryDescriptionSchema = v.InferOutput<typeof DirectoryDescriptionSchema>

export const DirectoryDescriptionsSchema = v.pipe(
  v.array(DirectoryDescriptionSchema),
  v.description('A list of directory descriptions.'),
)

export type DirectoryDescriptionsSchema = v.InferOutput<typeof DirectoryDescriptionsSchema>

export const DescribeDirectoriesResultSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryDescriptions: v.intersect([
        DirectoryDescriptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of <a>DirectoryDescription</a> objects that were retrieved.</p> <p>It is possible that this list contains less than the number of items specified in the <code>Limit</code> member of the request. This occurs if there are less than the requested number of items left to retrieve, or if the limitations of the operation have been exceeded.</p>',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If not null, more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <a>DescribeDirectories</a> to retrieve the next set of items.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the results of the <a>DescribeDirectories</a> operation.'),
)

export type DescribeDirectoriesResultSchema = v.InferOutput<typeof DescribeDirectoriesResultSchema>

export const DirectoryIdsSchema = v.pipe(
  v.array(DirectoryIdSchema),
  v.description('A list of directory identifiers.'),
)

export type DirectoryIdsSchema = v.InferOutput<typeof DirectoryIdsSchema>

export const LimitSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type LimitSchema = v.InferOutput<typeof LimitSchema>

export const DescribeDirectoriesRequestSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryIds: v.intersect([
        DirectoryIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of identifiers of the directories for which to obtain the information. If this member is null, all directories that belong to the current account are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>DescribeDirectoriesResult.NextToken</code> value from a previous call to <a>DescribeDirectories</a>. Pass null if this is the first call.',
          ),
        ),
      ]),
      Limit: v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of items to return. If this value is zero, the maximum number of items is specified by the limitations of the operation.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the inputs for the <a>DescribeDirectories</a> operation.'),
)

export type DescribeDirectoriesRequestSchema = v.InferOutput<
  typeof DescribeDirectoriesRequestSchema
>

export const InvalidNextTokenExceptionSchema = v.any()

export type InvalidNextTokenExceptionSchema = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const DomainControllerIdSchema = v.pipe(v.string(), v.regex(/^dc-[0-9a-f]{10}$/))

export type DomainControllerIdSchema = v.InferOutput<typeof DomainControllerIdSchema>

export const DomainControllerStatusSchema = v.picklist([
  'Creating',
  'Active',
  'Impaired',
  'Restoring',
  'Deleting',
  'Deleted',
  'Failed',
])

export type DomainControllerStatusSchema = v.InferOutput<typeof DomainControllerStatusSchema>

export const DomainControllerStatusReasonSchema = v.string()

export type DomainControllerStatusReasonSchema = v.InferOutput<
  typeof DomainControllerStatusReasonSchema
>

export const DomainControllerSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description('Identifier of the directory where the domain controller resides.'),
        ),
      ]),
      DomainControllerId: v.intersect([
        DomainControllerIdSchema,
        v.pipe(v.any(), v.description('Identifies a specific domain controller in the directory.')),
      ]),
      DnsIpAddr: v.intersect([
        IpAddrSchema,
        v.pipe(v.any(), v.description('The IP address of the domain controller.')),
      ]),
      VpcId: v.intersect([
        VpcIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the VPC that contains the domain controller.'),
        ),
      ]),
      SubnetId: v.intersect([
        SubnetIdSchema,
        v.pipe(
          v.any(),
          v.description('Identifier of the subnet in the VPC that contains the domain controller.'),
        ),
      ]),
      AvailabilityZone: v.intersect([
        AvailabilityZoneSchema,
        v.pipe(
          v.any(),
          v.description('The Availability Zone where the domain controller is located.'),
        ),
      ]),
      Status: v.intersect([
        DomainControllerStatusSchema,
        v.pipe(v.any(), v.description('The status of the domain controller.')),
      ]),
      StatusReason: v.intersect([
        DomainControllerStatusReasonSchema,
        v.pipe(v.any(), v.description('A description of the domain controller state.')),
      ]),
      LaunchTime: v.intersect([
        LaunchTimeSchema,
        v.pipe(v.any(), v.description('Specifies when the domain controller was created.')),
      ]),
      StatusLastUpdatedDateTime: v.intersect([
        LastUpdatedDateTimeSchema,
        v.pipe(v.any(), v.description('The date and time that the status was last updated.')),
      ]),
    }),
  ),
  v.description('Contains information about the domain controllers for a specified directory.'),
)

export type DomainControllerSchema = v.InferOutput<typeof DomainControllerSchema>

export const DomainControllersSchema = v.array(DomainControllerSchema)

export type DomainControllersSchema = v.InferOutput<typeof DomainControllersSchema>

export const DescribeDomainControllersResultSchema = v.partial(
  v.object({
    DomainControllers: v.intersect([
      DomainControllersSchema,
      v.pipe(
        v.any(),
        v.description('List of the <a>DomainController</a> objects that were retrieved.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If not null, more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <a>DescribeDomainControllers</a> retrieve the next set of items.',
        ),
      ),
    ]),
  }),
)

export type DescribeDomainControllersResultSchema = v.InferOutput<
  typeof DescribeDomainControllersResultSchema
>

export const DomainControllerIdsSchema = v.array(DomainControllerIdSchema)

export type DomainControllerIdsSchema = v.InferOutput<typeof DomainControllerIdsSchema>

export const DescribeDomainControllersRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Identifier of the directory for which to retrieve the domain controller information.',
      ),
    ),
  ]),
  DomainControllerIds: v.optional(
    v.intersect([
      DomainControllerIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of identifiers for the domain controllers whose information will be provided.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <i>DescribeDomainControllers.NextToken</i> value from a previous call to <a>DescribeDomainControllers</a>. Pass null if this is the first call. ',
        ),
      ),
    ]),
  ),
  Limit: v.optional(
    v.intersect([
      LimitSchema,
      v.pipe(v.any(), v.description('The maximum number of items to return.')),
    ]),
  ),
})

export type DescribeDomainControllersRequestSchema = v.InferOutput<
  typeof DescribeDomainControllersRequestSchema
>

export const TopicArnSchema = v.string()

export type TopicArnSchema = v.InferOutput<typeof TopicArnSchema>

export const TopicStatusSchema = v.picklist(['Registered', 'Topic not found', 'Failed', 'Deleted'])

export type TopicStatusSchema = v.InferOutput<typeof TopicStatusSchema>

export const EventTopicSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Directory ID of an Directory Service directory that will publish status messages to an Amazon SNS topic.',
          ),
        ),
      ]),
      TopicName: v.intersect([
        TopicNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of an Amazon SNS topic the receives status messages from the directory.',
          ),
        ),
      ]),
      TopicArn: v.intersect([
        TopicArnSchema,
        v.pipe(v.any(), v.description('The Amazon SNS topic ARN (Amazon Resource Name).')),
      ]),
      CreatedDateTime: v.intersect([
        CreatedDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time of when you associated your directory with the Amazon SNS topic.',
          ),
        ),
      ]),
      Status: v.intersect([
        TopicStatusSchema,
        v.pipe(v.any(), v.description('The topic registration status.')),
      ]),
    }),
  ),
  v.description('Information about Amazon SNS topic and Directory Service directory associations.'),
)

export type EventTopicSchema = v.InferOutput<typeof EventTopicSchema>

export const EventTopicsSchema = v.array(EventTopicSchema)

export type EventTopicsSchema = v.InferOutput<typeof EventTopicsSchema>

export const DescribeEventTopicsResultSchema = v.pipe(
  v.partial(
    v.object({
      EventTopics: v.intersect([
        EventTopicsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of Amazon SNS topic names that receive status messages from the specified Directory ID.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The result of a DescribeEventTopic request.'),
)

export type DescribeEventTopicsResultSchema = v.InferOutput<typeof DescribeEventTopicsResultSchema>

export const TopicNamesSchema = v.array(TopicNameSchema)

export type TopicNamesSchema = v.InferOutput<typeof TopicNamesSchema>

export const DescribeEventTopicsRequestSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Directory ID for which to get the list of associated Amazon SNS topics. If this member is null, associations for all Directory IDs are returned.',
          ),
        ),
      ]),
      TopicNames: v.intersect([
        TopicNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of Amazon SNS topic names for which to obtain the information. If this member is null, all associations for the specified Directory ID are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes event topics.'),
)

export type DescribeEventTopicsRequestSchema = v.InferOutput<
  typeof DescribeEventTopicsRequestSchema
>

export const LDAPSStatusSchema = v.picklist(['Enabling', 'Enabled', 'EnableFailed', 'Disabled'])

export type LDAPSStatusSchema = v.InferOutput<typeof LDAPSStatusSchema>

export const LDAPSStatusReasonSchema = v.string()

export type LDAPSStatusReasonSchema = v.InferOutput<typeof LDAPSStatusReasonSchema>

export const LDAPSSettingInfoSchema = v.pipe(
  v.partial(
    v.object({
      LDAPSStatus: v.intersect([
        LDAPSStatusSchema,
        v.pipe(v.any(), v.description('The state of the LDAPS settings.')),
      ]),
      LDAPSStatusReason: v.intersect([
        LDAPSStatusReasonSchema,
        v.pipe(v.any(), v.description('Describes a state change for LDAPS.')),
      ]),
      LastUpdatedDateTime: v.intersect([
        LastUpdatedDateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the LDAPS settings were last updated.'),
        ),
      ]),
    }),
  ),
  v.description('Contains general information about the LDAPS settings.'),
)

export type LDAPSSettingInfoSchema = v.InferOutput<typeof LDAPSSettingInfoSchema>

export const LDAPSSettingsInfoSchema = v.array(LDAPSSettingInfoSchema)

export type LDAPSSettingsInfoSchema = v.InferOutput<typeof LDAPSSettingsInfoSchema>

export const DescribeLDAPSSettingsResultSchema = v.partial(
  v.object({
    LDAPSSettingsInfo: v.intersect([
      LDAPSSettingsInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about LDAP security for the specified directory, including status of enablement, state last updated date time, and the reason for the state.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The next token used to retrieve the LDAPS settings if the number of setting types exceeds page limit and there is another page.',
        ),
      ),
    ]),
  }),
)

export type DescribeLDAPSSettingsResultSchema = v.InferOutput<
  typeof DescribeLDAPSSettingsResultSchema
>

export const LDAPSTypeSchema = v.literal('Client')

export type LDAPSTypeSchema = v.InferOutput<typeof LDAPSTypeSchema>

export const DescribeLDAPSSettingsRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(v.any(), v.description('The identifier of the directory.')),
  ]),
  Type: v.optional(
    v.intersect([
      LDAPSTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of LDAP security to enable. Currently only the value <code>Client</code> is supported.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The type of next token used for pagination.')),
    ]),
  ),
  Limit: v.optional(
    v.intersect([
      PageLimitSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the number of items that should be displayed on one page.'),
      ),
    ]),
  ),
})

export type DescribeLDAPSSettingsRequestSchema = v.InferOutput<
  typeof DescribeLDAPSSettingsRequestSchema
>

export const RegionTypeSchema = v.picklist(['Primary', 'Additional'])

export type RegionTypeSchema = v.InferOutput<typeof RegionTypeSchema>

export const StateLastUpdatedDateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type StateLastUpdatedDateTimeSchema = v.InferOutput<typeof StateLastUpdatedDateTimeSchema>

export const RegionDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(v.any(), v.description('The identifier of the directory.')),
      ]),
      RegionName: v.intersect([
        RegionNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Region. For example, <code>us-east-1</code>.'),
        ),
      ]),
      RegionType: v.intersect([
        RegionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the Region is the primary Region or an additional Region.',
          ),
        ),
      ]),
      Status: v.intersect([
        DirectoryStageSchema,
        v.pipe(
          v.any(),
          v.description('The status of the replication process for the specified Region.'),
        ),
      ]),
      VpcSettings: DirectoryVpcSettingsSchema,
      DesiredNumberOfDomainControllers: v.intersect([
        DesiredNumberOfDomainControllersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The desired number of domain controllers in the specified Region for the specified directory.',
          ),
        ),
      ]),
      LaunchTime: v.intersect([
        LaunchTimeSchema,
        v.pipe(v.any(), v.description('Specifies when the Region replication began.')),
      ]),
      StatusLastUpdatedDateTime: v.intersect([
        StateLastUpdatedDateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that the Region status was last updated.'),
        ),
      ]),
      LastUpdatedDateTime: v.intersect([
        LastUpdatedDateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that the Region description was last updated.'),
        ),
      ]),
    }),
  ),
  v.description('The replicated Region information for a directory.'),
)

export type RegionDescriptionSchema = v.InferOutput<typeof RegionDescriptionSchema>

export const RegionsDescriptionSchema = v.array(RegionDescriptionSchema)

export type RegionsDescriptionSchema = v.InferOutput<typeof RegionsDescriptionSchema>

export const DescribeRegionsResultSchema = v.partial(
  v.object({
    RegionsDescription: v.intersect([
      RegionsDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'List of Region information related to the directory for each replicated Region.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If not null, more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <a>DescribeRegions</a> to retrieve the next set of items.',
        ),
      ),
    ]),
  }),
)

export type DescribeRegionsResultSchema = v.InferOutput<typeof DescribeRegionsResultSchema>

export const DescribeRegionsRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(v.any(), v.description('The identifier of the directory.')),
  ]),
  RegionName: v.optional(
    v.intersect([
      RegionNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the Region. For example, <code>us-east-1</code>.'),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>DescribeRegionsResult.NextToken</code> value from a previous call to <a>DescribeRegions</a>. Pass null if this is the first call.',
        ),
      ),
    ]),
  ),
})

export type DescribeRegionsRequestSchema = v.InferOutput<typeof DescribeRegionsRequestSchema>

export const DirectoryConfigurationSettingTypeSchema = v.string()

export type DirectoryConfigurationSettingTypeSchema = v.InferOutput<
  typeof DirectoryConfigurationSettingTypeSchema
>

export const DirectoryConfigurationSettingNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9-\/. _]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type DirectoryConfigurationSettingNameSchema = v.InferOutput<
  typeof DirectoryConfigurationSettingNameSchema
>

export const DirectoryConfigurationSettingAllowedValuesSchema = v.string()

export type DirectoryConfigurationSettingAllowedValuesSchema = v.InferOutput<
  typeof DirectoryConfigurationSettingAllowedValuesSchema
>

export const DirectoryConfigurationSettingValueSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type DirectoryConfigurationSettingValueSchema = v.InferOutput<
  typeof DirectoryConfigurationSettingValueSchema
>

export const DirectoryConfigurationStatusSchema = v.picklist([
  'Requested',
  'Updating',
  'Updated',
  'Failed',
  'Default',
])

export type DirectoryConfigurationStatusSchema = v.InferOutput<
  typeof DirectoryConfigurationStatusSchema
>

export const DirectoryConfigurationSettingRequestDetailedStatusSchema = v.record(
  v.string(),
  DirectoryConfigurationStatusSchema,
)

export type DirectoryConfigurationSettingRequestDetailedStatusSchema = v.InferOutput<
  typeof DirectoryConfigurationSettingRequestDetailedStatusSchema
>

export const DirectoryConfigurationSettingRequestStatusMessageSchema = v.string()

export type DirectoryConfigurationSettingRequestStatusMessageSchema = v.InferOutput<
  typeof DirectoryConfigurationSettingRequestStatusMessageSchema
>

export const DirectoryConfigurationSettingLastUpdatedDateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DirectoryConfigurationSettingLastUpdatedDateTimeSchema = v.InferOutput<
  typeof DirectoryConfigurationSettingLastUpdatedDateTimeSchema
>

export const DirectoryConfigurationSettingLastRequestedDateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DirectoryConfigurationSettingLastRequestedDateTimeSchema = v.InferOutput<
  typeof DirectoryConfigurationSettingLastRequestedDateTimeSchema
>

export const SettingEntrySchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        DirectoryConfigurationSettingTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of directory setting. For example, <code>Protocol</code> or <code>Cipher</code>.',
          ),
        ),
      ]),
      Name: v.intersect([
        DirectoryConfigurationSettingNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the directory setting. For example:</p> <p> <code>TLS_1_0</code> </p>',
          ),
        ),
      ]),
      AllowedValues: v.intersect([
        DirectoryConfigurationSettingAllowedValuesSchema,
        v.pipe(v.any(), v.description('The valid range of values for the directory setting.')),
      ]),
      AppliedValue: v.intersect([
        DirectoryConfigurationSettingValueSchema,
        v.pipe(
          v.any(),
          v.description('The value of the directory setting that is applied to the directory.'),
        ),
      ]),
      RequestedValue: v.intersect([
        DirectoryConfigurationSettingValueSchema,
        v.pipe(
          v.any(),
          v.description('The value that was last requested for the directory setting.'),
        ),
      ]),
      RequestStatus: v.intersect([
        DirectoryConfigurationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The overall status of the request to update the directory setting request. If the directory setting is deployed in more than one region, and the request fails in any region, the overall status is <code>Failed</code>.',
          ),
        ),
      ]),
      RequestDetailedStatus: v.intersect([
        DirectoryConfigurationSettingRequestDetailedStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Details about the status of the request to update the directory setting. If the directory setting is deployed in more than one region, status is returned for the request in each region where the setting is deployed.',
          ),
        ),
      ]),
      RequestStatusMessage: v.intersect([
        DirectoryConfigurationSettingRequestStatusMessageSchema,
        v.pipe(v.any(), v.description('The last status message for the directory status request.')),
      ]),
      LastUpdatedDateTime: v.intersect([
        DirectoryConfigurationSettingLastUpdatedDateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the directory setting was last updated.'),
        ),
      ]),
      LastRequestedDateTime: v.intersect([
        DirectoryConfigurationSettingLastRequestedDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the request to update a directory setting was last submitted.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the specified configurable setting for a directory.'),
)

export type SettingEntrySchema = v.InferOutput<typeof SettingEntrySchema>

export const SettingEntriesSchema = v.array(SettingEntrySchema)

export type SettingEntriesSchema = v.InferOutput<typeof SettingEntriesSchema>

export const DescribeSettingsResultSchema = v.partial(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(v.any(), v.description('The identifier of the directory.')),
    ]),
    SettingEntries: v.intersect([
      SettingEntriesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The list of <a>SettingEntry</a> objects that were retrieved.</p> <p>It is possible that this list contains less than the number of items specified in the <code>Limit</code> member of the request. This occurs if there are less than the requested number of items left to retrieve, or if the limitations of the operation have been exceeded.</p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If not null, token that indicates that more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <code>DescribeSettings</code> to retrieve the next set of items. ',
        ),
      ),
    ]),
  }),
)

export type DescribeSettingsResultSchema = v.InferOutput<typeof DescribeSettingsResultSchema>

export const DescribeSettingsRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier of the directory for which to retrieve information.'),
    ),
  ]),
  Status: v.optional(
    v.intersect([
      DirectoryConfigurationStatusSchema,
      v.pipe(
        v.any(),
        v.description('The status of the directory settings for which to retrieve information.'),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>DescribeSettingsResult.NextToken</code> value from a previous call to <a>DescribeSettings</a>. Pass null if this is the first call.',
        ),
      ),
    ]),
  ),
})

export type DescribeSettingsRequestSchema = v.InferOutput<typeof DescribeSettingsRequestSchema>

export const SharedDirectoriesSchema = v.array(SharedDirectorySchema)

export type SharedDirectoriesSchema = v.InferOutput<typeof SharedDirectoriesSchema>

export const DescribeSharedDirectoriesResultSchema = v.partial(
  v.object({
    SharedDirectories: v.intersect([
      SharedDirectoriesSchema,
      v.pipe(v.any(), v.description('A list of all shared directories in your account.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If not null, token that indicates that more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <a>DescribeSharedDirectories</a> to retrieve the next set of items.',
        ),
      ),
    ]),
  }),
)

export type DescribeSharedDirectoriesResultSchema = v.InferOutput<
  typeof DescribeSharedDirectoriesResultSchema
>

export const DescribeSharedDirectoriesRequestSchema = v.object({
  OwnerDirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description('Returns the identifier of the directory in the directory owner account. '),
    ),
  ]),
  SharedDirectoryIds: v.optional(
    v.intersect([
      DirectoryIdsSchema,
      v.pipe(
        v.any(),
        v.description('A list of identifiers of all shared directories in your account. '),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>DescribeSharedDirectoriesResult.NextToken</code> value from a previous call to <a>DescribeSharedDirectories</a>. Pass null if this is the first call. ',
        ),
      ),
    ]),
  ),
  Limit: v.optional(
    v.intersect([
      LimitSchema,
      v.pipe(
        v.any(),
        v.description('The number of shared directories to return in the response object.'),
      ),
    ]),
  ),
})

export type DescribeSharedDirectoriesRequestSchema = v.InferOutput<
  typeof DescribeSharedDirectoriesRequestSchema
>

export const SnapshotTypeSchema = v.picklist(['Auto', 'Manual'])

export type SnapshotTypeSchema = v.InferOutput<typeof SnapshotTypeSchema>

export const SnapshotStatusSchema = v.picklist(['Creating', 'Completed', 'Failed'])

export type SnapshotStatusSchema = v.InferOutput<typeof SnapshotStatusSchema>

export const StartTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type StartTimeSchema = v.InferOutput<typeof StartTimeSchema>

export const SnapshotSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(v.any(), v.description('The directory identifier.')),
      ]),
      SnapshotId: v.intersect([
        SnapshotIdSchema,
        v.pipe(v.any(), v.description('The snapshot identifier.')),
      ]),
      Type: v.intersect([SnapshotTypeSchema, v.pipe(v.any(), v.description('The snapshot type.'))]),
      Name: v.intersect([
        SnapshotNameSchema,
        v.pipe(v.any(), v.description('The descriptive name of the snapshot.')),
      ]),
      Status: v.intersect([
        SnapshotStatusSchema,
        v.pipe(v.any(), v.description('The snapshot status.')),
      ]),
      StartTime: v.intersect([
        StartTimeSchema,
        v.pipe(v.any(), v.description('The date and time that the snapshot was taken.')),
      ]),
    }),
  ),
  v.description('Describes a directory snapshot.'),
)

export type SnapshotSchema = v.InferOutput<typeof SnapshotSchema>

export const SnapshotsSchema = v.pipe(
  v.array(SnapshotSchema),
  v.description('A list of descriptions of directory snapshots.'),
)

export type SnapshotsSchema = v.InferOutput<typeof SnapshotsSchema>

export const DescribeSnapshotsResultSchema = v.pipe(
  v.partial(
    v.object({
      Snapshots: v.intersect([
        SnapshotsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of <a>Snapshot</a> objects that were retrieved.</p> <p>It is possible that this list contains less than the number of items specified in the <i>Limit</i> member of the request. This occurs if there are less than the requested number of items left to retrieve, or if the limitations of the operation have been exceeded.</p>',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If not null, more results are available. Pass this value in the <i>NextToken</i> member of a subsequent call to <a>DescribeSnapshots</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the results of the <a>DescribeSnapshots</a> operation.'),
)

export type DescribeSnapshotsResultSchema = v.InferOutput<typeof DescribeSnapshotsResultSchema>

export const SnapshotIdsSchema = v.pipe(
  v.array(SnapshotIdSchema),
  v.description('A list of directory snapshot identifiers.'),
)

export type SnapshotIdsSchema = v.InferOutput<typeof SnapshotIdsSchema>

export const DescribeSnapshotsRequestSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the directory for which to retrieve snapshot information.',
          ),
        ),
      ]),
      SnapshotIds: v.intersect([
        SnapshotIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of identifiers of the snapshots to obtain the information for. If this member is null or empty, all snapshots are returned using the <i>Limit</i> and <i>NextToken</i> members.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <i>DescribeSnapshotsResult.NextToken</i> value from a previous call to <a>DescribeSnapshots</a>. Pass null if this is the first call.',
          ),
        ),
      ]),
      Limit: v.intersect([
        LimitSchema,
        v.pipe(v.any(), v.description('The maximum number of objects to return.')),
      ]),
    }),
  ),
  v.description('Contains the inputs for the <a>DescribeSnapshots</a> operation.'),
)

export type DescribeSnapshotsRequestSchema = v.InferOutput<typeof DescribeSnapshotsRequestSchema>

export const TrustStateSchema = v.picklist([
  'Creating',
  'Created',
  'Verifying',
  'VerifyFailed',
  'Verified',
  'Updating',
  'UpdateFailed',
  'Updated',
  'Deleting',
  'Deleted',
  'Failed',
])

export type TrustStateSchema = v.InferOutput<typeof TrustStateSchema>

export const TrustStateReasonSchema = v.string()

export type TrustStateReasonSchema = v.InferOutput<typeof TrustStateReasonSchema>

export const TrustSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Directory ID of the Amazon Web Services directory involved in the trust relationship.',
          ),
        ),
      ]),
      TrustId: v.intersect([
        TrustIdSchema,
        v.pipe(v.any(), v.description('The unique ID of the trust relationship.')),
      ]),
      RemoteDomainName: v.intersect([
        RemoteDomainNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Fully Qualified Domain Name (FQDN) of the external domain involved in the trust relationship.',
          ),
        ),
      ]),
      TrustType: v.intersect([
        TrustTypeSchema,
        v.pipe(
          v.any(),
          v.description('The trust relationship type. <code>Forest</code> is the default.'),
        ),
      ]),
      TrustDirection: v.intersect([
        TrustDirectionSchema,
        v.pipe(v.any(), v.description('The trust relationship direction.')),
      ]),
      TrustState: v.intersect([
        TrustStateSchema,
        v.pipe(v.any(), v.description('The trust relationship state.')),
      ]),
      CreatedDateTime: v.intersect([
        CreatedDateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that the trust relationship was created.'),
        ),
      ]),
      LastUpdatedDateTime: v.intersect([
        LastUpdatedDateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that the trust relationship was last updated.'),
        ),
      ]),
      StateLastUpdatedDateTime: v.intersect([
        StateLastUpdatedDateTimeSchema,
        v.pipe(v.any(), v.description('The date and time that the TrustState was last updated.')),
      ]),
      TrustStateReason: v.intersect([
        TrustStateReasonSchema,
        v.pipe(v.any(), v.description('The reason for the TrustState.')),
      ]),
      SelectiveAuth: v.intersect([
        SelectiveAuthSchema,
        v.pipe(v.any(), v.description('Current state of selective authentication for the trust.')),
      ]),
    }),
  ),
  v.description(
    'Describes a trust relationship between an Managed Microsoft AD directory and an external domain.',
  ),
)

export type TrustSchema = v.InferOutput<typeof TrustSchema>

export const TrustsSchema = v.array(TrustSchema)

export type TrustsSchema = v.InferOutput<typeof TrustsSchema>

export const DescribeTrustsResultSchema = v.pipe(
  v.partial(
    v.object({
      Trusts: v.intersect([
        TrustsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of Trust objects that were retrieved.</p> <p>It is possible that this list contains less than the number of items specified in the <i>Limit</i> member of the request. This occurs if there are less than the requested number of items left to retrieve, or if the limitations of the operation have been exceeded.</p>',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If not null, more results are available. Pass this value for the <i>NextToken</i> parameter in a subsequent call to <a>DescribeTrusts</a> to retrieve the next set of items.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The result of a DescribeTrust request.'),
)

export type DescribeTrustsResultSchema = v.InferOutput<typeof DescribeTrustsResultSchema>

export const TrustIdsSchema = v.array(TrustIdSchema)

export type TrustIdsSchema = v.InferOutput<typeof TrustIdsSchema>

export const DescribeTrustsRequestSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Directory ID of the Amazon Web Services directory that is a part of the requested trust relationship.',
          ),
        ),
      ]),
      TrustIds: v.intersect([
        TrustIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of identifiers of the trust relationships for which to obtain the information. If this member is null, all trust relationships that belong to the current account are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <i>DescribeTrustsResult.NextToken</i> value from a previous call to <a>DescribeTrusts</a>. Pass null if this is the first call.',
          ),
        ),
      ]),
      Limit: v.intersect([
        LimitSchema,
        v.pipe(v.any(), v.description('The maximum number of objects to return.')),
      ]),
    }),
  ),
  v.description(
    'Describes the trust relationships for a particular Managed Microsoft AD directory. If no input parameters are provided, such as directory ID or trust ID, this request describes all the trust relationships.',
  ),
)

export type DescribeTrustsRequestSchema = v.InferOutput<typeof DescribeTrustsRequestSchema>

export const UpdateStatusSchema = v.picklist(['Updated', 'Updating', 'UpdateFailed'])

export type UpdateStatusSchema = v.InferOutput<typeof UpdateStatusSchema>

export const UpdateStatusReasonSchema = v.string()

export type UpdateStatusReasonSchema = v.InferOutput<typeof UpdateStatusReasonSchema>

export const InitiatedBySchema = v.string()

export type InitiatedBySchema = v.InferOutput<typeof InitiatedBySchema>

export const OSUpdateSettingsSchema = v.pipe(
  v.partial(
    v.object({
      OSVersion: v.intersect([
        OSVersionSchema,
        v.pipe(v.any(), v.description(' OS version that the directory needs to be updated to. ')),
      ]),
    }),
  ),
  v.description(' OS version that the directory needs to be updated to. '),
)

export type OSUpdateSettingsSchema = v.InferOutput<typeof OSUpdateSettingsSchema>

export const UpdateValueSchema = v.pipe(
  v.partial(
    v.object({
      OSUpdateSettings: v.intersect([
        OSUpdateSettingsSchema,
        v.pipe(v.any(), v.description(' The OS update related settings. ')),
      ]),
    }),
  ),
  v.description(' The value for a given type of <code>UpdateSettings</code>. '),
)

export type UpdateValueSchema = v.InferOutput<typeof UpdateValueSchema>

export const StartDateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type StartDateTimeSchema = v.InferOutput<typeof StartDateTimeSchema>

export const UpdateInfoEntrySchema = v.pipe(
  v.partial(
    v.object({
      Region: v.intersect([
        RegionNameSchema,
        v.pipe(v.any(), v.description(' The name of the Region. ')),
      ]),
      Status: v.intersect([
        UpdateStatusSchema,
        v.pipe(v.any(), v.description(' The status of the update performed on the directory. ')),
      ]),
      StatusReason: v.intersect([
        UpdateStatusReasonSchema,
        v.pipe(
          v.any(),
          v.description(' The reason for the current status of the update type activity. '),
        ),
      ]),
      InitiatedBy: v.intersect([
        InitiatedBySchema,
        v.pipe(
          v.any(),
          v.description(
            ' This specifies if the update was initiated by the customer or by the service team. ',
          ),
        ),
      ]),
      NewValue: v.intersect([
        UpdateValueSchema,
        v.pipe(v.any(), v.description(' The new value of the target setting. ')),
      ]),
      PreviousValue: v.intersect([
        UpdateValueSchema,
        v.pipe(v.any(), v.description(' The old value of the target setting. ')),
      ]),
      StartTime: v.intersect([
        StartDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The start time of the <code>UpdateDirectorySetup</code> for the particular type. ',
          ),
        ),
      ]),
      LastUpdatedDateTime: v.intersect([
        LastUpdatedDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(' The last updated date and time of a particular directory setting. '),
        ),
      ]),
    }),
  ),
  v.description(' An entry of update information related to a requested update type. '),
)

export type UpdateInfoEntrySchema = v.InferOutput<typeof UpdateInfoEntrySchema>

export const UpdateActivitiesSchema = v.array(UpdateInfoEntrySchema)

export type UpdateActivitiesSchema = v.InferOutput<typeof UpdateActivitiesSchema>

export const DescribeUpdateDirectoryResultSchema = v.partial(
  v.object({
    UpdateActivities: v.intersect([
      UpdateActivitiesSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The list of update activities on a directory for the requested update type. ',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' If not null, more results are available. Pass this value for the <code>NextToken</code> parameter. ',
        ),
      ),
    ]),
  }),
)

export type DescribeUpdateDirectoryResultSchema = v.InferOutput<
  typeof DescribeUpdateDirectoryResultSchema
>

export const UpdateTypeSchema = v.literal('OS')

export type UpdateTypeSchema = v.InferOutput<typeof UpdateTypeSchema>

export const DescribeUpdateDirectoryRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(v.any(), v.description(' The unique identifier of the directory. ')),
  ]),
  UpdateType: v.intersect([
    UpdateTypeSchema,
    v.pipe(v.any(), v.description(' The type of updates you want to describe for the directory. ')),
  ]),
  RegionName: v.optional(
    v.intersect([RegionNameSchema, v.pipe(v.any(), v.description(' The name of the Region. '))]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The <code>DescribeUpdateDirectoryResult</code>. NextToken value from a previous call to <a>DescribeUpdateDirectory</a>. Pass null if this is the first call. ',
        ),
      ),
    ]),
  ),
})

export type DescribeUpdateDirectoryRequestSchema = v.InferOutput<
  typeof DescribeUpdateDirectoryRequestSchema
>

export const DisableClientAuthenticationResultSchema = v.partial(v.object({}))

export type DisableClientAuthenticationResultSchema = v.InferOutput<
  typeof DisableClientAuthenticationResultSchema
>

export const DisableClientAuthenticationRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(v.any(), v.description('The identifier of the directory ')),
  ]),
  Type: v.intersect([
    ClientAuthenticationTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of client authentication to disable. Currently, only the parameter, <code>SmartCard</code> is supported.',
      ),
    ),
  ]),
})

export type DisableClientAuthenticationRequestSchema = v.InferOutput<
  typeof DisableClientAuthenticationRequestSchema
>

export const InvalidClientAuthStatusExceptionSchema = v.any()

export type InvalidClientAuthStatusExceptionSchema = v.InferOutput<
  typeof InvalidClientAuthStatusExceptionSchema
>

export const DisableLDAPSResultSchema = v.partial(v.object({}))

export type DisableLDAPSResultSchema = v.InferOutput<typeof DisableLDAPSResultSchema>

export const DisableLDAPSRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(v.any(), v.description('The identifier of the directory.')),
  ]),
  Type: v.intersect([
    LDAPSTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of LDAP security to enable. Currently only the value <code>Client</code> is supported.',
      ),
    ),
  ]),
})

export type DisableLDAPSRequestSchema = v.InferOutput<typeof DisableLDAPSRequestSchema>

export const InvalidLDAPSStatusExceptionSchema = v.any()

export type InvalidLDAPSStatusExceptionSchema = v.InferOutput<
  typeof InvalidLDAPSStatusExceptionSchema
>

export const DisableRadiusResultSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the results of the <a>DisableRadius</a> operation.'),
)

export type DisableRadiusResultSchema = v.InferOutput<typeof DisableRadiusResultSchema>

export const DisableRadiusRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(v.any(), v.description('The identifier of the directory for which to disable MFA.')),
    ]),
  }),
  v.description('Contains the inputs for the <a>DisableRadius</a> operation.'),
)

export type DisableRadiusRequestSchema = v.InferOutput<typeof DisableRadiusRequestSchema>

export const DisableSsoResultSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the results of the <a>DisableSso</a> operation.'),
)

export type DisableSsoResultSchema = v.InferOutput<typeof DisableSsoResultSchema>

export const DisableSsoRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the directory for which to disable single-sign on.'),
      ),
    ]),
    UserName: v.optional(
      v.intersect([
        UserNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The username of an alternate account to use to disable single-sign on. This is only used for AD Connector directories. This account must have privileges to remove a service principal name.</p> <p>If the AD Connector service account does not have privileges to remove a service principal name, you can specify an alternate account with the <i>UserName</i> and <i>Password</i> parameters. These credentials are only used to disable single sign-on and are not stored by the service. The AD Connector service account is not changed.</p>',
          ),
        ),
      ]),
    ),
    Password: v.optional(
      v.intersect([
        ConnectPasswordSchema,
        v.pipe(
          v.any(),
          v.description(
            'The password of an alternate account to use to disable single-sign on. This is only used for AD Connector directories. For more information, see the <i>UserName</i> parameter.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the inputs for the <a>DisableSso</a> operation.'),
)

export type DisableSsoRequestSchema = v.InferOutput<typeof DisableSsoRequestSchema>

export const EnableClientAuthenticationResultSchema = v.partial(v.object({}))

export type EnableClientAuthenticationResultSchema = v.InferOutput<
  typeof EnableClientAuthenticationResultSchema
>

export const EnableClientAuthenticationRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(v.any(), v.description('The identifier of the specified directory. ')),
  ]),
  Type: v.intersect([
    ClientAuthenticationTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of client authentication to enable. Currently only the value <code>SmartCard</code> is supported. Smart card authentication in AD Connector requires that you enable Kerberos Constrained Delegation for the Service User to the LDAP service in your self-managed AD. ',
      ),
    ),
  ]),
})

export type EnableClientAuthenticationRequestSchema = v.InferOutput<
  typeof EnableClientAuthenticationRequestSchema
>

export const NoAvailableCertificateExceptionSchema = v.any()

export type NoAvailableCertificateExceptionSchema = v.InferOutput<
  typeof NoAvailableCertificateExceptionSchema
>

export const EnableLDAPSResultSchema = v.partial(v.object({}))

export type EnableLDAPSResultSchema = v.InferOutput<typeof EnableLDAPSResultSchema>

export const EnableLDAPSRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(v.any(), v.description('The identifier of the directory.')),
  ]),
  Type: v.intersect([
    LDAPSTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of LDAP security to enable. Currently only the value <code>Client</code> is supported.',
      ),
    ),
  ]),
})

export type EnableLDAPSRequestSchema = v.InferOutput<typeof EnableLDAPSRequestSchema>

export const EnableRadiusResultSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the results of the <a>EnableRadius</a> operation.'),
)

export type EnableRadiusResultSchema = v.InferOutput<typeof EnableRadiusResultSchema>

export const EnableRadiusRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(v.any(), v.description('The identifier of the directory for which to enable MFA.')),
    ]),
    RadiusSettings: v.intersect([
      RadiusSettingsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <a>RadiusSettings</a> object that contains information about the RADIUS server.',
        ),
      ),
    ]),
  }),
  v.description('Contains the inputs for the <a>EnableRadius</a> operation.'),
)

export type EnableRadiusRequestSchema = v.InferOutput<typeof EnableRadiusRequestSchema>

export const EnableSsoResultSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the results of the <a>EnableSso</a> operation.'),
)

export type EnableSsoResultSchema = v.InferOutput<typeof EnableSsoResultSchema>

export const EnableSsoRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the directory for which to enable single-sign on.'),
      ),
    ]),
    UserName: v.optional(
      v.intersect([
        UserNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The username of an alternate account to use to enable single-sign on. This is only used for AD Connector directories. This account must have privileges to add a service principal name.</p> <p>If the AD Connector service account does not have privileges to add a service principal name, you can specify an alternate account with the <i>UserName</i> and <i>Password</i> parameters. These credentials are only used to enable single sign-on and are not stored by the service. The AD Connector service account is not changed.</p>',
          ),
        ),
      ]),
    ),
    Password: v.optional(
      v.intersect([
        ConnectPasswordSchema,
        v.pipe(
          v.any(),
          v.description(
            'The password of an alternate account to use to enable single-sign on. This is only used for AD Connector directories. For more information, see the <i>UserName</i> parameter.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the inputs for the <a>EnableSso</a> operation.'),
)

export type EnableSsoRequestSchema = v.InferOutput<typeof EnableSsoRequestSchema>

export const CloudOnlyDirectoriesLimitReachedSchema = v.boolean()

export type CloudOnlyDirectoriesLimitReachedSchema = v.InferOutput<
  typeof CloudOnlyDirectoriesLimitReachedSchema
>

export const ConnectedDirectoriesLimitReachedSchema = v.boolean()

export type ConnectedDirectoriesLimitReachedSchema = v.InferOutput<
  typeof ConnectedDirectoriesLimitReachedSchema
>

export const DirectoryLimitsSchema = v.pipe(
  v.partial(
    v.object({
      CloudOnlyDirectoriesLimit: v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of cloud directories allowed in the Region.'),
        ),
      ]),
      CloudOnlyDirectoriesCurrentCount: v.intersect([
        LimitSchema,
        v.pipe(v.any(), v.description('The current number of cloud directories in the Region.')),
      ]),
      CloudOnlyDirectoriesLimitReached: v.intersect([
        CloudOnlyDirectoriesLimitReachedSchema,
        v.pipe(v.any(), v.description('Indicates if the cloud directory limit has been reached.')),
      ]),
      CloudOnlyMicrosoftADLimit: v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of Managed Microsoft AD directories allowed in the region.',
          ),
        ),
      ]),
      CloudOnlyMicrosoftADCurrentCount: v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description('The current number of Managed Microsoft AD directories in the region.'),
        ),
      ]),
      CloudOnlyMicrosoftADLimitReached: v.intersect([
        CloudOnlyDirectoriesLimitReachedSchema,
        v.pipe(
          v.any(),
          v.description('Indicates if the Managed Microsoft AD directory limit has been reached.'),
        ),
      ]),
      ConnectedDirectoriesLimit: v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of connected directories allowed in the Region.'),
        ),
      ]),
      ConnectedDirectoriesCurrentCount: v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description('The current number of connected directories in the Region.'),
        ),
      ]),
      ConnectedDirectoriesLimitReached: v.intersect([
        ConnectedDirectoriesLimitReachedSchema,
        v.pipe(
          v.any(),
          v.description('Indicates if the connected directory limit has been reached.'),
        ),
      ]),
    }),
  ),
  v.description('Contains directory limit information for a Region.'),
)

export type DirectoryLimitsSchema = v.InferOutput<typeof DirectoryLimitsSchema>

export const GetDirectoryLimitsResultSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryLimits: v.intersect([
        DirectoryLimitsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <a>DirectoryLimits</a> object that contains the directory limits for the current Region.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the results of the <a>GetDirectoryLimits</a> operation.'),
)

export type GetDirectoryLimitsResultSchema = v.InferOutput<typeof GetDirectoryLimitsResultSchema>

export const GetDirectoryLimitsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the inputs for the <a>GetDirectoryLimits</a> operation.'),
)

export type GetDirectoryLimitsRequestSchema = v.InferOutput<typeof GetDirectoryLimitsRequestSchema>

export const ManualSnapshotsLimitReachedSchema = v.boolean()

export type ManualSnapshotsLimitReachedSchema = v.InferOutput<
  typeof ManualSnapshotsLimitReachedSchema
>

export const SnapshotLimitsSchema = v.pipe(
  v.partial(
    v.object({
      ManualSnapshotsLimit: v.intersect([
        LimitSchema,
        v.pipe(v.any(), v.description('The maximum number of manual snapshots allowed.')),
      ]),
      ManualSnapshotsCurrentCount: v.intersect([
        LimitSchema,
        v.pipe(v.any(), v.description('The current number of manual snapshots of the directory.')),
      ]),
      ManualSnapshotsLimitReached: v.intersect([
        ManualSnapshotsLimitReachedSchema,
        v.pipe(v.any(), v.description('Indicates if the manual snapshot limit has been reached.')),
      ]),
    }),
  ),
  v.description('Contains manual snapshot limit information for a directory.'),
)

export type SnapshotLimitsSchema = v.InferOutput<typeof SnapshotLimitsSchema>

export const GetSnapshotLimitsResultSchema = v.pipe(
  v.partial(
    v.object({
      SnapshotLimits: v.intersect([
        SnapshotLimitsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <a>SnapshotLimits</a> object that contains the manual snapshot limits for the specified directory.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the results of the <a>GetSnapshotLimits</a> operation.'),
)

export type GetSnapshotLimitsResultSchema = v.InferOutput<typeof GetSnapshotLimitsResultSchema>

export const GetSnapshotLimitsRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description('Contains the identifier of the directory to obtain the limits for.'),
      ),
    ]),
  }),
  v.description('Contains the inputs for the <a>GetSnapshotLimits</a> operation.'),
)

export type GetSnapshotLimitsRequestSchema = v.InferOutput<typeof GetSnapshotLimitsRequestSchema>

export const CertificateInfoSchema = v.pipe(
  v.partial(
    v.object({
      CertificateId: v.intersect([
        CertificateIdSchema,
        v.pipe(v.any(), v.description('The identifier of the certificate.')),
      ]),
      CommonName: v.intersect([
        CertificateCNSchema,
        v.pipe(v.any(), v.description('The common name for the certificate.')),
      ]),
      State: v.intersect([
        CertificateStateSchema,
        v.pipe(v.any(), v.description('The state of the certificate.')),
      ]),
      ExpiryDateTime: v.intersect([
        CertificateExpiryDateTimeSchema,
        v.pipe(v.any(), v.description('The date and time when the certificate will expire.')),
      ]),
      Type: v.intersect([
        CertificateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The function that the registered certificate performs. Valid values include <code>ClientLDAPS</code> or <code>ClientCertAuth</code>. The default value is <code>ClientLDAPS</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains general information about a certificate.'),
)

export type CertificateInfoSchema = v.InferOutput<typeof CertificateInfoSchema>

export const CertificatesInfoSchema = v.array(CertificateInfoSchema)

export type CertificatesInfoSchema = v.InferOutput<typeof CertificatesInfoSchema>

export const ListCertificatesResultSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether another page of certificates is available when the number of available certificates exceeds the page limit.',
        ),
      ),
    ]),
    CertificatesInfo: v.intersect([
      CertificatesInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of certificates with basic details including certificate ID, certificate common name, certificate state.',
        ),
      ),
    ]),
  }),
)

export type ListCertificatesResultSchema = v.InferOutput<typeof ListCertificatesResultSchema>

export const ListCertificatesRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(v.any(), v.description('The identifier of the directory.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token for requesting another page of certificates if the <code>NextToken</code> response element indicates that more certificates are available. Use the value of the returned <code>NextToken</code> element in your request until the token comes back as <code>null</code>. Pass <code>null</code> if this is the first call.',
        ),
      ),
    ]),
  ),
  Limit: v.optional(
    v.intersect([
      PageLimitSchema,
      v.pipe(v.any(), v.description('The number of items that should show up on one page')),
    ]),
  ),
})

export type ListCertificatesRequestSchema = v.InferOutput<typeof ListCertificatesRequestSchema>

export const IpRouteStatusMsgSchema = v.picklist([
  'Adding',
  'Added',
  'Removing',
  'Removed',
  'AddFailed',
  'RemoveFailed',
])

export type IpRouteStatusMsgSchema = v.InferOutput<typeof IpRouteStatusMsgSchema>

export const AddedDateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type AddedDateTimeSchema = v.InferOutput<typeof AddedDateTimeSchema>

export const IpRouteStatusReasonSchema = v.string()

export type IpRouteStatusReasonSchema = v.InferOutput<typeof IpRouteStatusReasonSchema>

export const IpRouteInfoSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description('Identifier (ID) of the directory associated with the IP addresses.'),
        ),
      ]),
      CidrIp: v.intersect([
        CidrIpSchema,
        v.pipe(v.any(), v.description('IP address block in the <a>IpRoute</a>.')),
      ]),
      IpRouteStatusMsg: v.intersect([
        IpRouteStatusMsgSchema,
        v.pipe(v.any(), v.description('The status of the IP address block.')),
      ]),
      AddedDateTime: v.intersect([
        AddedDateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date and time the address block was added to the directory.'),
        ),
      ]),
      IpRouteStatusReason: v.intersect([
        IpRouteStatusReasonSchema,
        v.pipe(v.any(), v.description('The reason for the IpRouteStatusMsg.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('Description of the <a>IpRouteInfo</a>.')),
      ]),
    }),
  ),
  v.description('Information about one or more IP address blocks.'),
)

export type IpRouteInfoSchema = v.InferOutput<typeof IpRouteInfoSchema>

export const IpRoutesInfoSchema = v.array(IpRouteInfoSchema)

export type IpRoutesInfoSchema = v.InferOutput<typeof IpRoutesInfoSchema>

export const ListIpRoutesResultSchema = v.partial(
  v.object({
    IpRoutesInfo: v.intersect([
      IpRoutesInfoSchema,
      v.pipe(v.any(), v.description('A list of <a>IpRoute</a>s.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If not null, more results are available. Pass this value for the <i>NextToken</i> parameter in a subsequent call to <a>ListIpRoutes</a> to retrieve the next set of items.',
        ),
      ),
    ]),
  }),
)

export type ListIpRoutesResultSchema = v.InferOutput<typeof ListIpRoutesResultSchema>

export const ListIpRoutesRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Identifier (ID) of the directory for which you want to retrieve the IP addresses.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <i>ListIpRoutes.NextToken</i> value from a previous call to <a>ListIpRoutes</a>. Pass null if this is the first call.',
        ),
      ),
    ]),
  ),
  Limit: v.optional(
    v.intersect([
      LimitSchema,
      v.pipe(
        v.any(),
        v.description(
          'Maximum number of items to return. If this value is zero, the maximum number of items is specified by the limitations of the operation.',
        ),
      ),
    ]),
  ),
})

export type ListIpRoutesRequestSchema = v.InferOutput<typeof ListIpRoutesRequestSchema>

export const SubscriptionCreatedDateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type SubscriptionCreatedDateTimeSchema = v.InferOutput<
  typeof SubscriptionCreatedDateTimeSchema
>

export const LogSubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifier (ID) of the directory that you want to associate with the log subscription.',
          ),
        ),
      ]),
      LogGroupName: v.intersect([
        LogGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the log group.')),
      ]),
      SubscriptionCreatedDateTime: v.intersect([
        SubscriptionCreatedDateTimeSchema,
        v.pipe(v.any(), v.description('The date and time that the log subscription was created.')),
      ]),
    }),
  ),
  v.description(
    'Represents a log subscription, which tracks real-time data from a chosen log group to a specified destination.',
  ),
)

export type LogSubscriptionSchema = v.InferOutput<typeof LogSubscriptionSchema>

export const LogSubscriptionsSchema = v.array(LogSubscriptionSchema)

export type LogSubscriptionsSchema = v.InferOutput<typeof LogSubscriptionsSchema>

export const ListLogSubscriptionsResultSchema = v.partial(
  v.object({
    LogSubscriptions: v.intersect([
      LogSubscriptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of active <a>LogSubscription</a> objects for calling the Amazon Web Services account.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next set of items to return.')),
    ]),
  }),
)

export type ListLogSubscriptionsResultSchema = v.InferOutput<
  typeof ListLogSubscriptionsResultSchema
>

export const ListLogSubscriptionsRequestSchema = v.partial(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'If a <i>DirectoryID</i> is provided, lists only the log subscription associated with that directory. If no <i>DirectoryId</i> is provided, lists all log subscriptions associated with your Amazon Web Services account. If there are no log subscriptions for the Amazon Web Services account or the directory, an empty list will be returned.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next set of items to return.')),
    ]),
    Limit: v.intersect([
      LimitSchema,
      v.pipe(v.any(), v.description('The maximum number of items returned.')),
    ]),
  }),
)

export type ListLogSubscriptionsRequestSchema = v.InferOutput<
  typeof ListLogSubscriptionsRequestSchema
>

export const SchemaExtensionStatusSchema = v.picklist([
  'Initializing',
  'CreatingSnapshot',
  'UpdatingSchema',
  'Replicating',
  'CancelInProgress',
  'RollbackInProgress',
  'Cancelled',
  'Failed',
  'Completed',
])

export type SchemaExtensionStatusSchema = v.InferOutput<typeof SchemaExtensionStatusSchema>

export const SchemaExtensionStatusReasonSchema = v.string()

export type SchemaExtensionStatusReasonSchema = v.InferOutput<
  typeof SchemaExtensionStatusReasonSchema
>

export const EndDateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type EndDateTimeSchema = v.InferOutput<typeof EndDateTimeSchema>

export const SchemaExtensionInfoSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the directory to which the schema extension is applied.',
          ),
        ),
      ]),
      SchemaExtensionId: v.intersect([
        SchemaExtensionIdSchema,
        v.pipe(v.any(), v.description('The identifier of the schema extension.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the schema extension.')),
      ]),
      SchemaExtensionStatus: v.intersect([
        SchemaExtensionStatusSchema,
        v.pipe(v.any(), v.description('The current status of the schema extension.')),
      ]),
      SchemaExtensionStatusReason: v.intersect([
        SchemaExtensionStatusReasonSchema,
        v.pipe(v.any(), v.description('The reason for the <code>SchemaExtensionStatus</code>.')),
      ]),
      StartDateTime: v.intersect([
        StartDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the schema extension started being applied to the directory.',
          ),
        ),
      ]),
      EndDateTime: v.intersect([
        EndDateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that the schema extension was completed.'),
        ),
      ]),
    }),
  ),
  v.description('Information about a schema extension.'),
)

export type SchemaExtensionInfoSchema = v.InferOutput<typeof SchemaExtensionInfoSchema>

export const SchemaExtensionsInfoSchema = v.array(SchemaExtensionInfoSchema)

export type SchemaExtensionsInfoSchema = v.InferOutput<typeof SchemaExtensionsInfoSchema>

export const ListSchemaExtensionsResultSchema = v.partial(
  v.object({
    SchemaExtensionsInfo: v.intersect([
      SchemaExtensionsInfoSchema,
      v.pipe(
        v.any(),
        v.description('Information about the schema extensions applied to the directory.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If not null, more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <code>ListSchemaExtensions</code> to retrieve the next set of items.',
        ),
      ),
    ]),
  }),
)

export type ListSchemaExtensionsResultSchema = v.InferOutput<
  typeof ListSchemaExtensionsResultSchema
>

export const ListSchemaExtensionsRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the directory from which to retrieve the schema extension information.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>ListSchemaExtensions.NextToken</code> value from a previous call to <code>ListSchemaExtensions</code>. Pass null if this is the first call.',
        ),
      ),
    ]),
  ),
  Limit: v.optional(
    v.intersect([
      LimitSchema,
      v.pipe(v.any(), v.description('The maximum number of items to return.')),
    ]),
  ),
})

export type ListSchemaExtensionsRequestSchema = v.InferOutput<
  typeof ListSchemaExtensionsRequestSchema
>

export const ListTagsForResourceResultSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('List of tags returned by the ListTagsForResource operation.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('Reserved for future use.')),
    ]),
  }),
)

export type ListTagsForResourceResultSchema = v.InferOutput<typeof ListTagsForResourceResultSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('Identifier (ID) of the directory for which you want to retrieve tags.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([NextTokenSchema, v.pipe(v.any(), v.description('Reserved for future use.'))]),
  ),
  Limit: v.optional(
    v.intersect([LimitSchema, v.pipe(v.any(), v.description('Reserved for future use.'))]),
  ),
})

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const RegisterCertificateResultSchema = v.partial(
  v.object({
    CertificateId: v.intersect([
      CertificateIdSchema,
      v.pipe(v.any(), v.description('The identifier of the certificate.')),
    ]),
  }),
)

export type RegisterCertificateResultSchema = v.InferOutput<typeof RegisterCertificateResultSchema>

export const CertificateDataSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8192))

export type CertificateDataSchema = v.InferOutput<typeof CertificateDataSchema>

export const RegisterCertificateRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(v.any(), v.description('The identifier of the directory.')),
  ]),
  CertificateData: v.intersect([
    CertificateDataSchema,
    v.pipe(v.any(), v.description('The certificate PEM string that needs to be registered.')),
  ]),
  Type: v.optional(
    v.intersect([
      CertificateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The function that the registered certificate performs. Valid values include <code>ClientLDAPS</code> or <code>ClientCertAuth</code>. The default value is <code>ClientLDAPS</code>.',
        ),
      ),
    ]),
  ),
  ClientCertAuthSettings: v.optional(
    v.intersect([
      ClientCertAuthSettingsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>ClientCertAuthSettings</code> object that contains client certificate authentication settings.',
        ),
      ),
    ]),
  ),
})

export type RegisterCertificateRequestSchema = v.InferOutput<
  typeof RegisterCertificateRequestSchema
>

export const InvalidCertificateExceptionSchema = v.any()

export type InvalidCertificateExceptionSchema = v.InferOutput<
  typeof InvalidCertificateExceptionSchema
>

export const CertificateLimitExceededExceptionSchema = v.any()

export type CertificateLimitExceededExceptionSchema = v.InferOutput<
  typeof CertificateLimitExceededExceptionSchema
>

export const CertificateAlreadyExistsExceptionSchema = v.any()

export type CertificateAlreadyExistsExceptionSchema = v.InferOutput<
  typeof CertificateAlreadyExistsExceptionSchema
>

export const RegisterEventTopicResultSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The result of a RegisterEventTopic request.'),
)

export type RegisterEventTopicResultSchema = v.InferOutput<typeof RegisterEventTopicResultSchema>

export const RegisterEventTopicRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Directory ID that will publish status messages to the Amazon SNS topic.',
        ),
      ),
    ]),
    TopicName: v.intersect([
      TopicNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon SNS topic name to which the directory will publish status messages. This Amazon SNS topic must be in the same region as the specified Directory ID.',
        ),
      ),
    ]),
  }),
  v.description('Registers a new event topic.'),
)

export type RegisterEventTopicRequestSchema = v.InferOutput<typeof RegisterEventTopicRequestSchema>

export const RejectSharedDirectoryResultSchema = v.partial(
  v.object({
    SharedDirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description('Identifier of the shared directory in the directory consumer account.'),
      ),
    ]),
  }),
)

export type RejectSharedDirectoryResultSchema = v.InferOutput<
  typeof RejectSharedDirectoryResultSchema
>

export const RejectSharedDirectoryRequestSchema = v.object({
  SharedDirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Identifier of the shared directory in the directory consumer account. This identifier is different for each directory owner account.',
      ),
    ),
  ]),
})

export type RejectSharedDirectoryRequestSchema = v.InferOutput<
  typeof RejectSharedDirectoryRequestSchema
>

export const RemoveIpRoutesResultSchema = v.partial(v.object({}))

export type RemoveIpRoutesResultSchema = v.InferOutput<typeof RemoveIpRoutesResultSchema>

export const CidrIpsSchema = v.array(CidrIpSchema)

export type CidrIpsSchema = v.InferOutput<typeof CidrIpsSchema>

export const RemoveIpRoutesRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Identifier (ID) of the directory from which you want to remove the IP addresses.',
      ),
    ),
  ]),
  CidrIps: v.intersect([
    CidrIpsSchema,
    v.pipe(v.any(), v.description('IP address blocks that you want to remove.')),
  ]),
})

export type RemoveIpRoutesRequestSchema = v.InferOutput<typeof RemoveIpRoutesRequestSchema>

export const RemoveRegionResultSchema = v.partial(v.object({}))

export type RemoveRegionResultSchema = v.InferOutput<typeof RemoveRegionResultSchema>

export const RemoveRegionRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the directory for which you want to remove Region replication.',
      ),
    ),
  ]),
})

export type RemoveRegionRequestSchema = v.InferOutput<typeof RemoveRegionRequestSchema>

export const RemoveTagsFromResourceResultSchema = v.partial(v.object({}))

export type RemoveTagsFromResourceResultSchema = v.InferOutput<
  typeof RemoveTagsFromResourceResultSchema
>

export const TagKeysSchema = v.array(TagKeySchema)

export type TagKeysSchema = v.InferOutput<typeof TagKeysSchema>

export const RemoveTagsFromResourceRequestSchema = v.object({
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('Identifier (ID) of the directory from which to remove the tag.'),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeysSchema,
    v.pipe(v.any(), v.description('The tag key (name) of the tag to be removed.')),
  ]),
})

export type RemoveTagsFromResourceRequestSchema = v.InferOutput<
  typeof RemoveTagsFromResourceRequestSchema
>

export const ResetUserPasswordResultSchema = v.partial(v.object({}))

export type ResetUserPasswordResultSchema = v.InferOutput<typeof ResetUserPasswordResultSchema>

export const CustomerUserNameSchema = v.pipe(
  v.string(),
  v.regex(/^(?!.*\\|.*"|.*\/|.*\[|.*\]|.*:|.*;|.*\||.*=|.*,|.*\+|.*\*|.*\?|.*<|.*>|.*@).*$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type CustomerUserNameSchema = v.InferOutput<typeof CustomerUserNameSchema>

export const UserPasswordSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127))

export type UserPasswordSchema = v.InferOutput<typeof UserPasswordSchema>

export const ResetUserPasswordRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Identifier of the Managed Microsoft AD or Simple AD directory in which the user resides.',
      ),
    ),
  ]),
  UserName: v.intersect([
    CustomerUserNameSchema,
    v.pipe(v.any(), v.description('The user name of the user whose password will be reset.')),
  ]),
  NewPassword: v.intersect([
    UserPasswordSchema,
    v.pipe(v.any(), v.description('The new password that will be reset.')),
  ]),
})

export type ResetUserPasswordRequestSchema = v.InferOutput<typeof ResetUserPasswordRequestSchema>

export const UserDoesNotExistExceptionSchema = v.any()

export type UserDoesNotExistExceptionSchema = v.InferOutput<typeof UserDoesNotExistExceptionSchema>

export const InvalidPasswordExceptionSchema = v.any()

export type InvalidPasswordExceptionSchema = v.InferOutput<typeof InvalidPasswordExceptionSchema>

export const RestoreFromSnapshotResultSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the results of the <a>RestoreFromSnapshot</a> operation.'),
)

export type RestoreFromSnapshotResultSchema = v.InferOutput<typeof RestoreFromSnapshotResultSchema>

export const RestoreFromSnapshotRequestSchema = v.pipe(
  v.object({
    SnapshotId: v.intersect([
      SnapshotIdSchema,
      v.pipe(v.any(), v.description('The identifier of the snapshot to restore from.')),
    ]),
  }),
  v.description('An object representing the inputs for the <a>RestoreFromSnapshot</a> operation.'),
)

export type RestoreFromSnapshotRequestSchema = v.InferOutput<
  typeof RestoreFromSnapshotRequestSchema
>

export const ShareDirectoryResultSchema = v.partial(
  v.object({
    SharedDirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Identifier of the directory that is stored in the directory consumer account that is shared from the specified directory (<code>DirectoryId</code>).',
        ),
      ),
    ]),
  }),
)

export type ShareDirectoryResultSchema = v.InferOutput<typeof ShareDirectoryResultSchema>

export const TargetIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type TargetIdSchema = v.InferOutput<typeof TargetIdSchema>

export const TargetTypeSchema = v.literal('ACCOUNT')

export type TargetTypeSchema = v.InferOutput<typeof TargetTypeSchema>

export const ShareTargetSchema = v.pipe(
  v.object({
    Id: v.intersect([
      TargetIdSchema,
      v.pipe(v.any(), v.description('Identifier of the directory consumer account.')),
    ]),
    Type: v.intersect([
      TargetTypeSchema,
      v.pipe(v.any(), v.description('Type of identifier to be used in the <code>Id</code> field.')),
    ]),
  }),
  v.description('Identifier that contains details about the directory consumer account.'),
)

export type ShareTargetSchema = v.InferOutput<typeof ShareTargetSchema>

export const ShareDirectoryRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Identifier of the Managed Microsoft AD directory that you want to share with other Amazon Web Services accounts.',
      ),
    ),
  ]),
  ShareNotes: v.optional(
    v.intersect([
      NotesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A directory share request that is sent by the directory owner to the directory consumer. The request includes a typed message to help the directory consumer administrator determine whether to approve or reject the share invitation.',
        ),
      ),
    ]),
  ),
  ShareTarget: v.intersect([
    ShareTargetSchema,
    v.pipe(
      v.any(),
      v.description(
        'Identifier for the directory consumer account with whom the directory is to be shared.',
      ),
    ),
  ]),
  ShareMethod: v.intersect([
    ShareMethodSchema,
    v.pipe(
      v.any(),
      v.description(
        'The method used when sharing a directory to determine whether the directory should be shared within your Amazon Web Services organization (<code>ORGANIZATIONS</code>) or with any Amazon Web Services account by sending a directory sharing request (<code>HANDSHAKE</code>).',
      ),
    ),
  ]),
})

export type ShareDirectoryRequestSchema = v.InferOutput<typeof ShareDirectoryRequestSchema>

export const InvalidTargetExceptionSchema = v.any()

export type InvalidTargetExceptionSchema = v.InferOutput<typeof InvalidTargetExceptionSchema>

export const ShareLimitExceededExceptionSchema = v.any()

export type ShareLimitExceededExceptionSchema = v.InferOutput<
  typeof ShareLimitExceededExceptionSchema
>

export const OrganizationsExceptionSchema = v.any()

export type OrganizationsExceptionSchema = v.InferOutput<typeof OrganizationsExceptionSchema>

export const StartSchemaExtensionResultSchema = v.partial(
  v.object({
    SchemaExtensionId: v.intersect([
      SchemaExtensionIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the schema extension that will be applied.'),
      ),
    ]),
  }),
)

export type StartSchemaExtensionResultSchema = v.InferOutput<
  typeof StartSchemaExtensionResultSchema
>

export const CreateSnapshotBeforeSchemaExtensionSchema = v.boolean()

export type CreateSnapshotBeforeSchemaExtensionSchema = v.InferOutput<
  typeof CreateSnapshotBeforeSchemaExtensionSchema
>

export const LdifContentSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500000))

export type LdifContentSchema = v.InferOutput<typeof LdifContentSchema>

export const StartSchemaExtensionRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the directory for which the schema extension will be applied to.',
      ),
    ),
  ]),
  CreateSnapshotBeforeSchemaExtension: v.intersect([
    CreateSnapshotBeforeSchemaExtensionSchema,
    v.pipe(
      v.any(),
      v.description(
        'If true, creates a snapshot of the directory before applying the schema extension.',
      ),
    ),
  ]),
  LdifContent: v.intersect([
    LdifContentSchema,
    v.pipe(
      v.any(),
      v.description(
        'The LDIF file represented as a string. To construct the LdifContent string, precede each line as it would be formatted in an ldif file with \\n. See the example request below for more details. The file size can be no larger than 1MB.',
      ),
    ),
  ]),
  Description: v.intersect([
    DescriptionSchema,
    v.pipe(v.any(), v.description('A description of the schema extension.')),
  ]),
})

export type StartSchemaExtensionRequestSchema = v.InferOutput<
  typeof StartSchemaExtensionRequestSchema
>

export const UnshareDirectoryResultSchema = v.partial(
  v.object({
    SharedDirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Identifier of the directory stored in the directory consumer account that is to be unshared from the specified directory (<code>DirectoryId</code>).',
        ),
      ),
    ]),
  }),
)

export type UnshareDirectoryResultSchema = v.InferOutput<typeof UnshareDirectoryResultSchema>

export const UnshareTargetSchema = v.pipe(
  v.object({
    Id: v.intersect([
      TargetIdSchema,
      v.pipe(v.any(), v.description('Identifier of the directory consumer account.')),
    ]),
    Type: v.intersect([
      TargetTypeSchema,
      v.pipe(v.any(), v.description('Type of identifier to be used in the <i>Id</i> field.')),
    ]),
  }),
  v.description(
    'Identifier that contains details about the directory consumer account with whom the directory is being unshared.',
  ),
)

export type UnshareTargetSchema = v.InferOutput<typeof UnshareTargetSchema>

export const UnshareDirectoryRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the Managed Microsoft AD directory that you want to stop sharing.',
      ),
    ),
  ]),
  UnshareTarget: v.intersect([
    UnshareTargetSchema,
    v.pipe(
      v.any(),
      v.description(
        'Identifier for the directory consumer account with whom the directory has to be unshared.',
      ),
    ),
  ]),
})

export type UnshareDirectoryRequestSchema = v.InferOutput<typeof UnshareDirectoryRequestSchema>

export const DirectoryNotSharedExceptionSchema = v.any()

export type DirectoryNotSharedExceptionSchema = v.InferOutput<
  typeof DirectoryNotSharedExceptionSchema
>

export const UpdateConditionalForwarderResultSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The result of an UpdateConditionalForwarder request.'),
)

export type UpdateConditionalForwarderResultSchema = v.InferOutput<
  typeof UpdateConditionalForwarderResultSchema
>

export const UpdateConditionalForwarderRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The directory ID of the Amazon Web Services directory for which to update the conditional forwarder.',
        ),
      ),
    ]),
    RemoteDomainName: v.intersect([
      RemoteDomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The fully qualified domain name (FQDN) of the remote domain with which you will set up a trust relationship.',
        ),
      ),
    ]),
    DnsIpAddrs: v.intersect([
      DnsIpAddrsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The updated IP addresses of the remote DNS server associated with the conditional forwarder.',
        ),
      ),
    ]),
  }),
  v.description('Updates a conditional forwarder.'),
)

export type UpdateConditionalForwarderRequestSchema = v.InferOutput<
  typeof UpdateConditionalForwarderRequestSchema
>

export const UpdateDirectorySetupResultSchema = v.partial(v.object({}))

export type UpdateDirectorySetupResultSchema = v.InferOutput<
  typeof UpdateDirectorySetupResultSchema
>

export const CreateSnapshotBeforeUpdateSchema = v.boolean()

export type CreateSnapshotBeforeUpdateSchema = v.InferOutput<
  typeof CreateSnapshotBeforeUpdateSchema
>

export const UpdateDirectorySetupRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description(' The identifier of the directory on which you want to perform the update. '),
    ),
  ]),
  UpdateType: v.intersect([
    UpdateTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The type of update that needs to be performed on the directory. For example, OS. ',
      ),
    ),
  ]),
  OSUpdateSettings: v.optional(
    v.intersect([
      OSUpdateSettingsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The settings for the OS update that needs to be performed on the directory. ',
        ),
      ),
    ]),
  ),
  CreateSnapshotBeforeUpdate: v.optional(
    v.intersect([
      CreateSnapshotBeforeUpdateSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The boolean that specifies if a snapshot for the directory needs to be taken before updating the directory. ',
        ),
      ),
    ]),
  ),
})

export type UpdateDirectorySetupRequestSchema = v.InferOutput<
  typeof UpdateDirectorySetupRequestSchema
>

export const DirectoryInDesiredStateExceptionSchema = v.any()

export type DirectoryInDesiredStateExceptionSchema = v.InferOutput<
  typeof DirectoryInDesiredStateExceptionSchema
>

export const UpdateNumberOfDomainControllersResultSchema = v.partial(v.object({}))

export type UpdateNumberOfDomainControllersResultSchema = v.InferOutput<
  typeof UpdateNumberOfDomainControllersResultSchema
>

export const UpdateNumberOfDomainControllersRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Identifier of the directory to which the domain controllers will be added or removed.',
      ),
    ),
  ]),
  DesiredNumber: v.intersect([
    DesiredNumberOfDomainControllersSchema,
    v.pipe(v.any(), v.description('The number of domain controllers desired in the directory.')),
  ]),
})

export type UpdateNumberOfDomainControllersRequestSchema = v.InferOutput<
  typeof UpdateNumberOfDomainControllersRequestSchema
>

export const DomainControllerLimitExceededExceptionSchema = v.any()

export type DomainControllerLimitExceededExceptionSchema = v.InferOutput<
  typeof DomainControllerLimitExceededExceptionSchema
>

export const UpdateRadiusResultSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the results of the <a>UpdateRadius</a> operation.'),
)

export type UpdateRadiusResultSchema = v.InferOutput<typeof UpdateRadiusResultSchema>

export const UpdateRadiusRequestSchema = v.pipe(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the directory for which to update the RADIUS server information.',
        ),
      ),
    ]),
    RadiusSettings: v.intersect([
      RadiusSettingsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <a>RadiusSettings</a> object that contains information about the RADIUS server.',
        ),
      ),
    ]),
  }),
  v.description('Contains the inputs for the <a>UpdateRadius</a> operation.'),
)

export type UpdateRadiusRequestSchema = v.InferOutput<typeof UpdateRadiusRequestSchema>

export const UpdateSettingsResultSchema = v.partial(
  v.object({
    DirectoryId: v.intersect([
      DirectoryIdSchema,
      v.pipe(v.any(), v.description('The identifier of the directory.')),
    ]),
  }),
)

export type UpdateSettingsResultSchema = v.InferOutput<typeof UpdateSettingsResultSchema>

export const SettingSchema = v.pipe(
  v.object({
    Name: v.intersect([
      DirectoryConfigurationSettingNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the directory setting. For example:</p> <p> <code>TLS_1_0</code> </p>',
        ),
      ),
    ]),
    Value: v.intersect([
      DirectoryConfigurationSettingValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value of the directory setting for which to retrieve information. For example, for <code>TLS_1_0</code>, the valid values are: <code>Enable</code> and <code>Disable</code>.',
        ),
      ),
    ]),
  }),
  v.description('Contains information about the configurable settings for a directory.'),
)

export type SettingSchema = v.InferOutput<typeof SettingSchema>

export const SettingsSchema = v.array(SettingSchema)

export type SettingsSchema = v.InferOutput<typeof SettingsSchema>

export const UpdateSettingsRequestSchema = v.object({
  DirectoryId: v.intersect([
    DirectoryIdSchema,
    v.pipe(v.any(), v.description('The identifier of the directory for which to update settings.')),
  ]),
  Settings: v.intersect([
    SettingsSchema,
    v.pipe(v.any(), v.description('The list of <a>Setting</a> objects.')),
  ]),
})

export type UpdateSettingsRequestSchema = v.InferOutput<typeof UpdateSettingsRequestSchema>

export const IncompatibleSettingsExceptionSchema = v.any()

export type IncompatibleSettingsExceptionSchema = v.InferOutput<
  typeof IncompatibleSettingsExceptionSchema
>

export const UnsupportedSettingsExceptionSchema = v.any()

export type UnsupportedSettingsExceptionSchema = v.InferOutput<
  typeof UnsupportedSettingsExceptionSchema
>

export const RequestIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12})$/),
  ),
  v.description('The Amazon Web Services request identifier.'),
)

export type RequestIdSchema = v.InferOutput<typeof RequestIdSchema>

export const UpdateTrustResultSchema = v.partial(
  v.object({
    RequestId: RequestIdSchema,
    TrustId: v.intersect([
      TrustIdSchema,
      v.pipe(v.any(), v.description('Identifier of the trust relationship.')),
    ]),
  }),
)

export type UpdateTrustResultSchema = v.InferOutput<typeof UpdateTrustResultSchema>

export const UpdateTrustRequestSchema = v.object({
  TrustId: v.intersect([
    TrustIdSchema,
    v.pipe(v.any(), v.description('Identifier of the trust relationship.')),
  ]),
  SelectiveAuth: v.optional(
    v.intersect([
      SelectiveAuthSchema,
      v.pipe(v.any(), v.description('Updates selective authentication for the trust.')),
    ]),
  ),
})

export type UpdateTrustRequestSchema = v.InferOutput<typeof UpdateTrustRequestSchema>

export const VerifyTrustResultSchema = v.pipe(
  v.partial(
    v.object({
      TrustId: v.intersect([
        TrustIdSchema,
        v.pipe(
          v.any(),
          v.description('The unique Trust ID of the trust relationship that was verified.'),
        ),
      ]),
    }),
  ),
  v.description('Result of a VerifyTrust request.'),
)

export type VerifyTrustResultSchema = v.InferOutput<typeof VerifyTrustResultSchema>

export const VerifyTrustRequestSchema = v.pipe(
  v.object({
    TrustId: v.intersect([
      TrustIdSchema,
      v.pipe(v.any(), v.description('The unique Trust ID of the trust relationship to verify.')),
    ]),
  }),
  v.description(
    'Initiates the verification of an existing trust relationship between an Managed Microsoft AD directory and an external domain.',
  ),
)

export type VerifyTrustRequestSchema = v.InferOutput<typeof VerifyTrustRequestSchema>
