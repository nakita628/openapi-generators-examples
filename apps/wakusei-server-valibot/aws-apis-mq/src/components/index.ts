import * as v from 'valibot'

export const StringSchema = v.string()

export type StringSchema = v.InferOutput<typeof StringSchema>

export const CreateBrokerResponseSchema = v.partial(
  v.object({
    BrokerArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("The broker's Amazon Resource Name (ARN).")),
    ]),
    BrokerId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique ID that Amazon MQ generates for the broker.')),
    ]),
  }),
)

export type CreateBrokerResponseSchema = v.InferOutput<typeof CreateBrokerResponseSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type IntegerSchema = v.InferOutput<typeof IntegerSchema>

export const BooleanSchema = v.boolean()

export type BooleanSchema = v.InferOutput<typeof BooleanSchema>

export const ListOfStringSchema = v.array(StringSchema)

export type ListOfStringSchema = v.InferOutput<typeof ListOfStringSchema>

export const DayOfWeekSchema = v.picklist([
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
  'SUNDAY',
])

export type DayOfWeekSchema = v.InferOutput<typeof DayOfWeekSchema>

export const UserSchema = v.pipe(
  v.object({
    ConsoleAccess: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables access to the ActiveMQ Web Console for the ActiveMQ user. Does not apply to RabbitMQ brokers.',
          ),
        ),
      ]),
    ),
    Groups: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long. Does not apply to RabbitMQ brokers.',
          ),
        ),
      ]),
    ),
    Password: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
        ),
      ),
    ]),
    Username: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The username of the broker user. The following restrictions apply to broker usernames:</p> <ul><li><p>For Amazon MQ for ActiveMQ brokers, this value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.</p></li> <li><p>para>For Amazon MQ for RabbitMQ brokers, this value can contain only alphanumeric characters, dashes, periods, underscores (- . _). This value must not contain a tilde (~) character. Amazon MQ prohibts using guest as a valid usename. This value must be 2-100 characters long.</p></para></li></ul> <important><p>Do not add personally identifiable information (PII) or other confidential or sensitive information in broker usernames. Broker usernames are accessible to other Amazon Web Services services, including CloudWatch Logs. Broker usernames are not intended to be used for private or sensitive data.</p></important>',
        ),
      ),
    ]),
    ReplicationUser: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Defines if this user is intended for CRDR replication purposes.'),
        ),
      ]),
    ),
  }),
  v.description(
    'A user associated with the broker. For Amazon MQ for RabbitMQ brokers, one and only one administrative user is accepted and created when a broker is first provisioned. All subsequent broker users are created by making RabbitMQ API calls directly to brokers or via the RabbitMQ web console.',
  ),
)

export type UserSchema = v.InferOutput<typeof UserSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestExceptionSchema = v.InferOutput<typeof BadRequestExceptionSchema>

export const UnauthorizedExceptionSchema = v.any()

export type UnauthorizedExceptionSchema = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const InternalServerErrorExceptionSchema = v.any()

export type InternalServerErrorExceptionSchema = v.InferOutput<
  typeof InternalServerErrorExceptionSchema
>

export const ConflictExceptionSchema = v.any()

export type ConflictExceptionSchema = v.InferOutput<typeof ConflictExceptionSchema>

export const ForbiddenExceptionSchema = v.any()

export type ForbiddenExceptionSchema = v.InferOutput<typeof ForbiddenExceptionSchema>

export const AuthenticationStrategySchema = v.pipe(
  v.picklist(['SIMPLE', 'LDAP']),
  v.description(
    'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
  ),
)

export type AuthenticationStrategySchema = v.InferOutput<typeof AuthenticationStrategySchema>

export const TimestampIso8601Schema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampIso8601Schema = v.InferOutput<typeof TimestampIso8601Schema>

export const ConfigurationRevisionSchema = v.pipe(
  v.object({
    Created: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('Required. The date and time of the configuration revision.')),
    ]),
    Description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the configuration revision.')),
      ]),
    ),
    Revision: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('Required. The revision number of the configuration.')),
    ]),
  }),
  v.description('Returns information about the specified configuration revision.'),
)

export type ConfigurationRevisionSchema = v.InferOutput<typeof ConfigurationRevisionSchema>

export const CreateConfigurationResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Required. The Amazon Resource Name (ARN) of the configuration.'),
      ),
    ]),
    AuthenticationStrategy: v.intersect([
      AuthenticationStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional. The authentication strategy associated with the configuration. The default is SIMPLE.',
        ),
      ),
    ]),
    Created: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('Required. The date and time of the configuration.')),
    ]),
    Id: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Required. The unique ID that Amazon MQ generates for the configuration.'),
      ),
    ]),
    LatestRevision: v.intersect([
      ConfigurationRevisionSchema,
      v.pipe(v.any(), v.description('The latest revision of the configuration.')),
    ]),
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
        ),
      ),
    ]),
  }),
)

export type CreateConfigurationResponseSchema = v.InferOutput<
  typeof CreateConfigurationResponseSchema
>

export const NotFoundExceptionSchema = v.any()

export type NotFoundExceptionSchema = v.InferOutput<typeof NotFoundExceptionSchema>

export const CreateUserResponseSchema = v.partial(v.object({}))

export type CreateUserResponseSchema = v.InferOutput<typeof CreateUserResponseSchema>

export const DeleteBrokerResponseSchema = v.partial(
  v.object({
    BrokerId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique ID that Amazon MQ generates for the broker.')),
    ]),
  }),
)

export type DeleteBrokerResponseSchema = v.InferOutput<typeof DeleteBrokerResponseSchema>

export const DeleteUserResponseSchema = v.partial(v.object({}))

export type DeleteUserResponseSchema = v.InferOutput<typeof DeleteUserResponseSchema>

export const ActionRequiredSchema = v.pipe(
  v.partial(
    v.object({
      ActionRequiredCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code you can use to find instructions on the action required to resolve your broker issue.',
          ),
        ),
      ]),
      ActionRequiredInfo: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Information about the action required to resolve your broker issue.'),
        ),
      ]),
    }),
  ),
  v.description('Action required for a broker.'),
)

export type ActionRequiredSchema = v.InferOutput<typeof ActionRequiredSchema>

export const ListOfActionRequiredSchema = v.array(ActionRequiredSchema)

export type ListOfActionRequiredSchema = v.InferOutput<typeof ListOfActionRequiredSchema>

export const BrokerInstanceSchema = v.pipe(
  v.partial(
    v.object({
      ConsoleURL: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The brokers web console URL.')),
      ]),
      Endpoints: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description("The broker's wire-level protocol endpoints.")),
      ]),
      IpAddress: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP address of the Elastic Network Interface (ENI) attached to the broker. Does not apply to RabbitMQ brokers.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returns information about all brokers.'),
)

export type BrokerInstanceSchema = v.InferOutput<typeof BrokerInstanceSchema>

export const ListOfBrokerInstanceSchema = v.array(BrokerInstanceSchema)

export type ListOfBrokerInstanceSchema = v.InferOutput<typeof ListOfBrokerInstanceSchema>

export const BrokerStateSchema = v.pipe(
  v.picklist([
    'CREATION_IN_PROGRESS',
    'CREATION_FAILED',
    'DELETION_IN_PROGRESS',
    'RUNNING',
    'REBOOT_IN_PROGRESS',
    'CRITICAL_ACTION_REQUIRED',
    'REPLICA',
  ]),
  v.description("The broker's status."),
)

export type BrokerStateSchema = v.InferOutput<typeof BrokerStateSchema>

export const ConfigurationIdSchema = v.pipe(
  v.object({
    Id: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Required. The unique ID that Amazon MQ generates for the configuration.'),
      ),
    ]),
    Revision: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The revision number of the configuration.')),
      ]),
    ),
  }),
  v.description('A list of information about the configuration.'),
)

export type ConfigurationIdSchema = v.InferOutput<typeof ConfigurationIdSchema>

export const ListOfConfigurationIdSchema = v.array(ConfigurationIdSchema)

export type ListOfConfigurationIdSchema = v.InferOutput<typeof ListOfConfigurationIdSchema>

export const ConfigurationsSchema = v.pipe(
  v.partial(
    v.object({
      Current: v.intersect([
        ConfigurationIdSchema,
        v.pipe(v.any(), v.description("The broker's current configuration.")),
      ]),
      History: v.intersect([
        ListOfConfigurationIdSchema,
        v.pipe(v.any(), v.description('The history of configurations applied to the broker.')),
      ]),
      Pending: v.intersect([
        ConfigurationIdSchema,
        v.pipe(v.any(), v.description("The broker's pending configuration.")),
      ]),
    }),
  ),
  v.description('Broker configuration information'),
)

export type ConfigurationsSchema = v.InferOutput<typeof ConfigurationsSchema>

export const DeploymentModeSchema = v.pipe(
  v.picklist(['SINGLE_INSTANCE', 'ACTIVE_STANDBY_MULTI_AZ', 'CLUSTER_MULTI_AZ']),
  v.description("The broker's deployment mode."),
)

export type DeploymentModeSchema = v.InferOutput<typeof DeploymentModeSchema>

export const EncryptionOptionsSchema = v.pipe(
  v.object({
    KmsKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The customer master key (CMK) to use for the A KMS (KMS). This key is used to encrypt your data at rest. If not provided, Amazon MQ will use a default CMK to encrypt your data.',
          ),
        ),
      ]),
    ),
    UseAwsOwnedKey: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Enables the use of an Amazon Web Services owned CMK using KMS (KMS). Set to true by default, if no value is provided, for example, for RabbitMQ brokers.',
        ),
      ),
    ]),
  }),
  v.description('Encryption options for the broker.'),
)

export type EncryptionOptionsSchema = v.InferOutput<typeof EncryptionOptionsSchema>

export const EngineTypeSchema = v.pipe(
  v.picklist(['ACTIVEMQ', 'RABBITMQ']),
  v.description('The type of broker engine. Amazon MQ supports ActiveMQ and RabbitMQ.'),
)

export type EngineTypeSchema = v.InferOutput<typeof EngineTypeSchema>

export const LdapServerMetadataOutputSchema = v.pipe(
  v.object({
    Hosts: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the location of the LDAP server such as Directory Service for Microsoft Active Directory. Optional failover server.',
        ),
      ),
    ]),
    RoleBase: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The distinguished name of the node in the directory information tree (DIT) to search for roles or groups. For example, ou=group, ou=corp, dc=corp,\n                  dc=example, dc=com.',
        ),
      ),
    ]),
    RoleName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the LDAP attribute that identifies the group name attribute in the object returned from the group membership query.',
          ),
        ),
      ]),
    ),
    RoleSearchMatching: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The LDAP search filter used to find roles within the roleBase. The distinguished name of the user matched by userSearchMatching is substituted into the {0} placeholder in the search filter. The client's username is substituted into the {1} placeholder. For example, if you set this option to (member=uid={1})for the user janedoe, the search filter becomes (member=uid=janedoe) after string substitution. It matches all role entries that have a member attribute equal to uid=janedoe under the subtree selected by the roleBase.",
        ),
      ),
    ]),
    RoleSearchSubtree: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'The directory search scope for the role. If set to true, scope is to search the entire subtree.',
          ),
        ),
      ]),
    ),
    ServiceAccountUsername: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Service account username. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
        ),
      ),
    ]),
    UserBase: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Select a particular subtree of the directory information tree (DIT) to search for user entries. The subtree is specified by a DN, which specifies the base node of the subtree. For example, by setting this option to ou=Users,ou=corp, dc=corp,\n                  dc=example, dc=com, the search for user entries is restricted to the subtree beneath ou=Users, ou=corp, dc=corp, dc=example, dc=com.',
        ),
      ),
    ]),
    UserRoleName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the name of the LDAP attribute for the user group membership.'),
        ),
      ]),
    ),
    UserSearchMatching: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The LDAP search filter used to find users within the userBase. The client's username is substituted into the {0} placeholder in the search filter. For example, if this option is set to (uid={0}) and the received username is janedoe, the search filter becomes (uid=janedoe) after string substitution. It will result in matching an entry like uid=janedoe, ou=Users,ou=corp, dc=corp, dc=example,\n               dc=com.",
        ),
      ),
    ]),
    UserSearchSubtree: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'The directory search scope for the user. If set to true, scope is to search the entire subtree.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker.',
  ),
)

export type LdapServerMetadataOutputSchema = v.InferOutput<typeof LdapServerMetadataOutputSchema>

export const PendingLogsSchema = v.pipe(
  v.partial(
    v.object({
      Audit: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables audit logging. Every user management action made using JMX or the ActiveMQ Web Console is logged.',
          ),
        ),
      ]),
      General: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Enables general logging.')),
      ]),
    }),
  ),
  v.description('The list of information about logs to be enabled for the specified broker.'),
)

export type PendingLogsSchema = v.InferOutput<typeof PendingLogsSchema>

export const LogsSummarySchema = v.pipe(
  v.object({
    Audit: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables audit logging. Every user management action made using JMX or the ActiveMQ Web Console is logged.',
          ),
        ),
      ]),
    ),
    AuditLogGroup: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The location of the CloudWatch Logs log group where audit logs are sent.'),
        ),
      ]),
    ),
    General: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Enables general logging.')),
    ]),
    GeneralLogGroup: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The location of the CloudWatch Logs log group where general logs are sent.'),
      ),
    ]),
    Pending: v.optional(
      v.intersect([
        PendingLogsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of information about logs pending to be deployed for the specified broker.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The list of information about logs currently enabled and pending to be deployed for the specified broker.',
  ),
)

export type LogsSummarySchema = v.InferOutput<typeof LogsSummarySchema>

export const WeeklyStartTimeSchema = v.pipe(
  v.object({
    DayOfWeek: v.intersect([
      DayOfWeekSchema,
      v.pipe(v.any(), v.description('Required. The day of the week.')),
    ]),
    TimeOfDay: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Required. The time, in 24-hour format.')),
    ]),
    TimeZone: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time zone, UTC by default, in either the Country/City format, or the UTC offset format.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The scheduled time period relative to UTC during which Amazon MQ begins to apply pending updates or patches to the broker.',
  ),
)

export type WeeklyStartTimeSchema = v.InferOutput<typeof WeeklyStartTimeSchema>

export const BrokerStorageTypeSchema = v.pipe(
  v.picklist(['EBS', 'EFS']),
  v.description(
    "<p>The broker's storage type.</p> <important><p>EFS is not supported for RabbitMQ engine type.</p></important>",
  ),
)

export type BrokerStorageTypeSchema = v.InferOutput<typeof BrokerStorageTypeSchema>

export const MapOfStringSchema = v.record(v.string(), StringSchema)

export type MapOfStringSchema = v.InferOutput<typeof MapOfStringSchema>

export const ChangeTypeSchema = v.pipe(
  v.picklist(['CREATE', 'UPDATE', 'DELETE']),
  v.description('The type of change pending for the ActiveMQ user.'),
)

export type ChangeTypeSchema = v.InferOutput<typeof ChangeTypeSchema>

export const UserSummarySchema = v.pipe(
  v.object({
    PendingChange: v.optional(
      v.intersect([
        ChangeTypeSchema,
        v.pipe(v.any(), v.description('The type of change pending for the broker user.')),
      ]),
    ),
    Username: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The username of the broker user. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
        ),
      ),
    ]),
  }),
  v.description('Returns a list of all broker users. Does not apply to RabbitMQ brokers.'),
)

export type UserSummarySchema = v.InferOutput<typeof UserSummarySchema>

export const ListOfUserSummarySchema = v.array(UserSummarySchema)

export type ListOfUserSummarySchema = v.InferOutput<typeof ListOfUserSummarySchema>

export const DataReplicationCounterpartSchema = v.pipe(
  v.object({
    BrokerId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Required. The unique broker id generated by Amazon MQ.')),
    ]),
    Region: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Required. The region of the broker.')),
    ]),
  }),
  v.description('Specifies a broker in a data replication pair.'),
)

export type DataReplicationCounterpartSchema = v.InferOutput<
  typeof DataReplicationCounterpartSchema
>

export const DataReplicationMetadataOutputSchema = v.pipe(
  v.object({
    DataReplicationCounterpart: v.optional(
      v.intersect([
        DataReplicationCounterpartSchema,
        v.pipe(
          v.any(),
          v.description(
            "Describes the replica/primary broker. Only returned if this broker is currently set as a primary or replica in the broker's dataReplicationRole property.",
          ),
        ),
      ]),
    ),
    DataReplicationRole: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Defines the role of this broker in a data replication pair. When a replica broker is promoted to primary, this role is interchanged.',
        ),
      ),
    ]),
  }),
  v.description(
    'The replication details of the data replication-enabled broker. Only returned if dataReplicationMode or pendingDataReplicationMode is set to CRDR.',
  ),
)

export type DataReplicationMetadataOutputSchema = v.InferOutput<
  typeof DataReplicationMetadataOutputSchema
>

export const DataReplicationModeSchema = v.pipe(
  v.picklist(['NONE', 'CRDR']),
  v.description('Specifies whether a broker is a part of a data replication pair.'),
)

export type DataReplicationModeSchema = v.InferOutput<typeof DataReplicationModeSchema>

export const DescribeBrokerResponseSchema = v.partial(
  v.object({
    ActionsRequired: v.intersect([
      ListOfActionRequiredSchema,
      v.pipe(v.any(), v.description('Actions required for a broker.')),
    ]),
    AuthenticationStrategy: v.intersect([
      AuthenticationStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          'The authentication strategy used to secure the broker. The default is SIMPLE.',
        ),
      ),
    ]),
    AutoMinorVersionUpgrade: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot.',
        ),
      ),
    ]),
    BrokerArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("The broker's Amazon Resource Name (ARN).")),
    ]),
    BrokerId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique ID that Amazon MQ generates for the broker.')),
    ]),
    BrokerInstances: v.intersect([
      ListOfBrokerInstanceSchema,
      v.pipe(v.any(), v.description('A list of information about allocated brokers.')),
    ]),
    BrokerName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The broker's name. This value must be unique in your Amazon Web Services account account, 1-50 characters long, must contain only letters, numbers, dashes, and underscores, and must not contain white spaces, brackets, wildcard characters, or special characters.",
        ),
      ),
    ]),
    BrokerState: v.intersect([
      BrokerStateSchema,
      v.pipe(v.any(), v.description("The broker's status.")),
    ]),
    Configurations: v.intersect([
      ConfigurationsSchema,
      v.pipe(v.any(), v.description('The list of all revisions for the specified configuration.')),
    ]),
    Created: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The time when the broker was created.')),
    ]),
    DeploymentMode: v.intersect([
      DeploymentModeSchema,
      v.pipe(v.any(), v.description("The broker's deployment mode.")),
    ]),
    EncryptionOptions: v.intersect([
      EncryptionOptionsSchema,
      v.pipe(v.any(), v.description('Encryption options for the broker.')),
    ]),
    EngineType: v.intersect([
      EngineTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of broker engine. Currently, Amazon MQ supports ACTIVEMQ and RABBITMQ.',
        ),
      ),
    ]),
    EngineVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
        ),
      ),
    ]),
    HostInstanceType: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("The broker's instance type.")),
    ]),
    LdapServerMetadata: v.intersect([
      LdapServerMetadataOutputSchema,
      v.pipe(
        v.any(),
        v.description(
          'The metadata of the LDAP server used to authenticate and authorize connections to the broker.',
        ),
      ),
    ]),
    Logs: v.intersect([
      LogsSummarySchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of information about logs currently enabled and pending to be deployed for the specified broker.',
        ),
      ),
    ]),
    MaintenanceWindowStartTime: v.intersect([
      WeeklyStartTimeSchema,
      v.pipe(v.any(), v.description('The parameters that determine the WeeklyStartTime.')),
    ]),
    PendingAuthenticationStrategy: v.intersect([
      AuthenticationStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          'The authentication strategy that will be applied when the broker is rebooted. The default is SIMPLE.',
        ),
      ),
    ]),
    PendingEngineVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The broker engine version to upgrade to. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
        ),
      ),
    ]),
    PendingHostInstanceType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The broker\'s host instance type to upgrade to. For a list of supported instance types, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker.html#broker-instance-types">Broker instance types</a>.',
        ),
      ),
    ]),
    PendingLdapServerMetadata: v.intersect([
      LdapServerMetadataOutputSchema,
      v.pipe(
        v.any(),
        v.description(
          'The metadata of the LDAP server that will be used to authenticate and authorize connections to the broker after it is rebooted.',
        ),
      ),
    ]),
    PendingSecurityGroups: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description('The list of pending security groups to authorize connections to brokers.'),
      ),
    ]),
    PubliclyAccessible: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Enables connections from applications outside of the VPC that hosts the broker's subnets.",
        ),
      ),
    ]),
    SecurityGroups: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of rules (1 minimum, 125 maximum) that authorize connections to brokers.',
        ),
      ),
    ]),
    StorageType: v.intersect([
      BrokerStorageTypeSchema,
      v.pipe(v.any(), v.description("The broker's storage type.")),
    ]),
    SubnetIds: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of groups that define which subnets and IP ranges the broker can use from different Availability Zones.',
        ),
      ),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(v.any(), v.description('The list of all tags associated with this broker.')),
    ]),
    Users: v.intersect([
      ListOfUserSummarySchema,
      v.pipe(v.any(), v.description('The list of all broker usernames for the specified broker.')),
    ]),
    DataReplicationMetadata: v.intersect([
      DataReplicationMetadataOutputSchema,
      v.pipe(
        v.any(),
        v.description(
          'The replication details of the data replication-enabled broker. Only returned if dataReplicationMode is set to CRDR.',
        ),
      ),
    ]),
    DataReplicationMode: v.intersect([
      DataReplicationModeSchema,
      v.pipe(
        v.any(),
        v.description('Describes whether this broker is a part of a data replication pair.'),
      ),
    ]),
    PendingDataReplicationMetadata: v.intersect([
      DataReplicationMetadataOutputSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pending replication details of the data replication-enabled broker. Only returned if pendingDataReplicationMode is set to CRDR.',
        ),
      ),
    ]),
    PendingDataReplicationMode: v.intersect([
      DataReplicationModeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes whether this broker will be a part of a data replication pair after reboot.',
        ),
      ),
    ]),
  }),
)

export type DescribeBrokerResponseSchema = v.InferOutput<typeof DescribeBrokerResponseSchema>

export const EngineVersionSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Id for the version.'))]),
    }),
  ),
  v.description('Id of the engine version.'),
)

export type EngineVersionSchema = v.InferOutput<typeof EngineVersionSchema>

export const ListOfEngineVersionSchema = v.array(EngineVersionSchema)

export type ListOfEngineVersionSchema = v.InferOutput<typeof ListOfEngineVersionSchema>

export const BrokerEngineTypeSchema = v.pipe(
  v.partial(
    v.object({
      EngineType: v.intersect([
        EngineTypeSchema,
        v.pipe(v.any(), v.description("The broker's engine type.")),
      ]),
      EngineVersions: v.intersect([
        ListOfEngineVersionSchema,
        v.pipe(v.any(), v.description('The list of engine versions.')),
      ]),
    }),
  ),
  v.description('Types of broker engines.'),
)

export type BrokerEngineTypeSchema = v.InferOutput<typeof BrokerEngineTypeSchema>

export const ListOfBrokerEngineTypeSchema = v.array(BrokerEngineTypeSchema)

export type ListOfBrokerEngineTypeSchema = v.InferOutput<typeof ListOfBrokerEngineTypeSchema>

export const IntegerMin5Max100Schema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(5),
  v.maxValue(100),
)

export type IntegerMin5Max100Schema = v.InferOutput<typeof IntegerMin5Max100Schema>

export const DescribeBrokerEngineTypesResponseSchema = v.partial(
  v.object({
    BrokerEngineTypes: v.intersect([
      ListOfBrokerEngineTypeSchema,
      v.pipe(v.any(), v.description('List of available engine types and versions.')),
    ]),
    MaxResults: v.intersect([
      IntegerMin5Max100Schema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The maximum number of engine types that can be returned per page (20 by default). This value must be an integer from 5 to 100.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeBrokerEngineTypesResponseSchema = v.InferOutput<
  typeof DescribeBrokerEngineTypesResponseSchema
>

export const AvailabilityZoneSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Id for the availability zone.')),
      ]),
    }),
  ),
  v.description('Name of the availability zone.'),
)

export type AvailabilityZoneSchema = v.InferOutput<typeof AvailabilityZoneSchema>

export const ListOfAvailabilityZoneSchema = v.array(AvailabilityZoneSchema)

export type ListOfAvailabilityZoneSchema = v.InferOutput<typeof ListOfAvailabilityZoneSchema>

export const ListOfDeploymentModeSchema = v.array(DeploymentModeSchema)

export type ListOfDeploymentModeSchema = v.InferOutput<typeof ListOfDeploymentModeSchema>

export const BrokerInstanceOptionSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityZones: v.intersect([
        ListOfAvailabilityZoneSchema,
        v.pipe(v.any(), v.description('The list of available az.')),
      ]),
      EngineType: v.intersect([
        EngineTypeSchema,
        v.pipe(v.any(), v.description("The broker's engine type.")),
      ]),
      HostInstanceType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The broker's instance type.")),
      ]),
      StorageType: v.intersect([
        BrokerStorageTypeSchema,
        v.pipe(v.any(), v.description("The broker's storage type.")),
      ]),
      SupportedDeploymentModes: v.intersect([
        ListOfDeploymentModeSchema,
        v.pipe(v.any(), v.description('The list of supported deployment modes.')),
      ]),
      SupportedEngineVersions: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('The list of supported engine versions.')),
      ]),
    }),
  ),
  v.description('Option for host instance type.'),
)

export type BrokerInstanceOptionSchema = v.InferOutput<typeof BrokerInstanceOptionSchema>

export const ListOfBrokerInstanceOptionSchema = v.array(BrokerInstanceOptionSchema)

export type ListOfBrokerInstanceOptionSchema = v.InferOutput<
  typeof ListOfBrokerInstanceOptionSchema
>

export const DescribeBrokerInstanceOptionsResponseSchema = v.partial(
  v.object({
    BrokerInstanceOptions: v.intersect([
      ListOfBrokerInstanceOptionSchema,
      v.pipe(v.any(), v.description('List of available broker instance options.')),
    ]),
    MaxResults: v.intersect([
      IntegerMin5Max100Schema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The maximum number of instance options that can be returned per page (20 by default). This value must be an integer from 5 to 100.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeBrokerInstanceOptionsResponseSchema = v.InferOutput<
  typeof DescribeBrokerInstanceOptionsResponseSchema
>

export const DescribeConfigurationResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Required. The ARN of the configuration.')),
    ]),
    AuthenticationStrategy: v.intersect([
      AuthenticationStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional. The authentication strategy associated with the configuration. The default is SIMPLE.',
        ),
      ),
    ]),
    Created: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('Required. The date and time of the configuration revision.')),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Required. The description of the configuration.')),
    ]),
    EngineType: v.intersect([
      EngineTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The type of broker engine. Currently, Amazon MQ supports ACTIVEMQ and RABBITMQ.',
        ),
      ),
    ]),
    EngineVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The broker engine\'s version. For a list of supported engine versions, see, <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
        ),
      ),
    ]),
    Id: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Required. The unique ID that Amazon MQ generates for the configuration.'),
      ),
    ]),
    LatestRevision: v.intersect([
      ConfigurationRevisionSchema,
      v.pipe(v.any(), v.description('Required. The latest revision of the configuration.')),
    ]),
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
        ),
      ),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(v.any(), v.description('The list of all tags associated with this configuration.')),
    ]),
  }),
)

export type DescribeConfigurationResponseSchema = v.InferOutput<
  typeof DescribeConfigurationResponseSchema
>

export const DescribeConfigurationRevisionResponseSchema = v.partial(
  v.object({
    ConfigurationId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Required. The unique ID that Amazon MQ generates for the configuration.'),
      ),
    ]),
    Created: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('Required. The date and time of the configuration.')),
    ]),
    Data: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amazon MQ for ActiveMQ: the base64-encoded XML configuration. Amazon MQ for RabbitMQ: base64-encoded Cuttlefish.',
        ),
      ),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the configuration.')),
    ]),
  }),
)

export type DescribeConfigurationRevisionResponseSchema = v.InferOutput<
  typeof DescribeConfigurationRevisionResponseSchema
>

export const UserPendingChangesSchema = v.pipe(
  v.object({
    ConsoleAccess: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Enables access to the the ActiveMQ Web Console for the ActiveMQ user.'),
        ),
      ]),
    ),
    Groups: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
          ),
        ),
      ]),
    ),
    PendingChange: v.intersect([
      ChangeTypeSchema,
      v.pipe(v.any(), v.description('Required. The type of change pending for the ActiveMQ user.')),
    ]),
  }),
  v.description(
    'Returns information about the status of the changes pending for the ActiveMQ user.',
  ),
)

export type UserPendingChangesSchema = v.InferOutput<typeof UserPendingChangesSchema>

export const DescribeUserResponseSchema = v.partial(
  v.object({
    BrokerId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Required. The unique ID that Amazon MQ generates for the broker.'),
      ),
    ]),
    ConsoleAccess: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('Enables access to the the ActiveMQ Web Console for the ActiveMQ user.'),
      ),
    ]),
    Groups: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
        ),
      ),
    ]),
    Pending: v.intersect([
      UserPendingChangesSchema,
      v.pipe(v.any(), v.description('The status of the changes pending for the ActiveMQ user.')),
    ]),
    Username: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The username of the ActiveMQ user. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
        ),
      ),
    ]),
    ReplicationUser: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Describes whether the user is intended for data replication')),
    ]),
  }),
)

export type DescribeUserResponseSchema = v.InferOutput<typeof DescribeUserResponseSchema>

export const BrokerSummarySchema = v.pipe(
  v.object({
    BrokerArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The broker's Amazon Resource Name (ARN).")),
      ]),
    ),
    BrokerId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID that Amazon MQ generates for the broker.')),
      ]),
    ),
    BrokerName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The broker's name. This value is unique in your Amazon Web Services account, 1-50 characters long, and containing only letters, numbers, dashes, and underscores, and must not contain white spaces, brackets, wildcard characters, or special characters.",
          ),
        ),
      ]),
    ),
    BrokerState: v.optional(
      v.intersect([BrokerStateSchema, v.pipe(v.any(), v.description("The broker's status."))]),
    ),
    Created: v.optional(
      v.intersect([
        TimestampIso8601Schema,
        v.pipe(v.any(), v.description('The time when the broker was created.')),
      ]),
    ),
    DeploymentMode: v.intersect([
      DeploymentModeSchema,
      v.pipe(v.any(), v.description("The broker's deployment mode.")),
    ]),
    EngineType: v.intersect([
      EngineTypeSchema,
      v.pipe(v.any(), v.description('The type of broker engine.')),
    ]),
    HostInstanceType: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description("The broker's instance type."))]),
    ),
  }),
  v.description('Returns information about all brokers.'),
)

export type BrokerSummarySchema = v.InferOutput<typeof BrokerSummarySchema>

export const ListOfBrokerSummarySchema = v.array(BrokerSummarySchema)

export type ListOfBrokerSummarySchema = v.InferOutput<typeof ListOfBrokerSummarySchema>

export const ListBrokersResponseSchema = v.partial(
  v.object({
    BrokerSummaries: v.intersect([
      ListOfBrokerSummarySchema,
      v.pipe(v.any(), v.description('A list of information about all brokers.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
        ),
      ),
    ]),
  }),
)

export type ListBrokersResponseSchema = v.InferOutput<typeof ListBrokersResponseSchema>

export const ListOfConfigurationRevisionSchema = v.array(ConfigurationRevisionSchema)

export type ListOfConfigurationRevisionSchema = v.InferOutput<
  typeof ListOfConfigurationRevisionSchema
>

export const ListConfigurationRevisionsResponseSchema = v.partial(
  v.object({
    ConfigurationId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique ID that Amazon MQ generates for the configuration.'),
      ),
    ]),
    MaxResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of configuration revisions that can be returned per page (20 by default). This value must be an integer from 5 to 100.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
        ),
      ),
    ]),
    Revisions: v.intersect([
      ListOfConfigurationRevisionSchema,
      v.pipe(v.any(), v.description('The list of all revisions for the specified configuration.')),
    ]),
  }),
)

export type ListConfigurationRevisionsResponseSchema = v.InferOutput<
  typeof ListConfigurationRevisionsResponseSchema
>

export const ConfigurationSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Required. The ARN of the configuration.')),
    ]),
    AuthenticationStrategy: v.intersect([
      AuthenticationStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional. The authentication strategy associated with the configuration. The default is SIMPLE.',
        ),
      ),
    ]),
    Created: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('Required. The date and time of the configuration revision.')),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Required. The description of the configuration.')),
    ]),
    EngineType: v.intersect([
      EngineTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The type of broker engine. Currently, Amazon MQ supports ACTIVEMQ and RABBITMQ.',
        ),
      ),
    ]),
    EngineVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The broker engine\'s version. For a list of supported engine versions, see, <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
        ),
      ),
    ]),
    Id: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Required. The unique ID that Amazon MQ generates for the configuration.'),
      ),
    ]),
    LatestRevision: v.intersect([
      ConfigurationRevisionSchema,
      v.pipe(v.any(), v.description('Required. The latest revision of the configuration.')),
    ]),
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(v.any(), v.description('The list of all tags associated with this configuration.')),
      ]),
    ),
  }),
  v.description('Returns information about all configurations.'),
)

export type ConfigurationSchema = v.InferOutput<typeof ConfigurationSchema>

export const ListOfConfigurationSchema = v.array(ConfigurationSchema)

export type ListOfConfigurationSchema = v.InferOutput<typeof ListOfConfigurationSchema>

export const ListConfigurationsResponseSchema = v.partial(
  v.object({
    Configurations: v.intersect([
      ListOfConfigurationSchema,
      v.pipe(v.any(), v.description('The list of all revisions for the specified configuration.')),
    ]),
    MaxResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of configurations that Amazon MQ can return per page (20 by default). This value must be an integer from 5 to 100.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
        ),
      ),
    ]),
  }),
)

export type ListConfigurationsResponseSchema = v.InferOutput<
  typeof ListConfigurationsResponseSchema
>

export const ListTagsResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(v.any(), v.description('The key-value pair for the resource tag.')),
    ]),
  }),
)

export type ListTagsResponseSchema = v.InferOutput<typeof ListTagsResponseSchema>

export const ListUsersResponseSchema = v.partial(
  v.object({
    BrokerId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Required. The unique ID that Amazon MQ generates for the broker.'),
      ),
    ]),
    MaxResults: v.intersect([
      IntegerMin5Max100Schema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The maximum number of ActiveMQ users that can be returned per page (20 by default). This value must be an integer from 5 to 100.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
        ),
      ),
    ]),
    Users: v.intersect([
      ListOfUserSummarySchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The list of all ActiveMQ usernames for the specified broker. Does not apply to RabbitMQ brokers.',
        ),
      ),
    ]),
  }),
)

export type ListUsersResponseSchema = v.InferOutput<typeof ListUsersResponseSchema>

export const PromoteResponseSchema = v.partial(
  v.object({
    BrokerId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique ID that Amazon MQ generates for the broker.')),
    ]),
  }),
)

export type PromoteResponseSchema = v.InferOutput<typeof PromoteResponseSchema>

export const RebootBrokerResponseSchema = v.partial(v.object({}))

export type RebootBrokerResponseSchema = v.InferOutput<typeof RebootBrokerResponseSchema>

export const LogsSchema = v.pipe(
  v.partial(
    v.object({
      Audit: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables audit logging. Every user management action made using JMX or the ActiveMQ Web Console is logged. Does not apply to RabbitMQ brokers.',
          ),
        ),
      ]),
      General: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Enables general logging.')),
      ]),
    }),
  ),
  v.description('The list of information about logs to be enabled for the specified broker.'),
)

export type LogsSchema = v.InferOutput<typeof LogsSchema>

export const UpdateBrokerResponseSchema = v.partial(
  v.object({
    AuthenticationStrategy: v.intersect([
      AuthenticationStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
        ),
      ),
    ]),
    AutoMinorVersionUpgrade: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new boolean value that specifies whether broker engines automatically upgrade to new minor versions as new versions are released and supported by Amazon MQ.',
        ),
      ),
    ]),
    BrokerId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Required. The unique ID that Amazon MQ generates for the broker.'),
      ),
    ]),
    Configuration: v.intersect([
      ConfigurationIdSchema,
      v.pipe(v.any(), v.description('The ID of the updated configuration.')),
    ]),
    EngineVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The broker engine version to upgrade to. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
        ),
      ),
    ]),
    HostInstanceType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The broker\'s host instance type to upgrade to. For a list of supported instance types, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker.html#broker-instance-types">Broker instance types</a>.',
        ),
      ),
    ]),
    LdapServerMetadata: v.intersect([
      LdapServerMetadataOutputSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker. Does not apply to RabbitMQ brokers.',
        ),
      ),
    ]),
    Logs: v.intersect([
      LogsSchema,
      v.pipe(
        v.any(),
        v.description('The list of information about logs to be enabled for the specified broker.'),
      ),
    ]),
    MaintenanceWindowStartTime: v.intersect([
      WeeklyStartTimeSchema,
      v.pipe(v.any(), v.description('The parameters that determine the WeeklyStartTime.')),
    ]),
    SecurityGroups: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of security groups (1 minimum, 5 maximum) that authorizes connections to brokers.',
        ),
      ),
    ]),
    DataReplicationMetadata: v.intersect([
      DataReplicationMetadataOutputSchema,
      v.pipe(
        v.any(),
        v.description(
          'The replication details of the data replication-enabled broker. Only returned if dataReplicationMode is set to CRDR.',
        ),
      ),
    ]),
    DataReplicationMode: v.intersect([
      DataReplicationModeSchema,
      v.pipe(
        v.any(),
        v.description('Describes whether this broker is a part of a data replication pair.'),
      ),
    ]),
    PendingDataReplicationMetadata: v.intersect([
      DataReplicationMetadataOutputSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pending replication details of the data replication-enabled broker. Only returned if pendingDataReplicationMode is set to CRDR.',
        ),
      ),
    ]),
    PendingDataReplicationMode: v.intersect([
      DataReplicationModeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes whether this broker will be a part of a data replication pair after reboot.',
        ),
      ),
    ]),
  }),
)

export type UpdateBrokerResponseSchema = v.InferOutput<typeof UpdateBrokerResponseSchema>

export const SanitizationWarningReasonSchema = v.pipe(
  v.picklist([
    'DISALLOWED_ELEMENT_REMOVED',
    'DISALLOWED_ATTRIBUTE_REMOVED',
    'INVALID_ATTRIBUTE_VALUE_REMOVED',
  ]),
  v.description('The reason for which the configuration elements or attributes were sanitized.'),
)

export type SanitizationWarningReasonSchema = v.InferOutput<typeof SanitizationWarningReasonSchema>

export const SanitizationWarningSchema = v.pipe(
  v.object({
    AttributeName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the configuration attribute that has been sanitized.'),
        ),
      ]),
    ),
    ElementName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the configuration element that has been sanitized.'),
        ),
      ]),
    ),
    Reason: v.intersect([
      SanitizationWarningReasonSchema,
      v.pipe(
        v.any(),
        v.description(
          'The reason for which the configuration elements or attributes were sanitized.',
        ),
      ),
    ]),
  }),
  v.description(
    'Returns information about the configuration element or attribute that was sanitized in the configuration.',
  ),
)

export type SanitizationWarningSchema = v.InferOutput<typeof SanitizationWarningSchema>

export const ListOfSanitizationWarningSchema = v.array(SanitizationWarningSchema)

export type ListOfSanitizationWarningSchema = v.InferOutput<typeof ListOfSanitizationWarningSchema>

export const UpdateConfigurationResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the configuration.')),
    ]),
    Created: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('Required. The date and time of the configuration.')),
    ]),
    Id: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique ID that Amazon MQ generates for the configuration.'),
      ),
    ]),
    LatestRevision: v.intersect([
      ConfigurationRevisionSchema,
      v.pipe(v.any(), v.description('The latest revision of the configuration.')),
    ]),
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
        ),
      ),
    ]),
    Warnings: v.intersect([
      ListOfSanitizationWarningSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of the first 20 warnings about the configuration elements or attributes that were sanitized.',
        ),
      ),
    ]),
  }),
)

export type UpdateConfigurationResponseSchema = v.InferOutput<
  typeof UpdateConfigurationResponseSchema
>

export const UpdateUserResponseSchema = v.partial(v.object({}))

export type UpdateUserResponseSchema = v.InferOutput<typeof UpdateUserResponseSchema>

export const LdapServerMetadataInputSchema = v.pipe(
  v.object({
    Hosts: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the location of the LDAP server such as Directory Service for Microsoft Active Directory. Optional failover server.',
        ),
      ),
    ]),
    RoleBase: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The distinguished name of the node in the directory information tree (DIT) to search for roles or groups. For example, ou=group, ou=corp, dc=corp,\n                  dc=example, dc=com.',
        ),
      ),
    ]),
    RoleName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the LDAP attribute that identifies the group name attribute in the object returned from the group membership query.',
          ),
        ),
      ]),
    ),
    RoleSearchMatching: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The LDAP search filter used to find roles within the roleBase. The distinguished name of the user matched by userSearchMatching is substituted into the {0} placeholder in the search filter. The client's username is substituted into the {1} placeholder. For example, if you set this option to (member=uid={1})for the user janedoe, the search filter becomes (member=uid=janedoe) after string substitution. It matches all role entries that have a member attribute equal to uid=janedoe under the subtree selected by the roleBase.",
        ),
      ),
    ]),
    RoleSearchSubtree: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'The directory search scope for the role. If set to true, scope is to search the entire subtree.',
          ),
        ),
      ]),
    ),
    ServiceAccountPassword: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Service account password. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
        ),
      ),
    ]),
    ServiceAccountUsername: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Service account username. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
        ),
      ),
    ]),
    UserBase: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Select a particular subtree of the directory information tree (DIT) to search for user entries. The subtree is specified by a DN, which specifies the base node of the subtree. For example, by setting this option to ou=Users,ou=corp, dc=corp,\n                  dc=example, dc=com, the search for user entries is restricted to the subtree beneath ou=Users, ou=corp, dc=corp, dc=example, dc=com.',
        ),
      ),
    ]),
    UserRoleName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the name of the LDAP attribute for the user group membership.'),
        ),
      ]),
    ),
    UserSearchMatching: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The LDAP search filter used to find users within the userBase. The client's username is substituted into the {0} placeholder in the search filter. For example, if this option is set to (uid={0}) and the received username is janedoe, the search filter becomes (uid=janedoe) after string substitution. It will result in matching an entry like uid=janedoe, ou=Users,ou=corp, dc=corp, dc=example,\n                  dc=com.",
        ),
      ),
    ]),
    UserSearchSubtree: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'The directory search scope for the user. If set to true, scope is to search the entire subtree.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker.</p> <important><p>Does not apply to RabbitMQ brokers.</p></important>',
  ),
)

export type LdapServerMetadataInputSchema = v.InferOutput<typeof LdapServerMetadataInputSchema>

export const ListOfUserSchema = v.array(UserSchema)

export type ListOfUserSchema = v.InferOutput<typeof ListOfUserSchema>

export const CreateBrokerRequestSchema = v.pipe(
  v.object({
    AuthenticationStrategy: v.optional(
      v.intersect([
        AuthenticationStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
          ),
        ),
      ]),
    ),
    AutoMinorVersionUpgrade: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot. Set to true by default, if no value is specified.',
        ),
      ),
    ]),
    BrokerName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Required. The broker's name. This value must be unique in your Amazon Web Services account, 1-50 characters long, must contain only letters, numbers, dashes, and underscores, and must not contain white spaces, brackets, wildcard characters, or special characters.</p> <important><p>Do not add personally identifiable information (PII) or other confidential or sensitive information in broker names. Broker names are accessible to other Amazon Web Services services, including CloudWatch Logs. Broker names are not intended to be used for private or sensitive data.</p></important>",
        ),
      ),
    ]),
    Configuration: v.optional(
      v.intersect([
        ConfigurationIdSchema,
        v.pipe(v.any(), v.description('A list of information about the configuration.')),
      ]),
    ),
    CreatorRequestId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The unique ID that the requester receives for the created broker. Amazon MQ passes your ID with the API action.</p> <note><p>We recommend using a Universally Unique Identifier (UUID) for the creatorRequestId. You may omit the creatorRequestId if your application doesn't require idempotency.</p></note>",
          ),
        ),
      ]),
    ),
    DeploymentMode: v.intersect([
      DeploymentModeSchema,
      v.pipe(v.any(), v.description("Required. The broker's deployment mode.")),
    ]),
    EncryptionOptions: v.optional(
      v.intersect([
        EncryptionOptionsSchema,
        v.pipe(v.any(), v.description('Encryption options for the broker.')),
      ]),
    ),
    EngineType: v.intersect([
      EngineTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The type of broker engine. Currently, Amazon MQ supports ACTIVEMQ and RABBITMQ.',
        ),
      ),
    ]),
    EngineVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
        ),
      ),
    ]),
    HostInstanceType: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("Required. The broker's instance type.")),
    ]),
    LdapServerMetadata: v.optional(
      v.intersect([
        LdapServerMetadataInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker. Does not apply to RabbitMQ brokers.',
          ),
        ),
      ]),
    ),
    Logs: v.optional(
      v.intersect([
        LogsSchema,
        v.pipe(v.any(), v.description('Enables Amazon CloudWatch logging for brokers.')),
      ]),
    ),
    MaintenanceWindowStartTime: v.optional(
      v.intersect([
        WeeklyStartTimeSchema,
        v.pipe(v.any(), v.description('The parameters that determine the WeeklyStartTime.')),
      ]),
    ),
    PubliclyAccessible: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Enables connections from applications outside of the VPC that hosts the broker's subnets. Set to false by default, if no value is provided.",
        ),
      ),
    ]),
    SecurityGroups: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of rules (1 minimum, 125 maximum) that authorize connections to brokers.',
          ),
        ),
      ]),
    ),
    StorageType: v.optional(
      v.intersect([
        BrokerStorageTypeSchema,
        v.pipe(v.any(), v.description("The broker's storage type.")),
      ]),
    ),
    SubnetIds: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of groups that define which subnets and IP ranges the broker can use from different Availability Zones. If you specify more than one subnet, the subnets must be in different Availability Zones. Amazon MQ will not be able to create VPC endpoints for your broker with multiple subnets in the same Availability Zone. A SINGLE_INSTANCE deployment requires one subnet (for example, the default subnet). An ACTIVE_STANDBY_MULTI_AZ Amazon MQ for ActiveMQ deployment requires two subnets. A CLUSTER_MULTI_AZ Amazon MQ for RabbitMQ deployment has no subnet requirements when deployed with public accessibility. Deployment without public accessibility requires at least one subnet.</p> <important><p>If you specify subnets in a <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-sharing.html">shared VPC</a> for a RabbitMQ broker, the associated VPC to which the specified subnets belong must be owned by your Amazon Web Services account. Amazon MQ will not be able to create VPC endpoints in VPCs that are not owned by your Amazon Web Services account.</p></important>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(v.any(), v.description('Create tags when creating the broker.')),
      ]),
    ),
    Users: v.intersect([
      ListOfUserSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of broker users (persons or applications) who can access queues and topics. For Amazon MQ for RabbitMQ brokers, one and only one administrative user is accepted and created when a broker is first provisioned. All subsequent broker users are created by making RabbitMQ API calls directly to brokers or via the RabbitMQ web console.',
        ),
      ),
    ]),
    DataReplicationMode: v.optional(
      v.intersect([
        DataReplicationModeSchema,
        v.pipe(
          v.any(),
          v.description('Defines whether this broker is a part of a data replication pair.'),
        ),
      ]),
    ),
    DataReplicationPrimaryBrokerArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the primary broker that is used to replicate data from in a data replication pair, and is applied to the replica broker. Must be set when dataReplicationMode is set to CRDR.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Creates a broker using the specified properties.'),
)

export type CreateBrokerRequestSchema = v.InferOutput<typeof CreateBrokerRequestSchema>

export const CreateConfigurationRequestSchema = v.pipe(
  v.object({
    AuthenticationStrategy: v.optional(
      v.intersect([
        AuthenticationStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. The authentication strategy associated with the configuration. The default is SIMPLE.',
          ),
        ),
      ]),
    ),
    EngineType: v.intersect([
      EngineTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The type of broker engine. Currently, Amazon MQ supports ACTIVEMQ and RABBITMQ.',
        ),
      ),
    ]),
    EngineVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
        ),
      ),
    ]),
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(v.any(), v.description('Create tags when creating the configuration.')),
      ]),
    ),
  }),
  v.description(
    'Creates a new configuration for the specified configuration name. Amazon MQ uses the default configuration (the engine type and version).',
  ),
)

export type CreateConfigurationRequestSchema = v.InferOutput<
  typeof CreateConfigurationRequestSchema
>

export const CreateTagsRequestSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        MapOfStringSchema,
        v.pipe(v.any(), v.description('The key-value pair for the resource tag.')),
      ]),
    }),
  ),
  v.description('A map of the key-value pairs for the resource tag.'),
)

export type CreateTagsRequestSchema = v.InferOutput<typeof CreateTagsRequestSchema>

export const CreateUserRequestSchema = v.pipe(
  v.object({
    ConsoleAccess: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Enables access to the ActiveMQ Web Console for the ActiveMQ user.'),
        ),
      ]),
    ),
    Groups: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
          ),
        ),
      ]),
    ),
    Password: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required. The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
        ),
      ),
    ]),
    ReplicationUser: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Defines if this user is intended for CRDR replication purposes.'),
        ),
      ]),
    ),
  }),
  v.description('Creates a new ActiveMQ user.'),
)

export type CreateUserRequestSchema = v.InferOutput<typeof CreateUserRequestSchema>

export const DeleteBrokerRequestSchema = v.partial(v.object({}))

export type DeleteBrokerRequestSchema = v.InferOutput<typeof DeleteBrokerRequestSchema>

export const DeleteTagsRequestSchema = v.partial(v.object({}))

export type DeleteTagsRequestSchema = v.InferOutput<typeof DeleteTagsRequestSchema>

export const DeleteUserRequestSchema = v.partial(v.object({}))

export type DeleteUserRequestSchema = v.InferOutput<typeof DeleteUserRequestSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const DescribeBrokerEngineTypesRequestSchema = v.partial(v.object({}))

export type DescribeBrokerEngineTypesRequestSchema = v.InferOutput<
  typeof DescribeBrokerEngineTypesRequestSchema
>

export const DescribeBrokerInstanceOptionsRequestSchema = v.partial(v.object({}))

export type DescribeBrokerInstanceOptionsRequestSchema = v.InferOutput<
  typeof DescribeBrokerInstanceOptionsRequestSchema
>

export const DescribeBrokerRequestSchema = v.partial(v.object({}))

export type DescribeBrokerRequestSchema = v.InferOutput<typeof DescribeBrokerRequestSchema>

export const DescribeConfigurationRequestSchema = v.partial(v.object({}))

export type DescribeConfigurationRequestSchema = v.InferOutput<
  typeof DescribeConfigurationRequestSchema
>

export const DescribeConfigurationRevisionRequestSchema = v.partial(v.object({}))

export type DescribeConfigurationRevisionRequestSchema = v.InferOutput<
  typeof DescribeConfigurationRevisionRequestSchema
>

export const DescribeUserRequestSchema = v.partial(v.object({}))

export type DescribeUserRequestSchema = v.InferOutput<typeof DescribeUserRequestSchema>

export const ListBrokersRequestSchema = v.partial(v.object({}))

export type ListBrokersRequestSchema = v.InferOutput<typeof ListBrokersRequestSchema>

export const ListConfigurationRevisionsRequestSchema = v.partial(v.object({}))

export type ListConfigurationRevisionsRequestSchema = v.InferOutput<
  typeof ListConfigurationRevisionsRequestSchema
>

export const ListConfigurationsRequestSchema = v.partial(v.object({}))

export type ListConfigurationsRequestSchema = v.InferOutput<typeof ListConfigurationsRequestSchema>

export const ListTagsRequestSchema = v.partial(v.object({}))

export type ListTagsRequestSchema = v.InferOutput<typeof ListTagsRequestSchema>

export const ListUsersRequestSchema = v.partial(v.object({}))

export type ListUsersRequestSchema = v.InferOutput<typeof ListUsersRequestSchema>

export const PromoteModeSchema = v.pipe(
  v.picklist(['SWITCHOVER', 'FAILOVER']),
  v.description('The Promote mode requested.'),
)

export type PromoteModeSchema = v.InferOutput<typeof PromoteModeSchema>

export const PromoteRequestSchema = v.pipe(
  v.object({
    Mode: v.intersect([
      PromoteModeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Promote mode requested. Note: Valid values for the parameter are SWITCHOVER, FAILOVER.',
        ),
      ),
    ]),
  }),
  v.description('Promotes a data replication replica broker to the primary broker role.'),
)

export type PromoteRequestSchema = v.InferOutput<typeof PromoteRequestSchema>

export const RebootBrokerRequestSchema = v.partial(v.object({}))

export type RebootBrokerRequestSchema = v.InferOutput<typeof RebootBrokerRequestSchema>

export const UpdateBrokerRequestSchema = v.pipe(
  v.partial(
    v.object({
      AuthenticationStrategy: v.intersect([
        AuthenticationStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
          ),
        ),
      ]),
      AutoMinorVersionUpgrade: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot.',
          ),
        ),
      ]),
      Configuration: v.intersect([
        ConfigurationIdSchema,
        v.pipe(v.any(), v.description('A list of information about the configuration.')),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The broker engine version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
          ),
        ),
      ]),
      HostInstanceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The broker\'s host instance type to upgrade to. For a list of supported instance types, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker.html#broker-instance-types">Broker instance types</a>.',
          ),
        ),
      ]),
      LdapServerMetadata: v.intersect([
        LdapServerMetadataInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker. Does not apply to RabbitMQ brokers.',
          ),
        ),
      ]),
      Logs: v.intersect([
        LogsSchema,
        v.pipe(v.any(), v.description('Enables Amazon CloudWatch logging for brokers.')),
      ]),
      MaintenanceWindowStartTime: v.intersect([
        WeeklyStartTimeSchema,
        v.pipe(v.any(), v.description('The parameters that determine the WeeklyStartTime.')),
      ]),
      SecurityGroups: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of security groups (1 minimum, 5 maximum) that authorizes connections to brokers.',
          ),
        ),
      ]),
      DataReplicationMode: v.intersect([
        DataReplicationModeSchema,
        v.pipe(
          v.any(),
          v.description('Defines whether this broker is a part of a data replication pair.'),
        ),
      ]),
    }),
  ),
  v.description('Updates the broker using the specified properties.'),
)

export type UpdateBrokerRequestSchema = v.InferOutput<typeof UpdateBrokerRequestSchema>

export const UpdateConfigurationRequestSchema = v.pipe(
  v.object({
    Data: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amazon MQ for Active MQ: The base64-encoded XML configuration. Amazon MQ for RabbitMQ: the base64-encoded Cuttlefish configuration.',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the configuration.')),
      ]),
    ),
  }),
  v.description('Updates the specified configuration.'),
)

export type UpdateConfigurationRequestSchema = v.InferOutput<
  typeof UpdateConfigurationRequestSchema
>

export const UpdateUserRequestSchema = v.pipe(
  v.partial(
    v.object({
      ConsoleAccess: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Enables access to the the ActiveMQ Web Console for the ActiveMQ user.'),
        ),
      ]),
      Groups: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
          ),
        ),
      ]),
      Password: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
          ),
        ),
      ]),
      ReplicationUser: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Defines whether the user is intended for data replication.'),
        ),
      ]),
    }),
  ),
  v.description('Updates the information for an ActiveMQ user.'),
)

export type UpdateUserRequestSchema = v.InferOutput<typeof UpdateUserRequestSchema>
