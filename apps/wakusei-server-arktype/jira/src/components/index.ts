import { type, scope } from 'arktype'

export const ActorInputBeanSchema = type({
  'group?': type('string[]').describe(
    'The name of the group to add as a default actor. This parameter cannot be used with the `groupId` parameter. As a group\'s name can change,use of `groupId` is recommended. This parameter accepts a comma-separated list. For example, `"group":["project-admin", "jira-developers"]`.',
  ),
  'groupId?': type('string[]').describe(
    'The ID of the group to add as a default actor. This parameter cannot be used with the `group` parameter This parameter accepts a comma-separated list. For example, `"groupId":["77f6ab39-e755-4570-a6ae-2d7a8df0bcb8", "0c011f85-69ed-49c4-a801-3b18d0f771bc"]`.',
  ),
  'user?': type('string[]').describe(
    'The account IDs of the users to add as default actors. This parameter accepts a comma-separated list. For example, `"user":["5b10a2844c20165700ede21g", "5b109f2e9729b51b54dc274d"]`.',
  ),
  '+': 'reject',
})

export type ActorInputBeanSchema = typeof ActorInputBeanSchema.infer

export const ActorsMapSchema = type({
  'group?': type('string[]').describe(
    "The name of the group to add. This parameter cannot be used with the `groupId` parameter. As a group's name can change, use of `groupId` is recommended.",
  ),
  'groupId?': type('string[]').describe(
    'The ID of the group to add. This parameter cannot be used with the `group` parameter.',
  ),
  'user?': type('string[]').describe('The user account ID of the user to add.'),
  '+': 'reject',
})

export type ActorsMapSchema = typeof ActorsMapSchema.infer

export const AddAtlassianTeamRequestSchema = type({
  'capacity?': type('number').describe('The capacity for the Atlassian team.'),
  id: type('string').describe('The Atlassian team ID.'),
  'issueSourceId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the issue source for the Atlassian team.'),
  planningStyle: type("'Scrum' | 'Kanban'").describe(
    'The planning style for the Atlassian team. This must be "Scrum" or "Kanban".',
  ),
  'sprintLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The sprint length for the Atlassian team.'),
  '+': 'reject',
})

export type AddAtlassianTeamRequestSchema = typeof AddAtlassianTeamRequestSchema.infer

export const AddFieldBeanSchema = type({
  fieldId: type('string').describe('The ID of the field to add.'),
  '+': 'reject',
})

export type AddFieldBeanSchema = typeof AddFieldBeanSchema.infer

export const AddGroupBeanSchema = type({
  name: type('string').describe('The name of the group.'),
  '+': 'delete',
})

export type AddGroupBeanSchema = typeof AddGroupBeanSchema.infer

export const AddIssueTypesToContextSchema = type({
  'isAnyIssueType?': type('boolean').describe(
    'Whether to replace applicability with all issue types. Mutually exclusive with specific issueTypeIds. Defaults to false.',
  ),
  'issueTypeIds?': type(
    type(
      type('string | null').describe(
        'The issue type IDs to add. Optional when isAnyIssueType is true.',
      ),
    ).array(),
  )
    .or('null')
    .describe('The issue type IDs to add. Optional when isAnyIssueType is true.'),
  '+': 'reject',
})

export type AddIssueTypesToContextSchema = typeof AddIssueTypesToContextSchema.infer

export const NotificationSchemeEventTypeIdSchema = type({
  id: type('string').describe('The ID of the notification scheme event.'),
  '+': 'delete',
}).describe('The ID of an event that is being mapped to notifications.')

export type NotificationSchemeEventTypeIdSchema = typeof NotificationSchemeEventTypeIdSchema.infer

export const NotificationSchemeNotificationDetailsSchema = type({
  notificationType: type('string').describe(
    'The notification type, e.g `CurrentAssignee`, `Group`, `EmailAddress`.',
  ),
  'parameter?': type('string').describe(
    'The value corresponding to the specified notification type.',
  ),
  '+': 'delete',
}).describe('Details of a notification within a notification scheme.')

export type NotificationSchemeNotificationDetailsSchema =
  typeof NotificationSchemeNotificationDetailsSchema.infer

export const NotificationSchemeEventDetailsSchema = type({
  event: NotificationSchemeEventTypeIdSchema.describe('The ID of the event.'),
  notifications: type(NotificationSchemeNotificationDetailsSchema)
    .array()
    .describe('The list of notifications mapped to a specified event.'),
  '+': 'delete',
}).describe('Details of a notification scheme event.')

export type NotificationSchemeEventDetailsSchema = typeof NotificationSchemeEventDetailsSchema.infer

export const AddNotificationsDetailsSchema = type({
  notificationSchemeEvents: type(NotificationSchemeEventDetailsSchema)
    .array()
    .describe('The list of notifications which should be added to the notification scheme.'),
  '+': 'delete',
}).describe('Details of notifications which should be added to the notification scheme.')

export type AddNotificationsDetailsSchema = typeof AddNotificationsDetailsSchema.infer

export const SecuritySchemeLevelMemberBeanSchema = type({
  'parameter?': type('string').describe('The value corresponding to the specified member type.'),
  type: type('string').describe(
    'The issue security level member type, e.g `reporter`, `group`, `user`, `projectrole`, `applicationRole`.',
  ),
  '+': 'reject',
})

export type SecuritySchemeLevelMemberBeanSchema = typeof SecuritySchemeLevelMemberBeanSchema.infer

export const SecuritySchemeLevelBeanSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('The description of the issue security scheme level.'),
  'isDefault?': type('boolean').describe(
    'Specifies whether the level is the default level. False by default.',
  ),
  'members?': type(SecuritySchemeLevelMemberBeanSchema)
    .array()
    .describe(
      'The list of level members which should be added to the issue security scheme level.',
    ),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the issue security scheme level. Must be unique.'),
  '+': 'reject',
})

export type SecuritySchemeLevelBeanSchema = typeof SecuritySchemeLevelBeanSchema.infer

export const AddSecuritySchemeLevelsRequestBeanSchema = type({
  'levels?': type(SecuritySchemeLevelBeanSchema)
    .array()
    .describe('The list of scheme levels which should be added to the security scheme.'),
  '+': 'reject',
})

export type AddSecuritySchemeLevelsRequestBeanSchema =
  typeof AddSecuritySchemeLevelsRequestBeanSchema.infer

export const AnnouncementBannerConfigurationSchema = type({
  'hashId?': type('string').describe(
    'Hash of the banner data. The client detects updates by comparing hash IDs.',
  ),
  'isDismissible?': type('boolean').describe(
    'Flag indicating if the announcement banner can be dismissed by the user.',
  ),
  'isEnabled?': type('boolean').describe(
    'Flag indicating if the announcement banner is enabled or not.',
  ),
  'message?': type('string').describe('The text on the announcement banner.'),
  'visibility?': type("'public' | 'private'").describe('Visibility of the announcement banner.'),
  '+': 'reject',
}).describe('Announcement banner configuration.')

export type AnnouncementBannerConfigurationSchema =
  typeof AnnouncementBannerConfigurationSchema.infer

export const AnnouncementBannerConfigurationUpdateSchema = type({
  'isDismissible?': type('boolean').describe(
    'Flag indicating if the announcement banner can be dismissed by the user.',
  ),
  'isEnabled?': type('boolean').describe(
    'Flag indicating if the announcement banner is enabled or not.',
  ),
  'message?': type('string').describe('The text on the announcement banner.'),
  'visibility?': type('string').describe(
    'Visibility of the announcement banner. Can be public or private.',
  ),
  '+': 'reject',
}).describe('Configuration of the announcement banner.')

export type AnnouncementBannerConfigurationUpdateSchema =
  typeof AnnouncementBannerConfigurationUpdateSchema.infer

export const RuleConfigurationSchema = type({
  'disabled?': type('boolean').describe('Whether the rule is disabled.'),
  'tag?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'A tag used to filter rules in [Get workflow transition rule configurations](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflow-transition-rules/#api-rest-api-3-workflow-rule-config-get).',
    ),
  value: type('string').describe(
    'Configuration of the rule, as it is stored by the Connect or the Forge app on the rule configuration page.',
  ),
  '+': 'reject',
}).describe('A rule configuration.')

export type RuleConfigurationSchema = typeof RuleConfigurationSchema.infer

export const WorkflowTransitionSchema = type({
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The transition ID.',
  ),
  name: type('string').describe('The transition name.'),
  '+': 'reject',
}).describe('A workflow transition.')

export type WorkflowTransitionSchema = typeof WorkflowTransitionSchema.infer

export const AppWorkflowTransitionRuleSchema = type({
  configuration: RuleConfigurationSchema,
  id: type('string').describe('The ID of the transition rule.'),
  key: type('string').describe(
    'The key of the rule, as defined in the Connect or the Forge app descriptor.',
  ),
  'transition?': WorkflowTransitionSchema,
  '+': 'reject',
}).describe('A workflow transition rule.')

export type AppWorkflowTransitionRuleSchema = typeof AppWorkflowTransitionRuleSchema.infer

export const ApplicationSchema = type({
  'name?': type('string').describe(
    'The name of the application. Used in conjunction with the (remote) object icon title to display a tooltip for the link\'s icon. The tooltip takes the format "\\[application name\\] icon title". Blank items are excluded from the tooltip title. If both items are blank, the icon tooltop displays as "Web Link". Grouping and sorting of links may place links without an application name last.',
  ),
  'type?': type('string').describe(
    'The name-spaced type of the application, used by registered rendering apps.',
  ),
  '+': 'delete',
}).describe('The application the linked item is in.')

export type ApplicationSchema = typeof ApplicationSchema.infer

export const ApplicationPropertySchema = type({
  'allowedValues?': type('string[]').describe('The allowed values, if applicable.'),
  'defaultValue?': type('string').describe('The default value of the application property.'),
  'desc?': type('string').describe('The description of the application property.'),
  'example?': 'string',
  'id?': type('string').describe(
    'The ID of the application property. The ID and key are the same.',
  ),
  'key?': type('string').describe(
    'The key of the application property. The ID and key are the same.',
  ),
  'name?': type('string').describe('The name of the application property.'),
  'type?': type('string').describe('The data type of the application property.'),
  'value?': type('string').describe('The new value.'),
  '+': 'reject',
}).describe('Details of an application property.')

export type ApplicationPropertySchema = typeof ApplicationPropertySchema.infer

export const GroupNameSchema = type({
  'groupId?': type('string | null').describe(
    'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
  ),
  'name?': type('string').describe('The name of group.'),
  'self?': type('string.url').describe('The URL for these group details.'),
  '+': 'reject',
}).describe('Details about a group.')

export type GroupNameSchema = typeof GroupNameSchema.infer

export const ApplicationRoleSchema = type({
  'defaultGroups?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      "The groups that are granted default access for this application role. As a group's name can change, use of `defaultGroupsDetails` is recommended to identify a groups.",
    ),
  'defaultGroupsDetails?': type(GroupNameSchema)
    .array()
    .describe('The groups that are granted default access for this application role.'),
  'defined?': type('boolean').describe('Deprecated.'),
  'groupDetails?': type(GroupNameSchema)
    .array()
    .describe('The groups associated with the application role.'),
  'groups?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      "The groups associated with the application role. As a group's name can change, use of `groupDetails` is recommended to identify a groups.",
    ),
  'hasUnlimitedSeats?': 'boolean',
  'key?': type('string').describe('The key of the application role.'),
  'name?': type('string').describe('The display name of the application role.'),
  'numberOfSeats?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum count of users on your license.',
  ),
  'platform?': type('boolean').describe(
    'Indicates if the application role belongs to Jira platform (`jira-core`).',
  ),
  'remainingSeats?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The count of users remaining on your license.',
  ),
  'selectedByDefault?': type('boolean').describe(
    'Determines whether this application role should be selected by default on user creation.',
  ),
  'userCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of users counting against your license.',
  ),
  'userCountDescription?': type('string').describe(
    'The [type of users](https://confluence.atlassian.com/x/lRW3Ng) being counted against your license.',
  ),
  '+': 'reject',
}).describe('Details of an application role.')

export type ApplicationRoleSchema = typeof ApplicationRoleSchema.infer

export const ApprovalConfigurationSchema = type(
  type({
    active: type("'true' | 'false'").describe('Whether the approval configuration is active.'),
    conditionType: type("'number' | 'percent' | 'numberPerPrincipal'").describe(
      'How the required approval count is calculated. It may be configured to require a specific number of approvals, or approval by a percentage of approvers. If the approvers source field is Approver groups, you can configure how many approvals per group are required for the request to be approved. The number will be the same across all groups.',
    ),
    conditionValue: type('string').describe(
      'The number or percentage of approvals required for a request to be approved. If `conditionType` is `number`, the value must be 20 or less. If `conditionType` is `percent`, the value must be 100 or less.',
    ),
    'exclude?': type(
      type(
        type("'assignee' | 'reporter' | null").describe(
          'A list of roles that should be excluded as possible approvers.',
        ),
      ).array(),
    )
      .or('null')
      .describe('A list of roles that should be excluded as possible approvers.'),
    fieldId: type('string').describe(
      'The custom field ID of the "Approvers" or "Approver Groups" field.',
    ),
    'prePopulatedFieldId?': type('string | null').describe(
      'The custom field ID of the field used to pre-populate the Approver field. Only supports the "Affected Services" field.',
    ),
    transitionApproved: type('string').describe(
      'The numeric ID of the transition to be executed if the request is approved.',
    ),
    transitionRejected: type('string').describe(
      'The numeric ID of the transition to be executed if the request is declined.',
    ),
    '+': 'reject',
  }),
)
  .or('null')
  .describe(
    'The approval configuration of a status within a workflow. Applies only to Jira Service Management approvals.',
  )

export type ApprovalConfigurationSchema = typeof ApprovalConfigurationSchema.infer

export const ApprovalConfigurationPreviewSchema = type({
  'active?': type('string').describe('The active approval configuration.'),
  'transitionApproved?': type('string').describe('The transition ID for approved state.'),
  'transitionRejected?': type('string').describe('The transition ID for rejected state.'),
  '+': 'reject',
}).describe('Approval configuration.')

export type ApprovalConfigurationPreviewSchema = typeof ApprovalConfigurationPreviewSchema.infer

export const ArchiveIssueAsyncRequestSchema = type({ 'jql?': 'string', '+': 'reject' })

export type ArchiveIssueAsyncRequestSchema = typeof ArchiveIssueAsyncRequestSchema.infer

export const DateRangeFilterRequestSchema = type({
  dateAfter: type('string').describe(
    'List issues archived after a specified date, passed in the YYYY-MM-DD format.',
  ),
  dateBefore: type('string').describe(
    'List issues archived before a specified date provided in the YYYY-MM-DD format.',
  ),
  '+': 'reject',
}).describe('List issues archived within a specified date range.')

export type DateRangeFilterRequestSchema = typeof DateRangeFilterRequestSchema.infer

export const ArchivedIssuesFilterRequestSchema = type({
  'archivedBy?': type('string[]').describe(
    'List archived issues archived by a specified account ID.',
  ),
  'archivedDateRange?': DateRangeFilterRequestSchema,
  'issueTypes?': type('string[]').describe('List archived issues with a specified issue type ID.'),
  'projects?': type('string[]').describe('List archived issues with a specified project key.'),
  'reporters?': type('string[]').describe(
    'List archived issues where the reporter is a specified account ID.',
  ),
  '+': 'delete',
}).describe('Details of a filter for exporting archived issues.')

export type ArchivedIssuesFilterRequestSchema = typeof ArchivedIssuesFilterRequestSchema.infer

export const FieldConfigurationToIssueTypeMappingSchema = type({
  fieldConfigurationId: type('string').describe('The ID of the field configuration.'),
  issueTypeId: type('string').describe(
    'The ID of the issue type or *default*. When set to *default* this field configuration issue type item applies to all issue types without a field configuration. An issue type can be included only once in a request.',
  ),
  '+': 'reject',
}).describe('The field configuration to issue type mapping.')

export type FieldConfigurationToIssueTypeMappingSchema =
  typeof FieldConfigurationToIssueTypeMappingSchema.infer

export const AssociateFieldConfigurationsWithIssueTypesRequestSchema = type({
  mappings: type(FieldConfigurationToIssueTypeMappingSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Field configuration to issue type mappings.'),
  '+': 'reject',
}).describe('Details of a field configuration to issue type mappings.')

export type AssociateFieldConfigurationsWithIssueTypesRequestSchema =
  typeof AssociateFieldConfigurationsWithIssueTypesRequestSchema.infer

export const OldToNewSecurityLevelMappingsBeanSchema = type({
  newLevelId: type('string').describe(
    'The new issue security level ID. Providing null will clear the assigned old level from issues.',
  ),
  oldLevelId: type('string').describe(
    'The old issue security level ID. Providing null will remap all issues without any assigned levels.',
  ),
  '+': 'reject',
})

export type OldToNewSecurityLevelMappingsBeanSchema =
  typeof OldToNewSecurityLevelMappingsBeanSchema.infer

export const AssociateSecuritySchemeWithProjectDetailsSchema = type({
  'oldToNewSecurityLevelMappings?': type(OldToNewSecurityLevelMappingsBeanSchema)
    .array()
    .describe(
      'The list of scheme levels which should be remapped to new levels of the issue security scheme.',
    ),
  projectId: type('string').describe('The ID of the project.'),
  schemeId: type('string').describe(
    'The ID of the issue security scheme. Providing null will clear the association with the issue security scheme.',
  ),
  '+': 'reject',
}).describe('Issue security scheme, project, and remapping details.')

export type AssociateSecuritySchemeWithProjectDetailsSchema =
  typeof AssociateSecuritySchemeWithProjectDetailsSchema.infer

export const AssociatedItemBeanSchema = type({
  'id?': type('string').describe('The ID of the associated record.'),
  'name?': type('string').describe('The name of the associated record.'),
  'parentId?': type('string').describe('The ID of the associated parent record.'),
  'parentName?': type('string').describe('The name of the associated parent record.'),
  'typeName?': type('string').describe('The type of the associated record.'),
  '+': 'reject',
}).describe('Details of an item associated with the changed record.')

export type AssociatedItemBeanSchema = typeof AssociatedItemBeanSchema.infer

export const AssociationContextObjectSchema = type({
  'identifier?': type({}),
  type: 'string',
  '+': 'reject',
}).describe('Field association for example PROJECT\\_ID.')

export type AssociationContextObjectSchema = typeof AssociationContextObjectSchema.infer

export const AvatarUrlsBeanSchema = type({
  '16x16?': type('string.url').describe("The URL of the item's 16x16 pixel avatar."),
  '24x24?': type('string.url').describe("The URL of the item's 24x24 pixel avatar."),
  '32x32?': type('string.url').describe("The URL of the item's 32x32 pixel avatar."),
  '48x48?': type('string.url').describe("The URL of the item's 48x48 pixel avatar."),
  '+': 'reject',
})

export type AvatarUrlsBeanSchema = typeof AvatarUrlsBeanSchema.infer

export const UserDetailsSchema = type({
  'accountId?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
    ),
  'accountType?': type('string').describe(
    "The type of account represented by this user. This will be one of 'atlassian' (normal users), 'app' (application user) or 'customer' (Jira Service Desk customer user)",
  ),
  'active?': type('boolean').describe('Whether the user is active.'),
  'avatarUrls?': AvatarUrlsBeanSchema.describe('The avatars of the user.'),
  'displayName?': type('string').describe(
    'The display name of the user. Depending on the user’s privacy settings, this may return an alternative value.',
  ),
  'emailAddress?': type('string').describe(
    'The email address of the user. Depending on the user’s privacy settings, this may be returned as null.',
  ),
  'key?': type('string').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'name?': type('string').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'self?': type('string').describe('The URL of the user.'),
  'timeZone?': type('string').describe(
    "The time zone specified in the user's profile. Depending on the user’s privacy settings, this may be returned as null.",
  ),
  '+': 'reject',
}).describe(
  "User details permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
)

export type UserDetailsSchema = typeof UserDetailsSchema.infer

export const AttachmentSchema = type({
  'author?': UserDetailsSchema.describe('Details of the user who added the attachment.'),
  'content?': type('string').describe('The content of the attachment.'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The datetime the attachment was created.'),
  'filename?': type('string').describe('The file name of the attachment.'),
  'id?': type('string').describe('The ID of the attachment.'),
  'mimeType?': type('string').describe('The MIME type of the attachment.'),
  'self?': type('string').describe('The URL of the attachment details response.'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size of the attachment.'),
  'thumbnail?': type('string').describe('The URL of a thumbnail representing the attachment.'),
  '+': 'delete',
}).describe('Details about an attachment.')

export type AttachmentSchema = typeof AttachmentSchema.infer

export const AttachmentArchiveEntrySchema = type({
  'abbreviatedName?': 'string',
  'entryIndex?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'mediaType?': 'string',
  'name?': 'string',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type AttachmentArchiveEntrySchema = typeof AttachmentArchiveEntrySchema.infer

export const AttachmentArchiveSchema = type({
  'entries?': type(AttachmentArchiveEntrySchema).array(),
  'moreAvailable?': 'boolean',
  'totalEntryCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalNumberOfEntriesAvailable?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AttachmentArchiveSchema = typeof AttachmentArchiveSchema.infer

export const AttachmentArchiveImplSchema = type({
  'entries?': type(AttachmentArchiveEntrySchema)
    .array()
    .describe('The list of the items included in the archive.'),
  'totalEntryCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items in the archive.',
  ),
  '+': 'reject',
})

export type AttachmentArchiveImplSchema = typeof AttachmentArchiveImplSchema.infer

export const AttachmentArchiveItemReadableSchema = type({
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The position of the item within the archive.'),
  'label?': type('string').describe('The label for the archive item.'),
  'mediaType?': type('string').describe('The MIME type of the archive item.'),
  'path?': type('string').describe('The path of the archive item.'),
  'size?': type('string').describe('The size of the archive item.'),
  '+': 'reject',
}).describe('Metadata for an item in an attachment archive.')

export type AttachmentArchiveItemReadableSchema = typeof AttachmentArchiveItemReadableSchema.infer

export const AttachmentArchiveMetadataReadableSchema = type({
  'entries?': type(AttachmentArchiveItemReadableSchema)
    .array()
    .describe('The list of the items included in the archive.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the attachment.'),
  'mediaType?': type('string').describe('The MIME type of the attachment.'),
  'name?': type('string').describe('The name of the archive file.'),
  'totalEntryCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items included in the archive.'),
  '+': 'reject',
}).describe('Metadata for an archive (for example a zip) and its contents.')

export type AttachmentArchiveMetadataReadableSchema =
  typeof AttachmentArchiveMetadataReadableSchema.infer

export const ListWrapperCallbackApplicationRoleSchema = type({ '+': 'reject' })

export type ListWrapperCallbackApplicationRoleSchema =
  typeof ListWrapperCallbackApplicationRoleSchema.infer

export const SimpleListWrapperApplicationRoleSchema = type({
  'callback?': ListWrapperCallbackApplicationRoleSchema,
  'items?': type(ApplicationRoleSchema).array(),
  'max-results?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pagingCallback?': ListWrapperCallbackApplicationRoleSchema,
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SimpleListWrapperApplicationRoleSchema =
  typeof SimpleListWrapperApplicationRoleSchema.infer

export const ListWrapperCallbackGroupNameSchema = type({ '+': 'reject' })

export type ListWrapperCallbackGroupNameSchema = typeof ListWrapperCallbackGroupNameSchema.infer

export const SimpleListWrapperGroupNameSchema = type({
  'callback?': ListWrapperCallbackGroupNameSchema,
  'items?': type(GroupNameSchema).array(),
  'max-results?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pagingCallback?': ListWrapperCallbackGroupNameSchema,
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SimpleListWrapperGroupNameSchema = typeof SimpleListWrapperGroupNameSchema.infer

export const UserSchema = type({
  'accountId?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Required in requests.',
    ),
  'accountType?': type("'atlassian' | 'app' | 'customer' | 'unknown'").describe(
    'The user account type. Can take the following values:\n\n *  `atlassian` regular Atlassian user account\n *  `app` system account used for Connect applications and OAuth to represent external systems\n *  `customer` Jira Service Desk account representing an external service desk',
  ),
  'active?': type('boolean').describe('Whether the user is active.'),
  'appType?': type('string').describe(
    "The app type of the user account when accountType is 'app'. Can take the following values:\n\n *  `service` Service Account\n *  `agent` Rovo Agent Account\n *  `unknown` Unknown app type",
  ),
  'applicationRoles?': SimpleListWrapperApplicationRoleSchema.describe(
    'The application roles the user is assigned to.',
  ),
  'avatarUrls?': AvatarUrlsBeanSchema.describe('The avatars of the user.'),
  'displayName?': type('string').describe(
    'The display name of the user. Depending on the user’s privacy setting, this may return an alternative value.',
  ),
  'emailAddress?': type('string').describe(
    'The email address of the user. Depending on the user’s privacy setting, this may be returned as null.',
  ),
  'expand?': type('string').describe(
    'Expand options that include additional user details in the response.',
  ),
  'groups?': SimpleListWrapperGroupNameSchema.describe('The groups that the user belongs to.'),
  'guest?': type('boolean').describe('Whether the user is a guest.'),
  'key?': type('string').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'locale?': type('string').describe(
    'The locale of the user. Depending on the user’s privacy setting, this may be returned as null.',
  ),
  'name?': type('string').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'self?': type('string.url').describe('The URL of the user.'),
  'timeZone?': type('string').describe(
    "The time zone specified in the user's profile. If the user's time zone is not visible to the current user (due to user's profile setting), or if a time zone has not been set, the instance's default time zone will be returned.",
  ),
  '+': 'reject',
}).describe(
  "A user with details as permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
)

export type UserSchema = typeof UserSchema.infer

export const AttachmentMetadataSchema = type({
  'author?': UserSchema.describe('Details of the user who attached the file.'),
  'content?': type('string').describe('The URL of the attachment.'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The datetime the attachment was created.'),
  'filename?': type('string').describe('The name of the attachment file.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the attachment.'),
  'mimeType?': type('string').describe('The MIME type of the attachment.'),
  'properties?': type({ '[string]': 'unknown' }).describe(
    'Additional properties of the attachment.',
  ),
  'self?': type('string.url').describe('The URL of the attachment metadata details.'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size of the attachment.'),
  'thumbnail?': type('string').describe('The URL of a thumbnail representing the attachment.'),
  '+': 'reject',
}).describe('Metadata for an issue attachment.')

export type AttachmentMetadataSchema = typeof AttachmentMetadataSchema.infer

export const AttachmentSettingsSchema = type({
  'enabled?': type('boolean').describe('Whether the ability to add attachments is enabled.'),
  'uploadLimit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The maximum size of attachments permitted, in bytes.'),
  '+': 'reject',
}).describe("Details of the instance's attachment settings.")

export type AttachmentSettingsSchema = typeof AttachmentSettingsSchema.infer

export const AuditUserAvatarUrlsSchema = type({
  '16x16?': 'string.url',
  '24x24?': 'string.url',
  '32x32?': 'string.url',
  '48x48?': 'string.url',
  '+': 'reject',
})

export type AuditUserAvatarUrlsSchema = typeof AuditUserAvatarUrlsSchema.infer

export const AuditUserSchema = type({
  'accountId?': 'string',
  'active?': 'boolean',
  'avatarUrls?': AuditUserAvatarUrlsSchema,
  'displayName?': 'string',
  'key?': 'string',
  'name?': 'string',
  'self?': 'string.url',
  '+': 'reject',
})

export type AuditUserSchema = typeof AuditUserSchema.infer

export const AuditEntrySchema = type({
  'caller?': 'string',
  'createdAt?': 'string',
  'filterId?': 'string',
  'jql?': 'string',
  'requestUrl?': 'string',
  'user?': AuditUserSchema,
  'userAgent?': 'string',
  'validationMessage?': 'string',
  '+': 'reject',
})

export type AuditEntrySchema = typeof AuditEntrySchema.infer

export const AuditPageSchema = type({
  'entries?': type(AuditEntrySchema).array(),
  'isLast?': 'boolean',
  'nextPageToken?': 'string',
  'nextPageURL?': 'string',
  '+': 'reject',
})

export type AuditPageSchema = typeof AuditPageSchema.infer

export const ChangedValueBeanSchema = type({
  'changedFrom?': type('string').describe('The value of the field before the change.'),
  'changedTo?': type('string').describe('The value of the field after the change.'),
  'fieldName?': type('string').describe('The name of the field changed.'),
  '+': 'reject',
}).describe('Details of names changed in the record event.')

export type ChangedValueBeanSchema = typeof ChangedValueBeanSchema.infer

export const AuditRecordBeanSchema = type({
  'associatedItems?': type(AssociatedItemBeanSchema)
    .array()
    .describe('The list of items associated with the changed record.'),
  'authorKey?': type('string').describe(
    'Deprecated, use `authorAccountId` instead. The key of the user who created the audit record.',
  ),
  'category?': type('string').describe(
    'The category of the audit record. For a list of these categories, see the help article [Auditing in Jira applications](https://confluence.atlassian.com/x/noXKM).',
  ),
  'changedValues?': type(ChangedValueBeanSchema)
    .array()
    .describe('The list of values changed in the record event.'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time on which the audit record was created.'),
  'description?': type('string').describe('The description of the audit record.'),
  'eventSource?': type('string').describe('The event the audit record originated from.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the audit record.'),
  'objectItem?': AssociatedItemBeanSchema,
  'remoteAddress?': type('string').describe(
    'The URL of the computer where the creation of the audit record was initiated.',
  ),
  'summary?': type('string').describe('The summary of the audit record.'),
  '+': 'reject',
}).describe('An audit record.')

export type AuditRecordBeanSchema = typeof AuditRecordBeanSchema.infer

export const AuditRecordsSchema = type({
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The requested or default limit on the number of audit items to be returned.',
  ),
  'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of audit items skipped before the first item in this list.',
  ),
  'records?': type(AuditRecordBeanSchema).array().describe('The list of audit items.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of audit items returned.'),
  '+': 'reject',
}).describe('Container for a list of audit records.')

export type AuditRecordsSchema = typeof AuditRecordsSchema.infer

export const AutoCompleteSuggestionSchema = type({
  'displayName?': type('string').describe(
    'The display name of a suggested item. If `fieldValue` or `predicateValue` are provided, the matching text is highlighted with the HTML bold tag.',
  ),
  'value?': type('string').describe('The value of a suggested item.'),
  '+': 'reject',
}).describe('A field auto-complete suggestion.')

export type AutoCompleteSuggestionSchema = typeof AutoCompleteSuggestionSchema.infer

export const AutoCompleteSuggestionsSchema = type({
  'results?': type(AutoCompleteSuggestionSchema).array().describe('The list of suggested item.'),
  '+': 'reject',
}).describe('The results from a JQL query.')

export type AutoCompleteSuggestionsSchema = typeof AutoCompleteSuggestionsSchema.infer

export const AvailableDashboardGadgetSchema = type({
  'moduleKey?': type('string').describe('The module key of the gadget type.'),
  title: type('string').describe('The title of the gadget.'),
  'uri?': type('string').describe('The URI of the gadget type.'),
  '+': 'reject',
}).describe('The details of the available dashboard gadget.')

export type AvailableDashboardGadgetSchema = typeof AvailableDashboardGadgetSchema.infer

export const AvailableDashboardGadgetsResponseSchema = type({
  gadgets: type(AvailableDashboardGadgetSchema).array().describe('The list of available gadgets.'),
  '+': 'reject',
}).describe('The list of available gadgets.')

export type AvailableDashboardGadgetsResponseSchema =
  typeof AvailableDashboardGadgetsResponseSchema.infer

export const AvailableWorkflowConnectRuleSchema = type({
  'addonKey?': type('string').describe('The add-on providing the rule.'),
  'createUrl?': type('string').describe(
    'The URL creation path segment defined in the Connect module.',
  ),
  'description?': type('string').describe('The rule description.'),
  'editUrl?': type('string').describe('The URL edit path segment defined in the Connect module.'),
  'moduleKey?': type('string').describe('The module providing the rule.'),
  'name?': type('string').describe('The rule name.'),
  'ruleKey?': type('string').describe('The rule key.'),
  'ruleType?': type("'Condition' | 'Validator' | 'Function' | 'Screen'").describe('The rule type.'),
  'viewUrl?': type('string').describe('The URL view path segment defined in the Connect module.'),
  '+': 'reject',
}).describe('The Connect provided ecosystem rules available.')

export type AvailableWorkflowConnectRuleSchema = typeof AvailableWorkflowConnectRuleSchema.infer

export const AvailableWorkflowForgeRuleSchema = type({
  'description?': type('string').describe('The rule description.'),
  'id?': type('string').describe('The unique ARI of the forge rule type.'),
  'name?': type('string').describe('The rule name.'),
  'ruleKey?': type('string').describe('The rule key.'),
  'ruleType?': type("'Condition' | 'Validator' | 'Function' | 'Screen'").describe('The rule type.'),
  '+': 'reject',
}).describe('The Forge provided ecosystem rules available.')

export type AvailableWorkflowForgeRuleSchema = typeof AvailableWorkflowForgeRuleSchema.infer

export const AvailableWorkflowSystemRuleSchema = type({
  description: type('string').describe('The rule description.'),
  incompatibleRuleKeys: type(type('string').describe('List of rules that conflict with this one.'))
    .array()
    .describe('List of rules that conflict with this one.'),
  isAvailableForInitialTransition: type('boolean').describe(
    'Whether the rule can be added added to an initial transition.',
  ),
  isVisible: type('boolean').describe('Whether the rule is visible.'),
  name: type('string').describe('The rule name.'),
  ruleKey: type('string').describe('The rule key.'),
  ruleType: type("'Condition' | 'Validator' | 'Function' | 'Screen'").describe('The rule type.'),
  '+': 'reject',
}).describe('The Atlassian provided system rules available.')

export type AvailableWorkflowSystemRuleSchema = typeof AvailableWorkflowSystemRuleSchema.infer

export const AvailableWorkflowTriggerTypesSchema = type({
  'description?': type('string').describe('The description of the trigger rule.'),
  'name?': type('string').describe('The name of the trigger rule.'),
  'type?': type('string').describe('The type identifier of trigger rule.'),
  '+': 'reject',
}).describe('The list of available trigger types.')

export type AvailableWorkflowTriggerTypesSchema = typeof AvailableWorkflowTriggerTypesSchema.infer

export const AvailableWorkflowTriggersSchema = type({
  availableTypes: type(AvailableWorkflowTriggerTypesSchema)
    .array()
    .describe('The list of available trigger types.'),
  ruleKey: type('string').describe('The rule key of the rule.'),
  '+': 'reject',
}).describe('The trigger rules available.')

export type AvailableWorkflowTriggersSchema = typeof AvailableWorkflowTriggersSchema.infer

export const AvatarSchema = type({
  'fileName?': type('string').describe(
    'The file name of the avatar icon. Returned for system avatars.',
  ),
  id: type('string').describe('The ID of the avatar.'),
  'isDeletable?': type('boolean').describe('Whether the avatar can be deleted.'),
  'isSelected?': type('boolean').describe(
    "Whether the avatar is used in Jira. For example, shown as a project's avatar.",
  ),
  'isSystemAvatar?': type('boolean').describe('Whether the avatar is a system avatar.'),
  'owner?': type('string').describe(
    'The owner of the avatar. For a system avatar the owner is null (and nothing is returned). For non-system avatars this is the appropriate identifier, such as the ID for a project or the account ID for a user.',
  ),
  'urls?': type({ '[string]': 'string.url' }).describe('The list of avatar icon URLs.'),
  '+': 'delete',
}).describe('Details of an avatar.')

export type AvatarSchema = typeof AvatarSchema.infer

export const AvatarsSchema = type({
  'custom?': type(AvatarSchema).array().describe('Custom avatars list.'),
  'system?': type(AvatarSchema).array().describe('System avatars list.'),
  '+': 'reject',
}).describe('Details about system and custom avatars.')

export type AvatarsSchema = typeof AvatarsSchema.infer

export const ProjectCreateResourceIdentifierSchema = type({
  'anID?': 'boolean',
  'areference?': 'boolean',
  'entityId?': 'string',
  'entityType?': 'string',
  'id?': 'string',
  'type?': "'id' | 'ref'",
  '+': 'reject',
}).describe(
  'Every project-created entity has an ID that must be unique within the scope of the project creation. PCRI (Project Create Resource Identifier) is a standard format for creating IDs and references to other project entities. PCRI format is defined as follows: pcri:\\[entityType\\]:\\[type\\]:\\[entityId\\] entityType - the type of an entity, e.g. status, role, workflow type - PCRI type, either `id` - The ID of an entity that already exists in the target site, or `ref` - A unique reference to an entity that is being created entityId - entity identifier, if type is `id` - must be an existing entity ID that exists in the Jira site, if `ref` - must be unique across all entities in the scope of this project template creation',
)

export type ProjectCreateResourceIdentifierSchema =
  typeof ProjectCreateResourceIdentifierSchema.infer

export const BoardColumnPayloadSchema = type({
  'maximumIssueConstraint?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The maximum issue constraint for the column'),
  'minimumIssueConstraint?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The minimum issue constraint for the column'),
  'name?': type('string').describe('The name of the column'),
  'statusIds?': type(ProjectCreateResourceIdentifierSchema)
    .array()
    .describe('The status IDs for the column'),
  '+': 'reject',
}).describe('The payload for creating a board column')

export type BoardColumnPayloadSchema = typeof BoardColumnPayloadSchema.infer

export const BoardFeaturePayloadSchema = type({
  'featureKey?': type("'ESTIMATION' | 'SPRINTS'").describe('The key of the feature'),
  'state?': type('true | false').describe('Whether the feature should be turned on or off'),
  '+': 'reject',
}).describe('The payload for setting a board feature')

export type BoardFeaturePayloadSchema = typeof BoardFeaturePayloadSchema.infer

export const BoardFeaturesPayloadSchema = type(
  type({
    'boardFeatures?': type({
      '[string]': type(BoardFeaturePayloadSchema)
        .array()
        .describe('A map of board PCRIs to the list of features to enable on each board.'),
    }).describe('A map of board PCRIs to the list of features to enable on each board.'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe(
    'Configuration of features for one or more boards. Replaces the deprecated features field on BoardPayload',
  )

export type BoardFeaturesPayloadSchema = typeof BoardFeaturesPayloadSchema.infer

export const CardLayoutSchema = type({
  'showDaysInColumn?': type('true | false').describe('Whether to show days in column'),
  '+': 'reject',
}).describe('Card layout configuration.')

export type CardLayoutSchema = typeof CardLayoutSchema.infer

export const CardLayoutFieldSchema = type({
  'fieldId?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'mode?': "'PLAN' | 'WORK'",
  'position?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).describe('Card layout settings of the board')

export type CardLayoutFieldSchema = typeof CardLayoutFieldSchema.infer

export const QuickFilterPayloadSchema = type({
  'description?': type('string').describe('The description of the quick filter'),
  'jqlQuery?': type('string').describe('The jql query for the quick filter'),
  'name?': type('string').describe('The name of the quick filter'),
  '+': 'reject',
}).describe('The payload for defining quick filters')

export type QuickFilterPayloadSchema = typeof QuickFilterPayloadSchema.infer

export const SwimlanePayloadSchema = type({
  'description?': type('string').describe('The description of the quick filter'),
  'jqlQuery?': type('string').describe('The jql query for the quick filter'),
  'name?': type('string').describe('The name of the quick filter'),
  '+': 'reject',
}).describe('The payload for custom swimlanes')

export type SwimlanePayloadSchema = typeof SwimlanePayloadSchema.infer

export const SwimlanesPayloadSchema = type({
  'customSwimlanes?': type(SwimlanePayloadSchema)
    .array()
    .describe('The custom swimlane definitions.'),
  'defaultCustomSwimlaneName?': type('string').describe(
    "The name of the custom swimlane to use for work items that don't match any other swimlanes.",
  ),
  'swimlaneStrategy?': type(
    "'none' | 'custom' | 'parentChild' | 'assignee' | 'assigneeUnassignedFirst' | 'epic' | 'project' | 'issueparent' | 'issuechildren' | 'request_type'",
  ).describe('The swimlane strategy for the board.'),
  '+': 'reject',
}).describe('The payload for customising a swimlanes on a board')

export type SwimlanesPayloadSchema = typeof SwimlanesPayloadSchema.infer

export const NonWorkingDaySchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'iso8601Date?': 'string',
  '+': 'reject',
})

export type NonWorkingDaySchema = typeof NonWorkingDaySchema.infer

export const WorkingDaysConfigSchema = type({
  'friday?': 'boolean',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'monday?': 'boolean',
  'nonWorkingDays?': type(NonWorkingDaySchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'saturday?': 'boolean',
  'sunday?': 'boolean',
  'thursday?': 'boolean',
  'timezoneId?': 'string',
  'tuesday?': 'boolean',
  'wednesday?': 'boolean',
  '+': 'reject',
}).describe('Working days configuration')

export type WorkingDaysConfigSchema = typeof WorkingDaysConfigSchema.infer

export const BoardPayloadSchema = type({
  'boardFilterJQL?': type('string').describe(
    "Takes in a JQL string to create a new filter. If no value is provided, it'll default to a JQL filter for the project creating",
  ),
  'cardColorStrategy?': type(
    "'ISSUE_TYPE' | 'REQUEST_TYPE' | 'ASSIGNEE' | 'PRIORITY' | 'NONE' | 'CUSTOM'",
  ).describe('Card color settings of the board'),
  'cardLayout?': CardLayoutSchema,
  'cardLayouts?': type(CardLayoutFieldSchema).array().describe('Card layout settings of the board'),
  'columns?': type(BoardColumnPayloadSchema).array().describe('The columns of the board'),
  'enableCardCover?': type('boolean').describe(
    'Whether to enable the card cover option on this board',
  ),
  'features?': type(BoardFeaturePayloadSchema)
    .array()
    .describe('Feature settings for the board. Deprecated: use boardFeatures capability instead.'),
  'name?': type('string').describe('The name of the board'),
  'pcri?': ProjectCreateResourceIdentifierSchema,
  'quickFilters?': type(QuickFilterPayloadSchema)
    .array()
    .describe('The quick filters for the board.'),
  'supportsSprint?': type('boolean').describe('Whether sprints are supported on the board'),
  'swimlanes?': SwimlanesPayloadSchema,
  'workingDaysConfig?': WorkingDaysConfigSchema,
  '+': 'reject',
}).describe('The payload for creating a board')

export type BoardPayloadSchema = typeof BoardPayloadSchema.infer

export const BoardsPayloadSchema = type(
  type({
    'boards?': type(BoardPayloadSchema)
      .array()
      .describe('The boards to be associated with the project.'),
    '+': 'reject',
  }),
).or('null')

export type BoardsPayloadSchema = typeof BoardsPayloadSchema.infer

export const BulkAgentSessionInvocationSchema = type({
  agentId: type('string').describe('Rovo agent ID.'),
  issueId: type('string').describe('Numeric issue ID as a string.'),
  requestId: type('string.uuid').describe('Unique per-item UUID.'),
  'userPrompt?': type('string | null').describe('Optional prompt for this invocation.'),
  '+': 'reject',
}).describe('One agent-session invocation for an issue.')

export type BulkAgentSessionInvocationSchema = typeof BulkAgentSessionInvocationSchema.infer

export const BulkAgentSessionItemErrorSchema = type(
  type({
    'message?': type('string').describe('Error message.'),
    'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'HTTP status code.',
    ),
    'type?': type(
      "'AGENT_NOT_ASSIGNABLE' | 'AGENT_NOT_FOUND' | 'INVALID_REQUEST_ID' | 'ISSUE_NOT_FOUND' | 'IDEMPOTENCY_CONFLICT' | 'ISSUE_VERSION_MISSING' | 'ISSUE_ACCESS_DENIED' | 'RATE_LIMITED' | 'CONCURRENCY_SATURATED' | 'AGENT_TRIGGER_FAILED' | 'IDEMPOTENCY_ERROR' | 'PRIOR_ATTEMPT_FAILED' | 'SESSION_NOT_STARTED' | 'IN_DOUBT' | 'UNEXPECTED_ERROR'",
    ).describe('Error type.'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('An item-level error inside an HTTP 200 response.')

export type BulkAgentSessionItemErrorSchema = typeof BulkAgentSessionItemErrorSchema.infer

export const BulkAgentSessionOutcomeSchema = type({
  'agentId?': type('string').describe("The caller's Rovo agent ID."),
  'conversationId?': type('string | null').describe(
    'Conversation ID for STARTED or ALREADY\\_STARTED only.',
  ),
  'error?': BulkAgentSessionItemErrorSchema,
  'issueId?': type('string').describe('Numeric issue ID.'),
  'requestId?': type('string').describe(
    'The per-item requestId for batch; the shared clientMutationId for uniform.',
  ),
  'result?': type(
    "'STARTED' | 'ALREADY_STARTED' | 'FAILED' | 'RATE_LIMITED' | 'IN_DOUBT'",
  ).describe(
    'STARTED: session started; ALREADY\\_STARTED: recorded successful retry; FAILED: invocation failed; RATE\\_LIMITED: admission denied; IN\\_DOUBT: start could not be confirmed.',
  ),
  '+': 'reject',
}).describe('The start outcome for one invocation.')

export type BulkAgentSessionOutcomeSchema = typeof BulkAgentSessionOutcomeSchema.infer

export const BulkAgentSessionsResponseSchema = type({
  'alreadyStartedCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Number of ALREADY\\_STARTED items.'),
  'failedCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Number of FAILED and IN\\_DOUBT items.'),
  'rateLimitedCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Number of RATE\\_LIMITED items.'),
  'results?': type(BulkAgentSessionOutcomeSchema)
    .array()
    .describe('One outcome per requested item.'),
  'startedCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Number of STARTED items.'),
  'success?': type('boolean').describe(
    'True when startedCount or alreadyStartedCount is greater than zero. Does not indicate that every item succeeded.',
  ),
  '+': 'reject',
}).describe("Session-start outcomes, not completion of the agent's work.")

export type BulkAgentSessionsResponseSchema = typeof BulkAgentSessionsResponseSchema.infer

export const BulkChangeOwnerDetailsSchema = type({
  autofixName: type('boolean').describe(
    "Whether the name is fixed automatically if it's duplicated after changing owner.",
  ),
  newOwner: type('string').describe('The account id of the new owner.'),
  '+': 'reject',
}).describe('Details for changing owners of shareable entities')

export type BulkChangeOwnerDetailsSchema = typeof BulkChangeOwnerDetailsSchema.infer

export const BulkChangelogRequestBeanSchema = type({
  'fieldIds?': type(type(type('string').describe('List of field IDs to filter changelogs')).array())
    .and(type('0 <= unknown[] <= 10'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of field IDs to filter changelogs'),
  issueIdsOrKeys: type(
    type(type('string').describe('List of issue IDs/keys to fetch changelogs for')).array(),
  )
    .and(type('1 <= unknown[] <= 1000'))
    .describe('List of issue IDs/keys to fetch changelogs for'),
  'maxResults?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 10000',
  ).describe('The maximum number of items to return per page'),
  'nextPageToken?': type('string').describe('The cursor for pagination'),
  '+': 'reject',
}).describe('Request bean for bulk changelog retrieval')

export type BulkChangelogRequestBeanSchema = typeof BulkChangelogRequestBeanSchema.infer

export const HistoryMetadataParticipantSchema = type({
  'avatarUrl?': type('string').describe(
    'The URL to an avatar for the user or system associated with a history record.',
  ),
  'displayName?': type('string').describe(
    'The display name of the user or system associated with a history record.',
  ),
  'displayNameKey?': type('string').describe(
    'The key of the display name of the user or system associated with a history record.',
  ),
  'id?': type('string').describe('The ID of the user or system associated with a history record.'),
  'type?': type('string').describe(
    'The type of the user or system associated with a history record.',
  ),
  'url?': type('string').describe(
    'The URL of the user or system associated with a history record.',
  ),
  '+': 'delete',
}).describe('Details of user or system associated with a issue history metadata item.')

export type HistoryMetadataParticipantSchema = typeof HistoryMetadataParticipantSchema.infer

export const HistoryMetadataSchema = type({
  'activityDescription?': type('string').describe('The activity described in the history record.'),
  'activityDescriptionKey?': type('string').describe(
    'The key of the activity described in the history record.',
  ),
  'actor?': HistoryMetadataParticipantSchema.describe(
    'Details of the user whose action created the history record.',
  ),
  'cause?': HistoryMetadataParticipantSchema.describe(
    'Details of the cause that triggered the creation the history record.',
  ),
  'description?': type('string').describe('The description of the history record.'),
  'descriptionKey?': type('string').describe('The description key of the history record.'),
  'emailDescription?': type('string').describe(
    'The description of the email address associated the history record.',
  ),
  'emailDescriptionKey?': type('string').describe(
    'The description key of the email address associated the history record.',
  ),
  'extraData?': type({ '[string]': 'string' }).describe(
    'Additional arbitrary information about the history record.',
  ),
  'generator?': HistoryMetadataParticipantSchema.describe(
    'Details of the system that generated the history record.',
  ),
  'type?': type('string').describe('The type of the history record.'),
  '+': 'delete',
}).describe('Details of issue history metadata.')

export type HistoryMetadataSchema = typeof HistoryMetadataSchema.infer

export const ChangeDetailsSchema = type({
  'field?': type('string').describe('The name of the field changed.'),
  'fieldId?': type('string').describe('The ID of the field changed.'),
  'fieldtype?': type('string').describe('The type of the field changed.'),
  'from?': type('string').describe('The details of the original value.'),
  'fromString?': type('string').describe('The details of the original value as a string.'),
  'to?': type('string').describe('The details of the new value.'),
  'toString?': type('string').describe('The details of the new value as a string.'),
  '+': 'reject',
}).describe('A change item.')

export type ChangeDetailsSchema = typeof ChangeDetailsSchema.infer

export const ChangelogSchema = type({
  'author?': UserDetailsSchema.describe('The user who made the change.'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date on which the change took place.'),
  'historyMetadata?': HistoryMetadataSchema.describe(
    'The history metadata associated with the changed.',
  ),
  'id?': type('string').describe('The ID of the changelog.'),
  'items?': type(ChangeDetailsSchema).array().describe('The list of items changed.'),
  '+': 'reject',
}).describe(
  'A log of changes made to issue fields. Changelogs related to workflow associations are currently being deprecated.',
)

export type ChangelogSchema = typeof ChangelogSchema.infer

export const IssueChangeLogSchema = type({
  'changeHistories?': type(ChangelogSchema)
    .array()
    .describe('List of changelogs that belongs to given issueId.'),
  'issueId?': type('string').describe('The ID of the issue.'),
  '+': 'reject',
}).describe('List of changelogs that belong to single issue')

export type IssueChangeLogSchema = typeof IssueChangeLogSchema.infer

export const BulkChangelogResponseBeanSchema = type({
  'issueChangeLogs?': type(IssueChangeLogSchema).array().describe('The list of issues changelogs.'),
  'nextPageToken?': type('string').describe(
    'Continuation token to fetch the next page. If this result represents the last or the only page, this token will be null.',
  ),
  '+': 'reject',
}).describe('A page of changelogs which is designed to handle multiple issues')

export type BulkChangelogResponseBeanSchema = typeof BulkChangelogResponseBeanSchema.infer

export const BulkContextualConfigurationSchema = type({
  'configuration?': type('unknown').describe('The field configuration.'),
  customFieldId: type('string').describe('The ID of the custom field.'),
  fieldContextId: type('string').describe(
    'The ID of the field context the configuration is associated with.',
  ),
  id: type('string').describe('The ID of the configuration.'),
  'schema?': type('unknown').describe('The field value schema.'),
  '+': 'reject',
}).describe('Details of the contextual configuration for a custom field.')

export type BulkContextualConfigurationSchema = typeof BulkContextualConfigurationSchema.infer

export const CustomFieldOptionCreateSchema = type({
  'disabled?': type('boolean').describe('Whether the option is disabled.'),
  'optionId?': type('string').describe('For cascading options, the ID of a parent option.'),
  value: type('string').describe('The value of the custom field option.'),
  '+': 'reject',
}).describe('Details of a custom field option to create.')

export type CustomFieldOptionCreateSchema = typeof CustomFieldOptionCreateSchema.infer

export const BulkCustomFieldOptionCreateRequestSchema = type({
  'options?': type(CustomFieldOptionCreateSchema).array().describe('Details of options to create.'),
  '+': 'reject',
}).describe('Details of the options to create for a custom field.')

export type BulkCustomFieldOptionCreateRequestSchema =
  typeof BulkCustomFieldOptionCreateRequestSchema.infer

export const CustomFieldOptionUpdateSchema = type({
  'disabled?': type('boolean').describe('Whether the option is disabled.'),
  id: type('string').describe('The ID of the custom field option.'),
  'value?': type('string').describe('The value of the custom field option.'),
  '+': 'reject',
}).describe('Details of a custom field option for a context.')

export type CustomFieldOptionUpdateSchema = typeof CustomFieldOptionUpdateSchema.infer

export const BulkCustomFieldOptionUpdateRequestSchema = type({
  'options?': type(CustomFieldOptionUpdateSchema)
    .array()
    .describe('Details of the options to update.'),
  '+': 'reject',
}).describe('Details of the options to update for a custom field.')

export type BulkCustomFieldOptionUpdateRequestSchema =
  typeof BulkCustomFieldOptionUpdateRequestSchema.infer

export const BulkEditActionErrorSchema = type({
  errorMessages: type('string[]').describe('The error messages.'),
  errors: type({ '[string]': 'string' }).describe('The errors.'),
  '+': 'reject',
}).describe('Errors of bulk edit action.')

export type BulkEditActionErrorSchema = typeof BulkEditActionErrorSchema.infer

export const IssueBulkOperationsFieldOptionSchema = type({ '+': 'reject' })

export type IssueBulkOperationsFieldOptionSchema = typeof IssueBulkOperationsFieldOptionSchema.infer

export const IssueBulkEditFieldSchema = type({
  'description?': type('string').describe('Description of the field.'),
  'fieldOptions?': type(IssueBulkOperationsFieldOptionSchema)
    .array()
    .describe(
      'A list of options related to the field, applicable in contexts where multiple selections are allowed.',
    ),
  'id?': type('string').describe('The unique ID of the field.'),
  'isRequired?': type('boolean').describe(
    'Indicates whether the field is mandatory for the operation.',
  ),
  'multiSelectFieldOptions?': type("'ADD' | 'REMOVE' | 'REPLACE' | 'REMOVE_ALL'")
    .array()
    .describe(
      'Specifies supported actions (like add, replace, remove) on multi-select fields via an enum.',
    ),
  'name?': type('string').describe('The display name of the field.'),
  'searchUrl?': type('string').describe('A URL to fetch additional data for the field'),
  'type?': type('string').describe('The type of the field.'),
  'unavailableMessage?': type('string').describe(
    'A message indicating why the field is unavailable for editing.',
  ),
  '+': 'reject',
})

export type IssueBulkEditFieldSchema = typeof IssueBulkEditFieldSchema.infer

export const BulkEditGetFieldsSchema = type({
  'endingBefore?': type('string').describe('The end cursor for use in pagination.'),
  'fields?': type(IssueBulkEditFieldSchema).array().describe('List of all the fields'),
  'startingAfter?': type('string').describe('The start cursor for use in pagination.'),
  '+': 'reject',
}).describe('Bulk Edit Get Fields Response.')

export type BulkEditGetFieldsSchema = typeof BulkEditGetFieldsSchema.infer

export const ProjectComponentSchema = type({
  'ari?': type('string').describe(
    "Compass component's ID. Can't be updated. Not required for creating a Project Component.",
  ),
  'assignee?': UserSchema.describe(
    'The details of the user associated with `assigneeType`, if any. See `realAssignee` for details of the user assigned to issues created with this component.',
  ),
  'assigneeType?': type(
    "'PROJECT_DEFAULT' | 'COMPONENT_LEAD' | 'PROJECT_LEAD' | 'UNASSIGNED'",
  ).describe(
    'The nominal user type used to determine the assignee for issues created with this component. See `realAssigneeType` for details on how the type of the user, and hence the user, assigned to issues is determined. Can take the following values:\n\n *  `PROJECT_LEAD` the assignee to any issues created with this component is nominally the lead for the project the component is in.\n *  `COMPONENT_LEAD` the assignee to any issues created with this component is nominally the lead for the component.\n *  `UNASSIGNED` an assignee is not set for issues created with this component.\n *  `PROJECT_DEFAULT` the assignee to any issues created with this component is nominally the default assignee for the project that the component is in.\n\nDefault value: `PROJECT_DEFAULT`.  \nOptional when creating or updating a component.',
  ),
  'description?': type('string').describe(
    'The description for the component. Optional when creating or updating a component.',
  ),
  'id?': type('string').describe('The unique identifier for the component.'),
  'isAssigneeTypeValid?': type('boolean').describe(
    'Whether a user is associated with `assigneeType`. For example, if the `assigneeType` is set to `COMPONENT_LEAD` but the component lead is not set, then `false` is returned.',
  ),
  'lead?': UserSchema.describe("The user details for the component's lead user."),
  'leadAccountId?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      "The accountId of the component's lead user. The accountId uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.",
    ),
  'leadUserName?': type('string').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    "Compass component's metadata. Can't be updated. Not required for creating a Project Component.",
  ),
  'name?': type('string').describe(
    'The unique name for the component in the project. Required when creating a component. Optional when updating a component. The maximum length is 255 characters.',
  ),
  'project?': type('string').describe(
    "The key of the project the component is assigned to. Required when creating a component. Can't be updated.",
  ),
  'projectId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the project the component is assigned to.'),
  'realAssignee?': UserSchema.describe(
    'The user assigned to issues created with this component, when `assigneeType` does not identify a valid assignee.',
  ),
  'realAssigneeType?': type(
    "'PROJECT_DEFAULT' | 'COMPONENT_LEAD' | 'PROJECT_LEAD' | 'UNASSIGNED'",
  ).describe(
    'The type of the assignee that is assigned to issues created with this component, when an assignee cannot be set from the `assigneeType`. For example, `assigneeType` is set to `COMPONENT_LEAD` but no component lead is set. This property is set to one of the following values:\n\n *  `PROJECT_LEAD` when `assigneeType` is `PROJECT_LEAD` and the project lead has permission to be assigned issues in the project that the component is in.\n *  `COMPONENT_LEAD` when `assignee`Type is `COMPONENT_LEAD` and the component lead has permission to be assigned issues in the project that the component is in.\n *  `UNASSIGNED` when `assigneeType` is `UNASSIGNED` and Jira is configured to allow unassigned issues.\n *  `PROJECT_DEFAULT` when none of the preceding cases are true.',
  ),
  'self?': type('string.url').describe('The URL of the component.'),
  '+': 'reject',
}).describe('Details about a project component.')

export type ProjectComponentSchema = typeof ProjectComponentSchema.infer

export const ProjectInsightSchema = type({
  'lastIssueUpdateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last issue update time.'),
  'totalIssueCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total issue count.'),
  '+': 'reject',
}).describe('Additional details about a project.')

export type ProjectInsightSchema = typeof ProjectInsightSchema.infer

export const SimplifiedHierarchyLevelSchema = type({
  'aboveLevelId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the level above this one in the hierarchy. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
    ),
  'belowLevelId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the level below this one in the hierarchy. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
    ),
  'externalUuid?': type('string.uuid').describe(
    'The external UUID of the hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
  ),
  'hierarchyLevelNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
    ),
  'issueTypeIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The issue types available in this hierarchy level.'),
  'level?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The level of this item in the hierarchy.',
  ),
  'name?': type('string').describe('The name of this hierarchy level.'),
  'projectConfigurationId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the project configuration. This property is deprecated, see [Change oticen: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
    ),
  '+': 'reject',
})

export type SimplifiedHierarchyLevelSchema = typeof SimplifiedHierarchyLevelSchema.infer

export const HierarchySchema = type({
  'baseLevelId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the base level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
    ),
  'levels?': type(SimplifiedHierarchyLevelSchema)
    .array()
    .describe('Details about the hierarchy level.'),
  '+': 'reject',
}).describe('The project issue type hierarchy.')

export type HierarchySchema = typeof HierarchySchema.infer

export const UpdatedProjectCategorySchema = type({
  'description?': type('string').describe('The name of the project category.'),
  'id?': type('string').describe('The ID of the project category.'),
  'name?': type('string').describe('The description of the project category.'),
  'self?': type('string').describe('The URL of the project category.'),
  '+': 'reject',
}).describe('A project category.')

export type UpdatedProjectCategorySchema = typeof UpdatedProjectCategorySchema.infer

export const ProjectDetailsSchema = type({
  'avatarUrls?': AvatarUrlsBeanSchema.describe("The URLs of the project's avatars."),
  'id?': type('string').describe('The ID of the project.'),
  'key?': type('string').describe('The key of the project.'),
  'name?': type('string').describe('The name of the project.'),
  'projectCategory?': UpdatedProjectCategorySchema.describe('The category the project belongs to.'),
  'projectTypeKey?': type(
    "'software' | 'service_desk' | 'business' | 'product_discovery'",
  ).describe(
    'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
  ),
  'self?': type('string').describe('The URL of the project details.'),
  'simplified?': type('boolean').describe('Whether or not the project is simplified.'),
  '+': 'reject',
}).describe('Details about a project.')

export type ProjectDetailsSchema = typeof ProjectDetailsSchema.infer

export const ScopeSchema = type({
  'project?': ProjectDetailsSchema.describe('The project the item has scope in.'),
  'type?': type("'PROJECT' | 'TEMPLATE'").describe('The type of scope.'),
  '+': 'delete',
}).describe(
  'The projects the item is associated with. Indicated for items associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
)

export type ScopeSchema = typeof ScopeSchema.infer

export const IssueTypeDetailsSchema = type({
  'avatarId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The ID of the issue type's avatar."),
  'description?': type('string').describe('The description of the issue type.'),
  'entityId?': type('string.uuid').describe('Unique ID for next-gen projects.'),
  'hierarchyLevel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Hierarchy level of the issue type.',
  ),
  'iconUrl?': type('string').describe("The URL of the issue type's avatar."),
  'id?': type('string').describe('The ID of the issue type.'),
  'name?': type('string').describe('The name of the issue type.'),
  'scope?': ScopeSchema.describe(
    'Details of the next-gen projects the issue type is available in.',
  ),
  'self?': type('string').describe('The URL of these issue type details.'),
  'subtask?': type('boolean').describe('Whether this issue type is used to create subtasks.'),
  '+': 'reject',
}).describe('Details about an issue type.')

export type IssueTypeDetailsSchema = typeof IssueTypeDetailsSchema.infer

export const ProjectLandingPageInfoSchema = type({
  'attributes?': type({ '[string]': 'string' }),
  'boardId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'boardName?': 'string',
  'projectKey?': 'string',
  'projectType?': 'string',
  'queueCategory?': 'string',
  'queueId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'queueName?': 'string',
  'simpleBoard?': 'boolean',
  'simplified?': 'boolean',
  'url?': 'string',
  '+': 'reject',
})

export type ProjectLandingPageInfoSchema = typeof ProjectLandingPageInfoSchema.infer

export const ProjectPermissionsSchema = type({
  'canEdit?': type('boolean').describe('Whether the logged user can edit the project.'),
  '+': 'reject',
}).describe('Permissions which a user has on a project.')

export type ProjectPermissionsSchema = typeof ProjectPermissionsSchema.infer

export const ProjectCategorySchema = type({
  'description?': type('string').describe('The description of the project category.'),
  'id?': type('string').describe('The ID of the project category.'),
  'name?': type('string').describe(
    'The name of the project category. Required on create, optional on update.',
  ),
  'self?': type('string.url').describe('The URL of the project category.'),
  '+': 'reject',
}).describe('A project category.')

export type ProjectCategorySchema = typeof ProjectCategorySchema.infer

export const VersionApproverSchema = type({
  'accountId?': type('string').describe('The Atlassian account ID of the approver.'),
  'declineReason?': type('string').describe(
    'A description of why the user is declining the approval.',
  ),
  'description?': type('string').describe(
    'A description of what the user is approving within the specified version.',
  ),
  'status?': type('string').describe(
    'The status of the approval, which can be *PENDING*, *APPROVED*, or *DECLINED*',
  ),
  '+': 'delete',
}).describe('Contains details about a version approver.')

export type VersionApproverSchema = typeof VersionApproverSchema.infer

export const VersionIssuesStatusSchema = type({
  'done?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of issues with status *done*.'),
  'inProgress?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of issues with status *in progress*.'),
  'toDo?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of issues with status *to do*.'),
  'unmapped?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of issues with a status other than *to do*, *in progress*, and *done*.'),
  '+': 'delete',
}).describe('Counts of the number of issues in various statuses.')

export type VersionIssuesStatusSchema = typeof VersionIssuesStatusSchema.infer

export const SimpleLinkSchema = type({
  'href?': 'string',
  'iconClass?': 'string',
  'id?': 'string',
  'label?': 'string',
  'styleClass?': 'string',
  'title?': 'string',
  'weight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).describe('Details about the operations available in this version.')

export type SimpleLinkSchema = typeof SimpleLinkSchema.infer

export const VersionSchema = type({
  'approvers?': type(VersionApproverSchema)
    .array()
    .describe(
      'If the expand option `approvers` is used, returns a list containing the approvers for this version.',
    ),
  'archived?': type('boolean').describe(
    'Indicates that the version is archived. Optional when creating or updating a version.',
  ),
  'description?': type('string').describe(
    'The description of the version. Optional when creating or updating a version. The maximum size is 16,384 bytes.',
  ),
  'driver?': type('string').describe(
    'The Atlassian account ID of the version driver. Optional when creating or updating a version. If the expand option `driver` is used, returns the Atlassian account ID of the driver.',
  ),
  'expand?': type('string').describe(
    'Use [expand](em>#expansion) to include additional information about version in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `operations` Returns the list of operations available for this version.\n *  `issuesstatus` Returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.\n *  `driver` Returns the Atlassian account ID of the version driver.\n *  `approvers` Returns a list containing approvers for this version.\n\nOptional for create and update.',
  ),
  'id?': type('string').describe('The ID of the version.'),
  'issuesStatusForFixVersion?': VersionIssuesStatusSchema.describe(
    'If the expand option `issuesstatus` is used, returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.',
  ),
  'moveUnfixedIssuesTo?': type('string.url').describe(
    'The URL of the self link to the version to which all unfixed issues are moved when a version is released. Not applicable when creating a version. Optional when updating a version.',
  ),
  'name?': type('string').describe(
    'The unique name of the version. Required when creating a version. Optional when updating a version. The maximum length is 255 characters.',
  ),
  'operations?': type(SimpleLinkSchema)
    .array()
    .describe(
      'If the expand option `operations` is used, returns the list of operations available for this version.',
    ),
  'overdue?': type('boolean').describe('Indicates that the version is overdue.'),
  'project?': type('string').describe('Deprecated. Use `projectId`.'),
  'projectId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the project to which this version is attached. Required when creating a version. Not applicable when updating a version.',
    ),
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The release date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
  ),
  'released?': type('boolean').describe(
    'Indicates that the version is released. If the version is released a request to release again is ignored. Not applicable when creating a version. Optional when updating a version.',
  ),
  'self?': type('string.url').describe('The URL of the version.'),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The start date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
  ),
  'userReleaseDate?': type('string').describe(
    "The date on which work on this version is expected to finish, expressed in the instance's *Day/Month/Year Format* date format.",
  ),
  'userStartDate?': type('string').describe(
    "The date on which work on this version is expected to start, expressed in the instance's *Day/Month/Year Format* date format.",
  ),
  '+': 'reject',
}).describe('Details about a project version.')

export type VersionSchema = typeof VersionSchema.infer

export const ProjectSchema = type({
  'archived?': type('boolean').describe('Whether the project is archived.'),
  'archivedBy?': UserSchema.describe('The user who archived the project.'),
  'archivedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the project was archived.'),
  'assigneeType?': type("'PROJECT_LEAD' | 'UNASSIGNED'").describe(
    'The default assignee when creating issues for this project.',
  ),
  'avatarUrls?': AvatarUrlsBeanSchema.describe("The URLs of the project's avatars."),
  'components?': type(ProjectComponentSchema)
    .array()
    .describe('List of the components contained in the project.'),
  'deleted?': type('boolean').describe('Whether the project is marked as deleted.'),
  'deletedBy?': UserSchema.describe('The user who marked the project as deleted.'),
  'deletedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the project was marked as deleted.'),
  'description?': type('string').describe('A brief description of the project.'),
  'email?': type('string').describe('An email address associated with the project.'),
  'expand?': type('string').describe(
    'Expand options that include additional project details in the response.',
  ),
  'favourite?': type('boolean').describe('Whether the project is selected as a favorite.'),
  'id?': type('string').describe('The ID of the project.'),
  'insight?': ProjectInsightSchema.describe('Insights about the project.'),
  'isPrivate?': type('boolean').describe(
    "Whether the project is private from the user's perspective. This means the user can't see the project or any associated issues.",
  ),
  'issueTypeHierarchy?': HierarchySchema.describe('The issue type hierarchy for the project.'),
  'issueTypes?': type(IssueTypeDetailsSchema)
    .array()
    .describe('List of the issue types available in the project.'),
  'key?': type('string').describe('The key of the project.'),
  'landingPageInfo?': ProjectLandingPageInfoSchema.describe('The project landing page info.'),
  'lead?': UserSchema.describe('The username of the project lead.'),
  'name?': type('string').describe('The name of the project.'),
  'permissions?': ProjectPermissionsSchema.describe('User permissions on the project'),
  'projectCategory?': ProjectCategorySchema.describe('The category the project belongs to.'),
  'projectTypeKey?': type(
    "'software' | 'service_desk' | 'business' | 'product_discovery'",
  ).describe(
    'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
  ),
  'properties?': type({ '[string]': 'unknown' }).describe(
    "Map of project properties. Only the properties named in the request's properties query parameter are returned, so this is an empty object when that parameter is omitted.",
  ),
  'retentionTillDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the project is deleted permanently.'),
  'roles?': type({ '[string]': 'string.url' }).describe(
    'The name and self URL for each role defined in the project. For more information, see [Create project role](#api-rest-api-3-role-post).',
  ),
  'self?': type('string.url').describe('The URL of the project details.'),
  'simplified?': type('boolean').describe('Whether the project is simplified.'),
  'style?': type("'classic' | 'next-gen'").describe('The type of the project.'),
  'url?': type('string').describe(
    'A link to information about this project, such as project documentation.',
  ),
  'uuid?': type('string.uuid').describe('Unique ID for next-gen projects.'),
  'versions?': type(VersionSchema)
    .array()
    .describe(
      'The versions defined in the project. For more information, see [Create version](#api-rest-api-3-version-post).',
    ),
  '+': 'reject',
}).describe('Details about a project.')

export type ProjectSchema = typeof ProjectSchema.infer

export const ProjectRoleGroupSchema = type({
  'displayName?': type('string').describe('The display name of the group.'),
  'groupId?': type('string').describe('The ID of the group.'),
  'name?': type('string').describe(
    "The name of the group. As a group's name can change, use of `groupId` is recommended to identify the group.",
  ),
  '+': 'reject',
}).describe('Details of the group associated with the role.')

export type ProjectRoleGroupSchema = typeof ProjectRoleGroupSchema.infer

export const ProjectRoleUserSchema = type({
  'accountId?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Returns *unknown* if the record is deleted and corrupted, for example, as the result of a server import.',
    ),
  '+': 'reject',
}).describe('Details of the user associated with the role.')

export type ProjectRoleUserSchema = typeof ProjectRoleUserSchema.infer

export const RoleActorSchema = type({
  'actorGroup?': ProjectRoleGroupSchema,
  'actorUser?': ProjectRoleUserSchema,
  'avatarUrl?': type('string.url').describe('The avatar of the role actor.'),
  'displayName?': type('string').describe(
    "The display name of the role actor. For users, depending on the user’s privacy setting, this may return an alternative value for the user's name.",
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the role actor.'),
  'name?': type('string').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'type?': type("'atlassian-group-role-actor' | 'atlassian-user-role-actor'").describe(
    'The type of role actor.',
  ),
  '+': 'reject',
}).describe('Details about a user assigned to a project role.')

export type RoleActorSchema = typeof RoleActorSchema.infer

export const ProjectRoleSchema = type({
  'actors?': type(RoleActorSchema).array().describe('The list of users who act in this role.'),
  'admin?': type('boolean').describe('Whether this role is the admin role for the project.'),
  'currentUserRole?': type('boolean').describe('Whether the calling user is part of this role.'),
  'default?': type('boolean').describe('Whether this role is the default role for the project'),
  'description?': type('string').describe('The description of the project role.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the project role.'),
  'name?': type('string').describe('The name of the project role.'),
  'roleConfigurable?': type('boolean').describe(
    'Whether the roles are configurable for this project.',
  ),
  'scope?': ScopeSchema.describe(
    'The scope of the role. Indicated for roles associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
  ),
  'self?': type('string.url').describe('The URL the project role details.'),
  'translatedName?': type('string').describe('The translated name of the project role.'),
  '+': 'reject',
}).describe('Details about the roles in a project.')

export type ProjectRoleSchema = typeof ProjectRoleSchema.infer

export const UserBeanAvatarUrlsSchema = type({
  '16x16?': type('string.url').describe("The URL of the user's 16x16 pixel avatar."),
  '24x24?': type('string.url').describe("The URL of the user's 24x24 pixel avatar."),
  '32x32?': type('string.url').describe("The URL of the user's 32x32 pixel avatar."),
  '48x48?': type('string.url').describe("The URL of the user's 48x48 pixel avatar."),
  '+': 'reject',
})

export type UserBeanAvatarUrlsSchema = typeof UserBeanAvatarUrlsSchema.infer

export const UserBeanSchema = type({
  'accountId?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
    ),
  'active?': type('boolean').describe('Whether the user is active.'),
  'avatarUrls?': UserBeanAvatarUrlsSchema.describe('The avatars of the user.'),
  'displayName?': type('string').describe(
    'The display name of the user. Depending on the user’s privacy setting, this may return an alternative value.',
  ),
  'key?': type('string').describe(
    'This property is deprecated in favor of `accountId` because of privacy changes. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.  \nThe key of the user.',
  ),
  'name?': type('string').describe(
    'This property is deprecated in favor of `accountId` because of privacy changes. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.  \nThe username of the user.',
  ),
  'self?': type('string.url').describe('The URL of the user.'),
  '+': 'reject',
})

export type UserBeanSchema = typeof UserBeanSchema.infer

export const SharePermissionSchema = type({
  'group?': GroupNameSchema.describe(
    "The group that the filter is shared with. For a request, specify the `groupId` or `name` property for the group. As a group's name can change, use of `groupId` is recommended.",
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the share permission.'),
  'project?': ProjectSchema.describe(
    'The project that the filter is shared with. This is similar to the project object returned by [Get project](#api-rest-api-3-project-projectIdOrKey-get) but it contains a subset of the properties, which are: `self`, `id`, `key`, `assigneeType`, `name`, `roles`, `avatarUrls`, `projectType`, `simplified`.  \nFor a request, specify the `id` for the project.',
  ),
  'role?': ProjectRoleSchema.describe(
    'The project role that the filter is shared with.  \nFor a request, specify the `id` for the role. You must also specify the `project` object and `id` for the project that the role is in.',
  ),
  type: type(
    "'user' | 'group' | 'project' | 'projectRole' | 'global' | 'loggedin' | 'authenticated' | 'project-unknown'",
  ).describe(
    'The type of share permission:\n\n *  `user` Shared with a user.\n *  `group` Shared with a group. If set in a request, then specify `sharePermission.group` as well.\n *  `project` Shared with a project. If set in a request, then specify `sharePermission.project` as well.\n *  `projectRole` Share with a project role in a project. This value is not returned in responses. It is used in requests, where it needs to be specify with `projectId` and `projectRoleId`.\n *  `global` Shared globally. If set in a request, no other `sharePermission` properties need to be specified.\n *  `loggedin` Shared with all logged-in users. Note: This value is set in a request by specifying `authenticated` as the `type`.\n *  `project-unknown` Shared with a project that the user does not have access to. Cannot be set in a request.',
  ),
  'user?': UserBeanSchema.describe(
    'The user account ID that the filter is shared with. For a request, specify the `accountId` property for the user.',
  ),
  '+': 'reject',
}).describe('Details of a share permission for the filter.')

export type SharePermissionSchema = typeof SharePermissionSchema.infer

export const PermissionDetailsSchema = type({
  editPermissions: type(SharePermissionSchema)
    .array()
    .describe('The edit permissions for the shareable entities.'),
  sharePermissions: type(SharePermissionSchema)
    .array()
    .describe('The share permissions for the shareable entities.'),
  '+': 'reject',
}).describe('Details for permissions of shareable entities')

export type PermissionDetailsSchema = typeof PermissionDetailsSchema.infer

export const BulkEditShareableEntityRequestSchema = type({
  action: type(
    "'changeOwner' | 'changePermission' | 'addPermission' | 'removePermission'",
  ).describe('Allowed action for bulk edit shareable entity'),
  'changeOwnerDetails?': BulkChangeOwnerDetailsSchema.describe(
    'The details of change owner action.',
  ),
  entityIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The id list of shareable entities to be changed.'),
  'extendAdminPermissions?': type('boolean').describe(
    'Whether the actions are executed by users with Administer Jira global permission.',
  ),
  'permissionDetails?': PermissionDetailsSchema.describe('The permission details to be changed.'),
  '+': 'reject',
}).describe('Details of a request to bulk edit shareable entity.')

export type BulkEditShareableEntityRequestSchema = typeof BulkEditShareableEntityRequestSchema.infer

export const BulkEditShareableEntityResponseSchema = type({
  action: type(
    "'changeOwner' | 'changePermission' | 'addPermission' | 'removePermission'",
  ).describe('Allowed action for bulk edit shareable entity'),
  'entityErrors?': type({ '[string]': BulkEditActionErrorSchema }).describe(
    'The mapping dashboard id to errors if any.',
  ),
  '+': 'reject',
}).describe('Details of a request to bulk edit shareable entity.')

export type BulkEditShareableEntityResponseSchema =
  typeof BulkEditShareableEntityResponseSchema.infer

export const BulkFetchIssueRequestBeanSchema = type({
  'expand?': type('string[]').describe(
    "Use [expand](#expansion) to include additional information about issues in the response. Note that, unlike the majority of instances where `expand` is specified, `expand` is defined as a list of values. The expand options are:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `operations` Returns all possible operations for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent. This returns a maximum of 40 changelogs. If you require more, please refer to [Bulk fetch changelogs](#api-rest-api-3-changelog-bulkfetch-post).\n *  `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each version of a field's value, with the highest numbered item representing the most recent version.\n\nTo request up to 1000 issues in a single call, do not include `changelog`, `editmeta`, `operations`, `renderedFields`, `transitions`, or `versionedRepresentations` in `expand`. Requests that include any of these can include at most 100 issues; larger requests are rejected with a 400 error.",
  ),
  'fields?': type('string[]').describe(
    'A list of fields to return for each issue, use it to retrieve a subset of fields. This parameter accepts a comma-separated list. Expand options include:\n\n *  `*all` Returns all fields.\n *  `*navigable` Returns navigable fields.\n *  Any issue field, prefixed with a minus to exclude.\n\nThe default is `*navigable`.\n\nExamples:\n\n *  `summary,comment` Returns the summary and comments fields only.\n *  `-description` Returns all navigable (default) fields except description.\n *  `*all,-comment` Returns all fields except comments.\n\nMultiple `fields` parameters can be included in a request.\n\nNote: All navigable fields are returned by default. This differs from [GET issue](#api-rest-api-3-issue-issueIdOrKey-get) where the default is all fields.\n\nTo request up to 1000 issues in a single call, explicitly list the fields you need: at least one field must be a positive include (a request containing only exclusions is not eligible), the `*all` and `*navigable` wildcards and the default navigable field set are not eligible for the higher limit, no more than 100 fields may be listed, and none of the included fields returns multiple values (for example `comment`, `worklog`, or `attachment`). Requests that do not meet these conditions can include at most 100 issues; larger requests are rejected with a 400 error.',
  ),
  'fieldsByKeys?': type('boolean').describe(
    'Reference fields by their key (rather than ID). The default is `false`.',
  ),
  issueIdsOrKeys: type('string[]').describe(
    'An array of issue IDs or issue keys to fetch. You can mix issue IDs and keys in the same query. You can request up to 100 issues per call. Requests can include up to 1000 issues per call when they meet all of the conditions described for the `fields` and `expand` parameters. Requests that exceed the applicable limit are rejected with a 400 error.',
  ),
  'properties?': type('string[]').describe(
    'A list of issue property keys of issue properties to be included in the results. A maximum of 5 issue property keys can be specified.',
  ),
  '+': 'reject',
})

export type BulkFetchIssueRequestBeanSchema = typeof BulkFetchIssueRequestBeanSchema.infer

export const BulkIssueIsWatchingSchema = type({
  'issuesIsWatching?': type({ '[string]': 'boolean' }).describe(
    'The map of issue ID to boolean watch status.',
  ),
  '+': 'reject',
}).describe('A container for the watch status of a list of issues.')

export type BulkIssueIsWatchingSchema = typeof BulkIssueIsWatchingSchema.infer

export const IssueFilterForBulkPropertySetSchema = type({
  'currentValue?': type('unknown').describe(
    'The value of properties to perform the bulk operation on.',
  ),
  'entityIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of issues to perform the bulk operation on.'),
  'hasProperty?': type('boolean').describe(
    'Whether the bulk operation occurs only when the property is present on or absent from an issue.',
  ),
  '+': 'reject',
}).describe('Bulk operation filter details.')

export type IssueFilterForBulkPropertySetSchema = typeof IssueFilterForBulkPropertySetSchema.infer

export const BulkIssuePropertyUpdateRequestSchema = type({
  'expression?': type('string').describe(
    'EXPERIMENTAL. The Jira expression to calculate the value of the property. The value of the expression must be an object that can be converted to JSON, such as a number, boolean, string, list, or map. The context variables available to the expression are `issue` and `user`. Issues for which the expression returns a value whose JSON representation is longer than 32768 characters are ignored.',
  ),
  'filter?': IssueFilterForBulkPropertySetSchema.describe('The bulk operation filter.'),
  'value?': type('unknown').describe(
    'The value of the property. The value must be a [valid](https://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.',
  ),
  '+': 'reject',
}).describe('Bulk issue property update request details.')

export type BulkIssuePropertyUpdateRequestSchema = typeof BulkIssuePropertyUpdateRequestSchema.infer

export const IssueErrorSchema = type({
  'errorMessage?': type('string').describe('The error that occurred when fetching this issue.'),
  'id?': type('string').describe('The ID of the issue.'),
  '+': 'reject',
}).describe('Describes the error that occurred when retrieving data for a particular issue.')

export type IssueErrorSchema = typeof IssueErrorSchema.infer

export const PageOfChangelogsSchema = type({
  'histories?': type(ChangelogSchema).array().describe('The list of changelogs.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of results that could be on the page.',
  ),
  'startAt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first item returned on the page.',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of results on the page.',
  ),
  '+': 'reject',
}).describe('A page of changelogs.')

export type PageOfChangelogsSchema = typeof PageOfChangelogsSchema.infer

export const JsonTypeBeanSchema = type({
  'configuration?': type({ '[string]': 'unknown' }).describe(
    'If the field is a custom field, the configuration of the field.',
  ),
  'custom?': type('string').describe('If the field is a custom field, the URI of the field.'),
  'customId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('If the field is a custom field, the custom ID of the field.'),
  'items?': type('string').describe(
    'When the data type is an array, the name of the field items within the array.',
  ),
  'system?': type('string').describe('If the field is a system field, the name of the field.'),
  type: type('string').describe('The data type of the field.'),
  '+': 'reject',
}).describe('The schema of a field.')

export type JsonTypeBeanSchema = typeof JsonTypeBeanSchema.infer

export const FieldMetadataSchema = type({
  'allowedValues?': type('unknown[]').describe('The list of values allowed in the field.'),
  'autoCompleteUrl?': type('string').describe(
    'The URL that can be used to automatically complete the field.',
  ),
  'configuration?': type({ '[string]': 'unknown' }).describe('The configuration properties.'),
  'defaultValue?': type('unknown').describe('The default value of the field.'),
  'hasDefaultValue?': type('boolean').describe('Whether the field has a default value.'),
  key: type('string').describe('The key of the field.'),
  name: type('string').describe('The name of the field.'),
  operations: type('string[]').describe(
    'The list of operations that can be performed on the field.',
  ),
  required: type('boolean').describe('Whether the field is required.'),
  schema: JsonTypeBeanSchema.describe('The data type of the field.'),
  '+': 'reject',
}).describe('The metadata describing an issue field.')

export type FieldMetadataSchema = typeof FieldMetadataSchema.infer

export const IssueUpdateMetadataSchema = type({
  'fields?': type({ '[string]': FieldMetadataSchema }),
}).describe('A list of editable field details.')

export type IssueUpdateMetadataSchema = typeof IssueUpdateMetadataSchema.infer

export const IncludedFieldsSchema = type({
  'actuallyIncluded?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'excluded?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'included?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  '+': 'reject',
})

export type IncludedFieldsSchema = typeof IncludedFieldsSchema.infer

export const LinkGroupSchema = scope({
  SimpleLinkSchema: SimpleLinkSchema,
  LinkGroupSchema: [
    {
      'groups?': 'LinkGroupSchema[]',
      'header?': 'SimpleLinkSchema',
      'id?': 'string',
      'links?': 'SimpleLinkSchema[]',
      'styleClass?': 'string',
      'weight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      '+': 'reject',
    },
    '@',
    'Details a link group, which defines issue operations.',
  ],
}).export().LinkGroupSchema

export type LinkGroupSchema = typeof LinkGroupSchema.infer

export const OperationsSchema = type({
  'linkGroups?': type(LinkGroupSchema)
    .array()
    .describe('Details of the link groups defining issue operations.'),
  '+': 'delete',
}).describe('Details of the operations that can be performed on the issue.')

export type OperationsSchema = typeof OperationsSchema.infer

export const StatusCategorySchema = type({
  'colorName?': type('string').describe(
    'The name of the color used to represent the status category.',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the status category.'),
  'key?': type('string').describe('The key of the status category.'),
  'name?': type('string').describe('The name of the status category.'),
  'self?': type('string').describe('The URL of the status category.'),
  '+': 'delete',
}).describe('A status category.')

export type StatusCategorySchema = typeof StatusCategorySchema.infer

export const StatusDetailsSchema = type({
  'description?': type('string').describe('The description of the status.'),
  'iconUrl?': type('string').describe('The URL of the icon used to represent the status.'),
  'id?': type('string').describe('The ID of the status.'),
  'name?': type('string').describe('The name of the status.'),
  'scope?': ScopeSchema.describe('The scope of the field.'),
  'self?': type('string').describe('The URL of the status.'),
  'statusCategory?': StatusCategorySchema.describe('The category assigned to the status.'),
  '+': 'delete',
}).describe('A status.')

export type StatusDetailsSchema = typeof StatusDetailsSchema.infer

export const IssueTransitionSchema = type({
  'expand?': type('string').describe(
    'Expand options that include additional transition details in the response.',
  ),
  'fields?': type({ '[string]': FieldMetadataSchema }).describe(
    'Details of the fields associated with the issue transition screen. Use this information to populate `fields` and `update` in a transition request.',
  ),
  'hasScreen?': type('boolean').describe(
    'Whether there is a screen associated with the issue transition.',
  ),
  'id?': type('string').describe(
    'The ID of the issue transition. Required when specifying a transition to undertake.',
  ),
  'isAvailable?': type('boolean').describe('Whether the transition is available to be performed.'),
  'isConditional?': type('boolean').describe(
    'Whether the issue has to meet criteria before the issue transition is applied.',
  ),
  'isGlobal?': type('boolean').describe(
    'Whether the issue transition is global, that is, the transition is applied to issues regardless of their status.',
  ),
  'isInitial?': type('boolean').describe(
    'Whether this is the initial issue transition for the workflow.',
  ),
  'looped?': 'boolean',
  'name?': type('string').describe('The name of the issue transition.'),
  'to?': StatusDetailsSchema.describe('Details of the issue status after the transition.'),
  '+': 'delete',
}).describe('Details of an issue transition.')

export type IssueTransitionSchema = typeof IssueTransitionSchema.infer

export const IssueBeanSchema = type({
  'changelog?': PageOfChangelogsSchema.describe('Details of changelogs associated with the issue.'),
  'editmeta?': IssueUpdateMetadataSchema.describe(
    'The metadata for the fields on the issue that can be amended.',
  ),
  'expand?': type('string').describe(
    'Expand options that include additional issue details in the response.',
  ),
  'fields?': type({ '[string]': 'unknown' }),
  'fieldsToInclude?': IncludedFieldsSchema,
  'id?': type('string').describe('The ID of the issue.'),
  'key?': type('string').describe('The key of the issue.'),
  'names?': type({ '[string]': 'string' }).describe(
    'The ID and name of each field present on the issue.',
  ),
  'operations?': OperationsSchema.describe('The operations that can be performed on the issue.'),
  'properties?': type({ '[string]': 'unknown' }).describe(
    'Details of the issue properties identified in the request.',
  ),
  'renderedFields?': type({ '[string]': 'unknown' }).describe(
    'The rendered value of each field present on the issue.',
  ),
  'schema?': type({ '[string]': JsonTypeBeanSchema }).describe(
    'The schema describing each field present on the issue.',
  ),
  'self?': type('string.url').describe('The URL of the issue details.'),
  'transitions?': type(IssueTransitionSchema)
    .array()
    .describe('The transitions that can be performed on the issue.'),
  'versionedRepresentations?': type({ '[string]': type({ '[string]': 'unknown' }) }).describe(
    'The versions of each field on the issue.',
  ),
  '+': 'reject',
}).describe('Details about an issue.')

export type IssueBeanSchema = typeof IssueBeanSchema.infer

export const BulkIssueResultsSchema = type({
  'issueErrors?': type(IssueErrorSchema)
    .array()
    .describe(
      "When Jira can't return an issue enumerated in a request due to a retriable error or payload constraint, we'll return the respective issue ID with a corresponding error message. This list is empty when there are no errors Issues which aren't found or that the user doesn't have permission to view won't be returned in this list.",
    ),
  'issues?': type(IssueBeanSchema).array().describe('The list of issues.'),
  '+': 'reject',
}).describe('The list of requested issues & fields.')

export type BulkIssueResultsSchema = typeof BulkIssueResultsSchema.infer

export const ErrorMessageSchema = type({ 'message?': 'string', '+': 'reject' })

export type ErrorMessageSchema = typeof ErrorMessageSchema.infer

export const BulkOperationErrorResponseSchema = type({
  'errors?': type(ErrorMessageSchema).array(),
  '+': 'reject',
})

export type BulkOperationErrorResponseSchema = typeof BulkOperationErrorResponseSchema.infer

export const ErrorCollectionSchema = type({
  'errorMessages?': type('string[]').describe(
    'The list of error messages produced by this operation. For example, "input parameter \'key\' must be provided"',
  ),
  'errors?': type({ '[string]': 'string' }).describe(
    'The list of errors by parameter returned by the operation. For example,"projectKey": "Project keys must start with an uppercase letter, followed by one or more uppercase alphanumeric characters."',
  ),
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).describe('Error messages from an operation.')

export type ErrorCollectionSchema = typeof ErrorCollectionSchema.infer

export const BulkOperationErrorResultSchema = type({
  'elementErrors?': ErrorCollectionSchema,
  'failedElementNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type BulkOperationErrorResultSchema = typeof BulkOperationErrorResultSchema.infer

export const BulkOperationProgressSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp of when the task was submitted.'),
  'failedAccessibleIssues?': type({ '[string]': 'string[]' }).describe(
    'Map of issue IDs for which the operation failed and that the user has permission to view, to their one or more reasons for failure. These reasons are open-ended text descriptions of the error and are not selected from a predefined list of standard reasons.',
  ),
  'invalidOrInaccessibleIssueCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The number of issues that are either invalid or issues that the user doesn't have permission to view, regardless of the success or failure of the operation.",
  ),
  'processedAccessibleIssues?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'List of issue IDs for which the operation was successful and that the user has permission to view.',
    ),
  'progressPercent?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Progress of the task as a percentage.'),
  'started?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp of when the task was started.'),
  'status?': type(
    "'ENQUEUED' | 'RUNNING' | 'COMPLETE' | 'FAILED' | 'CANCEL_REQUESTED' | 'CANCELLED' | 'DEAD'",
  ).describe('The status of the task.'),
  'submittedBy?': UserSchema,
  'taskId?': type('string').describe('The ID of the task.'),
  'totalIssueCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of issues that the bulk operation was attempted on.',
  ),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp of when the task progress was last updated.'),
  '+': 'reject',
})

export type BulkOperationProgressSchema = typeof BulkOperationProgressSchema.infer

export const BulkProjectPermissionGrantsSchema = type({
  issues: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('IDs of the issues the user has the permission for.'),
  permission: type('string').describe('A project permission,'),
  projects: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('IDs of the projects the user has the permission for.'),
  '+': 'reject',
}).describe(
  'List of project permissions and the projects and issues those permissions grant access to.',
)

export type BulkProjectPermissionGrantsSchema = typeof BulkProjectPermissionGrantsSchema.infer

export const BulkPermissionGrantsSchema = type({
  globalPermissions: type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of permissions granted to the user.'),
  projectPermissions: type(BulkProjectPermissionGrantsSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'List of project permissions and the projects and issues those permissions provide access to.',
    ),
  '+': 'reject',
}).describe('Details of global and project permissions granted to the user.')

export type BulkPermissionGrantsSchema = typeof BulkPermissionGrantsSchema.infer

export const BulkProjectPermissionsSchema = type({
  'issues?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of issue IDs.'),
  permissions: type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of project permissions.'),
  'projects?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of project IDs.'),
  '+': 'reject',
}).describe('Details of project permissions and associated issues and projects to look up.')

export type BulkProjectPermissionsSchema = typeof BulkProjectPermissionsSchema.infer

export const BulkPermissionsRequestBeanSchema = type({
  'accountId?': type('string').describe('The account ID of a user.'),
  'globalPermissions?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Global permissions to look up.'),
  'projectPermissions?': type(BulkProjectPermissionsSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Project permissions with associated projects and issues to look up.'),
  '+': 'reject',
}).describe(
  'Details of global permissions to look up and project permissions with associated projects and issues to look up.',
)

export type BulkPermissionsRequestBeanSchema = typeof BulkPermissionsRequestBeanSchema.infer

export const PolicyApplicationViolationSchema = type({
  'entityId?': 'string',
  'entityName?': 'string',
  'entityType?': 'string',
  'remediationHint?': 'string',
  'ruleTypeId?': 'string',
  '+': 'reject',
})

export type PolicyApplicationViolationSchema = typeof PolicyApplicationViolationSchema.infer

export const ProjectResultSchema = type({
  'errors?': type(PolicyApplicationViolationSchema).array(),
  'message?': 'string',
  'projectId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type ProjectResultSchema = typeof ProjectResultSchema.infer

export const BulkPolicyOperationResponseSchema = type({
  'failed?': type(ProjectResultSchema).array(),
  'successful?': type(ProjectResultSchema).array(),
  '+': 'reject',
})

export type BulkPolicyOperationResponseSchema = typeof BulkPolicyOperationResponseSchema.infer

export const BulkProjectPolicyRequestSchema = type({
  'projectIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  '+': 'reject',
})

export type BulkProjectPolicyRequestSchema = typeof BulkProjectPolicyRequestSchema.infer

export const ContentItemSchema = type({
  entityId: type('string').describe(
    'The ID of the content entity.\n\n *  For redacting an issue field, this will be the field ID (e.g., summary, customfield\\_10000).\n *  For redacting a comment, this will be the comment ID.\n *  For redacting a worklog, this will be the worklog ID.',
  ),
  entityType: type("'issuefieldvalue' | 'issue-comment' | 'issue-worklog'").describe(
    'The type of the entity to redact; It will be one of the following:\n\n *  **issuefieldvalue** \\- To redact in issue fields\n *  **issue-comment** \\- To redact in issue comments.\n *  **issue-worklog** \\- To redact in issue worklogs',
  ),
  id: type('string').describe('This would be the issue ID'),
  '+': 'reject',
}).describe('Represents the content to redact')

export type ContentItemSchema = typeof ContentItemSchema.infer

export const RedactionPositionSchema = type({
  'adfPointer?': type('string').describe(
    'The ADF pointer indicating the position of the text to be redacted. This is only required when redacting from rich text(ADF) fields. For plain text fields, this field can be omitted.',
  ),
  expectedText: type('string').describe(
    'The text which will be redacted, encoded using SHA256 hash and Base64 digest',
  ),
  from: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The start index(inclusive) for the redaction in specified content',
  ),
  to: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ending index(exclusive) for the redaction in specified content',
  ),
  '+': 'reject',
}).describe('Represents the position of the redaction')

export type RedactionPositionSchema = typeof RedactionPositionSchema.infer

export const SingleRedactionRequestSchema = type({
  contentItem: ContentItemSchema,
  externalId: type('string.uuid').describe(
    'Unique id for the redaction request; ID format should be of UUID',
  ),
  reason: type('string').describe('The reason why the content is being redacted'),
  redactionPosition: RedactionPositionSchema,
  '+': 'reject',
})

export type SingleRedactionRequestSchema = typeof SingleRedactionRequestSchema.infer

export const BulkRedactionRequestSchema = type({
  'redactions?': type(SingleRedactionRequestSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})

export type BulkRedactionRequestSchema = typeof BulkRedactionRequestSchema.infer

export const SingleRedactionResponseSchema = type({
  externalId: type('string.uuid').describe('An unique id for the redaction request'),
  successful: type('boolean').describe('Indicates if redaction was success/failure'),
  '+': 'reject',
}).describe('Result for requested redactions')

export type SingleRedactionResponseSchema = typeof SingleRedactionResponseSchema.infer

export const BulkRedactionResponseSchema = type({
  results: type(SingleRedactionResponseSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Result for requested redactions'),
  '+': 'reject',
})

export type BulkRedactionResponseSchema = typeof BulkRedactionResponseSchema.infer

export const BulkStartAgentSessionsBatchRequestSchema = type({
  clientMutationId: type('string.uuid').describe('Caller-supplied UUID'),
  invocations: type(BulkAgentSessionInvocationSchema)
    .array()
    .describe('Between 1 and 50 invocations. Request IDs must be unique within the request.'),
  '+': 'reject',
}).describe('A batch of agent-session invocations.')

export type BulkStartAgentSessionsBatchRequestSchema =
  typeof BulkStartAgentSessionsBatchRequestSchema.infer

export const BulkStartUniformAgentSessionsRequestSchema = type({
  agentId: type('string').describe('Rovo agent ID.'),
  clientMutationId: type('string.uuid').describe('Caller-supplied UUID.'),
  issueIds: type(
    type('string').describe('Between 1 and 50 numeric issue-ID strings. IDs must be unique.'),
  )
    .array()
    .describe('Between 1 and 50 numeric issue-ID strings. IDs must be unique.'),
  'userPrompt?': type('string | null').describe('Optional prompt applied to every issue.'),
  '+': 'reject',
}).describe('Start one agent across multiple issues with a shared optional prompt.')

export type BulkStartUniformAgentSessionsRequestSchema =
  typeof BulkStartUniformAgentSessionsRequestSchema.infer

export const IssueTransitionStatusSchema = type({
  'statusId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The unique ID of the status.',
  ),
  'statusName?': type('string').describe('The name of the status.'),
  '+': 'reject',
})

export type IssueTransitionStatusSchema = typeof IssueTransitionStatusSchema.infer

export const SimplifiedIssueTransitionSchema = type({
  'to?': IssueTransitionStatusSchema.describe('The issue status change of the transition.'),
  'transitionId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The unique ID of the transition.',
  ),
  'transitionName?': type('string').describe('The name of the transition.'),
  '+': 'reject',
})

export type SimplifiedIssueTransitionSchema = typeof SimplifiedIssueTransitionSchema.infer

export const IssueBulkTransitionForWorkflowSchema = type({
  'isTransitionsFiltered?': type('boolean').describe(
    'Indicates whether all the transitions of this workflow are available in the transitions list or not.',
  ),
  'issues?': type('string[]').describe(
    'List of issue keys from the request which are associated with this workflow.',
  ),
  'transitions?': type(SimplifiedIssueTransitionSchema)
    .array()
    .describe(
      'List of transitions available for issues from the request which are associated with this workflow.\n\n **This list includes only those transitions that are common across the issues in this workflow and do not involve any additional field updates.** ',
    ),
  '+': 'reject',
})

export type IssueBulkTransitionForWorkflowSchema = typeof IssueBulkTransitionForWorkflowSchema.infer

export const BulkTransitionGetAvailableTransitionsSchema = type({
  'availableTransitions?': type(IssueBulkTransitionForWorkflowSchema)
    .array()
    .describe(
      'List of available transitions for bulk transition operation for requested issues grouped by workflow',
    ),
  'endingBefore?': type('string').describe('The end cursor for use in pagination.'),
  'startingAfter?': type('string').describe('The start cursor for use in pagination.'),
  '+': 'reject',
}).describe('Bulk Transition Get Available Transitions Response.')

export type BulkTransitionGetAvailableTransitionsSchema =
  typeof BulkTransitionGetAvailableTransitionsSchema.infer

export const BulkTransitionSubmitInputSchema = type({
  selectedIssueIdsOrKeys: type('string[]').describe(
    'List of all the issue IDs or keys that are to be bulk transitioned.',
  ),
  transitionId: type('string').describe(
    'The ID of the transition that is to be performed on the issues.',
  ),
  '+': 'reject',
})

export type BulkTransitionSubmitInputSchema = typeof BulkTransitionSubmitInputSchema.infer

export const WorklogCompositeKeySchema = type({
  'issueId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The issue ID.'),
  'worklogId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The worklog ID.'),
  '+': 'reject',
})

export type WorklogCompositeKeySchema = typeof WorklogCompositeKeySchema.infer

export const BulkWorklogKeyRequestBeanSchema = type({
  'requests?': type(WorklogCompositeKeySchema)
    .array()
    .describe('A list of issue and worklog ID pairs.'),
  '+': 'reject',
})

export type BulkWorklogKeyRequestBeanSchema = typeof BulkWorklogKeyRequestBeanSchema.infer

export const WorklogKeyResultSchema = type({
  'issueId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The issue ID.'),
  'worklogId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The worklog ID.'),
  '+': 'reject',
})

export type WorklogKeyResultSchema = typeof WorklogKeyResultSchema.infer

export const BulkWorklogKeyResponseBeanSchema = type({
  'worklogs?': type(WorklogKeyResultSchema)
    .array()
    .describe('A list of successfully retrieved worklogs with their issue and worklog IDs.'),
  '+': 'reject',
})

export type BulkWorklogKeyResponseBeanSchema = typeof BulkWorklogKeyResponseBeanSchema.infer

export const ChangeFilterOwnerSchema = type({
  accountId: type('string').describe('The account ID of the new owner.'),
  '+': 'reject',
}).describe('The account ID of the new owner.')

export type ChangeFilterOwnerSchema = typeof ChangeFilterOwnerSchema.infer

export const EntityPropertySchema = type({
  'key?': type('string').describe('The key of the property. Required on create and update.'),
  'value?': type('unknown').describe('The value of the property. Required on create and update.'),
  '+': 'reject',
}).describe(
  'An entity property, for more information see [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).',
)

export type EntityPropertySchema = typeof EntityPropertySchema.infer

export const ChangedWorklogSchema = type({
  'properties?': type(EntityPropertySchema)
    .array()
    .describe('Details of properties associated with the change.'),
  'updatedTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The datetime of the change.'),
  'worklogId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the worklog.'),
  '+': 'reject',
}).describe('Details of a changed worklog.')

export type ChangedWorklogSchema = typeof ChangedWorklogSchema.infer

export const ChangedWorklogsSchema = type({
  'lastPage?': 'boolean',
  'nextPage?': type('string.url').describe('The URL of the next list of changed worklogs.'),
  'self?': type('string.url').describe('The URL of this changed worklogs list.'),
  'since?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The datetime of the first worklog item in the list.'),
  'until?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The datetime of the last worklog item in the list.'),
  'values?': type(ChangedWorklogSchema).array().describe('Changed worklog list.'),
  '+': 'reject',
}).describe('List of changed worklogs.')

export type ChangedWorklogsSchema = typeof ChangedWorklogsSchema.infer

export const ColumnItemSchema = type({
  'label?': type('string').describe('The issue navigator column label.'),
  'value?': type('string').describe('The issue navigator column value.'),
  '+': 'reject',
}).describe('Details of an issue navigator column item.')

export type ColumnItemSchema = typeof ColumnItemSchema.infer

export const ColumnRequestBodySchema = type({ 'columns?': 'string[]', '+': 'reject' })

export type ColumnRequestBodySchema = typeof ColumnRequestBodySchema.infer

export const VisibilitySchema = type({
  'identifier?': type('string | null').describe(
    'The ID of the group or the name of the role that visibility of this item is restricted to.',
  ),
  'type?': type("'group' | 'role'").describe(
    'Whether visibility of this item is restricted to a group or role.',
  ),
  'value?': type('string').describe(
    'The name of the group or role that visibility of this item is restricted to. Please note that the name of a group is mutable, to reliably identify a group use `identifier`.',
  ),
  '+': 'delete',
}).describe('The group or role to which this item is visible.')

export type VisibilitySchema = typeof VisibilitySchema.infer

export const CommentSchema = type({
  'author?': UserDetailsSchema.describe('The ID of the user who created the comment.'),
  'body?': type('unknown').describe(
    'The comment text in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/).',
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time at which the comment was created.'),
  'id?': type('string').describe('The ID of the comment.'),
  'jsdAuthorCanSeeRequest?': type('boolean').describe(
    'Whether the comment was added from an email sent by a person who is not part of the issue. See [Allow external emails to be added as comments on issues](https://support.atlassian.com/jira-service-management-cloud/docs/allow-external-emails-to-be-added-as-comments-on-issues/)for information on setting up this feature.',
  ),
  'jsdPublic?': type('boolean').describe(
    "Whether the comment is visible in Jira Service Desk. Defaults to true when comments are created in the Jira Cloud Platform. This includes when the site doesn't use Jira Service Desk or the project isn't a Jira Service Desk project and, therefore, there is no Jira Service Desk for the issue to be visible on. To create a comment with its visibility in Jira Service Desk set to false, use the Jira Service Desk REST API [Create request comment](https://developer.atlassian.com/cloud/jira/service-desk/rest/#api-rest-servicedeskapi-request-issueIdOrKey-comment-post) operation.",
  ),
  'properties?': type(EntityPropertySchema)
    .array()
    .describe('A list of comment properties. Optional on create and update.'),
  'renderedBody?': type('string').describe('The rendered version of the comment.'),
  'self?': type('string').describe('The URL of the comment.'),
  'updateAuthor?': UserDetailsSchema.describe('The ID of the user who updated the comment last.'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time at which the comment was updated last.'),
  'visibility?': VisibilitySchema.describe(
    'The group or role to which this comment is visible. Optional on create and update.',
  ),
  '+': 'delete',
}).describe('A comment.')

export type CommentSchema = typeof CommentSchema.infer

export const ComponentIssuesCountSchema = type({
  'issueCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The count of issues assigned to a component.'),
  'self?': type('string.url').describe('The URL for this count of issues for a component.'),
  '+': 'reject',
}).describe('Count of issues assigned to a component.')

export type ComponentIssuesCountSchema = typeof ComponentIssuesCountSchema.infer

export const ComponentJsonBeanSchema = type({
  'ari?': 'string',
  'description?': 'string',
  'id?': 'string',
  'metadata?': type({ '[string]': 'string' }),
  'name?': 'string',
  'self?': 'string',
  '+': 'delete',
})

export type ComponentJsonBeanSchema = typeof ComponentJsonBeanSchema.infer

export const ComponentWithIssueCountSchema = type({
  'assignee?': UserSchema.describe(
    'The details of the user associated with `assigneeType`, if any. See `realAssignee` for details of the user assigned to issues created with this component.',
  ),
  'assigneeType?': type(
    "'PROJECT_DEFAULT' | 'COMPONENT_LEAD' | 'PROJECT_LEAD' | 'UNASSIGNED'",
  ).describe(
    'The nominal user type used to determine the assignee for issues created with this component. See `realAssigneeType` for details on how the type of the user, and hence the user, assigned to issues is determined. Takes the following values:\n\n *  `PROJECT_LEAD` the assignee to any issues created with this component is nominally the lead for the project the component is in.\n *  `COMPONENT_LEAD` the assignee to any issues created with this component is nominally the lead for the component.\n *  `UNASSIGNED` an assignee is not set for issues created with this component.\n *  `PROJECT_DEFAULT` the assignee to any issues created with this component is nominally the default assignee for the project that the component is in.',
  ),
  'description?': type('string').describe('The description for the component.'),
  'id?': type('string').describe('The unique identifier for the component.'),
  'isAssigneeTypeValid?': type('boolean').describe(
    'Whether a user is associated with `assigneeType`. For example, if the `assigneeType` is set to `COMPONENT_LEAD` but the component lead is not set, then `false` is returned.',
  ),
  'issueCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of issues for the component.'),
  'lead?': UserSchema.describe("The user details for the component's lead user."),
  'name?': type('string').describe('The name for the component.'),
  'project?': type('string').describe('The key of the project to which the component is assigned.'),
  'projectId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Not used.'),
  'realAssignee?': UserSchema.describe(
    'The user assigned to issues created with this component, when `assigneeType` does not identify a valid assignee.',
  ),
  'realAssigneeType?': type(
    "'PROJECT_DEFAULT' | 'COMPONENT_LEAD' | 'PROJECT_LEAD' | 'UNASSIGNED'",
  ).describe(
    'The type of the assignee that is assigned to issues created with this component, when an assignee cannot be set from the `assigneeType`. For example, `assigneeType` is set to `COMPONENT_LEAD` but no component lead is set. This property is set to one of the following values:\n\n *  `PROJECT_LEAD` when `assigneeType` is `PROJECT_LEAD` and the project lead has permission to be assigned issues in the project that the component is in.\n *  `COMPONENT_LEAD` when `assignee`Type is `COMPONENT_LEAD` and the component lead has permission to be assigned issues in the project that the component is in.\n *  `UNASSIGNED` when `assigneeType` is `UNASSIGNED` and Jira is configured to allow unassigned issues.\n *  `PROJECT_DEFAULT` when none of the preceding cases are true.',
  ),
  'self?': type('string.url').describe(
    'The URL for this count of the issues contained in the component.',
  ),
  '+': 'reject',
}).describe('Details about a component with a count of the issues it contains.')

export type ComponentWithIssueCountSchema = typeof ComponentWithIssueCountSchema.infer

export const JqlQueryFieldEntityPropertySchema = type({
  entity: type('string').describe('The object on which the property is set.'),
  key: type('string').describe('The key of the property.'),
  path: type('string').describe('The path in the property value to query.'),
  'type?': type("'number' | 'string' | 'text' | 'date' | 'user'").describe(
    'The type of the property value extraction. Not available if the extraction for the property is not registered on the instance with the [Entity property](https://developer.atlassian.com/cloud/jira/platform/modules/entity-property/) module.',
  ),
}).describe('Details of an entity property.')

export type JqlQueryFieldEntityPropertySchema = typeof JqlQueryFieldEntityPropertySchema.infer

export const JqlQueryFieldSchema = type({
  'encodedName?': type('string').describe(
    'The encoded name of the field, which can be used directly in a JQL query.',
  ),
  name: type('string').describe('The name of the field.'),
  'property?': type(JqlQueryFieldEntityPropertySchema)
    .array()
    .describe(
      'When the field refers to a value in an entity property, details of the entity property value.',
    ),
  '+': 'reject',
}).describe(
  'A field used in a JQL query. See [Advanced searching - fields reference](https://confluence.atlassian.com/x/dAiiLQ) for more information about fields in JQL queries.',
)

export type JqlQueryFieldSchema = typeof JqlQueryFieldSchema.infer

export const ValueOperandSchema = type({
  'encodedValue?': type('string').describe(
    'Encoded value, which can be used directly in a JQL query.',
  ),
  value: type('string').describe('The operand value.'),
}).describe('An operand that is a user-provided value.')

export type ValueOperandSchema = typeof ValueOperandSchema.infer

export const FunctionOperandSchema = type({
  arguments: type('string[]').describe('The list of function arguments.'),
  'encodedOperand?': type('string').describe(
    'Encoded operand, which can be used directly in a JQL query.',
  ),
  function: type('string').describe('The name of the function.'),
}).describe(
  'An operand that is a function. See [Advanced searching - functions reference](https://confluence.atlassian.com/x/dwiiLQ) for more information about JQL functions.',
)

export type FunctionOperandSchema = typeof FunctionOperandSchema.infer

export const KeywordOperandSchema = type({
  keyword: type("'empty'").describe('The keyword that is the operand value.'),
}).describe(
  'An operand that is a JQL keyword. See [Advanced searching - keywords reference](https://confluence.atlassian.com/jiracorecloud/advanced-searching-keywords-reference-765593717.html#Advancedsearching-keywordsreference-EMPTYEMPTY) for more information about operand keywords.',
)

export type KeywordOperandSchema = typeof KeywordOperandSchema.infer

export const JqlQueryUnitaryOperandSchema = type(type(ValueOperandSchema).or(FunctionOperandSchema))
  .or(KeywordOperandSchema)
  .describe('An operand that can be part of a list operand.')

export type JqlQueryUnitaryOperandSchema = typeof JqlQueryUnitaryOperandSchema.infer

export const ListOperandSchema = type({
  'encodedOperand?': type('string').describe(
    'Encoded operand, which can be used directly in a JQL query.',
  ),
  values: type(JqlQueryUnitaryOperandSchema).array().describe('The list of operand values.'),
}).describe('An operand that is a list of values.')

export type ListOperandSchema = typeof ListOperandSchema.infer

export const JqlQueryClauseOperandSchema = type(
  type(type(ListOperandSchema).or(ValueOperandSchema)).or(FunctionOperandSchema),
)
  .or(KeywordOperandSchema)
  .describe('Details of an operand in a JQL clause.')

export type JqlQueryClauseOperandSchema = typeof JqlQueryClauseOperandSchema.infer

export const FieldValueClauseSchema = type({
  field: JqlQueryFieldSchema,
  operand: JqlQueryClauseOperandSchema,
  operator: type(
    "'=' | '!=' | '>' | '<' | '>=' | '<=' | 'in' | 'not in' | '~' | '~=' | 'is' | 'is not'",
  ).describe('The operator between the field and operand.'),
}).describe('A clause that asserts the current value of a field. For example, `summary ~ test`.')

export type FieldValueClauseSchema = typeof FieldValueClauseSchema.infer

export const JqlQueryClauseTimePredicateSchema = type({
  operand: JqlQueryClauseOperandSchema,
  operator: type("'before' | 'after' | 'from' | 'to' | 'on' | 'during' | 'by'").describe(
    'The operator between the field and the operand.',
  ),
}).describe('A time predicate for a temporal JQL clause.')

export type JqlQueryClauseTimePredicateSchema = typeof JqlQueryClauseTimePredicateSchema.infer

export const FieldWasClauseSchema = type({
  field: JqlQueryFieldSchema,
  operand: JqlQueryClauseOperandSchema,
  operator: type("'was' | 'was in' | 'was not in' | 'was not'").describe(
    'The operator between the field and operand.',
  ),
  predicates: type(JqlQueryClauseTimePredicateSchema)
    .array()
    .describe('The list of time predicates.'),
}).describe(
  'A clause that asserts a previous value of a field. For example, `status WAS "Resolved" BY currentUser() BEFORE "2019/02/02"`. See [WAS](https://confluence.atlassian.com/x/dgiiLQ#Advancedsearching-operatorsreference-WASWAS) for more information about the WAS operator.',
)

export type FieldWasClauseSchema = typeof FieldWasClauseSchema.infer

export const FieldChangedClauseSchema = type({
  field: JqlQueryFieldSchema,
  operator: type("'changed'").describe('The operator applied to the field.'),
  predicates: type(JqlQueryClauseTimePredicateSchema)
    .array()
    .describe('The list of time predicates.'),
}).describe(
  'A clause that asserts whether a field was changed. For example, `status CHANGED AFTER startOfMonth(-1M)`.See [CHANGED](https://confluence.atlassian.com/x/dgiiLQ#Advancedsearching-operatorsreference-CHANGEDCHANGED) for more information about the CHANGED operator.',
)

export type FieldChangedClauseSchema = typeof FieldChangedClauseSchema.infer

export const CompoundClauseSchema = scope({
  FieldValueClauseSchema: FieldValueClauseSchema,
  FieldWasClauseSchema: FieldWasClauseSchema,
  FieldChangedClauseSchema: FieldChangedClauseSchema,
  JqlQueryClauseSchema: [
    'CompoundClauseSchema | FieldValueClauseSchema | FieldWasClauseSchema | FieldChangedClauseSchema',
    '@',
    'A JQL query clause.',
  ],
  CompoundClauseSchema: [
    {
      clauses: ['JqlQueryClauseSchema[]', '@', 'The list of nested clauses.'],
      operator: ["'and' | 'or' | 'not'", '@', 'The operator between the clauses.'],
    },
    '@',
    'A JQL query clause that consists of nested clauses. For example, `(labels in (urgent, blocker) OR lastCommentedBy = currentUser()). Note that, where nesting is not defined, the parser nests JQL clauses based on the operator precedence. For example, "A OR B AND C" is parsed as "(A OR B) AND C". See Setting the precedence of operators for more information about precedence in JQL queries.`',
  ],
}).export().CompoundClauseSchema

export type CompoundClauseSchema = typeof CompoundClauseSchema.infer

export const JqlQueryClauseSchema = scope({
  FieldValueClauseSchema: FieldValueClauseSchema,
  FieldWasClauseSchema: FieldWasClauseSchema,
  FieldChangedClauseSchema: FieldChangedClauseSchema,
  JqlQueryClauseSchema: [
    'CompoundClauseSchema | FieldValueClauseSchema | FieldWasClauseSchema | FieldChangedClauseSchema',
    '@',
    'A JQL query clause.',
  ],
  CompoundClauseSchema: [
    {
      clauses: ['JqlQueryClauseSchema[]', '@', 'The list of nested clauses.'],
      operator: ["'and' | 'or' | 'not'", '@', 'The operator between the clauses.'],
    },
    '@',
    'A JQL query clause that consists of nested clauses. For example, `(labels in (urgent, blocker) OR lastCommentedBy = currentUser()). Note that, where nesting is not defined, the parser nests JQL clauses based on the operator precedence. For example, "A OR B AND C" is parsed as "(A OR B) AND C". See Setting the precedence of operators for more information about precedence in JQL queries.`',
  ],
}).export().JqlQueryClauseSchema

export type JqlQueryClauseSchema = typeof JqlQueryClauseSchema.infer

export const WorkflowRuleConfigurationSchema = type(
  type({
    'id?': type('string | null').describe('The ID of the rule.'),
    'parameters?': type({
      '[string]': type('string').describe('The parameters related to the rule.'),
    }).describe('The parameters related to the rule.'),
    ruleKey: type('string').describe('The rule key of the rule.'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('The configuration of the rule.')

export type WorkflowRuleConfigurationSchema = typeof WorkflowRuleConfigurationSchema.infer

export const ConditionGroupConfigurationSchema = scope({
  WorkflowRuleConfigurationSchema: WorkflowRuleConfigurationSchema,
  ConditionGroupConfigurationSchema: [
    [
      {
        'conditionGroups?': [
          'ConditionGroupConfigurationSchema[]',
          '@',
          'The nested conditions of the condition group.',
        ],
        'conditions?': ['WorkflowRuleConfigurationSchema[]', '@', 'The rules for this condition.'],
        'operation?': [
          "'ANY' | 'ALL'",
          '@',
          'Determines how the conditions in the group are evaluated. Accepts either `ANY` or `ALL`. If `ANY` is used, at least one condition in the group must be true for the group to evaluate to true. If `ALL` is used, all conditions in the group must be true for the group to evaluate to true.',
        ],
        '+': 'reject',
      },
      '|',
      'null',
    ],
    '@',
    'The conditions group associated with the transition.',
  ],
}).export().ConditionGroupConfigurationSchema

export type ConditionGroupConfigurationSchema = typeof ConditionGroupConfigurationSchema.infer

export const RulePayloadSchema = type({
  'parameters?': type({
    '[string]': type('string').describe('The parameters of the rule'),
  }).describe('The parameters of the rule'),
  'ruleKey?': type('string').describe(
    'The key of the rule. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflows/\\#api-rest-api-3-workflows-capabilities-get',
  ),
  '+': 'reject',
}).describe('The payload for creating rules in a workflow')

export type RulePayloadSchema = typeof RulePayloadSchema.infer

export const ConditionGroupPayloadSchema = scope({
  RulePayloadSchema: RulePayloadSchema,
  ConditionGroupPayloadSchema: [
    {
      'conditionGroup?': [
        'ConditionGroupPayloadSchema[]',
        '@',
        'The nested conditions of the condition group.',
      ],
      'conditions?': ['RulePayloadSchema[]', '@', 'The rules for this condition.'],
      'operation?': [
        "'ANY' | 'ALL'",
        '@',
        'Determines how the conditions in the group are evaluated. Accepts either `ANY` or `ALL`. If `ANY` is used, at least one condition in the group must be true for the group to evaluate to true. If `ALL` is used, all conditions in the group must be true for the group to evaluate to true.',
      ],
      '+': 'reject',
    },
    '@',
    'The payload for creating a condition group in a workflow',
  ],
}).export().ConditionGroupPayloadSchema

export type ConditionGroupPayloadSchema = typeof ConditionGroupPayloadSchema.infer

export const ConditionGroupUpdateSchema = scope({
  WorkflowRuleConfigurationSchema: WorkflowRuleConfigurationSchema,
  ConditionGroupUpdateSchema: [
    [
      {
        'conditionGroups?': [
          'ConditionGroupUpdateSchema[]',
          '@',
          'The nested conditions of the condition group.',
        ],
        'conditions?': ['WorkflowRuleConfigurationSchema[]', '@', 'The rules for this condition.'],
        operation: [
          "'ANY' | 'ALL'",
          '@',
          'Determines how the conditions in the group are evaluated. Accepts either `ANY` or `ALL`. If `ANY` is used, at least one condition in the group must be true for the group to evaluate to true. If `ALL` is used, all conditions in the group must be true for the group to evaluate to true.',
        ],
        '+': 'reject',
      },
      '|',
      'null',
    ],
    '@',
    'The conditions group associated with the transition.',
  ],
}).export().ConditionGroupUpdateSchema

export type ConditionGroupUpdateSchema = typeof ConditionGroupUpdateSchema.infer

export const TimeTrackingConfigurationSchema = type({
  defaultUnit: type("'minute' | 'hour' | 'day' | 'week'").describe(
    'The default unit of time applied to logged time.',
  ),
  timeFormat: type("'pretty' | 'days' | 'hours'").describe(
    "The format that will appear on an issue's *Time Spent* field.",
  ),
  workingDaysPerWeek: type('number').describe('The number of days in a working week.'),
  workingHoursPerDay: type('number').describe('The number of hours in a working day.'),
  '+': 'reject',
}).describe('Details of the time tracking configuration.')

export type TimeTrackingConfigurationSchema = typeof TimeTrackingConfigurationSchema.infer

export const ConfigurationSchema = type({
  'attachmentsEnabled?': type('boolean').describe(
    'Whether the ability to add attachments to issues is enabled.',
  ),
  'issueLinkingEnabled?': type('boolean').describe(
    'Whether the ability to link issues is enabled.',
  ),
  'subTasksEnabled?': type('boolean').describe(
    'Whether the ability to create subtasks for issues is enabled.',
  ),
  'timeTrackingConfiguration?': TimeTrackingConfigurationSchema.describe(
    'The configuration of time tracking.',
  ),
  'timeTrackingEnabled?': type('boolean').describe(
    'Whether the ability to track time is enabled. This property is deprecated.',
  ),
  'unassignedIssuesAllowed?': type('boolean').describe(
    'Whether the ability to create unassigned issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
  ),
  'votingEnabled?': type('boolean').describe(
    'Whether the ability for users to vote on issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
  ),
  'watchingEnabled?': type('boolean').describe(
    'Whether the ability for users to watch issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
  ),
  '+': 'reject',
}).describe('Details about the configuration of Jira.')

export type ConfigurationSchema = typeof ConfigurationSchema.infer

export const ConfigurationsListParametersSchema = type({
  fieldIdsOrKeys: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe(
      'List of IDs or keys of the custom fields. It can be a mix of IDs and keys in the same query.',
    ),
  '+': 'reject',
}).describe('List of custom fields identifiers which will be used to filter configurations')

export type ConfigurationsListParametersSchema = typeof ConfigurationsListParametersSchema.infer

export const ConnectCustomFieldValueSchema = type({
  _type: type(
    "'StringIssueField' | 'NumberIssueField' | 'RichTextIssueField' | 'SingleSelectIssueField' | 'MultiSelectIssueField' | 'TextIssueField'",
  ).describe('The type of custom field.'),
  fieldID: type('number.integer').describe('The custom field ID.'),
  issueID: type('number.integer').describe('The issue ID.'),
  'number?': type('number').describe(
    'The value of number type custom field when `_type` is `NumberIssueField`.',
  ),
  'optionID?': type('string').describe(
    'The value of single select and multiselect custom field type when `_type` is `SingleSelectIssueField` or `MultiSelectIssueField`.',
  ),
  'richText?': type('string').describe(
    'The value of richText type custom field when `_type` is `RichTextIssueField`.',
  ),
  'string?': type('string').describe(
    'The value of string type custom field when `_type` is `StringIssueField`.',
  ),
  'text?': type('string').describe(
    'The value of of text custom field type when `_type` is `TextIssueField`.',
  ),
}).describe('A list of custom field details.')

export type ConnectCustomFieldValueSchema = typeof ConnectCustomFieldValueSchema.infer

export const ConnectCustomFieldValuesSchema = type({
  'updateValueList?': type(ConnectCustomFieldValueSchema)
    .array()
    .describe('The list of custom field update details.'),
  '+': 'reject',
}).describe('Details of updates for a custom field.')

export type ConnectCustomFieldValuesSchema = typeof ConnectCustomFieldValuesSchema.infer

export const ConnectModuleSchema = type({}).describe(
  'A [Connect module](https://developer.atlassian.com/cloud/jira/platform/about-jira-modules/) in the same format as in the\n[app descriptor](https://developer.atlassian.com/cloud/jira/platform/app-descriptor/).',
)

export type ConnectModuleSchema = typeof ConnectModuleSchema.infer

export const ConnectModulesSchema = type({
  modules: type(ConnectModuleSchema)
    .array()
    .describe(
      'A list of app modules in the same format as the `modules` property in the\n[app descriptor](https://developer.atlassian.com/cloud/jira/platform/app-descriptor/).',
    ),
})

export type ConnectModulesSchema = typeof ConnectModulesSchema.infer

export const ConnectWorkflowTransitionRuleSchema = type({
  configuration: RuleConfigurationSchema,
  id: type('string').describe('The ID of the transition rule.'),
  key: type('string').describe('The key of the rule, as defined in the Connect app descriptor.'),
  'transition?': WorkflowTransitionSchema,
}).describe('A workflow transition rule.')

export type ConnectWorkflowTransitionRuleSchema = typeof ConnectWorkflowTransitionRuleSchema.infer

export const ProjectFeatureSchema = type({
  'feature?': type('string').describe('The key of the feature.'),
  'imageUri?': type('string').describe('URI for the image representing the feature.'),
  'localisedDescription?': type('string').describe(
    'Localized display description for the feature.',
  ),
  'localisedName?': type('string').describe('Localized display name for the feature.'),
  'prerequisites?': type('string[]').describe(
    'List of keys of the features required to enable the feature.',
  ),
  'projectId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the project.'),
  'state?': type("'ENABLED' | 'DISABLED' | 'COMING_SOON'").describe(
    'The state of the feature. When updating the state of a feature, only ENABLED and DISABLED are supported. Responses can contain all values',
  ),
  'toggleLocked?': type('boolean').describe('Whether the state of the feature can be updated.'),
  '+': 'reject',
}).describe('Details of a project feature.')

export type ProjectFeatureSchema = typeof ProjectFeatureSchema.infer

export const ContainerForProjectFeaturesSchema = type({
  'features?': type(ProjectFeatureSchema).array().describe('The project features.'),
  '+': 'reject',
}).describe('The list of features on a project.')

export type ContainerForProjectFeaturesSchema = typeof ContainerForProjectFeaturesSchema.infer

export const RegisteredWebhookSchema = type({
  'createdWebhookId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the webhook. Returned if the webhook is created.'),
  'errors?': type(
    type('string').describe('Error messages specifying why the webhook creation failed.'),
  )
    .array()
    .describe('Error messages specifying why the webhook creation failed.'),
  '+': 'reject',
}).describe(
  "ID of a registered webhook or error messages explaining why a webhook wasn't registered.",
)

export type RegisteredWebhookSchema = typeof RegisteredWebhookSchema.infer

export const ContainerForRegisteredWebhooksSchema = type({
  'webhookRegistrationResult?': type(RegisteredWebhookSchema)
    .array()
    .describe('A list of registered webhooks.'),
  '+': 'reject',
}).describe(
  'Container for a list of registered webhooks. Webhook details are returned in the same order as the request.',
)

export type ContainerForRegisteredWebhooksSchema = typeof ContainerForRegisteredWebhooksSchema.infer

export const ContainerForWebhookIDsSchema = type({
  webhookIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('A list of webhook IDs.'),
  )
    .array()
    .describe('A list of webhook IDs.'),
  '+': 'reject',
}).describe('Container for a list of webhook IDs.')

export type ContainerForWebhookIDsSchema = typeof ContainerForWebhookIDsSchema.infer

export const WorkflowSchemeSchema = type({
  'defaultWorkflow?': type('string').describe(
    'The name of the default workflow for the workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira. If `defaultWorkflow` is not specified when creating a workflow scheme, it is set to *Jira Workflow (jira)*.',
  ),
  'description?': type('string').describe('The description of the workflow scheme.'),
  'draft?': type('boolean').describe('Whether the workflow scheme is a draft or not.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the workflow scheme.'),
  'issueTypeMappings?': type({ '[string]': 'string' }).describe(
    'The issue type to workflow mappings, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
  ),
  'issueTypes?': type({ '[string]': IssueTypeDetailsSchema }).describe(
    'The issue types available in Jira.',
  ),
  'lastModified?': type('string').describe(
    'The date-time that the draft workflow scheme was last modified. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
  ),
  'lastModifiedUser?': UserSchema.describe(
    'The user that last modified the draft workflow scheme. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
  ),
  'name?': type('string').describe(
    'The name of the workflow scheme. The name must be unique. The maximum length is 255 characters. Required when creating a workflow scheme.',
  ),
  'originalDefaultWorkflow?': type('string').describe(
    'For draft workflow schemes, this property is the name of the default workflow for the original workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira.',
  ),
  'originalIssueTypeMappings?': type({ '[string]': 'string' }).describe(
    'For draft workflow schemes, this property is the issue type to workflow mappings for the original workflow scheme, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
  ),
  'self?': 'string.url',
  'updateDraftIfNeeded?': type('boolean').describe(
    'Whether to create or update a draft workflow scheme when updating an active workflow scheme. An active workflow scheme is a workflow scheme that is used by at least one project. The following examples show how this property works:\n\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `true`: If a draft workflow scheme exists, it is updated. Otherwise, a draft workflow scheme is created.\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `false`: An error is returned, as active workflow schemes cannot be updated.\n *  Update an inactive workflow scheme with `updateDraftIfNeeded` set to `true`: The workflow scheme is updated, as inactive workflow schemes do not require drafts to update.\n\nDefaults to `false`.',
  ),
  '+': 'reject',
}).describe('Details about a workflow scheme.')

export type WorkflowSchemeSchema = typeof WorkflowSchemeSchema.infer

export const WorkflowSchemeAssociationsSchema = type({
  projectIds: type('string[]').describe('The list of projects that use the workflow scheme.'),
  workflowScheme: WorkflowSchemeSchema.describe('The workflow scheme.'),
  '+': 'reject',
}).describe('A workflow scheme along with a list of projects that use it.')

export type WorkflowSchemeAssociationsSchema = typeof WorkflowSchemeAssociationsSchema.infer

export const ContainerOfWorkflowSchemeAssociationsSchema = type({
  values: type(WorkflowSchemeAssociationsSchema)
    .array()
    .describe('A list of workflow schemes together with projects they are associated with.'),
  '+': 'reject',
}).describe(
  'A container for a list of workflow schemes together with the projects they are associated with.',
)

export type ContainerOfWorkflowSchemeAssociationsSchema =
  typeof ContainerOfWorkflowSchemeAssociationsSchema.infer

export const ContextSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the context.'),
  'name?': type('string').describe('The name of the context.'),
  'scope?': ScopeSchema.describe('The scope of the context.'),
  '+': 'reject',
}).describe('A context.')

export type ContextSchema = typeof ContextSchema.infer

export const CustomFieldContextDefaultValueCascadingOptionSchema = type({
  'cascadingOptionId?': type('string').describe('The ID of the default cascading option.'),
  contextId: type('string').describe('The ID of the context.'),
  optionId: type('string').describe('The ID of the default option.'),
  type: 'string',
}).describe('The default value for a cascading select custom field.')

export type CustomFieldContextDefaultValueCascadingOptionSchema =
  typeof CustomFieldContextDefaultValueCascadingOptionSchema.infer

export const CustomFieldContextDefaultValueMultipleOptionSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  optionIds: type(type('string').describe('The list of IDs of the default options.'))
    .array()
    .describe('The list of IDs of the default options.'),
  type: 'string',
}).describe('The default value for a multi-select custom field.')

export type CustomFieldContextDefaultValueMultipleOptionSchema =
  typeof CustomFieldContextDefaultValueMultipleOptionSchema.infer

export const CustomFieldContextDefaultValueSingleOptionSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  optionId: type('string').describe('The ID of the default option.'),
  type: 'string',
}).describe('The default value for a single select custom field.')

export type CustomFieldContextDefaultValueSingleOptionSchema =
  typeof CustomFieldContextDefaultValueSingleOptionSchema.infer

export const UserFilterSchema = type({
  enabled: type('boolean').describe('Whether the filter is enabled.'),
  'groups?': type(
    type('string').describe(
      'User groups autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 groups can be provided.',
    ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'User groups autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 groups can be provided.',
    ),
  'roleIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'Roles that autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 roles can be provided.',
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Roles that autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 roles can be provided.',
    ),
}).describe('Filter for a User Picker (single) custom field.')

export type UserFilterSchema = typeof UserFilterSchema.infer

export const CustomFieldContextSingleUserPickerDefaultsSchema = type({
  accountId: type('string').describe('The ID of the default user.'),
  contextId: type('string').describe('The ID of the context.'),
  type: 'string',
  userFilter: UserFilterSchema,
}).describe('Defaults for a User Picker (single) custom field.')

export type CustomFieldContextSingleUserPickerDefaultsSchema =
  typeof CustomFieldContextSingleUserPickerDefaultsSchema.infer

export const CustomFieldContextDefaultValueMultiUserPickerSchema = type({
  accountIds: type(type('string').describe('The IDs of the default users.'))
    .array()
    .describe('The IDs of the default users.'),
  contextId: type('string').describe('The ID of the context.'),
  type: 'string',
}).describe('The default value for a User Picker (multiple) custom field.')

export type CustomFieldContextDefaultValueMultiUserPickerSchema =
  typeof CustomFieldContextDefaultValueMultiUserPickerSchema.infer

export const CustomFieldContextDefaultValueSingleGroupPickerSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  groupId: type('string').describe('The ID of the the default group.'),
  type: 'string',
}).describe('The default value for a group picker custom field.')

export type CustomFieldContextDefaultValueSingleGroupPickerSchema =
  typeof CustomFieldContextDefaultValueSingleGroupPickerSchema.infer

export const CustomFieldContextDefaultValueMultipleGroupPickerSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  groupIds: type(type('string').describe('The IDs of the default groups.'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The IDs of the default groups.'),
  type: 'string',
}).describe('The default value for a multiple group picker custom field.')

export type CustomFieldContextDefaultValueMultipleGroupPickerSchema =
  typeof CustomFieldContextDefaultValueMultipleGroupPickerSchema.infer

export const CustomFieldContextDefaultValueDateSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  'date?': type('string').describe(
    'The default date in ISO format. Ignored if `useCurrent` is true.',
  ),
  type: 'string',
  'useCurrent?': type('boolean').describe('Whether to use the current date.'),
}).describe('The default value for a Date custom field.')

export type CustomFieldContextDefaultValueDateSchema =
  typeof CustomFieldContextDefaultValueDateSchema.infer

export const CustomFieldContextDefaultValueDateTimeSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  'dateTime?': type('string').describe(
    'The default date-time in ISO format. Ignored if `useCurrent` is true.',
  ),
  type: 'string',
  'useCurrent?': type('boolean').describe('Whether to use the current date.'),
}).describe('The default value for a date time custom field.')

export type CustomFieldContextDefaultValueDateTimeSchema =
  typeof CustomFieldContextDefaultValueDateTimeSchema.infer

export const CustomFieldContextDefaultValueURLSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  type: 'string',
  url: type('string').describe('The default URL.'),
}).describe('The default value for a URL custom field.')

export type CustomFieldContextDefaultValueURLSchema =
  typeof CustomFieldContextDefaultValueURLSchema.infer

export const CustomFieldContextDefaultValueProjectSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  projectId: type('string').describe('The ID of the default project.'),
  type: 'string',
}).describe('The default value for a project custom field.')

export type CustomFieldContextDefaultValueProjectSchema =
  typeof CustomFieldContextDefaultValueProjectSchema.infer

export const CustomFieldContextDefaultValueFloatSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  number: type('number').describe('The default floating-point number.'),
  type: 'string',
}).describe('Default value for a float (number) custom field.')

export type CustomFieldContextDefaultValueFloatSchema =
  typeof CustomFieldContextDefaultValueFloatSchema.infer

export const CustomFieldContextDefaultValueLabelsSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  labels: type(type('string').describe('The default labels value.'))
    .array()
    .describe('The default labels value.'),
  type: 'string',
}).describe('Default value for a labels custom field.')

export type CustomFieldContextDefaultValueLabelsSchema =
  typeof CustomFieldContextDefaultValueLabelsSchema.infer

export const CustomFieldContextDefaultValueTextFieldSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  'text?': type('string').describe('The default text. The maximum length is 254 characters.'),
  type: 'string',
}).describe('The default text for a text custom field.')

export type CustomFieldContextDefaultValueTextFieldSchema =
  typeof CustomFieldContextDefaultValueTextFieldSchema.infer

export const CustomFieldContextDefaultValueTextAreaSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  'text?': type('string').describe(
    "The default text. The maximum length is the instance's text field character limit.",
  ),
  type: 'string',
}).describe('The default text for a text area custom field.')

export type CustomFieldContextDefaultValueTextAreaSchema =
  typeof CustomFieldContextDefaultValueTextAreaSchema.infer

export const CustomFieldContextDefaultValueLongTextSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  'text?': type('string').describe(
    "The default text. Line breaks are preserved. The maximum length is the instance's text field character limit.",
  ),
  type: 'string',
}).describe('The default text for a plain text paragraph custom field.')

export type CustomFieldContextDefaultValueLongTextSchema =
  typeof CustomFieldContextDefaultValueLongTextSchema.infer

export const CustomFieldContextDefaultValueReadOnlySchema = type({
  contextId: type('string').describe('The ID of the context.'),
  'text?': type('string').describe('The default text. The maximum length is 255 characters.'),
  type: 'string',
}).describe('The default text for a read only custom field.')

export type CustomFieldContextDefaultValueReadOnlySchema =
  typeof CustomFieldContextDefaultValueReadOnlySchema.infer

export const CustomFieldContextDefaultValueSingleVersionPickerSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  type: 'string',
  versionId: type('string').describe('The ID of the default version.'),
  'versionOrder?': type('string').describe(
    'The order the pickable versions are displayed in. If not provided, the released-first order is used. Available version orders are `"releasedFirst"` and `"unreleasedFirst"`.',
  ),
}).describe('The default value for a version picker custom field.')

export type CustomFieldContextDefaultValueSingleVersionPickerSchema =
  typeof CustomFieldContextDefaultValueSingleVersionPickerSchema.infer

export const CustomFieldContextDefaultValueMultipleVersionPickerSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  type: 'string',
  versionIds: type(type('string').describe('The IDs of the default versions.'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The IDs of the default versions.'),
  'versionOrder?': type('string').describe(
    'The order the pickable versions are displayed in. If not provided, the released-first order is used. Available version orders are `"releasedFirst"` and `"unreleasedFirst"`.',
  ),
}).describe('The default value for a multiple version picker custom field.')

export type CustomFieldContextDefaultValueMultipleVersionPickerSchema =
  typeof CustomFieldContextDefaultValueMultipleVersionPickerSchema.infer

export const CustomFieldContextDefaultValueForgeStringFieldSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  'text?': type('string').describe('The default text. The maximum length is 254 characters.'),
  type: 'string',
}).describe('The default text for a Forge string custom field.')

export type CustomFieldContextDefaultValueForgeStringFieldSchema =
  typeof CustomFieldContextDefaultValueForgeStringFieldSchema.infer

export const CustomFieldContextDefaultValueForgeMultiStringFieldSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  type: 'string',
  'values?': type(
    type('string').describe(
      'List of string values. The maximum length for a value is 254 characters.',
    ),
  )
    .array()
    .describe('List of string values. The maximum length for a value is 254 characters.'),
}).describe('The default text for a Forge collection of strings custom field.')

export type CustomFieldContextDefaultValueForgeMultiStringFieldSchema =
  typeof CustomFieldContextDefaultValueForgeMultiStringFieldSchema.infer

export const CustomFieldContextDefaultValueForgeObjectFieldSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  'object?': type({}).describe('The default JSON object.'),
  type: 'string',
}).describe('The default value for a Forge object custom field.')

export type CustomFieldContextDefaultValueForgeObjectFieldSchema =
  typeof CustomFieldContextDefaultValueForgeObjectFieldSchema.infer

export const CustomFieldContextDefaultValueForgeDateTimeFieldSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  'dateTime?': type('string').describe(
    'The default date-time in ISO format. Ignored if `useCurrent` is true.',
  ),
  type: 'string',
  'useCurrent?': type('boolean').describe('Whether to use the current date.'),
}).describe('The default value for a Forge date time custom field.')

export type CustomFieldContextDefaultValueForgeDateTimeFieldSchema =
  typeof CustomFieldContextDefaultValueForgeDateTimeFieldSchema.infer

export const CustomFieldContextDefaultValueForgeGroupFieldSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  groupId: type('string').describe('The ID of the the default group.'),
  type: 'string',
}).describe('The default value for a Forge group custom field.')

export type CustomFieldContextDefaultValueForgeGroupFieldSchema =
  typeof CustomFieldContextDefaultValueForgeGroupFieldSchema.infer

export const CustomFieldContextDefaultValueForgeMultiGroupFieldSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  groupIds: type(type('string').describe('The IDs of the default groups.'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The IDs of the default groups.'),
  type: 'string',
}).describe('The default value for a Forge collection of groups custom field.')

export type CustomFieldContextDefaultValueForgeMultiGroupFieldSchema =
  typeof CustomFieldContextDefaultValueForgeMultiGroupFieldSchema.infer

export const CustomFieldContextDefaultValueForgeNumberFieldSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  number: type('number').describe('The default floating-point number.'),
  type: 'string',
}).describe('Default value for a Forge number custom field.')

export type CustomFieldContextDefaultValueForgeNumberFieldSchema =
  typeof CustomFieldContextDefaultValueForgeNumberFieldSchema.infer

export const CustomFieldContextDefaultValueForgeUserFieldSchema = type({
  accountId: type('string').describe('The ID of the default user.'),
  contextId: type('string').describe('The ID of the context.'),
  type: 'string',
  userFilter: UserFilterSchema,
}).describe('Defaults for a Forge user custom field.')

export type CustomFieldContextDefaultValueForgeUserFieldSchema =
  typeof CustomFieldContextDefaultValueForgeUserFieldSchema.infer

export const CustomFieldContextDefaultValueForgeMultiUserFieldSchema = type({
  accountIds: type(type('string').describe('The IDs of the default users.'))
    .array()
    .describe('The IDs of the default users.'),
  contextId: type('string').describe('The ID of the context.'),
  type: 'string',
}).describe('Defaults for a Forge collection of users custom field.')

export type CustomFieldContextDefaultValueForgeMultiUserFieldSchema =
  typeof CustomFieldContextDefaultValueForgeMultiUserFieldSchema.infer

export const CustomFieldContextDefaultValueSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        CustomFieldContextDefaultValueCascadingOptionSchema,
                                                      ).and({ type: "'option.cascading'" }),
                                                    ).or(
                                                      type(
                                                        CustomFieldContextDefaultValueMultipleOptionSchema,
                                                      ).and({ type: "'option.multiple'" }),
                                                    ),
                                                  ).or(
                                                    type(
                                                      CustomFieldContextDefaultValueSingleOptionSchema,
                                                    ).and({ type: "'option.single'" }),
                                                  ),
                                                ).or(
                                                  type(
                                                    CustomFieldContextSingleUserPickerDefaultsSchema,
                                                  ).and({ type: "'single.user.select'" }),
                                                ),
                                              ).or(
                                                type(
                                                  CustomFieldContextDefaultValueMultiUserPickerSchema,
                                                ).and({ type: "'multi.user.select'" }),
                                              ),
                                            ).or(
                                              type(
                                                CustomFieldContextDefaultValueSingleGroupPickerSchema,
                                              ).and({ type: "'grouppicker.single'" }),
                                            ),
                                          ).or(
                                            type(
                                              CustomFieldContextDefaultValueMultipleGroupPickerSchema,
                                            ).and({ type: "'grouppicker.multiple'" }),
                                          ),
                                        ).or(
                                          type(CustomFieldContextDefaultValueDateSchema).and({
                                            type: "'datepicker'",
                                          }),
                                        ),
                                      ).or(
                                        type(CustomFieldContextDefaultValueDateTimeSchema).and({
                                          type: "'datetimepicker'",
                                        }),
                                      ),
                                    ).or(
                                      type(CustomFieldContextDefaultValueURLSchema).and({
                                        type: "'url'",
                                      }),
                                    ),
                                  ).or(
                                    type(CustomFieldContextDefaultValueProjectSchema).and({
                                      type: "'project'",
                                    }),
                                  ),
                                ).or(
                                  type(CustomFieldContextDefaultValueFloatSchema).and({
                                    type: "'float'",
                                  }),
                                ),
                              ).or(
                                type(CustomFieldContextDefaultValueLabelsSchema).and({
                                  type: "'labels'",
                                }),
                              ),
                            ).or(
                              type(CustomFieldContextDefaultValueTextFieldSchema).and({
                                type: "'textfield'",
                              }),
                            ),
                          ).or(
                            type(CustomFieldContextDefaultValueTextAreaSchema).and({
                              type: "'textarea'",
                            }),
                          ),
                        ).or(
                          type(CustomFieldContextDefaultValueLongTextSchema).and({
                            type: "'longtext'",
                          }),
                        ),
                      ).or(
                        type(CustomFieldContextDefaultValueReadOnlySchema).and({
                          type: "'readonly'",
                        }),
                      ),
                    ).or(
                      type(CustomFieldContextDefaultValueSingleVersionPickerSchema).and({
                        type: "'version.single'",
                      }),
                    ),
                  ).or(
                    type(CustomFieldContextDefaultValueMultipleVersionPickerSchema).and({
                      type: "'version.multiple'",
                    }),
                  ),
                ).or(
                  type(CustomFieldContextDefaultValueForgeStringFieldSchema).and({
                    type: "'forge.string'",
                  }),
                ),
              ).or(
                type(CustomFieldContextDefaultValueForgeMultiStringFieldSchema).and({
                  type: "'forge.string.list'",
                }),
              ),
            ).or(
              type(CustomFieldContextDefaultValueForgeObjectFieldSchema).and({
                type: "'forge.object'",
              }),
            ),
          ).or(
            type(CustomFieldContextDefaultValueForgeDateTimeFieldSchema).and({
              type: "'forge.datetime'",
            }),
          ),
        ).or(
          type(CustomFieldContextDefaultValueForgeGroupFieldSchema).and({ type: "'forge.group'" }),
        ),
      ).or(
        type(CustomFieldContextDefaultValueForgeMultiGroupFieldSchema).and({
          type: "'forge.group.list'",
        }),
      ),
    ).or(
      type(CustomFieldContextDefaultValueForgeNumberFieldSchema).and({ type: "'forge.number'" }),
    ),
  ).or(type(CustomFieldContextDefaultValueForgeUserFieldSchema).and({ type: "'forge.user'" })),
).or(
  type(CustomFieldContextDefaultValueForgeMultiUserFieldSchema).and({ type: "'forge.user.list'" }),
)

export type CustomFieldContextDefaultValueSchema = typeof CustomFieldContextDefaultValueSchema.infer

export const IssueTypeDefaultValueUpdateSchema = type({
  'isAnyIssueType?': type('boolean | null').describe(
    'True when targeting the base default, independently of context applicability.',
  ),
  'issueTypeId?': type('string | null').describe(
    'The ID of the issue type this default value applies to.',
  ),
  'operation?': type("'set' | 'removeOverride' | null").describe(
    'The write operation. Defaults to set when omitted or null.',
  ),
  'value?': CustomFieldContextDefaultValueSchema,
  '+': 'reject',
}).describe('A default value update for one issue-type scope in a context.')

export type IssueTypeDefaultValueUpdateSchema = typeof IssueTypeDefaultValueUpdateSchema.infer

export const ContextDefaultValueUpdateSchema = type({
  contextId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the context.'),
  defaultValues: type(IssueTypeDefaultValueUpdateSchema)
    .array()
    .describe('The default values to update.'),
  'mode?': type("'merge' | 'replace'").describe('How to handle omitted defaults.'),
  '+': 'reject',
}).describe('Updates for one custom field context.')

export type ContextDefaultValueUpdateSchema = typeof ContextDefaultValueUpdateSchema.infer

export const IssueTypeDefaultValueSchema = type({
  'isAnyIssueType?': type('boolean | null').describe(
    'True when this entry is the base default scope, independently of context applicability. Only present when true; omitted otherwise.',
  ),
  'issueTypeId?': type('string | null').describe(
    'The ID of the issue type this default value applies to. Null when isAnyIssueType is true.',
  ),
  'value?': CustomFieldContextDefaultValueSchema,
  '+': 'reject',
}).describe('A default value associated with an issue type within a context.')

export type IssueTypeDefaultValueSchema = typeof IssueTypeDefaultValueSchema.infer

export const ContextDefaultValuesSchema = type({
  contextId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the context.'),
  'defaultValues?': type(IssueTypeDefaultValueSchema)
    .array()
    .describe(
      'The base default and explicitly stored issue-type overrides for this context. Inherited defaults are not duplicated.',
    ),
  '+': 'reject',
}).describe('Default values grouped by custom field context.')

export type ContextDefaultValuesSchema = typeof ContextDefaultValuesSchema.infer

export const ContextForProjectAndIssueTypeSchema = type({
  contextId: type('string').describe('The ID of the custom field context.'),
  issueTypeId: type('string').describe('The ID of the issue type.'),
  projectId: type('string').describe('The ID of the project.'),
  '+': 'reject',
}).describe('The project and issue type mapping with a matching custom field context.')

export type ContextForProjectAndIssueTypeSchema = typeof ContextForProjectAndIssueTypeSchema.infer

export const ContextualConfigurationSchema = type({
  'configuration?': type('unknown').describe('The field configuration.'),
  fieldContextId: type('string').describe(
    'The ID of the field context the configuration is associated with.',
  ),
  id: type('string').describe('The ID of the configuration.'),
  'schema?': type('unknown').describe('The field value schema.'),
  '+': 'reject',
}).describe('Details of the contextual configuration for a custom field.')

export type ContextualConfigurationSchema = typeof ContextualConfigurationSchema.infer

export const JQLQueryWithUnknownUsersSchema = type({
  'convertedQuery?': type('string').describe(
    "The converted query, with accountIDs instead of user identifiers, or 'unknown' for users that could not be found",
  ),
  'originalQuery?': type('string').describe('The original query, for reference'),
  '+': 'reject',
}).describe('JQL queries that contained users that could not be found')

export type JQLQueryWithUnknownUsersSchema = typeof JQLQueryWithUnknownUsersSchema.infer

export const ConvertedJQLQueriesSchema = type({
  'queriesWithUnknownUsers?': type(JQLQueryWithUnknownUsersSchema)
    .array()
    .describe(
      'List of queries containing user information that could not be mapped to an existing user',
    ),
  'queryStrings?': type('string[]').describe(
    'The list of converted query strings with account IDs in place of user identifiers.',
  ),
  '+': 'reject',
}).describe('The converted JQL queries.')

export type ConvertedJQLQueriesSchema = typeof ConvertedJQLQueriesSchema.infer

export const CreateCrossProjectReleaseRequestSchema = type({
  name: type('string').describe('The cross-project release name.'),
  'releaseIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The IDs of the releases to include in the cross-project release.'),
  '+': 'reject',
})

export type CreateCrossProjectReleaseRequestSchema =
  typeof CreateCrossProjectReleaseRequestSchema.infer

export const CreateCustomFieldContextSchema = type({
  'description?': type('string').describe('The description of the context.'),
  'id?': type('string').describe('The ID of the context.'),
  'issueTypeIds?': type('string[]').describe(
    'The list of issue types IDs for the context. If the list is empty, the context refers to all issue types.',
  ),
  name: type('string').describe('The name of the context.'),
  'projectIds?': type('string[]').describe(
    'The list of project IDs associated with the context. If the list is empty, the context is global.',
  ),
  '+': 'reject',
}).describe('The details of a created custom field context.')

export type CreateCustomFieldContextSchema = typeof CreateCustomFieldContextSchema.infer

export const CreateCustomFieldRequestSchema = type({
  customFieldId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The custom field ID.'),
  'filter?': type('boolean').describe(
    'Allows filtering issues based on their values for the custom field.',
  ),
  '+': 'reject',
})

export type CreateCustomFieldRequestSchema = typeof CreateCustomFieldRequestSchema.infer

export const CreateDateFieldRequestSchema = type({
  'dateCustomFieldId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A date custom field ID. This is required if the type is "DateCustomField".'),
  type: type("'DueDate' | 'TargetStartDate' | 'TargetEndDate' | 'DateCustomField'").describe(
    'The date field type. This must be "DueDate", "TargetStartDate", "TargetEndDate" or "DateCustomField".',
  ),
  '+': 'reject',
})

export type CreateDateFieldRequestSchema = typeof CreateDateFieldRequestSchema.infer

export const CreateExclusionRulesRequestSchema = type({
  'issueIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The IDs of the issues to exclude from the plan.'),
  'issueTypeIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The IDs of the issue types to exclude from the plan.'),
  'numberOfDaysToShowCompletedIssues?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Issues completed this number of days ago will be excluded from the plan.'),
  'releaseIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The IDs of the releases to exclude from the plan.'),
  'workStatusCategoryIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The IDs of the work status categories to exclude from the plan.'),
  'workStatusIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The IDs of the work statuses to exclude from the plan.'),
  '+': 'reject',
})

export type CreateExclusionRulesRequestSchema = typeof CreateExclusionRulesRequestSchema.infer

export const CreateFieldAssociationSchemeLinksBeanSchema = type({
  'associations?': 'string',
  'projects?': 'string',
  '+': 'reject',
})

export type CreateFieldAssociationSchemeLinksBeanSchema =
  typeof CreateFieldAssociationSchemeLinksBeanSchema.infer

export const CreateFieldAssociationSchemeRequestSchema = type({
  'description?': type('string').describe('Description of the scheme to be created'),
  name: type('string').describe('The name of the scheme to be created'),
  '+': 'reject',
}).describe('Request object for creating a new field association scheme.')

export type CreateFieldAssociationSchemeRequestSchema =
  typeof CreateFieldAssociationSchemeRequestSchema.infer

export const CreateFieldAssociationSchemeResponseSchema = type({
  'description?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'links?': CreateFieldAssociationSchemeLinksBeanSchema,
  'name?': 'string',
  '+': 'reject',
}).describe('Response object after successfully creating a new field association scheme.')

export type CreateFieldAssociationSchemeResponseSchema =
  typeof CreateFieldAssociationSchemeResponseSchema.infer

export const CreateIssueSecuritySchemeDetailsSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The description of the issue security scheme.'),
  'levels?': type(SecuritySchemeLevelBeanSchema)
    .array()
    .describe('The list of scheme levels which should be added to the security scheme.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The name of the issue security scheme. Must be unique (case-insensitive).'),
  '+': 'delete',
}).describe("Issue security scheme and it's details")

export type CreateIssueSecuritySchemeDetailsSchema =
  typeof CreateIssueSecuritySchemeDetailsSchema.infer

export const CreateIssueSourceRequestSchema = type({
  type: type("'Board' | 'Project' | 'Filter'").describe(
    'The issue source type. This must be "Board", "Project" or "Filter".',
  ),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The issue source value. This must be a board ID if the type is "Board", a project ID if the type is "Project" or a filter ID if the type is "Filter".',
    ),
  '+': 'reject',
})

export type CreateIssueSourceRequestSchema = typeof CreateIssueSourceRequestSchema.infer

export const CreateNotificationSchemeDetailsSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('The description of the notification scheme.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the notification scheme. Must be unique (case-insensitive).'),
  'notificationSchemeEvents?': type(NotificationSchemeEventDetailsSchema)
    .array()
    .describe('The list of notifications which should be added to the notification scheme.'),
  '+': 'delete',
}).describe('Details of an notification scheme.')

export type CreateNotificationSchemeDetailsSchema =
  typeof CreateNotificationSchemeDetailsSchema.infer

export const CreatePermissionHolderRequestSchema = type({
  type: type("'Group' | 'AccountId'").describe(
    'The permission holder type. This must be "Group" or "AccountId".',
  ),
  value: type('string').describe(
    'The permission holder value. This must be a group name if the type is "Group" or an account ID if the type is "AccountId".',
  ),
  '+': 'reject',
})

export type CreatePermissionHolderRequestSchema = typeof CreatePermissionHolderRequestSchema.infer

export const CreatePermissionRequestSchema = type({
  holder: CreatePermissionHolderRequestSchema.describe('The permission holder.'),
  type: type("'View' | 'Edit'").describe('The permission type. This must be "View" or "Edit".'),
  '+': 'reject',
})

export type CreatePermissionRequestSchema = typeof CreatePermissionRequestSchema.infer

export const CreatePlanOnlyTeamRequestSchema = type({
  'capacity?': type('number').describe('The capacity for the plan-only team.'),
  'issueSourceId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the issue source for the plan-only team.'),
  'memberAccountIds?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The account IDs of the plan-only team members.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The plan-only team name.'),
  planningStyle: type("'Scrum' | 'Kanban'").describe(
    'The planning style for the plan-only team. This must be "Scrum" or "Kanban".',
  ),
  'sprintLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The sprint length for the plan-only team.'),
  '+': 'reject',
})

export type CreatePlanOnlyTeamRequestSchema = typeof CreatePlanOnlyTeamRequestSchema.infer

export const CreateSchedulingRequestSchema = type({
  'dependencies?': type("'Sequential' | 'Concurrent'").describe(
    'The dependencies for the plan. This must be "Sequential" or "Concurrent".',
  ),
  'endDate?': CreateDateFieldRequestSchema.describe('The end date field for the plan.'),
  estimation: type("'StoryPoints' | 'Days' | 'Hours'").describe(
    'The estimation unit for the plan. This must be "StoryPoints", "Days" or "Hours".',
  ),
  'inferredDates?': type("'None' | 'SprintDates' | 'ReleaseDates' | 'AnySprintDates'").describe(
    'The inferred dates for the plan. This must be "None", "SprintDates" or "ReleaseDates".',
  ),
  'startDate?': CreateDateFieldRequestSchema.describe('The start date field for the plan.'),
  '+': 'reject',
})

export type CreateSchedulingRequestSchema = typeof CreateSchedulingRequestSchema.infer

export const CreatePlanRequestSchema = type({
  'crossProjectReleases?': type(CreateCrossProjectReleaseRequestSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The cross-project releases to include in the plan.'),
  'customFields?': type(CreateCustomFieldRequestSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The custom fields for the plan.'),
  'exclusionRules?': CreateExclusionRulesRequestSchema.describe(
    'The exclusion rules for the plan.',
  ),
  issueSources: type(CreateIssueSourceRequestSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The issue sources to include in the plan.'),
  'leadAccountId?': type('string').describe('The account ID of the plan lead.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The plan name.'),
  'permissions?': type(CreatePermissionRequestSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The permissions for the plan.'),
  scheduling: CreateSchedulingRequestSchema.describe('The scheduling settings for the plan.'),
  '+': 'reject',
})

export type CreatePlanRequestSchema = typeof CreatePlanRequestSchema.infer

export const CreatePriorityDetailsSchema = type({
  'avatarId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID for the avatar for the priority. Either the iconUrl or avatarId must be defined, but not both. This parameter is nullable and will become mandatory once the iconUrl parameter is deprecated.',
    ),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The description of the priority.'),
  'iconUrl?': type(
    type.enumerated(
      '/images/icons/priorities/blocker.png',
      '/images/icons/priorities/critical.png',
      '/images/icons/priorities/high.png',
      '/images/icons/priorities/highest.png',
      '/images/icons/priorities/low.png',
      '/images/icons/priorities/lowest.png',
      '/images/icons/priorities/major.png',
      '/images/icons/priorities/medium.png',
      '/images/icons/priorities/minor.png',
      '/images/icons/priorities/trivial.png',
      '/images/icons/priorities/blocker_new.png',
      '/images/icons/priorities/critical_new.png',
      '/images/icons/priorities/high_new.png',
      '/images/icons/priorities/highest_new.png',
      '/images/icons/priorities/low_new.png',
      '/images/icons/priorities/lowest_new.png',
      '/images/icons/priorities/major_new.png',
      '/images/icons/priorities/medium_new.png',
      '/images/icons/priorities/minor_new.png',
      '/images/icons/priorities/trivial_new.png',
    ),
  )
    .or('null')
    .describe(
      'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used. Either the iconUrl or avatarId must be defined, but not both.',
    ),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The name of the priority. Must be unique.'),
  statusColor: type('string').describe(
    'The status color of the priority in 3-digit or 6-digit hexadecimal format.',
  ),
  '+': 'delete',
}).describe('Details of an issue priority.')

export type CreatePriorityDetailsSchema = typeof CreatePriorityDetailsSchema.infer

export const PriorityMappingSchema = type({
  'in?': type({
    '[string]': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }).describe(
    'The mapping of priorities for issues being migrated **into** this priority scheme. Key is the old priority ID, value is the new priority ID (must exist in this priority scheme).\n\nE.g. The current priority scheme has priority ID `10001`. Issues with priority ID `10000` are being migrated into this priority scheme will need mapping to new priorities. The `in` mapping would be `{"10000": 10001}`.',
  ),
  'out?': type({
    '[string]': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }).describe(
    'The mapping of priorities for issues being migrated **out of** this priority scheme. Key is the old priority ID (must exist in this priority scheme), value is the new priority ID (must exist in the default priority scheme). Required for updating an existing priority scheme. Not used when creating a new priority scheme.\n\nE.g. The current priority scheme has priority ID `10001`. Issues with priority ID `10001` are being migrated out of this priority scheme will need mapping to new priorities. The `out` mapping would be `{"10001": 10000}`.',
  ),
  '+': 'reject',
}).describe('Mapping of issue priorities for changes in priority schemes.')

export type PriorityMappingSchema = typeof PriorityMappingSchema.infer

export const CreatePrioritySchemeDetailsSchema = type({
  defaultPriorityId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the default priority for the priority scheme.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('The description of the priority scheme.'),
  'mappings?': PriorityMappingSchema.describe(
    "Instructions to migrate the priorities of issues.\n\n`in` mappings are used to migrate the priorities of issues to priorities used within the priority scheme.\n\n`out` mappings are used to migrate the priorities of issues to priorities not used within the priority scheme.\n\n *  When **priorities** are **added** to the new priority scheme, no mapping needs to be provided as the new priorities are not used by any issues.\n *  When **priorities** are **removed** from the new priority scheme, no mapping needs to be provided as the removed priorities are not used by any issues.\n *  When **projects** are **added** to the priority scheme, the priorities of issues in those projects might need to be migrated to new priorities used by the priority scheme. This can occur when the current scheme does not use all the priorities in the project(s)' priority scheme(s).\n    \n     *  An `in` mapping must be provided for each of these priorities.\n *  When **projects** are **removed** from the priority scheme, no mapping needs to be provided as the removed projects are not using the priorities of the new priority scheme.\n\nFor more information on `in` and `out` mappings, see the child properties documentation for the `PriorityMapping` object below.",
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the priority scheme. Must be unique.'),
  priorityIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The IDs of priorities in the scheme.'),
  'projectIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The IDs of projects that will use the priority scheme.'),
  '+': 'reject',
}).describe('Details of a new priority scheme')

export type CreatePrioritySchemeDetailsSchema = typeof CreatePrioritySchemeDetailsSchema.infer

export const CreateProjectDetailsSchema = type({
  'assigneeType?': type("'PROJECT_LEAD' | 'UNASSIGNED'").describe(
    'The default assignee when creating issues for this project.',
  ),
  'avatarId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("An integer value for the project's avatar."),
  'categoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation.",
    ),
  'description?': type('string').describe('A brief description of the project.'),
  'fieldConfigurationScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Deprecated use [fieldScheme](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) instead. The ID of the field configuration scheme for the project. Use the [Get all field configuration schemes](#api-rest-api-3-fieldconfigurationscheme-get) operation to get a list of field configuration scheme IDs. If you specify the field configuration scheme you cannot specify the project template key.',
    ),
  'fieldScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the field scheme for the project. Use the [Get field schemes](#api-rest-api-3-config-fieldschemes-get) operation to get a list of field scheme IDs. If you specify the field scheme you cannot specify the project template key.',
    ),
  'issueSecurityScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the issue security scheme for the project, which enables you to control who can and cannot view issues. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) resource to get all issue security scheme IDs.',
    ),
  'issueTypeScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the issue type scheme for the project. Use the [Get all issue type schemes](#api-rest-api-3-issuetypescheme-get) operation to get a list of issue type scheme IDs. If you specify the issue type scheme you cannot specify the project template key.',
    ),
  'issueTypeScreenScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the issue type screen scheme for the project. Use the [Get all issue type screen schemes](#api-rest-api-3-issuetypescreenscheme-get) operation to get a list of issue type screen scheme IDs. If you specify the issue type screen scheme you cannot specify the project template key.',
    ),
  key: type('string').describe(
    'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
  ),
  'lead?': type('string').describe(
    'This parameter is deprecated because of privacy changes. Use `leadAccountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. The user name of the project lead. Either `lead` or `leadAccountId` must be set when creating a project. Cannot be provided with `leadAccountId`.',
  ),
  'leadAccountId?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The account ID of the project lead. Either `lead` or `leadAccountId` must be set when creating a project. Cannot be provided with `lead`.',
    ),
  name: type('string').describe('The name of the project.'),
  'notificationScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the notification scheme for the project. Use the [Get notification schemes](#api-rest-api-3-notificationscheme-get) resource to get a list of notification scheme IDs.',
    ),
  'permissionScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the permission scheme for the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to see a list of all permission scheme IDs.',
    ),
  'projectTemplateKey?': type
    .enumerated(
      'com.pyxis.greenhopper.jira:gh-simplified-agility-kanban',
      'com.pyxis.greenhopper.jira:gh-simplified-agility-scrum',
      'com.pyxis.greenhopper.jira:gh-simplified-basic',
      'com.pyxis.greenhopper.jira:gh-simplified-kanban-classic',
      'com.pyxis.greenhopper.jira:gh-simplified-scrum-classic',
      'com.pyxis.greenhopper.jira:gh-cross-team-template',
      'com.pyxis.greenhopper.jira:gh-cross-team-planning-template',
      'com.atlassian.servicedesk:simplified-it-service-management',
      'com.atlassian.servicedesk:simplified-it-service-management-basic',
      'com.atlassian.servicedesk:simplified-it-service-management-operations',
      'com.atlassian.servicedesk:simplified-internal-service-desk',
      'com.atlassian.servicedesk:simplified-external-service-desk',
      'com.atlassian.servicedesk:simplified-hr-service-desk',
      'com.atlassian.servicedesk:simplified-facilities-service-desk',
      'com.atlassian.servicedesk:simplified-legal-service-desk',
      'com.atlassian.servicedesk:simplified-marketing-service-desk',
      'com.atlassian.servicedesk:simplified-finance-service-desk',
      'com.atlassian.servicedesk:simplified-analytics-service-desk',
      'com.atlassian.servicedesk:simplified-design-service-desk',
      'com.atlassian.servicedesk:simplified-sales-service-desk',
      'com.atlassian.servicedesk:simplified-halp-service-desk',
      'com.atlassian.servicedesk:next-gen-it-service-desk',
      'com.atlassian.servicedesk:next-gen-hr-service-desk',
      'com.atlassian.servicedesk:next-gen-legal-service-desk',
      'com.atlassian.servicedesk:next-gen-marketing-service-desk',
      'com.atlassian.servicedesk:next-gen-facilities-service-desk',
      'com.atlassian.servicedesk:next-gen-analytics-service-desk',
      'com.atlassian.servicedesk:next-gen-finance-service-desk',
      'com.atlassian.servicedesk:next-gen-design-service-desk',
      'com.atlassian.servicedesk:next-gen-sales-service-desk',
      'com.atlassian.servicedesk:company-managed-blank-service-project',
      'com.atlassian.servicedesk:company-managed-general-service-project',
      'com.atlassian.servicedesk:team-managed-general-service-project',
      'com.atlassian.jira-core-project-templates:jira-core-simplified-content-management',
      'com.atlassian.jira-core-project-templates:jira-core-simplified-document-approval',
      'com.atlassian.jira-core-project-templates:jira-core-simplified-lead-tracking',
      'com.atlassian.jira-core-project-templates:jira-core-simplified-process-control',
      'com.atlassian.jira-core-project-templates:jira-core-simplified-procurement',
      'com.atlassian.jira-core-project-templates:jira-core-simplified-project-management',
      'com.atlassian.jira-core-project-templates:jira-core-simplified-recruitment',
      'com.atlassian.jira-core-project-templates:jira-core-simplified-task-',
      'com.atlassian.jcs:customer-service-management',
    )
    .describe(
      'A predefined configuration for a project. The type of the `projectTemplateKey` must match with the type of the `projectTypeKey`.',
    ),
  'projectTypeKey?': type("'software' | 'service_desk' | 'business' | 'customer_service'").describe(
    "The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes), which defines the application-specific feature set. If you don't specify the project template you have to specify the project type.",
  ),
  'url?': type('string').describe(
    'A link to information about this project, such as project documentation',
  ),
  'workflowScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the workflow scheme for the project. Use the [Get all workflow schemes](#api-rest-api-3-workflowscheme-get) operation to get a list of workflow scheme IDs. If you specify the workflow scheme you cannot specify the project template key.',
    ),
  '+': 'reject',
}).describe('Details about the project.')

export type CreateProjectDetailsSchema = typeof CreateProjectDetailsSchema.infer

export const CreateResolutionDetailsSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The description of the resolution.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The name of the resolution. Must be unique (case-insensitive).'),
  '+': 'delete',
}).describe('Details of an issue resolution.')

export type CreateResolutionDetailsSchema = typeof CreateResolutionDetailsSchema.infer

export const UiModificationContextDetailsSchema = type({
  'id?': type('string').describe('The ID of the UI modification context.'),
  'isAvailable?': type('boolean').describe(
    'Whether a context is available. For example, when a project is deleted the context becomes unavailable.',
  ),
  'issueTypeId?': type('string').describe(
    'The issue type ID of the context. Null is treated as a wildcard, meaning the UI modification will be applied to all issue types. Each UI modification context can have a maximum of one wildcard.',
  ),
  'portalId?': type('string').describe(
    'The portal ID of the context. Only required for Jira Service Management request create portal view (`JSMRequestCreate`).',
  ),
  'projectId?': type('string').describe(
    'The project ID of the context. Null is treated as a wildcard, meaning the UI modification will be applied to all projects. Each UI modification context can have a maximum of one wildcard.',
  ),
  'requestTypeId?': type('string').describe(
    'The request type ID of the context. Required for Jira Service Management request create portal view (`JSMRequestCreate`). Optional for Agent view types (`GICAgentView`, `IssueViewAgentView`, `IssueTransitionAgentView`): when set on an agent view context, the UI modification applies only to issues with that request type. Omitting `requestTypeId` does not create a wildcard — it means the context is not scoped to any specific request type.',
  ),
  'viewType?': type(
    "'GIC' | 'IssueView' | 'IssueTransition' | 'JSMRequestCreate' | 'GICAgentView' | 'IssueViewAgentView' | 'IssueTransitionAgentView'",
  ).describe(
    'The view type of the context.  \nSupported values:\n\n *  `GIC` \\- Jira global issue create\n *  `IssueView` \\- Jira issue view\n *  `IssueTransition` \\- Jira issue transition\n *  `JSMRequestCreate` \\- Jira Service Management request create portal view\n *  `GICAgentView` \\- Agent view variant of Jira global issue create\n *  `IssueViewAgentView` \\- Agent view variant of Jira issue view\n *  `IssueTransitionAgentView` \\- Agent view variant of Jira issue transition\n\nFor Jira and Agent view types (`GIC`, `IssueView`, `IssueTransition`, `GICAgentView`, `IssueViewAgentView`, `IssueTransitionAgentView`), null is treated as a wildcard, meaning the UI modification will be applied to all view types. Each Jira or Agent context can have a maximum of one wildcard.  \n  \nAgent view contexts use `projectId` and `issueTypeId` like Jira contexts, and may optionally also set `requestTypeId`. Agent view contexts must not set `portalId`.  \n  \nWildcards are not applicable for JSM contexts.',
  ),
  '+': 'reject',
}).describe(
  "The details of a UI modification's context, which define where to activate the UI modification.",
)

export type UiModificationContextDetailsSchema = typeof UiModificationContextDetailsSchema.infer

export const CreateUiModificationDetailsSchema = type({
  'contexts?': type(UiModificationContextDetailsSchema)
    .array()
    .describe('List of contexts of the UI modification. The maximum number of contexts is 1000.'),
  'data?': type('string').describe(
    'The data of the UI modification. The maximum size of the data is 50000 characters.',
  ),
  'description?': type('string').describe(
    'The description of the UI modification. The maximum length is 255 characters.',
  ),
  name: type('string').describe(
    'The name of the UI modification. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('The details of a UI modification.')

export type CreateUiModificationDetailsSchema = typeof CreateUiModificationDetailsSchema.infer

export const CreateUpdateRoleRequestBeanSchema = type({
  'description?': type('string').describe(
    'A description of the project role. Required when fully updating a project role. Optional when creating or partially updating a project role.',
  ),
  'name?': type('string').describe(
    'The name of the project role. Must be unique. Cannot begin or end with whitespace. The maximum length is 255 characters. Required when creating a project role. Optional when partially updating a project role.',
  ),
  '+': 'reject',
})

export type CreateUpdateRoleRequestBeanSchema = typeof CreateUpdateRoleRequestBeanSchema.infer

export const WarningCollectionSchema = type({ 'warnings?': 'string[]', '+': 'reject' })

export type WarningCollectionSchema = typeof WarningCollectionSchema.infer

export const NestedResponseSchema = type({
  'errorCollection?': ErrorCollectionSchema,
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'warningCollection?': WarningCollectionSchema,
  '+': 'reject',
})

export type NestedResponseSchema = typeof NestedResponseSchema.infer

export const CreatedIssueSchema = type({
  'id?': type('string').describe('The ID of the created issue or subtask.'),
  'key?': type('string').describe('The key of the created issue or subtask.'),
  'self?': type('string').describe('The URL of the created issue or subtask.'),
  'transition?': NestedResponseSchema.describe(
    'The response code and messages related to any requested transition.',
  ),
  'watchers?': NestedResponseSchema.describe(
    'The response code and messages related to any requested watchers.',
  ),
  '+': 'reject',
}).describe('Details about a created issue or subtask.')

export type CreatedIssueSchema = typeof CreatedIssueSchema.infer

export const CreatedIssuesSchema = type({
  'errors?': type(BulkOperationErrorResultSchema)
    .array()
    .describe('Error details for failed issue creation requests.'),
  'issues?': type(CreatedIssueSchema).array().describe('Details of the issues created.'),
  '+': 'reject',
}).describe('Details about the issues created and the errors for requests that failed.')

export type CreatedIssuesSchema = typeof CreatedIssuesSchema.infer

export const UserContextVariableSchema = type({
  accountId: type('string').describe('The account ID of the user.'),
  type: type('string').describe('Type of custom context variable.'),
}).describe(
  'A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.',
)

export type UserContextVariableSchema = typeof UserContextVariableSchema.infer

export const IssueContextVariableSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The issue ID.'),
  'key?': type('string').describe('The issue key.'),
  type: type('string').describe('Type of custom context variable.'),
}).describe(
  'An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.',
)

export type IssueContextVariableSchema = typeof IssueContextVariableSchema.infer

export const JsonContextVariableSchema = type({
  type: type('string').describe('Type of custom context variable.'),
  'value?': type({}).describe('A JSON object containing custom content.'),
}).describe('A JSON object with custom content.')

export type JsonContextVariableSchema = typeof JsonContextVariableSchema.infer

export const CustomContextVariableSchema = type(
  type(type(UserContextVariableSchema).and({ type: "'user'" })).or(
    type(IssueContextVariableSchema).and({ type: "'issue'" }),
  ),
).or(type(JsonContextVariableSchema).and({ type: "'json'" }))

export type CustomContextVariableSchema = typeof CustomContextVariableSchema.infer

export const CustomFieldConfigurationsSchema = type({
  configurations: type(type(ContextualConfigurationSchema).array())
    .and(type('1 <= unknown[] <= 1000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The list of custom field configuration details.'),
  '+': 'reject',
}).describe('Details of configurations for a custom field.')

export type CustomFieldConfigurationsSchema = typeof CustomFieldConfigurationsSchema.infer

export const CustomFieldContextSchema = type({
  description: type('string').describe('The description of the context.'),
  id: type('string').describe('The ID of the context.'),
  isAnyIssueType: type('boolean').describe('Whether the context apply to all issue types.'),
  isGlobalContext: type('boolean').describe('Whether the context is global.'),
  name: type('string').describe('The name of the context.'),
  '+': 'reject',
}).describe('The details of a custom field context.')

export type CustomFieldContextSchema = typeof CustomFieldContextSchema.infer

export const CustomFieldContextDefaultValueUpdateSchema = type({
  'defaultValues?': type(CustomFieldContextDefaultValueSchema).array(),
  '+': 'reject',
}).describe('Default values to update.')

export type CustomFieldContextDefaultValueUpdateSchema =
  typeof CustomFieldContextDefaultValueUpdateSchema.infer

export const CustomFieldContextDefaultValuesUpdateSchema = type({
  contexts: type(ContextDefaultValueUpdateSchema).array().describe('The contexts to update.'),
  '+': 'reject',
}).describe('Default value updates grouped by context and issue type.')

export type CustomFieldContextDefaultValuesUpdateSchema =
  typeof CustomFieldContextDefaultValuesUpdateSchema.infer

export const CustomFieldContextOptionSchema = type({
  disabled: type('boolean').describe('Whether the option is disabled.'),
  id: type('string').describe('The ID of the custom field option.'),
  'optionId?': type('string').describe(
    'For cascading options, the ID of the custom field option containing the cascading option.',
  ),
  value: type('string').describe('The value of the custom field option.'),
  '+': 'reject',
}).describe('Details of the custom field options for a context.')

export type CustomFieldContextOptionSchema = typeof CustomFieldContextOptionSchema.infer

export const CustomFieldContextProjectMappingSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  'isGlobalContext?': type('boolean').describe('Whether context is global.'),
  'projectId?': type('string').describe('The ID of the project.'),
  '+': 'reject',
}).describe('Details of a context to project association.')

export type CustomFieldContextProjectMappingSchema =
  typeof CustomFieldContextProjectMappingSchema.infer

export const CustomFieldContextUpdateDetailsSchema = type({
  'description?': type('string').describe(
    'The description of the custom field context. The maximum length is 255 characters.',
  ),
  'name?': type('string').describe(
    'The name of the custom field context. The name must be unique. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('Details of a custom field context.')

export type CustomFieldContextUpdateDetailsSchema =
  typeof CustomFieldContextUpdateDetailsSchema.infer

export const CustomFieldCreatedContextOptionsListSchema = type({
  'options?': type(CustomFieldContextOptionSchema)
    .array()
    .describe('The created custom field options.'),
  '+': 'reject',
}).describe('A list of custom field options for a context.')

export type CustomFieldCreatedContextOptionsListSchema =
  typeof CustomFieldCreatedContextOptionsListSchema.infer

export const CustomFieldDefinitionJsonBeanSchema = type({
  'description?': type('string').describe(
    'The description of the custom field, which is displayed in Jira.',
  ),
  name: type('string').describe(
    'The name of the custom field, which is displayed in Jira. This is not the unique identifier.',
  ),
  'searcherKey?': type(
    "'com.atlassian.jira.plugin.system.customfieldtypes:cascadingselectsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:daterange' | 'com.atlassian.jira.plugin.system.customfieldtypes:datetimerange' | 'com.atlassian.jira.plugin.system.customfieldtypes:exactnumber' | 'com.atlassian.jira.plugin.system.customfieldtypes:exacttextsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:labelsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:multiselectsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:numberrange' | 'com.atlassian.jira.plugin.system.customfieldtypes:projectsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:textsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:userpickergroupsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:versionsearcher'",
  ).describe(
    "The searcher defines the way the field is searched in Jira. For example, *com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher*.  \nThe search UI (basic search and JQL search) will display different operations and values for the field, based on the field searcher. You must specify a searcher that is valid for the field type, as listed below (abbreviated values shown):\n\n *  `cascadingselect`: `cascadingselectsearcher`\n *  `datepicker`: `daterange`\n *  `datetime`: `datetimerange`\n *  `float`: `exactnumber` or `numberrange`\n *  `grouppicker`: `grouppickersearcher`\n *  `importid`: `exactnumber` or `numberrange`\n *  `labels`: `labelsearcher`\n *  `multicheckboxes`: `multiselectsearcher`\n *  `multigrouppicker`: `multiselectsearcher`\n *  `multiselect`: `multiselectsearcher`\n *  `multiuserpicker`: `userpickergroupsearcher`\n *  `multiversion`: `versionsearcher`\n *  `project`: `projectsearcher`\n *  `radiobuttons`: `multiselectsearcher`\n *  `readonlyfield`: `textsearcher`\n *  `select`: `multiselectsearcher`\n *  `textarea`: `textsearcher`\n *  `textfield`: `textsearcher`\n *  `url`: `exacttextsearcher`\n *  `userpicker`: `userpickergroupsearcher`\n *  `version`: `versionsearcher`\n\nIf no searcher is provided, the field isn't searchable. However, [Forge custom fields](https://developer.atlassian.com/platform/forge/manifest-reference/modules/#jira-custom-field-type--beta-) have a searcher set automatically, so are always searchable.",
  ),
  type: type('string').describe(
    'The type of the custom field. These built-in custom field types are available:\n\n *  `cascadingselect`: Enables values to be selected from two levels of select lists (value: `com.atlassian.jira.plugin.system.customfieldtypes:cascadingselect`)\n *  `datepicker`: Stores a date using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:datepicker`)\n *  `datetime`: Stores a date with a time component (value: `com.atlassian.jira.plugin.system.customfieldtypes:datetime`)\n *  `float`: Stores and validates a numeric (floating point) input (value: `com.atlassian.jira.plugin.system.customfieldtypes:float`)\n *  `grouppicker`: Stores a user group using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:grouppicker`)\n *  `importid`: A read-only field that stores the ID the issue had in the system it was imported from (value: `com.atlassian.jira.plugin.system.customfieldtypes:importid`)\n *  `labels`: Stores labels (value: `com.atlassian.jira.plugin.system.customfieldtypes:labels`)\n *  `multicheckboxes`: Stores multiple values using checkboxes (value: ``)\n *  `multigrouppicker`: Stores multiple user groups using a picker control (value: ``)\n *  `multiselect`: Stores multiple values using a select list (value: `com.atlassian.jira.plugin.system.customfieldtypes:multicheckboxes`)\n *  `multiuserpicker`: Stores multiple users using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:multigrouppicker`)\n *  `multiversion`: Stores multiple versions from the versions available in a project using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:multiversion`)\n *  `project`: Stores a project from a list of projects that the user is permitted to view (value: `com.atlassian.jira.plugin.system.customfieldtypes:project`)\n *  `radiobuttons`: Stores a value using radio buttons (value: `com.atlassian.jira.plugin.system.customfieldtypes:radiobuttons`)\n *  `readonlyfield`: Stores a read-only text value, which can only be populated via the API (value: `com.atlassian.jira.plugin.system.customfieldtypes:readonlyfield`)\n *  `select`: Stores a value from a configurable list of options (value: `com.atlassian.jira.plugin.system.customfieldtypes:select`)\n *  `textarea`: Stores a long text string using a multiline text area (value: `com.atlassian.jira.plugin.system.customfieldtypes:textarea`)\n *  `textfield`: Stores a text string using a single-line text box (value: `com.atlassian.jira.plugin.system.customfieldtypes:textfield`)\n *  `url`: Stores a URL (value: `com.atlassian.jira.plugin.system.customfieldtypes:url`)\n *  `userpicker`: Stores a user using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:userpicker`)\n *  `version`: Stores a version using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:version`)\n\nTo create a field based on a [Forge custom field type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/#jira-custom-field-type--beta-), use the ID of the Forge custom field type as the value. For example, `ari:cloud:ecosystem::extension/e62f20a2-4b61-4dbe-bfb9-9a88b5e3ac84/548c5df1-24aa-4f7c-bbbb-3038d947cb05/static/my-cf-type-key`.',
  ),
  '+': 'reject',
})

export type CustomFieldDefinitionJsonBeanSchema = typeof CustomFieldDefinitionJsonBeanSchema.infer

export const CustomFieldOptionSchema = type({
  'self?': type('string.url').describe('The URL of these custom field option details.'),
  'value?': type('string').describe('The value of the custom field option.'),
  '+': 'reject',
}).describe('Details of a custom option for a field.')

export type CustomFieldOptionSchema = typeof CustomFieldOptionSchema.infer

export const CustomFieldPayloadSchema = type(
  type({
    'cfType?': type('string').describe('The type of the custom field'),
    'description?': type('string').describe('The description of the custom field'),
    'name?': type('string').describe('The name of the custom field'),
    'onConflict?': type("'FAIL' | 'USE' | 'NEW'").describe(
      'The strategy to use when there is a conflict with an existing custom field. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters',
    ),
    'pcri?': ProjectCreateResourceIdentifierSchema,
    'scope?': type("'GLOBAL' | 'TEMPLATE' | 'PROJECT'").describe(
      "Allows an overwrite to declare the new Custom Field to be created as a GLOBAL-scoped field. Leave this as empty or null to use the project's default scope.",
    ),
    'searcherKey?': type('string').describe('The searcher key of the custom field'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe(
    'Defines the payload for the custom field definitions. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-fields/\\#api-rest-api-3-field-post',
  )

export type CustomFieldPayloadSchema = typeof CustomFieldPayloadSchema.infer

export const CustomFieldReplacementSchema = type({
  'customFieldId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the custom field in which to replace the version number.'),
  'moveTo?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The version number to use as a replacement for the deleted version.'),
  '+': 'reject',
}).describe('Details about the replacement for a deleted version.')

export type CustomFieldReplacementSchema = typeof CustomFieldReplacementSchema.infer

export const CustomFieldUpdatedContextOptionsListSchema = type({
  'options?': type(CustomFieldOptionUpdateSchema)
    .array()
    .describe('The updated custom field options.'),
  '+': 'reject',
}).describe('A list of custom field options for a context.')

export type CustomFieldUpdatedContextOptionsListSchema =
  typeof CustomFieldUpdatedContextOptionsListSchema.infer

export const CustomFieldValueUpdateSchema = type({
  issueIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The list of issue IDs.'),
  value: type('unknown').describe(
    'The value for the custom field. The value must be compatible with the [custom field type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#data-types) as follows:\n\n *  `string` the value must be a string.\n *  `number` the value must be a number.\n *  `datetime` the value must be a string that represents a date in the ISO format or the simplified extended ISO format. For example, `"2023-01-18T12:00:00-03:00"` or `"2023-01-18T12:00:00.000Z"`. However, the milliseconds part is ignored.\n *  `user` the value must be an object that contains the `accountId` field.\n *  `group` the value must be an object that contains the group `name` or `groupId` field. Because group names can change, we recommend using `groupId`.\n\nA list of appropriate values must be provided if the field is of the `list` [collection type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#collection-types).',
  ),
  '+': 'reject',
}).describe('A list of issue IDs and the value to update a custom field to.')

export type CustomFieldValueUpdateSchema = typeof CustomFieldValueUpdateSchema.infer

export const CustomFieldValueUpdateDetailsSchema = type({
  'updates?': type(CustomFieldValueUpdateSchema)
    .array()
    .describe('The list of custom field update details.'),
  '+': 'reject',
}).describe('Details of updates for a custom field.')

export type CustomFieldValueUpdateDetailsSchema = typeof CustomFieldValueUpdateDetailsSchema.infer

export const CustomTemplateOptionsSchema = type({
  'enableScreenDelegatedAdminSupport?': type('boolean').describe(
    'Enable screen delegated admin support for the template. This means screen and associated schemes will be copied rather than referenced.',
  ),
  'enableWorkflowDelegatedAdminSupport?': type('boolean').describe(
    'Enable workflow delegated admin support for the template. This means workflows and workflow schemes will be copied rather than referenced.',
  ),
  '+': 'reject',
})

export type CustomTemplateOptionsSchema = typeof CustomTemplateOptionsSchema.infer

export const FieldLayoutSchemePayloadSchema = type(
  type({
    'defaultFieldLayout?': ProjectCreateResourceIdentifierSchema,
    'description?': type('string').describe('The description of the field layout scheme'),
    'explicitMappings?': type({ '[string]': ProjectCreateResourceIdentifierSchema }).describe(
      'There is a default configuration "fieldlayout" that is applied to all issue types using this scheme that don\'t have an explicit mapping users can create (or re-use existing) configurations for other issue types and map them to this scheme',
    ),
    'name?': type('string').describe('The name of the field layout scheme'),
    'pcri?': ProjectCreateResourceIdentifierSchema,
    '+': 'reject',
  }),
)
  .or('null')
  .describe(
    'Deprecated use [fieldAssociationScheme](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) instead Defines the payload for the field layout schemes. See [ Field configuration scheme](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-field-configurations/#api-rest-api-3-fieldconfigurationscheme-post).\n\n[ How to configure a field configuration scheme](https://support.atlassian.com/jira-cloud-administration/docs/configure-a-field-configuration-scheme/).',
  )

export type FieldLayoutSchemePayloadSchema = typeof FieldLayoutSchemePayloadSchema.infer

export const FieldLayoutConfigurationSchema = type({
  'field?': type('boolean').describe('Whether to show the field'),
  'pcri?': ProjectCreateResourceIdentifierSchema,
  'required?': type('boolean').describe('Whether the field is required'),
  '+': 'reject',
}).describe(
  'Defines the payload for the field layout configuration. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-field-configurations/\\#api-rest-api-3-fieldconfiguration-post',
)

export type FieldLayoutConfigurationSchema = typeof FieldLayoutConfigurationSchema.infer

export const FieldLayoutPayloadSchema = type(
  type({
    'configuration?': type(FieldLayoutConfigurationSchema)
      .array()
      .describe(
        'The field layout configuration. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-field-configurations/\\#api-rest-api-3-fieldconfiguration-post',
      ),
    'description?': type('string').describe('The description of the field layout'),
    'name?': type('string').describe('The name of the field layout'),
    'pcri?': ProjectCreateResourceIdentifierSchema,
    '+': 'reject',
  }),
)
  .or('null')
  .describe(
    'Defines the payload for the field layouts. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-field-configurations/\\#api-group-issue-field-configurations" + fieldlayout is what users would see as "Field Configuration" in Jira\'s UI - https://support.atlassian.com/jira-cloud-administration/docs/manage-issue-field-configurations/',
  )

export type FieldLayoutPayloadSchema = typeof FieldLayoutPayloadSchema.infer

export const FieldAssociationItemPayloadSchema = type({
  'description?': type('string').describe('The description of the field association item'),
  'pcri?': ProjectCreateResourceIdentifierSchema,
  'qualifierId?': ProjectCreateResourceIdentifierSchema,
  'qualifierType?': ProjectCreateResourceIdentifierSchema,
  'rendererType?': type('string').describe('The renderer type of the field'),
  'required?': type('boolean').describe('Whether the field is required'),
  '+': 'reject',
}).describe('Defines the payload for the field association scheme.')

export type FieldAssociationItemPayloadSchema = typeof FieldAssociationItemPayloadSchema.infer

export const FieldSchemePayloadSchema = type(
  type({
    'description?': type('string').describe('The description of the field scheme'),
    'items?': type(FieldAssociationItemPayloadSchema)
      .array()
      .describe('The field association items for this field scheme.'),
    'name?': type('string').describe('The name of the field scheme'),
    'onConflict?': type("'FAIL' | 'USE' | 'NEW'").describe(
      'The strategy to use when there is a conflict with an existing field scheme. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters',
    ),
    'pcri?': ProjectCreateResourceIdentifierSchema,
    '+': 'reject',
  }),
)
  .or('null')
  .describe(
    'Defines the payload to configure the field scheme for a project. See [Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes).',
  )

export type FieldSchemePayloadSchema = typeof FieldSchemePayloadSchema.infer

export const IssueLayoutItemPayloadSchema = type({
  'itemKey?': ProjectCreateResourceIdentifierSchema,
  'properties?': type({
    '[string]': type('unknown').describe(
      'Additional properties for this item. This field is only used when the type is FIELD.',
    ),
  }).describe(
    'Additional properties for this item. This field is only used when the type is FIELD.',
  ),
  'sectionType?': type("'content' | 'primaryContext' | 'secondaryContext'").describe(
    'The item section type',
  ),
  'type?': type("'FIELD'").describe('The item type. Currently only support FIELD'),
  '+': 'reject',
}).describe('Defines the payload to configure the issue layout item for a project.')

export type IssueLayoutItemPayloadSchema = typeof IssueLayoutItemPayloadSchema.infer

export const IssueLayoutPayloadSchema = type(
  type({
    'containerId?': ProjectCreateResourceIdentifierSchema,
    'issueLayoutType?': type("'ISSUE_VIEW' | 'ISSUE_CREATE' | 'REQUEST_FORM'").describe(
      'The issue layout type',
    ),
    'items?': type(IssueLayoutItemPayloadSchema)
      .array()
      .describe('The configuration of items in the issue layout'),
    'pcri?': ProjectCreateResourceIdentifierSchema,
    '+': 'reject',
  }),
)
  .or('null')
  .describe('Defines the payload to configure the issue layouts for a project.')

export type IssueLayoutPayloadSchema = typeof IssueLayoutPayloadSchema.infer

export const IssueTypeScreenSchemePayloadSchema = type(
  type({
    'defaultScreenScheme?': ProjectCreateResourceIdentifierSchema,
    'description?': type('string').describe('The description of the issue type screen scheme'),
    'explicitMappings?': type({ '[string]': ProjectCreateResourceIdentifierSchema }).describe(
      'The IDs of the screen schemes for the issue type IDs and default. A default entry is required to create an issue type screen scheme, it defines the mapping for all issue types without a screen scheme.',
    ),
    'name?': type('string').describe('The name of the issue type screen scheme'),
    'pcri?': ProjectCreateResourceIdentifierSchema,
    '+': 'reject',
  }),
)
  .or('null')
  .describe(
    'Defines the payload for the issue type screen schemes. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-type-screen-schemes/\\#api-rest-api-3-issuetypescreenscheme-post',
  )

export type IssueTypeScreenSchemePayloadSchema = typeof IssueTypeScreenSchemePayloadSchema.infer

export const ScreenSchemePayloadSchema = type(
  type({
    'defaultScreen?': ProjectCreateResourceIdentifierSchema,
    'description?': type('string').describe('The description of the screen scheme'),
    'name?': type('string').describe('The name of the screen scheme'),
    'pcri?': ProjectCreateResourceIdentifierSchema,
    'screens?': type({ '[string]': ProjectCreateResourceIdentifierSchema }).describe(
      "Similar to the field layout scheme those mappings allow users to set different screens for different operations: default - always there, applied to all operations that don't have an explicit mapping `create`, `view`, `edit` - specific operations that are available and users can assign a different screen for each one of them https://support.atlassian.com/jira-cloud-administration/docs/manage-screen-schemes/\\#Associating-a-screen-with-an-issue-operation",
    ),
    '+': 'reject',
  }),
)
  .or('null')
  .describe(
    'Defines the payload for the screen schemes. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-schemes/\\#api-rest-api-3-screenscheme-post',
  )

export type ScreenSchemePayloadSchema = typeof ScreenSchemePayloadSchema.infer

export const TabPayloadSchema = type({
  'fields?': type(ProjectCreateResourceIdentifierSchema)
    .array()
    .describe(
      'The list of resource identifier of the field associated to the tab. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-tab-fields/\\#api-rest-api-3-screens-screenid-tabs-tabid-fields-post',
    ),
  'name?': type('string').describe('The name of the tab'),
  '+': 'reject',
}).describe(
  'Defines the payload for the tabs of the screen. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-tab-fields/\\#api-rest-api-3-screens-screenid-tabs-tabid-fields-post',
)

export type TabPayloadSchema = typeof TabPayloadSchema.infer

export const ScreenPayloadSchema = type(
  type({
    'description?': type('string').describe('The description of the screen'),
    'name?': type('string').describe('The name of the screen'),
    'pcri?': ProjectCreateResourceIdentifierSchema,
    'tabs?': type(TabPayloadSchema)
      .array()
      .describe(
        'The tabs of the screen. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-tab-fields/\\#api-rest-api-3-screens-screenid-tabs-tabid-fields-post',
      ),
    '+': 'reject',
  }),
)
  .or('null')
  .describe(
    'Defines the payload for the field screens. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screens/\\#api-rest-api-3-screens-post',
  )

export type ScreenPayloadSchema = typeof ScreenPayloadSchema.infer

export const FieldCapabilityPayloadSchema = type(
  type({
    'customFieldDefinitions?': type(type(CustomFieldPayloadSchema).array())
      .or('null')
      .describe(
        'The custom field definitions. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-fields/\\#api-rest-api-3-field-post',
      ),
    'fieldLayoutScheme?': FieldLayoutSchemePayloadSchema,
    'fieldLayouts?': type(type(FieldLayoutPayloadSchema).array())
      .or('null')
      .describe('The field layouts configuration.'),
    'fieldScheme?': FieldSchemePayloadSchema,
    'issueLayouts?': type(type(IssueLayoutPayloadSchema).array())
      .or('null')
      .describe('The issue layouts configuration'),
    'issueTypeScreenScheme?': IssueTypeScreenSchemePayloadSchema,
    'screenScheme?': type(type(ScreenSchemePayloadSchema).array())
      .or('null')
      .describe(
        'The screen schemes See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-schemes/\\#api-rest-api-3-screenscheme-post',
      ),
    'screens?': type(type(ScreenPayloadSchema).array())
      .or('null')
      .describe(
        'The screens. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screens/\\#api-rest-api-3-screens-post',
      ),
    '+': 'reject',
  }),
)
  .or('null')
  .describe(
    'Defines the payload for the fields, screens, screen schemes, issue type screen schemes, field layouts, and field layout schemes',
  )

export type FieldCapabilityPayloadSchema = typeof FieldCapabilityPayloadSchema.infer

export const IssueTypeHierarchyPayloadSchema = type(
  type({
    'hierarchyLevel?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe(
      'The hierarchy level of the issue type. 0, 1, 2, 3 .. n; Negative values for subtasks',
    ),
    'name?': type('string').describe('The name of the issue type'),
    'onConflict?': type("'FAIL' | 'USE' | 'NEW'").describe(
      'The conflict strategy to use when the issue type already exists. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters',
    ),
    'pcri?': ProjectCreateResourceIdentifierSchema,
    '+': 'reject',
  }),
)
  .or('null')
  .describe('The payload for creating an issue type hierarchy')

export type IssueTypeHierarchyPayloadSchema = typeof IssueTypeHierarchyPayloadSchema.infer

export const IssueTypeSchemePayloadSchema = type({
  'defaultIssueTypeId?': ProjectCreateResourceIdentifierSchema,
  'description?': type('string | null').describe('The description of the issue type scheme'),
  'issueTypeIds?': type(ProjectCreateResourceIdentifierSchema)
    .array()
    .describe('The issue type IDs for the issue type scheme'),
  'name?': type('string').describe('The name of the issue type scheme'),
  'pcri?': ProjectCreateResourceIdentifierSchema,
  '+': 'reject',
}).describe('The payload for creating issue type schemes')

export type IssueTypeSchemePayloadSchema = typeof IssueTypeSchemePayloadSchema.infer

export const IssueTypePayloadSchema = type(
  type({
    'avatarId?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
      .or('null')
      .describe(
        'The avatar ID of the issue type. Go to https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/\\#api-rest-api-3-avatar-type-system-get to choose an avatarId existing in Jira',
      ),
    'description?': type('string | null').describe('The description of the issue type'),
    'hierarchyLevel?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe(
      'The hierarchy level of the issue type. 0, 1, 2, 3 .. n; Negative values for subtasks',
    ),
    'name?': type('string').describe('The name of the issue type'),
    'onConflict?': type("'FAIL' | 'USE' | 'NEW'").describe(
      'The conflict strategy to use when the issue type already exists. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters',
    ),
    'pcri?': ProjectCreateResourceIdentifierSchema,
    '+': 'reject',
  }),
)
  .or('null')
  .describe('The payload for creating an issue type')

export type IssueTypePayloadSchema = typeof IssueTypePayloadSchema.infer

export const IssueTypeProjectCreatePayloadSchema = type(
  type({
    'issueTypeHierarchy?': type(type(IssueTypeHierarchyPayloadSchema).array())
      .or('null')
      .describe(
        "Defines the issue type hierarhy to be created and used during this project creation. This will only add new levels if there isn't an existing level",
      ),
    'issueTypeScheme?': IssueTypeSchemePayloadSchema,
    'issueTypes?': type(type(IssueTypePayloadSchema).array())
      .or('null')
      .describe(
        'Only needed if you want to create issue types, you can otherwise use the ids of issue types in the scheme configuration',
      ),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('The payload for creating issue types in a project')

export type IssueTypeProjectCreatePayloadSchema = typeof IssueTypeProjectCreatePayloadSchema.infer

export const NotificationSchemeEventIDPayloadSchema = type({
  'id?': type('string').describe('The event ID to use for reference in the payload'),
  '+': 'reject',
}).describe('The event ID to use for reference in the payload')

export type NotificationSchemeEventIDPayloadSchema =
  typeof NotificationSchemeEventIDPayloadSchema.infer

export const NotificationSchemeNotificationDetailsPayloadSchema = type({
  'notificationType?': type('string').describe('The type of notification.'),
  'parameter?': type('string').describe(
    'The parameter of the notification, should be eiither null if not required, or PCRI.',
  ),
  '+': 'reject',
}).describe('The configuration for notification recipents')

export type NotificationSchemeNotificationDetailsPayloadSchema =
  typeof NotificationSchemeNotificationDetailsPayloadSchema.infer

export const NotificationSchemeEventPayloadSchema = type({
  'event?': NotificationSchemeEventIDPayloadSchema,
  'notifications?': type(NotificationSchemeNotificationDetailsPayloadSchema)
    .array()
    .describe('The configuration for notification recipents'),
  '+': 'reject',
}).describe(
  'The payload for creating a notification scheme event. Defines which notifications should be sent for a specific event',
)

export type NotificationSchemeEventPayloadSchema = typeof NotificationSchemeEventPayloadSchema.infer

export const NotificationSchemePayloadSchema = type(
  type({
    'description?': type('string').describe('The description of the notification scheme'),
    'name?': type('string').describe('The name of the notification scheme'),
    'notificationSchemeEvents?': type(NotificationSchemeEventPayloadSchema)
      .array()
      .describe('The events and notifications for the notification scheme'),
    'onConflict?': type("'FAIL' | 'USE' | 'NEW'").describe(
      'The strategy to use when there is a conflict with an existing entity',
    ),
    'pcri?': ProjectCreateResourceIdentifierSchema,
    '+': 'reject',
  }),
)
  .or('null')
  .describe(
    "The payload for creating a notification scheme. The user has to supply the ID for the default notification scheme. For CMP this is provided in the project payload and should be left empty, for TMP it's provided using this payload",
  )

export type NotificationSchemePayloadSchema = typeof NotificationSchemePayloadSchema.infer

export const PermissionGrantDTOSchema = type({
  'applicationAccess?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'groupCustomFields?': type(ProjectCreateResourceIdentifierSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'groups?': type(ProjectCreateResourceIdentifierSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'permissionKeys?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'projectRoles?': type(ProjectCreateResourceIdentifierSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'specialGrants?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'userCustomFields?': type(ProjectCreateResourceIdentifierSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'users?': type(ProjectCreateResourceIdentifierSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
}).describe('List of permission grants')

export type PermissionGrantDTOSchema = typeof PermissionGrantDTOSchema.infer

export const PermissionPayloadDTOSchema = type(
  type({
    'addAddonRole?': type('boolean').describe(
      'Configuration to generate addon role. Default is false if null. Only applies to GLOBAL-scoped permission scheme',
    ),
    'description?': type('string').describe('The description of the permission scheme'),
    'grants?': type(PermissionGrantDTOSchema)
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
      .describe('List of permission grants'),
    'name?': type('string').describe('The name of the permission scheme'),
    'onConflict?': type("'FAIL' | 'USE' | 'NEW'").describe(
      'The strategy to use when there is a conflict with an existing permission scheme. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters; NEW - If the entity exist, try and create a new one with a different name',
    ),
    'pcri?': ProjectCreateResourceIdentifierSchema,
    '+': 'reject',
  }),
)
  .or('null')
  .describe('The payload to create a permission scheme')

export type PermissionPayloadDTOSchema = typeof PermissionPayloadDTOSchema.infer

export const ProjectPayloadSchema = type({
  'fieldLayoutSchemeId?': ProjectCreateResourceIdentifierSchema,
  'issueSecuritySchemeId?': ProjectCreateResourceIdentifierSchema,
  'issueTypeSchemeId?': ProjectCreateResourceIdentifierSchema,
  'issueTypeScreenSchemeId?': ProjectCreateResourceIdentifierSchema,
  'notificationSchemeId?': ProjectCreateResourceIdentifierSchema,
  'pcri?': ProjectCreateResourceIdentifierSchema,
  'permissionSchemeId?': ProjectCreateResourceIdentifierSchema,
  'projectTypeKey?': type(
    "'software' | 'business' | 'service_desk' | 'product_discovery'",
  ).describe(
    "The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes), which defines the application-specific feature set. If you don't specify the project template you have to specify the project type.",
  ),
  'workflowSchemeId?': ProjectCreateResourceIdentifierSchema,
  '+': 'reject',
}).describe('The payload for creating a project')

export type ProjectPayloadSchema = typeof ProjectPayloadSchema.infer

export const RolePayloadSchema = type({
  'defaultActors?': type(ProjectCreateResourceIdentifierSchema)
    .array()
    .describe(
      'The default actors for the role. By adding default actors, the role will be added to any future projects created',
    ),
  'description?': type('string').describe('The description of the role'),
  'name?': type('string').describe('The name of the role'),
  'onConflict?': type("'FAIL' | 'USE' | 'NEW'").describe(
    'The strategy to use when there is a conflict with an existing project role. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters',
  ),
  'pcri?': ProjectCreateResourceIdentifierSchema,
  'type?': type("'HIDDEN' | 'VIEWABLE' | 'AI_AGENT' | 'EDITABLE' | 'GUEST'").describe(
    'The type of the role. Only used by project-scoped project',
  ),
  '+': 'reject',
}).describe(
  'The payload used to create a project role. It is optional for CMP projects, as a default role actor will be provided. TMP will add new role actors to the table.',
)

export type RolePayloadSchema = typeof RolePayloadSchema.infer

export const RolesCapabilityPayloadSchema = type(
  type({
    'roleToProjectActors?': type({
      '[string]': type(ProjectCreateResourceIdentifierSchema)
        .array()
        .describe(
          'A map of role PCRI (can be ID or REF) to a list of user or group PCRI IDs to associate with the role and project.',
        ),
    }).describe(
      'A map of role PCRI (can be ID or REF) to a list of user or group PCRI IDs to associate with the role and project.',
    ),
    'roles?': type(RolePayloadSchema).array().describe('The list of roles to create.'),
    '+': 'reject',
  }),
).or('null')

export type RolesCapabilityPayloadSchema = typeof RolesCapabilityPayloadSchema.infer

export const ScopePayloadSchema = type(
  type({
    'type?': type("'GLOBAL' | 'PROJECT'").describe(
      'The type of the scope. Use `GLOBAL` or empty for company-managed project, and `PROJECT` for team-managed project',
    ),
    '+': 'reject',
  }),
)
  .or('null')
  .describe(
    'The payload for creating a scope. Defines if a project is team-managed project or company-managed project',
  )

export type ScopePayloadSchema = typeof ScopePayloadSchema.infer

export const SecurityLevelMemberPayloadSchema = type({
  'parameter?': type('string').describe(
    'Defines the value associated with the type. For reporter this would be \\{"null"\\}; for users this would be the names of specific users); for group this would be group names like \\{"administrators", "jira-administrators", "jira-users"\\}',
  ),
  'type?': type("'group' | 'reporter' | 'users'").describe('The type of the security level member'),
  '+': 'reject',
}).describe(
  'The payload for creating a security level member. See https://support.atlassian.com/jira-cloud-administration/docs/configure-issue-security-schemes/',
)

export type SecurityLevelMemberPayloadSchema = typeof SecurityLevelMemberPayloadSchema.infer

export const SecurityLevelPayloadSchema = type({
  'description?': type('string').describe('The description of the security level'),
  'isDefault?': type('true | false').describe(
    'Whether the security level is default for the security scheme',
  ),
  'name?': type('string').describe('The name of the security level'),
  'pcri?': ProjectCreateResourceIdentifierSchema,
  'securityLevelMembers?': type(SecurityLevelMemberPayloadSchema)
    .array()
    .describe('The members of the security level'),
  '+': 'reject',
}).describe(
  'The payload for creating a security level. See https://support.atlassian.com/jira-cloud-administration/docs/configure-issue-security-schemes/',
)

export type SecurityLevelPayloadSchema = typeof SecurityLevelPayloadSchema.infer

export const SecuritySchemePayloadSchema = type(
  type({
    'description?': type('string').describe('The description of the security scheme'),
    'name?': type('string').describe('The name of the security scheme'),
    'pcri?': ProjectCreateResourceIdentifierSchema,
    'securityLevels?': type(SecurityLevelPayloadSchema)
      .array()
      .describe('The security levels for the security scheme'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe(
    'The payload for creating a security scheme. See https://support.atlassian.com/jira-cloud-administration/docs/configure-issue-security-schemes/',
  )

export type SecuritySchemePayloadSchema = typeof SecuritySchemePayloadSchema.infer

export const StatusPayloadSchema = type({
  'description?': type('string').describe('The description of the status'),
  'name?': type('string').describe('The name of the status'),
  'onConflict?': type("'FAIL' | 'USE' | 'NEW'").describe(
    'The conflict strategy for the status already exists. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters; NEW - Create a new entity',
  ),
  'pcri?': ProjectCreateResourceIdentifierSchema,
  'scope?': type("'GLOBAL'").describe(
    'The scope of the status. Set to GLOBAL to make the status shared across projects. Leave null for the default (project-scoped) behaviour.',
  ),
  'statusCategory?': type("'TODO' | 'IN_PROGRESS' | 'DONE'").describe(
    'The status category of the status. The value is case-sensitive.',
  ),
  '+': 'reject',
}).describe('The payload for creating a status')

export type StatusPayloadSchema = typeof StatusPayloadSchema.infer

export const WorkflowSchemePayloadSchema = type({
  'defaultWorkflow?': ProjectCreateResourceIdentifierSchema,
  'description?': type('string').describe('The description of the workflow scheme'),
  'explicitMappings?': type({ '[string]': ProjectCreateResourceIdentifierSchema }).describe(
    'Association between issuetypes and workflows',
  ),
  'name?': type('string').describe('The name of the workflow scheme'),
  'onConflict?': type("'FAIL' | 'USE' | 'NEW'").describe(
    'The strategy to use if there is a conflict with another workflow scheme',
  ),
  'pcri?': ProjectCreateResourceIdentifierSchema,
  '+': 'reject',
}).describe(
  'The payload for creating a workflow scheme. See https://www.atlassian.com/software/jira/guides/workflows/overview\\#what-is-a-jira-workflow-scheme',
)

export type WorkflowSchemePayloadSchema = typeof WorkflowSchemePayloadSchema.infer

export const WorkflowStatusLayoutPayloadSchema = type({
  'x?': type('number').describe('The x coordinate of the status.'),
  'y?': type('number').describe('The y coordinate of the status.'),
  '+': 'reject',
}).describe('The layout of the workflow status.')

export type WorkflowStatusLayoutPayloadSchema = typeof WorkflowStatusLayoutPayloadSchema.infer

export const WorkflowStatusPayloadSchema = type({
  'layout?': WorkflowStatusLayoutPayloadSchema,
  'pcri?': ProjectCreateResourceIdentifierSchema,
  'properties?': type({
    '[string]': type('string').describe('The properties of the workflow status.'),
  }).describe('The properties of the workflow status.'),
  '+': 'reject',
}).describe('The statuses to be used in the workflow')

export type WorkflowStatusPayloadSchema = typeof WorkflowStatusPayloadSchema.infer

export const FromLayoutPayloadSchema = type({
  'fromPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The port that the transition can be made from',
  ),
  'status?': ProjectCreateResourceIdentifierSchema,
  'toPortOverride?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The port that the transition goes to',
  ),
  '+': 'reject',
}).describe('The payload for the layout details for the start end of a transition')

export type FromLayoutPayloadSchema = typeof FromLayoutPayloadSchema.infer

export const ToLayoutPayloadSchema = type({
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Defines where the transition line will be connected to a status. Port 0 to 7 are acceptable values.',
  ),
  'status?': ProjectCreateResourceIdentifierSchema,
  '+': 'reject',
}).describe('The payload for the layout details for the destination end of a transition')

export type ToLayoutPayloadSchema = typeof ToLayoutPayloadSchema.infer

export const TransitionPayloadSchema = type({
  'actions?': type(RulePayloadSchema)
    .array()
    .describe('The actions that are performed when the transition is made'),
  'conditions?': ConditionGroupPayloadSchema,
  'customIssueEventId?': type('string').describe(
    "Mechanism in Jira for triggering certain actions, like notifications, automations, etc. Unless a custom notification scheme is configure, it's better not to provide any value here",
  ),
  'description?': type('string').describe('The description of the transition'),
  'from?': type(FromLayoutPayloadSchema)
    .array()
    .describe('The statuses that the transition can be made from'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the transition',
  ),
  'name?': type('string').describe('The name of the transition'),
  'properties?': type({
    '[string]': type('string').describe('The properties of the transition'),
  }).describe('The properties of the transition'),
  'to?': ToLayoutPayloadSchema,
  'transitionScreen?': RulePayloadSchema,
  'triggers?': type(RulePayloadSchema)
    .array()
    .describe('The triggers that are performed when the transition is made'),
  'type?': type("'global' | 'initial' | 'directed'").describe('The type of the transition'),
  'validators?': type(RulePayloadSchema)
    .array()
    .describe('The validators that are performed when the transition is made'),
  '+': 'reject',
}).describe(
  'The payload for creating a transition in a workflow. Can be DIRECTED, GLOBAL, SELF-LOOPED, GLOBAL LOOPED',
)

export type TransitionPayloadSchema = typeof TransitionPayloadSchema.infer

export const WorkflowPayloadSchema = type({
  'description?': type('string').describe('The description of the workflow'),
  'loopedTransitionContainerLayout?': WorkflowStatusLayoutPayloadSchema,
  'name?': type('string').describe('The name of the workflow'),
  'onConflict?': type("'FAIL' | 'USE' | 'NEW'").describe(
    'The strategy to use if there is a conflict with another workflow',
  ),
  'pcri?': ProjectCreateResourceIdentifierSchema,
  'startPointLayout?': WorkflowStatusLayoutPayloadSchema,
  'statuses?': type(WorkflowStatusPayloadSchema)
    .array()
    .describe('The statuses to be used in the workflow'),
  'transitions?': type(TransitionPayloadSchema)
    .array()
    .describe('The transitions for the workflow'),
  '+': 'reject',
}).describe(
  'The payload for creating workflow, see https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflows/\\#api-rest-api-3-workflows-create-post',
)

export type WorkflowPayloadSchema = typeof WorkflowPayloadSchema.infer

export const WorkflowCapabilityPayloadSchema = type(
  type({
    'statuses?': type(StatusPayloadSchema).array().describe('The statuses for the workflow'),
    'workflowScheme?': WorkflowSchemePayloadSchema,
    'workflows?': type(WorkflowPayloadSchema).array().describe('The transitions for the workflow'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe(
    'The payload for creating a workflows. See https://www.atlassian.com/software/jira/guides/workflows/overview\\#what-is-a-jira-workflow',
  )

export type WorkflowCapabilityPayloadSchema = typeof WorkflowCapabilityPayloadSchema.infer

export const CustomTemplateRequestDTOSchema = type({
  'boardFeatures?': BoardFeaturesPayloadSchema,
  'boards?': BoardsPayloadSchema,
  'field?': FieldCapabilityPayloadSchema,
  'issueType?': IssueTypeProjectCreatePayloadSchema,
  'notification?': NotificationSchemePayloadSchema,
  'permissionScheme?': PermissionPayloadDTOSchema,
  'project?': ProjectPayloadSchema,
  'role?': RolesCapabilityPayloadSchema,
  'scope?': ScopePayloadSchema,
  'security?': SecuritySchemePayloadSchema,
  'workflow?': WorkflowCapabilityPayloadSchema,
  '+': 'reject',
}).describe('The specific request object for creating a project with template.')

export type CustomTemplateRequestDTOSchema = typeof CustomTemplateRequestDTOSchema.infer

export const CustomTemplatesProjectDetailsSchema = type({
  'accessLevel?': type("'open' | 'limited' | 'private' | 'free'").describe(
    'The access level of the project. Only used by team-managed project',
  ),
  'additionalProperties?': type({
    '[string]': type('string').describe('Additional properties of the project'),
  }).describe('Additional properties of the project'),
  'assigneeType?': type(
    "'PROJECT_DEFAULT' | 'COMPONENT_LEAD' | 'PROJECT_LEAD' | 'UNASSIGNED'",
  ).describe('The default assignee when creating issues in the project'),
  'avatarId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The ID of the project's avatar. Use the \\[Get project avatars\\](\\#api-rest-api-3-project-projectIdOrKey-avatar-get) operation to list the available avatars in a project.",
    ),
  'categoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation.",
    ),
  'description?': type('string').describe('Brief description of the project'),
  'enableComponents?': type('boolean').describe(
    'Whether components are enabled for the project. Only used by company-managed project',
  ),
  'key?': type('string').describe(
    'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
  ),
  'language?': type('string').describe('The default language for the project'),
  'leadAccountId?': type('string').describe(
    'The account ID of the project lead. Either `lead` or `leadAccountId` must be set when creating a project. Cannot be provided with `lead`.',
  ),
  'name?': type('string').describe('Name of the project'),
  'url?': type('string').describe(
    'A link to information about this project, such as project documentation',
  ),
  '+': 'reject',
}).describe('Project Details')

export type CustomTemplatesProjectDetailsSchema = typeof CustomTemplatesProjectDetailsSchema.infer

export const DashboardSchema = type({
  'automaticRefreshMs?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The automatic refresh interval for the dashboard in milliseconds.'),
  'description?': 'string',
  'editPermissions?': type(SharePermissionSchema)
    .array()
    .describe('The details of any edit share permissions for the dashboard.'),
  'id?': type('string').describe('The ID of the dashboard.'),
  'isFavourite?': type('boolean').describe(
    'Whether the dashboard is selected as a favorite by the user.',
  ),
  'isWritable?': type('boolean').describe(
    'Whether the current user has permission to edit the dashboard.',
  ),
  'name?': type('string').describe('The name of the dashboard.'),
  'owner?': UserBeanSchema.describe('The owner of the dashboard.'),
  'popularity?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of users who have this dashboard as a favorite.'),
  'rank?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The rank of this dashboard.',
  ),
  'self?': type('string.url').describe('The URL of these dashboard details.'),
  'sharePermissions?': type(SharePermissionSchema)
    .array()
    .describe('The details of any view share permissions for the dashboard.'),
  'systemDashboard?': type('boolean').describe(
    'Whether the current dashboard is system dashboard.',
  ),
  'view?': type('string').describe('The URL of the dashboard.'),
  '+': 'reject',
}).describe('Details of a dashboard.')

export type DashboardSchema = typeof DashboardSchema.infer

export const DashboardDetailsSchema = type({
  'description?': type('string').describe('The description of the dashboard.'),
  editPermissions: type(SharePermissionSchema)
    .array()
    .describe('The edit permissions for the dashboard.'),
  name: type('string').describe('The name of the dashboard.'),
  sharePermissions: type(SharePermissionSchema)
    .array()
    .describe('The share permissions for the dashboard.'),
  '+': 'reject',
}).describe('Details of a dashboard.')

export type DashboardDetailsSchema = typeof DashboardDetailsSchema.infer

export const DashboardGadgetPositionSchema = type({
  'The column position of the gadget.':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'The row position of the gadget.': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).describe('Details of a gadget position.')

export type DashboardGadgetPositionSchema = typeof DashboardGadgetPositionSchema.infer

export const DashboardGadgetSchema = type({
  color: type(
    "'blue' | 'red' | 'yellow' | 'green' | 'cyan' | 'purple' | 'gray' | 'white'",
  ).describe(
    'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the gadget instance.'),
  'moduleKey?': type('string').describe('The module key of the gadget type.'),
  position: DashboardGadgetPositionSchema.describe('The position of the gadget.'),
  title: type('string').describe('The title of the gadget.'),
  'uri?': type('string').describe('The URI of the gadget type.'),
  '+': 'reject',
}).describe('Details of a gadget.')

export type DashboardGadgetSchema = typeof DashboardGadgetSchema.infer

export const DashboardGadgetResponseSchema = type({
  gadgets: type(DashboardGadgetSchema).array().describe('The list of gadgets.'),
  '+': 'reject',
}).describe('The list of gadgets on the dashboard.')

export type DashboardGadgetResponseSchema = typeof DashboardGadgetResponseSchema.infer

export const DashboardGadgetSettingsSchema = type({
  'color?': type('string').describe(
    'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
  ),
  'ignoreUriAndModuleKeyValidation?': type('boolean').describe(
    "Whether to ignore the validation of module key and URI. For example, when a gadget is created that is a part of an application that isn't installed.",
  ),
  'moduleKey?': type('string').describe(
    "The module key of the gadget type. Can't be provided with `uri`.",
  ),
  'position?': DashboardGadgetPositionSchema.describe(
    'The position of the gadget. When the gadget is placed into the position, other gadgets in the same column are moved down to accommodate it.',
  ),
  'title?': type('string').describe('The title of the gadget.'),
  'uri?': type('string').describe(
    "The URI of the gadget type. Can't be provided with `moduleKey`.",
  ),
  '+': 'reject',
}).describe('Details of the settings for a dashboard gadget.')

export type DashboardGadgetSettingsSchema = typeof DashboardGadgetSettingsSchema.infer

export const DashboardGadgetUpdateRequestSchema = type({
  'color?': type('string').describe(
    'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
  ),
  'position?': DashboardGadgetPositionSchema.describe('The position of the gadget.'),
  'title?': type('string').describe('The title of the gadget.'),
  '+': 'reject',
}).describe('The details of the gadget to update.')

export type DashboardGadgetUpdateRequestSchema = typeof DashboardGadgetUpdateRequestSchema.infer

export const DataClassificationTagBeanSchema = type({
  'color?': type('string').describe('The color of the data classification object.'),
  'description?': type('string').describe('The description of the data classification object.'),
  'guideline?': type('string').describe('The guideline of the data classification object.'),
  'guidelineADF?': type('string').describe(
    'The guideline in ADF (Atlassian Document Format) for rich text rendering.',
  ),
  id: type('string').describe('The ID of the data classification object.'),
  'name?': type('string').describe('The name of the data classification object.'),
  'rank?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The rank of the data classification object.',
  ),
  status: type('string').describe('The status of the data classification object.'),
  '+': 'reject',
}).describe('The data classification.')

export type DataClassificationTagBeanSchema = typeof DataClassificationTagBeanSchema.infer

export const DataClassificationLevelsBeanSchema = type({
  'classifications?': type(DataClassificationTagBeanSchema)
    .array()
    .describe('The data classifications.'),
  '+': 'reject',
}).describe('The data classification.')

export type DataClassificationLevelsBeanSchema = typeof DataClassificationLevelsBeanSchema.infer

export const DefaultLevelValueSchema = type({
  defaultLevelId: type('string').describe(
    'The ID of the issue security level to set as default for the specified scheme. Providing null will reset the default level.',
  ),
  issueSecuritySchemeId: type('string').describe(
    'The ID of the issue security scheme to set default level for.',
  ),
  '+': 'delete',
}).describe('Details of scheme and new default level.')

export type DefaultLevelValueSchema = typeof DefaultLevelValueSchema.infer

export const DefaultShareScopeSchema = type({
  scope: type("'GLOBAL' | 'AUTHENTICATED' | 'PRIVATE'").describe(
    'The scope of the default sharing for new filters and dashboards:\n\n *  `AUTHENTICATED` Shared with all logged-in users.\n *  `GLOBAL` Shared with all logged-in users. This shows as `AUTHENTICATED` in the response.\n *  `PRIVATE` Not shared with any users.',
  ),
  '+': 'reject',
}).describe('Details of the scope of the default sharing for new filters and dashboards.')

export type DefaultShareScopeSchema = typeof DefaultShareScopeSchema.infer

export const DefaultWorkflowSchema = type({
  'updateDraftIfNeeded?': type('boolean').describe(
    'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new default workflow. Defaults to `false`.',
  ),
  workflow: type('string').describe('The name of the workflow to set as the default workflow.'),
  '+': 'reject',
}).describe('Details about the default workflow.')

export type DefaultWorkflowSchema = typeof DefaultWorkflowSchema.infer

export const DefaultWorkflowEditorResponseSchema = type({
  'value?': "'NEW' | 'LEGACY'",
  '+': 'reject',
})

export type DefaultWorkflowEditorResponseSchema = typeof DefaultWorkflowEditorResponseSchema.infer

export const DeleteAndReplaceVersionBeanSchema = type({
  'customFieldReplacementList?': type(CustomFieldReplacementSchema)
    .array()
    .describe(
      'An array of custom field IDs (`customFieldId`) and version IDs (`moveTo`) to update when the fields contain the deleted version.',
    ),
  'moveAffectedIssuesTo?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the version to update `affectedVersion` to when the field contains the deleted version.',
    ),
  'moveFixIssuesTo?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the version to update `fixVersion` to when the field contains the deleted version.',
    ),
  '+': 'reject',
})

export type DeleteAndReplaceVersionBeanSchema = typeof DeleteAndReplaceVersionBeanSchema.infer

export const DeleteFieldAssociationSchemeResponseSchema = type({
  'deleted?': 'boolean',
  'id?': 'string',
  '+': 'reject',
}).describe('Response object after successfully deleting a field association scheme.')

export type DeleteFieldAssociationSchemeResponseSchema =
  typeof DeleteFieldAssociationSchemeResponseSchema.infer

export const DetailedErrorCollectionSchema = type({
  'details?': type({ '[string]': 'unknown' }).describe(
    'Map of objects representing additional details for an error',
  ),
  'errorMessages?': type('string[]').describe(
    'The list of error messages produced by this operation. For example, "input parameter \'key\' must be provided"',
  ),
  'errors?': type({ '[string]': 'string' }).describe(
    'The list of errors by parameter returned by the operation. For example,"projectKey": "Project keys must start with an uppercase letter, followed by one or more uppercase alphanumeric characters."',
  ),
  '+': 'reject',
})

export type DetailedErrorCollectionSchema = typeof DetailedErrorCollectionSchema.infer

export const DocumentVersionSchema = type({
  'id?': type('string').describe('The version UUID.'),
  'versionNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The version number.'),
  '+': 'reject',
}).describe('The current version details of this workflow scheme.')

export type DocumentVersionSchema = typeof DocumentVersionSchema.infer

export const DuplicatePlanRequestSchema = type({
  name: type('string').describe('The plan name.'),
  '+': 'reject',
})

export type DuplicatePlanRequestSchema = typeof DuplicatePlanRequestSchema.infer

export const EditTemplateRequestSchema = type({
  'templateDescription?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('The description of the template'),
  'templateGenerationOptions?': CustomTemplateOptionsSchema,
  'templateKey?': type('string').describe('The unique identifier of the template'),
  'templateName?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the template'),
  '+': 'reject',
}).describe('Request to edit a custom template')

export type EditTemplateRequestSchema = typeof EditTemplateRequestSchema.infer

export const EntityPropertyDetailsSchema = type({
  entityId: type('number').describe('The entity property ID.'),
  key: type('string').describe('The entity property key.'),
  value: type('string').describe('The new value of the entity property.'),
})

export type EntityPropertyDetailsSchema = typeof EntityPropertyDetailsSchema.infer

export const ErrorSchema = type({
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'issueIdsOrKeys?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'message?': 'string',
  '+': 'reject',
})

export type ErrorSchema = typeof ErrorSchema.infer

export const ErrorCollectionsSchema = type({ '+': 'reject' })

export type ErrorCollectionsSchema = typeof ErrorCollectionsSchema.infer

export const ErrorResponseSchema = type({
  'errorMessages?': 'string[]',
  'errors?': type({ '[string]': 'string' }),
  '+': 'reject',
})

export type ErrorResponseSchema = typeof ErrorResponseSchema.infer

export const ErrorsSchema = type({
  'issueIsSubtask?': ErrorSchema,
  'issuesInArchivedProjects?': ErrorSchema,
  'issuesInUnlicensedProjects?': ErrorSchema,
  'issuesNotFound?': ErrorSchema,
  'userDoesNotHavePermission?': ErrorSchema,
  '+': 'reject',
})

export type ErrorsSchema = typeof ErrorsSchema.infer

export const FieldDetailsSchema = type({
  'clauseNames?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'The names that can be used to reference the field in an advanced search. For more information, see [Advanced searching - fields reference](https://confluence.atlassian.com/x/gwORLQ).',
    ),
  'custom?': type('boolean').describe('Whether the field is a custom field.'),
  'id?': type('string').describe('The ID of the field.'),
  'key?': type('string').describe('The key of the field.'),
  'name?': type('string').describe('The name of the field.'),
  'navigable?': type('boolean').describe(
    'Whether the field can be used as a column on the issue navigator.',
  ),
  'orderable?': type('boolean').describe(
    'Whether the content of the field can be used to order lists.',
  ),
  'schema?': JsonTypeBeanSchema.describe('The data schema for the field.'),
  'scope?': ScopeSchema.describe('The scope of the field.'),
  'searchable?': type('boolean').describe('Whether the content of the field can be searched.'),
  '+': 'reject',
}).describe('Details about a field.')

export type FieldDetailsSchema = typeof FieldDetailsSchema.infer

export const EventNotificationSchema = type({
  'emailAddress?': type('string').describe('The email address.'),
  'expand?': type('string').describe(
    'Expand options that include additional event notification details in the response.',
  ),
  'field?': FieldDetailsSchema.describe('The custom user or group field.'),
  'group?': GroupNameSchema.describe('The specified group.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the notification.'),
  'notificationType?': type(
    "'CurrentAssignee' | 'Reporter' | 'CurrentUser' | 'ProjectLead' | 'ComponentLead' | 'User' | 'Group' | 'ProjectRole' | 'EmailAddress' | 'AllWatchers' | 'UserCustomField' | 'GroupCustomField'",
  ).describe('Identifies the recipients of the notification.'),
  'parameter?': type('string').describe(
    "As a group's name can change, use of `recipient` is recommended. The identifier associated with the `notificationType` value that defines the receiver of the notification, where the receiver isn't implied by `notificationType` value. So, when `notificationType` is:\n\n *  `User` The `parameter` is the user account ID.\n *  `Group` The `parameter` is the group name.\n *  `ProjectRole` The `parameter` is the project role ID.\n *  `UserCustomField` The `parameter` is the ID of the custom field.\n *  `GroupCustomField` The `parameter` is the ID of the custom field.",
  ),
  'projectRole?': ProjectRoleSchema.describe('The specified project role.'),
  'recipient?': type('string').describe(
    "The identifier associated with the `notificationType` value that defines the receiver of the notification, where the receiver isn't implied by the `notificationType` value. So, when `notificationType` is:\n\n *  `User`, `recipient` is the user account ID.\n *  `Group`, `recipient` is the group ID.\n *  `ProjectRole`, `recipient` is the project role ID.\n *  `UserCustomField`, `recipient` is the ID of the custom field.\n *  `GroupCustomField`, `recipient` is the ID of the custom field.",
  ),
  'user?': UserDetailsSchema.describe('The specified user.'),
  '+': 'reject',
}).describe('Details about a notification associated with an event.')

export type EventNotificationSchema = typeof EventNotificationSchema.infer

export const ExpandPrioritySchemeBeanSchema = type({
  'id?': type('string').describe('The ID of the priority scheme.'),
  'name?': type('string').describe('The name of the priority scheme.'),
  'self?': type('string').describe('The URL of the priority scheme.'),
  '+': 'reject',
}).describe('A priority scheme with less fields to be used in for an API expand response.')

export type ExpandPrioritySchemeBeanSchema = typeof ExpandPrioritySchemeBeanSchema.infer

export const ExpandPrioritySchemePageSchema = type({
  'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'delete',
})

export type ExpandPrioritySchemePageSchema = typeof ExpandPrioritySchemePageSchema.infer

export const ExportArchivedIssuesTaskProgressResponseSchema = type({
  'fileUrl?': 'string',
  'payload?': 'string',
  'progress?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'status?': 'string',
  'submittedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'taskId?': 'string',
  '+': 'reject',
}).describe('The response for status request for a running/completed export task.')

export type ExportArchivedIssuesTaskProgressResponseSchema =
  typeof ExportArchivedIssuesTaskProgressResponseSchema.infer

export const FailedWebhookSchema = type({
  'body?': type('string').describe('The webhook body.'),
  failureTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The time the webhook was added to the list of failed webhooks (that is, the time of the last failed retry).',
    ),
  id: type('string').describe(
    'The webhook ID, as sent in the `X-Atlassian-Webhook-Identifier` header with the webhook.',
  ),
  url: type('string').describe('The original webhook destination.'),
  '+': 'reject',
}).describe('Details about a failed webhook.')

export type FailedWebhookSchema = typeof FailedWebhookSchema.infer

export const FailedWebhooksSchema = type({
  maxResults: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items on the page. If the list of values is shorter than this number, then there are no more pages.',
  ),
  'next?': type('string.url').describe(
    'The URL to the next page of results. Present only if the request returned at least one result.The next page may be empty at the time of receiving the response, but new failed webhooks may appear in time. You can save the URL to the next page and query for new results periodically (for example, every hour).',
  ),
  values: type(FailedWebhookSchema).array().describe('The list of webhooks.'),
  '+': 'reject',
}).describe('A page of failed webhooks.')

export type FailedWebhooksSchema = typeof FailedWebhooksSchema.infer

export const FieldLastUsedSchema = type({
  'type?': type("'TRACKED' | 'NOT_TRACKED' | 'NO_INFORMATION'").describe(
    'Last used value type:\n\n *  *TRACKED*: field is tracked and a last used date is available.\n *  *NOT\\_TRACKED*: field is not tracked, last used date is not available.\n *  *NO\\_INFORMATION*: field is tracked, but no last used date is available.',
  ),
  'value?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the value of the field last changed.'),
  '+': 'reject',
}).describe('Information about the most recent use of a field.')

export type FieldLastUsedSchema = typeof FieldLastUsedSchema.infer

export const FieldSchema = type({
  'contextsCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of contexts where the field is used.'),
  'description?': type('string').describe('The description of the field.'),
  id: type('string').describe('The ID of the field.'),
  'isLocked?': type('boolean').describe('Whether the field is locked.'),
  'isUnscreenable?': type('boolean').describe('Whether the field is shown on screen or not.'),
  'key?': type('string').describe('The key of the field.'),
  'lastUsed?': FieldLastUsedSchema,
  name: type('string').describe('The name of the field.'),
  'projectsCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of projects where the field is used.'),
  schema: JsonTypeBeanSchema,
  'screensCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of screens where the field is used.'),
  'searcherKey?': type('string').describe(
    'The searcher key of the field. Returned for custom fields.',
  ),
  'stableId?': type('string').describe('The stable ID of the field.'),
  'translatedDescription?': type('string').describe(
    'The translated (i18n) description of the field for the current locale. Returned for custom fields.',
  ),
  'translatedName?': type('string').describe(
    'The translated (i18n) name of the field for the current locale. Returned for custom fields.',
  ),
  'typeDisplayName?': type('string').describe('The display name of the field type'),
  '+': 'reject',
}).describe('Details of a field.')

export type FieldSchema = typeof FieldSchema.infer

export const FieldAssociationParametersSchema = type({
  'description?': 'string',
  isRequired: 'boolean',
  'rendererType?': 'string',
  '+': 'reject',
})

export type FieldAssociationParametersSchema = typeof FieldAssociationParametersSchema.infer

export const SearchResultFieldParametersSchema = type({
  'description?': 'string',
  'isRequired?': 'boolean',
  'rendererType?': 'string',
  '+': 'reject',
})

export type SearchResultFieldParametersSchema = typeof SearchResultFieldParametersSchema.infer

export const SearchResultWorkTypeParametersSchema = type({
  'description?': 'string',
  'isRequired?': 'boolean',
  'rendererType?': 'string',
  'workTypeId?': 'string',
  '+': 'reject',
})

export type SearchResultWorkTypeParametersSchema = typeof SearchResultWorkTypeParametersSchema.infer

export const FieldAssociationSchemeFieldSearchResultSchema = type({
  'allowedOperations?': 'string[]',
  'fieldId?': 'string',
  'parameters?': SearchResultFieldParametersSchema,
  'restrictedToWorkTypes?': 'string[]',
  'workTypeParameters?': type(SearchResultWorkTypeParametersSchema).array(),
  '+': 'reject',
}).describe('Field association scheme field search results.')

export type FieldAssociationSchemeFieldSearchResultSchema =
  typeof FieldAssociationSchemeFieldSearchResultSchema.infer

export const FieldAssociationSchemeLinksSchema = type({
  'associations?': 'string',
  'projects?': 'string',
  '+': 'reject',
})

export type FieldAssociationSchemeLinksSchema = typeof FieldAssociationSchemeLinksSchema.infer

export const FieldAssociationSchemeLinksBeanSchema = type({
  'associations?': 'string',
  'projects?': 'string',
  '+': 'reject',
})

export type FieldAssociationSchemeLinksBeanSchema =
  typeof FieldAssociationSchemeLinksBeanSchema.infer

export const FieldAssociationSchemeMatchedFiltersSchema = type({
  'projectIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'query?': 'string',
  '+': 'reject',
}).describe('Matched filters for field association scheme search.')

export type FieldAssociationSchemeMatchedFiltersSchema =
  typeof FieldAssociationSchemeMatchedFiltersSchema.infer

export const FieldAssociationSchemeProjectSearchResultSchema = type({
  'avatarUrls?': type({ '[string]': 'string' }),
  'deleted?': 'boolean',
  'id?': 'string',
  'key?': 'string',
  'name?': 'string',
  '+': 'reject',
}).describe('Project search results for field association scheme.')

export type FieldAssociationSchemeProjectSearchResultSchema =
  typeof FieldAssociationSchemeProjectSearchResultSchema.infer

export const FieldIdentifierObjectSchema = type({
  'identifier?': type({}),
  type: 'string',
  '+': 'reject',
}).describe('Identifier for a field for example FIELD\\_ID.')

export type FieldIdentifierObjectSchema = typeof FieldIdentifierObjectSchema.infer

export const FieldAssociationsRequestSchema = type({
  associationContexts: type(AssociationContextObjectSchema)
    .array()
    .describe('Contexts to associate/unassociate the fields with.'),
  fields: type(FieldIdentifierObjectSchema)
    .array()
    .describe('Fields to associate/unassociate with projects.'),
  '+': 'reject',
}).describe('Details of field associations with projects.')

export type FieldAssociationsRequestSchema = typeof FieldAssociationsRequestSchema.infer

export const FieldConfigurationSchema = type({
  description: type('string').describe('The description of the field configuration.'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the field configuration.'),
  'isDefault?': type('boolean').describe('Whether the field configuration is the default.'),
  name: type('string').describe('The name of the field configuration.'),
  '+': 'reject',
}).describe('Details of a field configuration.')

export type FieldConfigurationSchema = typeof FieldConfigurationSchema.infer

export const FieldConfigurationDetailsSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The description of the field configuration.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the field configuration. Must be unique.'),
  '+': 'reject',
}).describe('Details of a field configuration.')

export type FieldConfigurationDetailsSchema = typeof FieldConfigurationDetailsSchema.infer

export const FieldConfigurationIssueTypeItemSchema = type({
  fieldConfigurationId: type('string').describe('The ID of the field configuration.'),
  fieldConfigurationSchemeId: type('string').describe('The ID of the field configuration scheme.'),
  issueTypeId: type('string').describe(
    'The ID of the issue type or *default*. When set to *default* this field configuration issue type item applies to all issue types without a field configuration.',
  ),
  '+': 'reject',
}).describe('The field configuration for an issue type.')

export type FieldConfigurationIssueTypeItemSchema =
  typeof FieldConfigurationIssueTypeItemSchema.infer

export const FieldConfigurationItemSchema = type({
  'description?': type('string').describe(
    'The description of the field within the field configuration.',
  ),
  id: type('string').describe('The ID of the field within the field configuration.'),
  'isHidden?': type('boolean').describe('Whether the field is hidden in the field configuration.'),
  'isRequired?': type('boolean').describe(
    'Whether the field is required in the field configuration.',
  ),
  'renderer?': type('string').describe(
    'The renderer type for the field within the field configuration.',
  ),
  '+': 'reject',
}).describe('A field within a field configuration.')

export type FieldConfigurationItemSchema = typeof FieldConfigurationItemSchema.infer

export const FieldConfigurationItemsDetailsSchema = type({
  fieldConfigurationItems: type(FieldConfigurationItemSchema)
    .array()
    .describe('Details of fields in a field configuration.'),
  '+': 'reject',
}).describe('Details of field configuration items.')

export type FieldConfigurationItemsDetailsSchema = typeof FieldConfigurationItemsDetailsSchema.infer

export const FieldConfigurationSchemeSchema = type({
  'description?': type('string').describe('The description of the field configuration scheme.'),
  id: type('string').describe('The ID of the field configuration scheme.'),
  name: type('string').describe('The name of the field configuration scheme.'),
  '+': 'reject',
}).describe('Details of a field configuration scheme.')

export type FieldConfigurationSchemeSchema = typeof FieldConfigurationSchemeSchema.infer

export const FieldConfigurationSchemeProjectAssociationSchema = type({
  'fieldConfigurationSchemeId?': type('string').describe(
    'The ID of the field configuration scheme. If the field configuration scheme ID is `null`, the operation assigns the default field configuration scheme.',
  ),
  projectId: type('string').describe('The ID of the project.'),
  '+': 'reject',
}).describe('Associated field configuration scheme and project.')

export type FieldConfigurationSchemeProjectAssociationSchema =
  typeof FieldConfigurationSchemeProjectAssociationSchema.infer

export const FieldConfigurationSchemeProjectsSchema = type({
  'fieldConfigurationScheme?': FieldConfigurationSchemeSchema,
  projectIds: type(
    type('string').describe('The IDs of projects using the field configuration scheme.'),
  )
    .array()
    .describe('The IDs of projects using the field configuration scheme.'),
  '+': 'reject',
}).describe('Project list with assigned field configuration schema.')

export type FieldConfigurationSchemeProjectsSchema =
  typeof FieldConfigurationSchemeProjectsSchema.infer

export const FieldCreateMetadataSchema = type({
  'allowedValues?': type('unknown[]').describe('The list of values allowed in the field.'),
  'autoCompleteUrl?': type('string').describe(
    'The URL that can be used to automatically complete the field.',
  ),
  'configuration?': type({ '[string]': 'unknown' }).describe('The configuration properties.'),
  'defaultValue?': type('unknown').describe('The default value of the field.'),
  fieldId: type('string').describe('The field id.'),
  'hasDefaultValue?': type('boolean').describe('Whether the field has a default value.'),
  key: type('string').describe('The key of the field.'),
  name: type('string').describe('The name of the field.'),
  operations: type('string[]').describe(
    'The list of operations that can be performed on the field.',
  ),
  required: type('boolean').describe('Whether the field is required.'),
  schema: JsonTypeBeanSchema.describe('The data type of the field.'),
  '+': 'reject',
}).describe('The metadata describing an issue field for createmeta.')

export type FieldCreateMetadataSchema = typeof FieldCreateMetadataSchema.infer

export const FieldIdIdentifierSchema = type(FieldIdentifierObjectSchema).and(
  type({ 'identifier?': 'string' }),
)

export type FieldIdIdentifierSchema = typeof FieldIdIdentifierSchema.infer

export const FieldProjectAssociationSchema = type({
  'projectId?': 'string',
  '+': 'reject',
}).describe('List of project associations.')

export type FieldProjectAssociationSchema = typeof FieldProjectAssociationSchema.infer

export const FieldReferenceDataSchema = type({
  'auto?': type("'true' | 'false'").describe(
    'Whether the field provide auto-complete suggestions.',
  ),
  'cfid?': type('string').describe('If the item is a custom field, the ID of the custom field.'),
  'deprecated?': type("'true' | 'false'").describe('Whether this field has been deprecated.'),
  'deprecatedSearcherKey?': type('string').describe(
    'The searcher key of the field, only passed when the field is deprecated.',
  ),
  'displayName?': type('string').describe(
    'The display name contains the following:\n\n *  for system fields, the field name. For example, `Summary`.\n *  for collapsed custom fields, the field name followed by a hyphen and then the field name and field type. For example, `Component - Component[Dropdown]`.\n *  for other custom fields, the field name followed by a hyphen and then the custom field ID. For example, `Component - cf[10061]`.',
  ),
  'operators?': type('string[]').describe('The valid search operators for the field.'),
  'orderable?': type("'true' | 'false'").describe(
    "Whether the field can be used in a query's `ORDER BY` clause.",
  ),
  'searchable?': type("'true' | 'false'").describe(
    'Whether the content of this field can be searched.',
  ),
  'types?': type('string[]').describe('The data types of items in the field.'),
  'value?': type('string').describe('The field identifier.'),
  '+': 'reject',
}).describe('Details of a field that can be used in advanced searches.')

export type FieldReferenceDataSchema = typeof FieldReferenceDataSchema.infer

export const FieldSchemeToFieldsPartialFailureSchema = type({
  'error?': 'string',
  fieldId: 'string',
  schemeId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  success: 'boolean',
  workTypeIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
}).describe('Partial failure result when updating field scheme to fields associations.')

export type FieldSchemeToFieldsPartialFailureSchema =
  typeof FieldSchemeToFieldsPartialFailureSchema.infer

export const FieldSchemeToFieldsResponseSchema = type({
  results: type(FieldSchemeToFieldsPartialFailureSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
}).describe('Response for updating field associations.')

export type FieldSchemeToFieldsResponseSchema = typeof FieldSchemeToFieldsResponseSchema.infer

export const FieldSchemeToProjectsPartialFailureSchema = type({
  'error?': 'string',
  projectId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  schemeId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  success: 'boolean',
  '+': 'reject',
}).describe('Partial failure result when updating field scheme to projects associations.')

export type FieldSchemeToProjectsPartialFailureSchema =
  typeof FieldSchemeToProjectsPartialFailureSchema.infer

export const FieldSchemeToProjectsRequestSchema = type({
  projectIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('List of project IDs to associate with field schemes'),
  )
    .array()
    .describe('List of project IDs to associate with field schemes'),
  '+': 'reject',
}).describe('Request for associating field schemes to projects.')

export type FieldSchemeToProjectsRequestSchema = typeof FieldSchemeToProjectsRequestSchema.infer

export const FieldSchemeToProjectsResponseSchema = type({
  results: type(FieldSchemeToProjectsPartialFailureSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
}).describe('Response for updating field scheme to projects associations.')

export type FieldSchemeToProjectsResponseSchema = typeof FieldSchemeToProjectsResponseSchema.infer

export const FieldUpdateOperationSchema = type({
  'add?': type('unknown').describe('The value to add to the field.'),
  'copy?': type('unknown').describe('The field value to copy from another issue.'),
  'edit?': type('unknown').describe('The value to edit in the field.'),
  'remove?': type('unknown').describe('The value to removed from the field.'),
  'set?': type('unknown').describe('The value to set in the field.'),
  '+': 'reject',
}).describe('Details of an operation to perform on a field.')

export type FieldUpdateOperationSchema = typeof FieldUpdateOperationSchema.infer

export const PrioritySchema = type({
  'avatarId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The avatarId of the avatar for the issue priority. This parameter is nullable and when set, this avatar references the universal avatar APIs.',
    ),
  'description?': type('string').describe('The description of the issue priority.'),
  'iconUrl?': type('string').describe('The URL of the icon for the issue priority.'),
  'id?': type('string').describe('The ID of the issue priority.'),
  'isDefault?': type('boolean').describe('Whether this priority is the default.'),
  'name?': type('string').describe('The name of the issue priority.'),
  'schemes?': ExpandPrioritySchemePageSchema.describe(
    'Priority schemes associated with the issue priority.',
  ),
  'self?': type('string').describe('The URL of the issue priority.'),
  'statusColor?': type('string').describe('The color used to indicate the issue priority.'),
  '+': 'delete',
}).describe('An issue priority.')

export type PrioritySchema = typeof PrioritySchema.infer

export const TimeTrackingDetailsSchema = type({
  'originalEstimate?': type('string').describe(
    'The original estimate of time needed for this issue in readable format.',
  ),
  'originalEstimateSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The original estimate of time needed for this issue in seconds.'),
  'remainingEstimate?': type('string').describe(
    'The remaining estimate of time needed for this issue in readable format.',
  ),
  'remainingEstimateSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The remaining estimate of time needed for this issue in seconds.'),
  'timeSpent?': type('string').describe('Time worked on this issue in readable format.'),
  'timeSpentSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time worked on this issue in seconds.'),
  '+': 'reject',
}).describe('Time tracking details.')

export type TimeTrackingDetailsSchema = typeof TimeTrackingDetailsSchema.infer

export const FieldsSchema = type({
  'assignee?': UserDetailsSchema.describe('The assignee of the linked issue.'),
  'issueType?': IssueTypeDetailsSchema.describe('The type of the linked issue.'),
  'issuetype?': IssueTypeDetailsSchema.describe('The type of the linked issue.'),
  'priority?': PrioritySchema.describe('The priority of the linked issue.'),
  'status?': StatusDetailsSchema.describe('The status of the linked issue.'),
  'summary?': type('string').describe('The summary description of the linked issue.'),
  'timetracking?': TimeTrackingDetailsSchema.describe('The time tracking of the linked issue.'),
  '+': 'reject',
}).describe('Key fields from the linked issue.')

export type FieldsSchema = typeof FieldsSchema.infer

export const FieldsSchemeItemParameterSchema = type({
  'description?': type('string').describe(
    'The custom description for the field, null to preserve current description',
  ),
  'isRequired?': type('boolean').describe(
    'Whether the field is required, null to preserve current requirement setting',
  ),
  'rendererType?': type("'jira-text-renderer' | 'atlassian-wiki-renderer'").describe(
    'The renderer type for the field, null to preserve current renderer type',
  ),
  '+': 'reject',
}).describe(
  'The default parameters to apply to the field across all work types in the specified schemes, may be null if only work type-specific updates are needed',
)

export type FieldsSchemeItemParameterSchema = typeof FieldsSchemeItemParameterSchema.infer

export const FieldsSchemeItemWorkTypeParameterSchema = type({
  'description?': type('string').describe(
    'The custom description for the field for this work type, null to use default or preserve current',
  ),
  'isRequired?': type('boolean').describe(
    'Whether the field is required for this work type, null to use default or preserve current',
  ),
  'rendererType?': type("'jira-text-renderer' | 'atlassian-wiki-renderer'").describe(
    'The renderer type for the field for this work type, null to use default or preserve current',
  ),
  'workTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the work type (issue type) for which these parameters apply'),
  '+': 'reject',
}).describe(
  'The list of work type-specific parameter overrides, may be empty if only default parameters are being updated',
)

export type FieldsSchemeItemWorkTypeParameterSchema =
  typeof FieldsSchemeItemWorkTypeParameterSchema.infer

export const UserListSchema = type({
  'end-index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the last item returned on the page.',
  ),
  'items?': type(UserSchema).array().describe('The list of items.'),
  'max-results?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of results that could be on the page.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items on the page.',
  ),
  'start-index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first item returned on the page.',
  ),
  '+': 'reject',
}).describe(
  'A paginated list of users sharing the filter. This includes users that are members of the groups or can browse the projects that the filter is shared with.',
)

export type UserListSchema = typeof UserListSchema.infer

export const FilterSubscriptionSchema = type({
  'group?': GroupNameSchema.describe('The group subscribing to filter.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the filter subscription.'),
  'user?': UserSchema.describe('The user subscribing to filter.'),
  '+': 'reject',
}).describe('Details of a user or group subscribing to a filter.')

export type FilterSubscriptionSchema = typeof FilterSubscriptionSchema.infer

export const FilterSubscriptionsListSchema = type({
  'end-index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the last item returned on the page.',
  ),
  'items?': type(FilterSubscriptionSchema).array().describe('The list of items.'),
  'max-results?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of results that could be on the page.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items on the page.',
  ),
  'start-index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first item returned on the page.',
  ),
  '+': 'reject',
}).describe('A paginated list of subscriptions to a filter.')

export type FilterSubscriptionsListSchema = typeof FilterSubscriptionsListSchema.infer

export const FilterSchema = type({
  'approximateLastUsed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "\\[Experimental\\] Approximate last used time. Returns the date and time when the filter was last used. Returns `null` if the filter hasn't been used after tracking was enabled. For performance reasons, timestamps aren't updated in real time and therefore may not be exactly accurate.",
  ),
  'description?': type('string').describe('A description of the filter.'),
  'editPermissions?': type(SharePermissionSchema)
    .array()
    .describe('The groups and projects that can edit the filter.'),
  'favourite?': type('boolean').describe('Whether the filter is selected as a favorite.'),
  'favouritedCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The count of how many users have selected this filter as a favorite, including the filter owner.',
    ),
  'id?': type('string').describe('The unique identifier for the filter.'),
  'jql?': type('string').describe(
    'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
  ),
  name: type('string').describe('The name of the filter. Must be unique.'),
  'owner?': UserSchema.describe(
    'The user who owns the filter. This is defaulted to the creator of the filter, however Jira administrators can change the owner of a shared filter in the admin settings.',
  ),
  'searchUrl?': type('string.url').describe(
    "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
  ),
  'self?': type('string.url').describe('The URL of the filter.'),
  'sharePermissions?': type(SharePermissionSchema)
    .array()
    .describe('The groups and projects that the filter is shared with.'),
  'sharedUsers?': UserListSchema.describe(
    'A paginated list of the users that the filter is shared with. This includes users that are members of the groups or can browse the projects that the filter is shared with.',
  ),
  'subscriptions?': FilterSubscriptionsListSchema.describe(
    'A paginated list of the users that are subscribed to the filter.',
  ),
  'viewUrl?': type('string.url').describe(
    'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
  ),
  '+': 'reject',
}).describe('Details about a filter.')

export type FilterSchema = typeof FilterSchema.infer

export const FilterDetailsSchema = type({
  'approximateLastUsed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "\\[Experimental\\] Approximate last used time. Returns the date and time when the filter was last used. Returns `null` if the filter hasn't been used after tracking was enabled. For performance reasons, timestamps aren't updated in real time and therefore may not be exactly accurate.",
  ),
  'description?': type('string').describe('The description of the filter.'),
  'editPermissions?': type(SharePermissionSchema)
    .array()
    .describe(
      'The groups and projects that can edit the filter. This can be specified when updating a filter, but not when creating a filter.',
    ),
  'expand?': type('string').describe(
    'Expand options that include additional filter details in the response.',
  ),
  'favourite?': type('boolean').describe(
    'Whether the filter is selected as a favorite by any users, not including the filter owner.',
  ),
  'favouritedCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The count of how many users have selected this filter as a favorite, including the filter owner.',
    ),
  'id?': type('string').describe('The unique identifier for the filter.'),
  'jql?': type('string').describe(
    'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
  ),
  name: type('string').describe('The name of the filter.'),
  'owner?': UserSchema.describe(
    'The user who owns the filter. Defaults to the creator of the filter, however, Jira administrators can change the owner of a shared filter in the admin settings.',
  ),
  'searchUrl?': type('string.url').describe(
    "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
  ),
  'self?': type('string.url').describe('The URL of the filter.'),
  'sharePermissions?': type(SharePermissionSchema)
    .array()
    .describe(
      'The groups and projects that the filter is shared with. This can be specified when updating a filter, but not when creating a filter.',
    ),
  'subscriptions?': type(FilterSubscriptionSchema)
    .array()
    .describe('The users that are subscribed to the filter.'),
  'viewUrl?': type('string.url').describe(
    'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
  ),
  '+': 'reject',
}).describe('Details of a filter.')

export type FilterDetailsSchema = typeof FilterDetailsSchema.infer

export const ForgePanelProjectPinAsyncResponseSchema = type({ 'taskId?': 'string', '+': 'reject' })

export type ForgePanelProjectPinAsyncResponseSchema =
  typeof ForgePanelProjectPinAsyncResponseSchema.infer

export const ProjectPinActionSchema = type({
  action: type("'PIN' | 'UNPIN'").describe('The action to perform: PIN or UNPIN.'),
  projectIdOrKey: type('string').describe('The project ID or key.'),
  '+': 'reject',
}).describe('The list of projects to pin or unpin the issue panel to or from.')

export type ProjectPinActionSchema = typeof ProjectPinActionSchema.infer

export const ForgePanelProjectPinRequestSchema = type({
  moduleId: type('string').describe(
    'The moduleId of the Forge panel in the format `ari:cloud:ecosystem::extension/{app-id}/{environment-id}/static/{module-key}`',
  ),
  projectList: type(type(ProjectPinActionSchema).array())
    .and(type('0 <= unknown[] <= 1000'))
    .describe('The list of projects to pin or unpin the issue panel to or from.'),
  '+': 'reject',
})

export type ForgePanelProjectPinRequestSchema = typeof ForgePanelProjectPinRequestSchema.infer

export const ForgePanelProjectPinStatusSchema = type({
  'error?': type('string').describe(
    'The reason the pin status could not be read for the project. Null if the pin status was read successfully.',
  ),
  'pinned?': type('boolean').describe(
    'Whether the issue panel is currently pinned to the project.',
  ),
  'pinnedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time the issue panel was pinned to the project, in epoch milliseconds.'),
  'projectIdOrKey?': type('string').describe('The project ID or key supplied in the request.'),
  '+': 'reject',
}).describe('The pin status of an issue panel (added by a Forge app) for a single project.')

export type ForgePanelProjectPinStatusSchema = typeof ForgePanelProjectPinStatusSchema.infer

export const ForgePanelProjectPinStatusRequestSchema = type({
  moduleId: type('string').describe(
    'The moduleId of the Forge panel in the format `ari:cloud:ecosystem::extension/{app-id}/{environment-id}/static/{module-key}`',
  ),
  projectList: type(
    type(
      type('string').describe(
        'The IDs or keys of the projects to check the issue panel pin status for.',
      ),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 1000'))
    .describe('The IDs or keys of the projects to check the issue panel pin status for.'),
  '+': 'reject',
})

export type ForgePanelProjectPinStatusRequestSchema =
  typeof ForgePanelProjectPinStatusRequestSchema.infer

export const ForgePanelProjectPinStatusResponseSchema = type({
  'moduleId?': type('string').describe('The moduleId of the Forge panel that was requested.'),
  'statuses?': type(ForgePanelProjectPinStatusSchema)
    .array()
    .describe('The pin status of the issue panel, with one entry per requested project.'),
  '+': 'reject',
})

export type ForgePanelProjectPinStatusResponseSchema =
  typeof ForgePanelProjectPinStatusResponseSchema.infer

export const GroupLabelSchema = type({
  'text?': type('string').describe('The group label name.'),
  'title?': type('string').describe('The title of the group label.'),
  'type?': type("'ADMIN' | 'SINGLE' | 'MULTIPLE'").describe('The type of the group label.'),
  '+': 'reject',
}).describe('A group label.')

export type GroupLabelSchema = typeof GroupLabelSchema.infer

export const FoundGroupSchema = type({
  'avatarUrl?': type('string').describe('Avatar url for the group/team if present.'),
  'groupId?': type('string').describe(
    'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
  ),
  'html?': type('string').describe(
    'The group name with the matched query string highlighted with the HTML bold tag.',
  ),
  'labels?': type(GroupLabelSchema).array(),
  'managedBy?': type("'EXTERNAL' | 'ADMINS' | 'TEAM_MEMBERS' | 'OPEN'").describe(
    'Describes who/how the team is managed. The possible values are  \n\\* external - when team is synced from an external directory like SCIM or HRIS, and team members cannot be modified.  \n\\* admins - when a team is managed by an admin (team members can only be modified by admins).  \n\\* team-members - managed by existing team members, new members need to be invited to join.  \n\\* open - anyone can join or modify this team.',
  ),
  'name?': type('string').describe(
    'The name of the group. The name of a group is mutable, to reliably identify a group use ``groupId`.`',
  ),
  'usageType?': type("'USERBASE_GROUP' | 'TEAM_COLLABORATION' | 'ADMIN_OVERSIGHT'").describe(
    'Describes the type of group. The possible values are  \n\\* team-collaboration - A platform team managed in people directory.  \n\\* userbase-group - a group of users created in adminhub.  \n\\* admin-oversight - currently unused.',
  ),
  '+': 'reject',
}).describe('A group found in a search.')

export type FoundGroupSchema = typeof FoundGroupSchema.infer

export const FoundGroupsSchema = type({
  'groups?': type(FoundGroupSchema).array(),
  'header?': type('string').describe(
    'Header text indicating the number of groups in the response and the total number of groups found in the search.',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of groups found in the search.',
  ),
  '+': 'reject',
}).describe(
  'The list of groups found in a search, including header text (Showing X of Y matching groups) and total of matched groups.',
)

export type FoundGroupsSchema = typeof FoundGroupsSchema.infer

export const UserPickerUserSchema = type({
  'accountId?': type('string').describe(
    'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
  ),
  'accountType?': type("'atlassian' | 'app' | 'customer' | 'unknown'").describe(
    'The user account type. Can take the following values:\n\n *  `atlassian` regular Atlassian user account\n *  `app` system account used for Connect applications and OAuth to represent external systems\n *  `customer` Jira Service Desk account representing an external service desk',
  ),
  'avatarUrl?': type('string.url').describe('The avatar URL of the user.'),
  'displayName?': type('string').describe(
    'The display name of the user. Depending on the user’s privacy setting, this may be returned as null.',
  ),
  'html?': type('string').describe(
    'The display name, email address, and key of the user with the matched query string highlighted with the HTML bold tag.',
  ),
  'key?': type('string').describe(
    'This property is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'name?': type('string').describe(
    'This property is no longer available . See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  '+': 'reject',
}).describe('A user found in a search.')

export type UserPickerUserSchema = typeof UserPickerUserSchema.infer

export const FoundUsersSchema = type({
  'header?': type('string').describe(
    'Header text indicating the number of users in the response and the total number of users found in the search.',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of users found in the search.',
  ),
  'users?': type(UserPickerUserSchema).array(),
  '+': 'reject',
}).describe(
  'The list of users found in a search, including header text (Showing X of Y matching users) and total of matched users.',
)

export type FoundUsersSchema = typeof FoundUsersSchema.infer

export const FoundUsersAndGroupsSchema = type({
  'groups?': FoundGroupsSchema,
  'users?': FoundUsersSchema,
  '+': 'reject',
}).describe('List of users and groups found in a search.')

export type FoundUsersAndGroupsSchema = typeof FoundUsersAndGroupsSchema.infer

export const FunctionReferenceDataSchema = type({
  'displayName?': type('string').describe('The display name of the function.'),
  'isList?': type("'true' | 'false'").describe(
    'Whether the function can take a list of arguments.',
  ),
  'supportsListAndSingleValueOperators?': type("'true' | 'false'").describe(
    'Whether the function supports both single and list value operators.',
  ),
  'types?': type('string[]').describe('The data types returned by the function.'),
  'value?': type('string').describe('The function identifier.'),
  '+': 'reject',
}).describe('Details of functions that can be used in advanced searches.')

export type FunctionReferenceDataSchema = typeof FunctionReferenceDataSchema.infer

export const GetAtlassianTeamResponseSchema = type({
  'capacity?': type('number').describe('The capacity for the Atlassian team.'),
  id: type('string').describe('The Atlassian team ID.'),
  'issueSourceId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the issue source for the Atlassian team.'),
  planningStyle: type("'Scrum' | 'Kanban'").describe(
    'The planning style for the Atlassian team. This is "Scrum" or "Kanban".',
  ),
  'sprintLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The sprint length for the Atlassian team.'),
  '+': 'reject',
})

export type GetAtlassianTeamResponseSchema = typeof GetAtlassianTeamResponseSchema.infer

export const GetCrossProjectReleaseResponseSchema = type({
  'name?': type('string').describe('The cross-project release name.'),
  'releaseIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The IDs of the releases included in the cross-project release.'),
  '+': 'reject',
})

export type GetCrossProjectReleaseResponseSchema = typeof GetCrossProjectReleaseResponseSchema.infer

export const GetCustomFieldResponseSchema = type({
  customFieldId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The custom field ID.'),
  'filter?': type('boolean').describe(
    'Allows filtering issues based on their values for the custom field.',
  ),
  '+': 'reject',
})

export type GetCustomFieldResponseSchema = typeof GetCustomFieldResponseSchema.infer

export const GetDateFieldResponseSchema = type({
  'dateCustomFieldId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A date custom field ID. This is returned if the type is "DateCustomField".'),
  type: type("'DueDate' | 'TargetStartDate' | 'TargetEndDate' | 'DateCustomField'").describe(
    'The date field type. This is "DueDate", "TargetStartDate", "TargetEndDate" or "DateCustomField".',
  ),
  '+': 'reject',
})

export type GetDateFieldResponseSchema = typeof GetDateFieldResponseSchema.infer

export const GetExclusionRulesResponseSchema = type({
  'issueIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The IDs of the issues excluded from the plan.'),
  'issueTypeIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The IDs of the issue types excluded from the plan.'),
  numberOfDaysToShowCompletedIssues: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Issues completed this number of days ago are excluded from the plan.'),
  'releaseIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The IDs of the releases excluded from the plan.'),
  'workStatusCategoryIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The IDs of the work status categories excluded from the plan.'),
  'workStatusIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The IDs of the work statuses excluded from the plan.'),
  '+': 'reject',
})

export type GetExclusionRulesResponseSchema = typeof GetExclusionRulesResponseSchema.infer

export const WorkTypeParametersSchema = type({
  'description?': 'string',
  isRequired: 'boolean',
  'rendererType?': 'string',
  workTypeId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type WorkTypeParametersSchema = typeof WorkTypeParametersSchema.infer

export const GetFieldAssociationParametersResponseSchema = type({
  fieldId: 'string',
  'parameters?': FieldAssociationParametersSchema,
  'workTypeParameters?': type(WorkTypeParametersSchema).array(),
  '+': 'reject',
}).describe('Response object for getting field association parameters.')

export type GetFieldAssociationParametersResponseSchema =
  typeof GetFieldAssociationParametersResponseSchema.infer

export const GetFieldAssociationSchemeByIdResponseSchema = type({
  'description?': 'string',
  'fieldsCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': 'string',
  'isDefault?': 'boolean',
  'links?': FieldAssociationSchemeLinksSchema,
  'name?': 'string',
  '+': 'reject',
}).describe('Response object for getting a field association scheme by ID.')

export type GetFieldAssociationSchemeByIdResponseSchema =
  typeof GetFieldAssociationSchemeByIdResponseSchema.infer

export const GetFieldAssociationSchemeResponseSchema = type({
  'description?': 'string',
  'fieldsCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'isDefault?': 'boolean',
  'links?': FieldAssociationSchemeLinksBeanSchema,
  'matchedFilters?': FieldAssociationSchemeMatchedFiltersSchema,
  'name?': 'string',
  '+': 'reject',
}).describe('Response object for getting a field association scheme.')

export type GetFieldAssociationSchemeResponseSchema =
  typeof GetFieldAssociationSchemeResponseSchema.infer

export const GetIssueSourceResponseSchema = type({
  type: type("'Board' | 'Project' | 'Filter' | 'Custom'").describe(
    'The issue source type. This is "Board", "Project" or "Filter".',
  ),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The issue source value. This is a board ID if the type is "Board", a project ID if the type is "Project" or a filter ID if the type is "Filter".',
    ),
  '+': 'reject',
})

export type GetIssueSourceResponseSchema = typeof GetIssueSourceResponseSchema.infer

export const GetPermissionHolderResponseSchema = type({
  type: type("'Group' | 'AccountId'").describe(
    'The permission holder type. This is "Group" or "AccountId".',
  ),
  value: type('string').describe(
    'The permission holder value. This is a group name if the type is "Group" or an account ID if the type is "AccountId".',
  ),
  '+': 'reject',
})

export type GetPermissionHolderResponseSchema = typeof GetPermissionHolderResponseSchema.infer

export const GetPermissionResponseSchema = type({
  holder: GetPermissionHolderResponseSchema.describe('The permission holder.'),
  type: type("'View' | 'Edit'").describe('The permission type. This is "View" or "Edit".'),
  '+': 'reject',
})

export type GetPermissionResponseSchema = typeof GetPermissionResponseSchema.infer

export const GetPlanOnlyTeamResponseSchema = type({
  'capacity?': type('number').describe('The capacity for the plan-only team.'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The plan-only team ID.'),
  'issueSourceId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the issue source for the plan-only team.'),
  'memberAccountIds?': type('string[]').describe('The account IDs of the plan-only team members.'),
  name: type('string').describe('The plan-only team name.'),
  planningStyle: type("'Scrum' | 'Kanban'").describe(
    'The planning style for the plan-only team. This is "Scrum" or "Kanban".',
  ),
  'sprintLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The sprint length for the plan-only team.'),
  '+': 'reject',
})

export type GetPlanOnlyTeamResponseSchema = typeof GetPlanOnlyTeamResponseSchema.infer

export const GetSchedulingResponseSchema = type({
  dependencies: type("'Sequential' | 'Concurrent'").describe(
    'The dependencies for the plan. This is "Sequential" or "Concurrent".',
  ),
  endDate: GetDateFieldResponseSchema.describe('The end date field for the plan.'),
  estimation: type("'StoryPoints' | 'Days' | 'Hours'").describe(
    'The estimation unit for the plan. This is "StoryPoints", "Days" or "Hours".',
  ),
  inferredDates: type("'None' | 'SprintDates' | 'ReleaseDates' | 'AnySprintDates'").describe(
    'The inferred dates for the plan. This is "None", "SprintDates" or "ReleaseDates".',
  ),
  startDate: GetDateFieldResponseSchema.describe('The start date field for the plan.'),
  '+': 'reject',
})

export type GetSchedulingResponseSchema = typeof GetSchedulingResponseSchema.infer

export const GetPlanResponseSchema = type({
  'crossProjectReleases?': type(GetCrossProjectReleaseResponseSchema)
    .array()
    .describe('The cross-project releases included in the plan.'),
  'customFields?': type(GetCustomFieldResponseSchema)
    .array()
    .describe('The custom fields for the plan.'),
  'exclusionRules?': GetExclusionRulesResponseSchema.describe('The exclusion rules for the plan.'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The plan ID.'),
  'issueSources?': type(GetIssueSourceResponseSchema)
    .array()
    .describe('The issue sources included in the plan.'),
  'lastSaved?': type('string').describe('The date when the plan was last saved in UTC.'),
  'leadAccountId?': type('string').describe('The account ID of the plan lead.'),
  'name?': type('string').describe('The plan name.'),
  'permissions?': type(GetPermissionResponseSchema)
    .array()
    .describe('The permissions for the plan.'),
  scheduling: GetSchedulingResponseSchema.describe('The scheduling settings for the plan.'),
  status: type("'Active' | 'Trashed' | 'Archived'").describe(
    'The plan status. This is "Active", "Trashed" or "Archived".',
  ),
  '+': 'reject',
})

export type GetPlanResponseSchema = typeof GetPlanResponseSchema.infer

export const GetPlanResponseForPageSchema = type({
  id: type('string').describe('The plan ID.'),
  'issueSources?': type(GetIssueSourceResponseSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The issue sources included in the plan.'),
  name: type('string').describe('The plan name.'),
  scenarioId: type('string').describe('Default scenario ID.'),
  status: type("'Active' | 'Trashed' | 'Archived'").describe(
    'The plan status. This is "Active", "Trashed" or "Archived".',
  ),
  '+': 'reject',
})

export type GetPlanResponseForPageSchema = typeof GetPlanResponseForPageSchema.infer

export const GetProjectsWithFieldSchemesResponseSchema = type({
  'projectId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'schemeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
}).describe('Response item returned from get projects with field schemes.')

export type GetProjectsWithFieldSchemesResponseSchema =
  typeof GetProjectsWithFieldSchemesResponseSchema.infer

export const GetTeamResponseForPageSchema = type({
  id: type('string').describe('The team ID.'),
  'name?': type('string').describe('The team name. This is returned if the type is "PlanOnly".'),
  type: type("'PlanOnly' | 'Atlassian'").describe(
    'The team type. This is "PlanOnly" or "Atlassian".',
  ),
  '+': 'reject',
})

export type GetTeamResponseForPageSchema = typeof GetTeamResponseForPageSchema.infer

export const GlobalScopeBeanSchema = type({
  'attributes?': type("'notSelectable' | 'defaultValue'")
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      "Defines the behavior of the option in the global context.If notSelectable is set, the option cannot be set as the field's value. This is useful for archiving an option that has previously been selected but shouldn't be used anymore.If defaultValue is set, the option is selected by default.",
    ),
  '+': 'reject',
})

export type GlobalScopeBeanSchema = typeof GlobalScopeBeanSchema.infer

export const PagedListUserDetailsApplicationUserSchema = type({
  'end-index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the last item returned on the page.',
  ),
  'items?': type(UserDetailsSchema).array().describe('The list of items.'),
  'max-results?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of results that could be on the page.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items on the page.',
  ),
  'start-index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first item returned on the page.',
  ),
  '+': 'reject',
}).describe(
  'A paged list. To access additional details append `[start-index:end-index]` to the expand request. For example, `?expand=sharedUsers[10:40]` returns a list starting at item 10 and finishing at item 40.',
)

export type PagedListUserDetailsApplicationUserSchema =
  typeof PagedListUserDetailsApplicationUserSchema.infer

export const GroupSchema = type({
  'expand?': type('string').describe(
    'Expand options that include additional group details in the response.',
  ),
  'groupId?': type('string | null').describe(
    'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
  ),
  'name?': type('string').describe('The name of group.'),
  'self?': type('string.url').describe('The URL for these group details.'),
  'users?': PagedListUserDetailsApplicationUserSchema.describe(
    'A paginated list of the users that are members of the group. A maximum of 50 users is returned in the list, to access additional users append `[start-index:end-index]` to the expand request. For example, to access the next 50 users, use`?expand=users[51:100]`.',
  ),
  '+': 'reject',
})

export type GroupSchema = typeof GroupSchema.infer

export const GroupDetailsSchema = type({
  'groupId?': type('string | null').describe(
    'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
  ),
  'name?': type('string').describe('The name of the group.'),
  '+': 'reject',
}).describe('Details about a group.')

export type GroupDetailsSchema = typeof GroupDetailsSchema.infer

export const HealthCheckResultSchema = type({
  'description?': type('string').describe('The description of the Jira health check item.'),
  'name?': type('string').describe('The name of the Jira health check item.'),
  'passed?': type('boolean').describe('Whether the Jira health check item passed or failed.'),
  '+': 'reject',
}).describe('Jira instance health check results. Deprecated and no longer returned.')

export type HealthCheckResultSchema = typeof HealthCheckResultSchema.infer

export const IconSchema = type({
  'link?': type('string').describe(
    'The URL of the tooltip, used only for a status icon. If not set, the status icon in Jira is not clickable.',
  ),
  'title?': type('string').describe(
    'The title of the icon. This is used as follows:\n\n *  For a status icon it is used as a tooltip on the icon. If not set, the status icon doesn\'t display a tooltip in Jira.\n *  For the remote object icon it is used in conjunction with the application name to display a tooltip for the link\'s icon. The tooltip takes the format "\\[application name\\] icon title". Blank itemsare excluded from the tooltip title. If both items are blank, the icon tooltop displays as "Web Link".',
  ),
  'url16x16?': type('string').describe('The URL of an icon that displays at 16x16 pixel in Jira.'),
  '+': 'delete',
}).describe(
  'An icon. If no icon is defined:\n\n *  for a status icon, no status icon displays in Jira.\n *  for the remote object icon, the default link icon displays in Jira.',
)

export type IconSchema = typeof IconSchema.infer

export const IconBeanSchema = type({
  'link?': type('string').describe('The URL of the tooltip, used only for a status icon.'),
  'title?': type('string').describe('The title of the icon, for use as a tooltip on the icon.'),
  'url16x16?': type('string').describe('The URL of a 16x16 pixel icon.'),
  '+': 'reject',
}).describe('An icon.')

export type IconBeanSchema = typeof IconBeanSchema.infer

export const IdBeanSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the permission scheme to associate with the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to get a list of permission scheme IDs.',
    ),
  '+': 'reject',
})

export type IdBeanSchema = typeof IdBeanSchema.infer

export const IdOrKeyBeanSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the referenced item.'),
  'key?': type('string').describe('The key of the referenced item.'),
  '+': 'reject',
})

export type IdOrKeyBeanSchema = typeof IdOrKeyBeanSchema.infer

export const InputStreamSourceSchema = type({ 'inputStream?': type({}), '+': 'reject' })

export type InputStreamSourceSchema = typeof InputStreamSourceSchema.infer

export const IssueArchivalSyncRequestSchema = type({
  'issueIdsOrKeys?': 'string[]',
  '+': 'reject',
}).describe('List of Issue Ids Or Keys that are to be archived or unarchived')

export type IssueArchivalSyncRequestSchema = typeof IssueArchivalSyncRequestSchema.infer

export const IssueArchivalSyncResponseSchema = type({
  'errors?': ErrorsSchema,
  'numberOfIssuesUpdated?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
}).describe(
  'Number of archived/unarchived issues and list of errors that occurred during the action, if any.',
)

export type IssueArchivalSyncResponseSchema = typeof IssueArchivalSyncResponseSchema.infer

export const IssueBulkDeletePayloadSchema = type({
  selectedIssueIdsOrKeys: type('string[]').describe(
    'List of issue IDs or keys which are to be bulk deleted. These IDs or keys can be from different projects and issue types.',
  ),
  'sendBulkNotification?': type('boolean | null').describe(
    'A boolean value that indicates whether to send a bulk change notification when the issues are being deleted.\n\nIf `true`, dispatches a bulk notification email to users about the updates.',
  ),
  '+': 'reject',
}).describe('Issue Bulk Delete Payload')

export type IssueBulkDeletePayloadSchema = typeof IssueBulkDeletePayloadSchema.infer

export const JiraSelectedOptionFieldSchema = type({
  'optionId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type JiraSelectedOptionFieldSchema = typeof JiraSelectedOptionFieldSchema.infer

export const JiraCascadingSelectFieldSchema = type({
  'childOptionValue?': JiraSelectedOptionFieldSchema,
  fieldId: 'string',
  parentOptionValue: JiraSelectedOptionFieldSchema,
  '+': 'reject',
})

export type JiraCascadingSelectFieldSchema = typeof JiraCascadingSelectFieldSchema.infer

export const JiraNumberFieldSchema = type({ fieldId: 'string', 'value?': 'number', '+': 'reject' })

export type JiraNumberFieldSchema = typeof JiraNumberFieldSchema.infer

export const JiraColorInputSchema = type({ name: 'string', '+': 'reject' })

export type JiraColorInputSchema = typeof JiraColorInputSchema.infer

export const JiraColorFieldSchema = type({
  color: JiraColorInputSchema,
  fieldId: 'string',
  '+': 'reject',
})

export type JiraColorFieldSchema = typeof JiraColorFieldSchema.infer

export const JiraDateInputSchema = type({ formattedDate: 'string', '+': 'reject' })

export type JiraDateInputSchema = typeof JiraDateInputSchema.infer

export const JiraDateFieldSchema = type({
  'date?': JiraDateInputSchema,
  fieldId: 'string',
  '+': 'reject',
})

export type JiraDateFieldSchema = typeof JiraDateFieldSchema.infer

export const JiraDateTimeInputSchema = type({ formattedDateTime: 'string', '+': 'reject' })

export type JiraDateTimeInputSchema = typeof JiraDateTimeInputSchema.infer

export const JiraDateTimeFieldSchema = type({
  dateTime: JiraDateTimeInputSchema,
  fieldId: 'string',
  '+': 'reject',
})

export type JiraDateTimeFieldSchema = typeof JiraDateTimeFieldSchema.infer

export const JiraIssueTypeFieldSchema = type({ issueTypeId: 'string', '+': 'reject' })

export type JiraIssueTypeFieldSchema = typeof JiraIssueTypeFieldSchema.infer

export const JiraLabelPropertiesInputJackson1Schema = type({
  'color?': type.enumerated(
    'GREY_LIGHTEST',
    'GREY_LIGHTER',
    'GREY',
    'GREY_DARKER',
    'GREY_DARKEST',
    'PURPLE_LIGHTEST',
    'PURPLE_LIGHTER',
    'PURPLE',
    'PURPLE_DARKER',
    'PURPLE_DARKEST',
    'BLUE_LIGHTEST',
    'BLUE_LIGHTER',
    'BLUE',
    'BLUE_DARKER',
    'BLUE_DARKEST',
    'TEAL_LIGHTEST',
    'TEAL_LIGHTER',
    'TEAL',
    'TEAL_DARKER',
    'TEAL_DARKEST',
    'GREEN_LIGHTEST',
    'GREEN_LIGHTER',
    'GREEN',
    'GREEN_DARKER',
    'GREEN_DARKEST',
    'LIME_LIGHTEST',
    'LIME_LIGHTER',
    'LIME',
    'LIME_DARKER',
    'LIME_DARKEST',
    'YELLOW_LIGHTEST',
    'YELLOW_LIGHTER',
    'YELLOW',
    'YELLOW_DARKER',
    'YELLOW_DARKEST',
    'ORANGE_LIGHTEST',
    'ORANGE_LIGHTER',
    'ORANGE',
    'ORANGE_DARKER',
    'ORANGE_DARKEST',
    'RED_LIGHTEST',
    'RED_LIGHTER',
    'RED',
    'RED_DARKER',
    'RED_DARKEST',
    'MAGENTA_LIGHTEST',
    'MAGENTA_LIGHTER',
    'MAGENTA',
    'MAGENTA_DARKER',
    'MAGENTA_DARKEST',
  ),
  'name?': 'string',
  '+': 'reject',
})

export type JiraLabelPropertiesInputJackson1Schema =
  typeof JiraLabelPropertiesInputJackson1Schema.infer

export const JiraLabelsInputSchema = type({ name: 'string', '+': 'reject' })

export type JiraLabelsInputSchema = typeof JiraLabelsInputSchema.infer

export const JiraLabelsFieldSchema = type({
  bulkEditMultiSelectFieldOption: "'ADD' | 'REMOVE' | 'REPLACE' | 'REMOVE_ALL'",
  fieldId: 'string',
  'labelProperties?': type(JiraLabelPropertiesInputJackson1Schema).array(),
  labels: type(JiraLabelsInputSchema).array(),
  '+': 'reject',
})

export type JiraLabelsFieldSchema = typeof JiraLabelsFieldSchema.infer

export const JiraGroupInputSchema = type({ groupName: 'string', '+': 'reject' })

export type JiraGroupInputSchema = typeof JiraGroupInputSchema.infer

export const JiraMultipleGroupPickerFieldSchema = type({
  fieldId: 'string',
  groups: type(JiraGroupInputSchema).array(),
  '+': 'reject',
})

export type JiraMultipleGroupPickerFieldSchema = typeof JiraMultipleGroupPickerFieldSchema.infer

export const JiraUserFieldSchema = type({ accountId: 'string', '+': 'reject' })

export type JiraUserFieldSchema = typeof JiraUserFieldSchema.infer

export const JiraMultipleSelectUserPickerFieldSchema = type({
  fieldId: 'string',
  'users?': type(JiraUserFieldSchema).array(),
  '+': 'reject',
})

export type JiraMultipleSelectUserPickerFieldSchema =
  typeof JiraMultipleSelectUserPickerFieldSchema.infer

export const JiraMultipleSelectFieldSchema = type({
  fieldId: 'string',
  options: type(JiraSelectedOptionFieldSchema).array(),
  '+': 'reject',
})

export type JiraMultipleSelectFieldSchema = typeof JiraMultipleSelectFieldSchema.infer

export const JiraVersionFieldSchema = type({ 'versionId?': 'string', '+': 'reject' })

export type JiraVersionFieldSchema = typeof JiraVersionFieldSchema.infer

export const JiraMultipleVersionPickerFieldSchema = type({
  bulkEditMultiSelectFieldOption: "'ADD' | 'REMOVE' | 'REPLACE' | 'REMOVE_ALL'",
  fieldId: 'string',
  versions: type(JiraVersionFieldSchema).array(),
  '+': 'reject',
})

export type JiraMultipleVersionPickerFieldSchema = typeof JiraMultipleVersionPickerFieldSchema.infer

export const JiraComponentFieldSchema = type({
  componentId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type JiraComponentFieldSchema = typeof JiraComponentFieldSchema.infer

export const JiraMultiSelectComponentFieldSchema = type({
  bulkEditMultiSelectFieldOption: "'ADD' | 'REMOVE' | 'REPLACE' | 'REMOVE_ALL'",
  components: type(JiraComponentFieldSchema).array(),
  fieldId: 'string',
  '+': 'reject',
})

export type JiraMultiSelectComponentFieldSchema = typeof JiraMultiSelectComponentFieldSchema.infer

export const JiraDurationFieldSchema = type({ originalEstimateField: 'string', '+': 'reject' })

export type JiraDurationFieldSchema = typeof JiraDurationFieldSchema.infer

export const JiraPriorityFieldSchema = type({ priorityId: 'string', '+': 'reject' })

export type JiraPriorityFieldSchema = typeof JiraPriorityFieldSchema.infer

export const JiraRichTextInputSchema = type({
  'adfValue?': type({ '[string]': 'unknown' }),
  '+': 'reject',
})

export type JiraRichTextInputSchema = typeof JiraRichTextInputSchema.infer

export const JiraRichTextFieldSchema = type({
  fieldId: 'string',
  richText: JiraRichTextInputSchema,
  '+': 'reject',
})

export type JiraRichTextFieldSchema = typeof JiraRichTextFieldSchema.infer

export const JiraSingleGroupPickerFieldSchema = type({
  fieldId: 'string',
  group: JiraGroupInputSchema,
  '+': 'reject',
})

export type JiraSingleGroupPickerFieldSchema = typeof JiraSingleGroupPickerFieldSchema.infer

export const JiraSingleLineTextFieldSchema = type({
  fieldId: 'string',
  text: 'string',
  '+': 'reject',
})

export type JiraSingleLineTextFieldSchema = typeof JiraSingleLineTextFieldSchema.infer

export const JiraSingleSelectUserPickerFieldSchema = type({
  fieldId: 'string',
  'user?': JiraUserFieldSchema,
  '+': 'reject',
})

export type JiraSingleSelectUserPickerFieldSchema =
  typeof JiraSingleSelectUserPickerFieldSchema.infer

export const JiraSingleSelectFieldSchema = type({
  fieldId: 'string',
  option: JiraSelectedOptionFieldSchema,
  '+': 'reject',
}).describe(
  'Add or clear a single select field:\n\n *  To add, specify the option with an `optionId`.\n *  To clear, pass an option with `optionId` as `-1`.',
)

export type JiraSingleSelectFieldSchema = typeof JiraSingleSelectFieldSchema.infer

export const JiraSingleVersionPickerFieldSchema = type({
  fieldId: 'string',
  version: JiraVersionFieldSchema,
  '+': 'reject',
})

export type JiraSingleVersionPickerFieldSchema = typeof JiraSingleVersionPickerFieldSchema.infer

export const JiraStatusInputSchema = type({ statusId: 'string', '+': 'reject' })

export type JiraStatusInputSchema = typeof JiraStatusInputSchema.infer

export const JiraTimeTrackingFieldSchema = type({ timeRemaining: 'string', '+': 'reject' })

export type JiraTimeTrackingFieldSchema = typeof JiraTimeTrackingFieldSchema.infer

export const JiraUrlFieldSchema = type({ fieldId: 'string', url: 'string', '+': 'reject' })

export type JiraUrlFieldSchema = typeof JiraUrlFieldSchema.infer

export const JiraIssueFieldsSchema = type({
  'cascadingSelectFields?': type(JiraCascadingSelectFieldSchema)
    .array()
    .describe(
      "Add or clear a cascading select field:\n\n *  To add, specify `optionId` for both parent and child.\n *  To clear the child, set its `optionId` to null.\n *  To clear both, set the parent's `optionId` to null.",
    ),
  'clearableNumberFields?': type(JiraNumberFieldSchema)
    .array()
    .describe(
      'Add or clear a number field:\n\n *  To add, specify a numeric `value`.\n *  To clear, set `value` to `null`.',
    ),
  'colorFields?': type(JiraColorFieldSchema)
    .array()
    .describe(
      'Add or clear a color field:\n\n *  To add, specify the color `name`. Available colors are: `purple`, `blue`, `green`, `teal`, `yellow`, `orange`, `grey`, `dark purple`, `dark blue`, `dark green`, `dark teal`, `dark yellow`, `dark orange`, `dark grey`.\n *  To clear, set the color `name` to an empty string.',
    ),
  'datePickerFields?': type(JiraDateFieldSchema)
    .array()
    .describe(
      'Add or clear a date picker field:\n\n *  To add, specify the date in `d/mmm/yy` format or ISO format `dd-mm-yyyy`.\n *  To clear, set `formattedDate` to an empty string.',
    ),
  'dateTimePickerFields?': type(JiraDateTimeFieldSchema)
    .array()
    .describe(
      'Add or clear the planned start date and time:\n\n *  To add, specify the date and time in ISO format for `formattedDateTime`.\n *  To clear, provide an empty string for `formattedDateTime`.',
    ),
  'issueType?': JiraIssueTypeFieldSchema.describe(
    'Set the issue type field by providing an `issueTypeId`.',
  ),
  'labelsFields?': type(JiraLabelsFieldSchema)
    .array()
    .describe(
      'Edit a labels field:\n\n *  Options include `ADD`, `REPLACE`, `REMOVE`, or `REMOVE_ALL` for bulk edits.\n *  To clear labels, use the `REMOVE_ALL` option with an empty `labels` array.',
    ),
  'multipleGroupPickerFields?': type(JiraMultipleGroupPickerFieldSchema)
    .array()
    .describe(
      'Add or clear a multi-group picker field:\n\n *  To add groups, provide an array of groups with `groupName`s.\n *  To clear all groups, use an empty `groups` array.',
    ),
  'multipleSelectClearableUserPickerFields?': type(JiraMultipleSelectUserPickerFieldSchema)
    .array()
    .describe(
      'Assign or unassign multiple users to/from a field:\n\n *  To assign, provide an array of user `accountId`s.\n *  To clear, set `users` to `null`.',
    ),
  'multipleSelectFields?': type(JiraMultipleSelectFieldSchema)
    .array()
    .describe(
      'Add or clear a multi-select field:\n\n *  To add, provide an array of options with `optionId`s.\n *  To clear, use an empty `options` array.',
    ),
  'multipleVersionPickerFields?': type(JiraMultipleVersionPickerFieldSchema)
    .array()
    .describe(
      'Edit a multi-version picker field like Fix Versions/Affects Versions:\n\n *  Options include `ADD`, `REPLACE`, `REMOVE`, or `REMOVE_ALL` for bulk edits.\n *  To clear the field, use the `REMOVE_ALL` option with an empty `versions` array.',
    ),
  'multiselectComponents?': JiraMultiSelectComponentFieldSchema.describe(
    'Edit a multi select components field:\n\n *  Options include `ADD`, `REPLACE`, `REMOVE`, or `REMOVE_ALL` for bulk edits.\n *  To clear, use the `REMOVE_ALL` option with an empty `components` array.',
  ),
  'originalEstimateField?': JiraDurationFieldSchema.describe('Edit the original estimate field.'),
  'priority?': JiraPriorityFieldSchema.describe(
    'Set the priority of an issue by specifying a `priorityId`.',
  ),
  'richTextFields?': type(JiraRichTextFieldSchema)
    .array()
    .describe(
      'Add or clear a rich text field:\n\n *  To add, provide `adfValue`. Note that rich text fields only support ADF values.\n *  To clear, use an empty `richText` object.\n\nFor ADF format details, refer to: [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure).',
    ),
  'singleGroupPickerFields?': type(JiraSingleGroupPickerFieldSchema)
    .array()
    .describe(
      'Add or clear a single group picker field:\n\n *  To add, specify the group with `groupName`.\n *  To clear, set `groupName` to an empty string.',
    ),
  'singleLineTextFields?': type(JiraSingleLineTextFieldSchema)
    .array()
    .describe(
      'Add or clear a single line text field:\n\n *  To add, provide the `text` value.\n *  To clear, set `text` to an empty string.',
    ),
  'singleSelectClearableUserPickerFields?': type(JiraSingleSelectUserPickerFieldSchema)
    .array()
    .describe(
      "Edit assignment for single select user picker fields like Assignee/Reporter:\n\n *  To assign an issue, specify the user's `accountId`.\n *  To unassign an issue, set `user` to `null`.\n *  For automatic assignment, set `accountId` to `-1`.",
    ),
  'singleSelectFields?': type(JiraSingleSelectFieldSchema)
    .array()
    .describe(
      'Add or clear a single select field:\n\n *  To add, specify the option with an `optionId`.\n *  To clear, pass an option with `optionId` as `-1`.',
    ),
  'singleVersionPickerFields?': type(JiraSingleVersionPickerFieldSchema)
    .array()
    .describe(
      'Add or clear a single version picker field:\n\n *  To add, specify the version with a `versionId`.\n *  To clear, set `versionId` to `-1`.',
    ),
  'status?': JiraStatusInputSchema,
  'timeTrackingField?': JiraTimeTrackingFieldSchema.describe('Edit the time tracking field.'),
  'urlFields?': type(JiraUrlFieldSchema)
    .array()
    .describe(
      'Add or clear a URL field:\n\n *  To add, provide the `url` with the desired URL value.\n *  To clear, set `url` to an empty string.',
    ),
  '+': 'reject',
})

export type JiraIssueFieldsSchema = typeof JiraIssueFieldsSchema.infer

export const IssueBulkEditPayloadSchema = type({
  editedFieldsInput: JiraIssueFieldsSchema.describe(
    'An object that defines the values to be updated in specified fields of an issue. The structure and content of this parameter vary depending on the type of field being edited. Although the order is not significant, ensure that field IDs align with those in selectedActions.',
  ),
  selectedActions: type('string[]').describe(
    'List of all the field IDs that are to be bulk edited. Each field ID in this list corresponds to a specific attribute of an issue that is set to be modified in the bulk edit operation. The relevant field ID can be obtained by calling the Bulk Edit Get Fields REST API (documentation available on this page itself).',
  ),
  selectedIssueIdsOrKeys: type('string[]').describe(
    'List of issue IDs or keys which are to be bulk edited. These IDs or keys can be from different projects and issue types.',
  ),
  'sendBulkNotification?': type('boolean | null').describe(
    'A boolean value that indicates whether to send a bulk change notification when the issues are being edited.\n\nIf `true`, dispatches a bulk notification email to users about the updates.',
  ),
  '+': 'reject',
}).describe('Issue Bulk Edit Payload')

export type IssueBulkEditPayloadSchema = typeof IssueBulkEditPayloadSchema.infer

export const TargetClassificationSchema = type(
  type({
    classifications: type({ '[string]': 'string[]' }).describe(
      'An object with the key as the ID of the target classification and value with the list of the IDs of the current source classifications.',
    ),
    'issueType?': type('string').describe(
      'ID of the source issueType to which issues present in `issueIdOrKeys` belongs.',
    ),
    'projectKeyOrId?': type('string').describe(
      'ID or key of the source project to which issues present in `issueIdOrKeys` belongs.',
    ),
    '+': 'reject',
  }),
)
  .or('null')
  .describe(
    'Classification mapping for classifications in source issues to respective target classification.',
  )

export type TargetClassificationSchema = typeof TargetClassificationSchema.infer

export const MandatoryFieldValueSchema = type({
  'retain?': type('boolean | null').describe(
    'If `true`, will try to retain original non-null issue field values on move.',
  ),
  'type?': type("'adf' | 'raw' | null").describe(
    'Will treat as `MandatoryFieldValue` if type is `raw` or `empty`',
  ),
  value: type(
    type('string').describe(
      'Value for each field. Provide a <code>list of strings</code> for non-ADF fields.',
    ),
  )
    .array()
    .describe('Value for each field. Provide a `list of strings` for non-ADF fields.'),
}).describe('List of string of inputs')

export type MandatoryFieldValueSchema = typeof MandatoryFieldValueSchema.infer

export const MandatoryFieldValueForADFSchema = type({
  'retain?': type('boolean | null').describe(
    'If `true`, will try to retain original non-null issue field values on move.',
  ),
  type: type("'adf' | 'raw'").describe(
    'Will treat as `MandatoryFieldValueForADF` if type is `adf`',
  ),
  value: type({}).describe(
    'Value for each field. Accepts Atlassian Document Format (ADF) for rich text fields like `description`, `environments`. For ADF format details, refer to: [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure)',
  ),
}).describe('An object notation input')

export type MandatoryFieldValueForADFSchema = typeof MandatoryFieldValueForADFSchema.infer

export const Fields2Schema = type(MandatoryFieldValueSchema)
  .or(MandatoryFieldValueForADFSchema)
  .describe('Can contain multiple field values of following types depending on `type` key')

export type Fields2Schema = typeof Fields2Schema.infer

export const TargetMandatoryFieldsSchema = type(
  type({
    fields: type({ '[string]': Fields2Schema }).describe('Contains the value of mandatory fields'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('Field mapping for mandatory fields in target')

export type TargetMandatoryFieldsSchema = typeof TargetMandatoryFieldsSchema.infer

export const TargetStatusSchema = type(
  type({
    statuses: type({ '[string]': 'string[]' }).describe(
      'An object with the key as the ID of the target status and value with the list of the IDs of the current source statuses.',
    ),
    '+': 'reject',
  }),
)
  .or('null')
  .describe(
    'Status mapping for statuses in source workflow to respective target status in target workflow.',
  )

export type TargetStatusSchema = typeof TargetStatusSchema.infer

export const TargetToSourcesMappingSchema = type({
  inferClassificationDefaults: type('boolean').describe(
    "If `true`, when issues are moved into this target group, they will adopt the target project's default classification, if they don't have a classification already. If they do have a classification, it will be kept the same even after the move. Leave `targetClassification` empty when using this.\n\nIf `false`, you must provide a `targetClassification` mapping for each classification associated with the selected issues.\n\n[Benefit from data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/)",
  ),
  inferFieldDefaults: type('boolean').describe(
    "If `true`, values from the source issues will be retained for the mandatory fields in the field configuration of the destination project. The `targetMandatoryFields` property shouldn't be defined.\n\nIf `false`, the user is required to set values for mandatory fields present in the field configuration of the destination project. Provide input by defining the `targetMandatoryFields` property",
  ),
  inferStatusDefaults: type('boolean').describe(
    'If `true`, the statuses of issues being moved in this target group that are not present in the target workflow will be changed to the default status of the target workflow (see below). Leave `targetStatus` empty when using this.\n\nIf `false`, you must provide a `targetStatus` for each status not present in the target workflow.\n\nThe default status in a workflow is referred to as the "initial status". Each workflow has its own unique initial status. When an issue is created, it is automatically assigned to this initial status. Read more about configuring initial statuses: [Configure the initial status | Atlassian Support.](https://support.atlassian.com/jira-cloud-administration/docs/configure-the-initial-status/)',
  ),
  inferSubtaskTypeDefault: type('boolean').describe(
    'When an issue is moved, its subtasks (if there are any) need to be moved with it. `inferSubtaskTypeDefault` helps with moving the subtasks by picking a random subtask type in the target project.\n\nIf `true`, subtasks will automatically move to the same project as their parent.\n\nWhen they move:\n\n *  Their `issueType` will be set to the default for subtasks in the target project.\n *  Values for mandatory fields will be retained from the source issues\n *  Specifying separate mapping for implicit subtasks won’t be allowed.\n\nIf `false`, you must manually move the subtasks. They will retain the parent which they had in the current project after being moved.',
  ),
  'issueIdsOrKeys?': type('string[]').describe('List of issue IDs or keys to be moved.'),
  'targetClassification?': type(type(TargetClassificationSchema).array())
    .or('null')
    .describe(
      'List of the objects containing classifications in the source issues and their new values which need to be set during the bulk move operation.\n\nIt is mandatory to provide source classification to target classification mapping when the source classification is invalid for the target project and issue type.\n\n *  **You should only define this property when `inferClassificationDefaults` is `false`.**\n *  **In order to provide mapping for issues which don\'t have a classification, use `"-1"`.**',
    ),
  'targetMandatoryFields?': type(type(TargetMandatoryFieldsSchema).array())
    .or('null')
    .describe(
      'List of objects containing mandatory fields in the target field configuration and new values that need to be set during the bulk move operation.\n\nThe new values will only be applied if the field is mandatory in the target project and at least one issue from the source has that field empty, or if the field context is different in the target project (e.g. project-scoped version fields).\n\n**You should only define this property when `inferFieldDefaults` is `false`.**',
    ),
  'targetStatus?': type(type(TargetStatusSchema).array())
    .or('null')
    .describe(
      'List of the objects containing statuses in the source workflow and their new values which need to be set during the bulk move operation.\n\nThe new values will only be applied if the source status is invalid for the target project and issue type.\n\nIt is mandatory to provide source status to target status mapping when the source status is invalid for the target project and issue type.\n\n**You should only define this property when `inferStatusDefaults` is `false`.**',
    ),
  issueIdOrKeys: 'unknown',
  '+': 'reject',
}).describe(
  'An object representing the mapping of issues and data related to destination entities, like fields and statuses, that are required during a bulk move.',
)

export type TargetToSourcesMappingSchema = typeof TargetToSourcesMappingSchema.infer

export const IssueBulkMovePayloadSchema = type({
  'sendBulkNotification?': type('boolean | null').describe(
    'A boolean value that indicates whether to send a bulk change notification when the issues are being moved.\n\nIf `true`, dispatches a bulk notification email to users about the updates.',
  ),
  'targetToSourcesMapping?': type({ '[string]': TargetToSourcesMappingSchema }).describe(
    "An object representing the mapping of issues and data related to destination entities, like fields and statuses, that are required during a bulk move.\n\nThe key is a string that is created by concatenating the following three entities in order, separated by commas. The format is `<project ID or key>,<issueType ID>,<parent ID or key>`. It should be unique across mappings provided in the payload. If you provide multiple mappings for the same key, only one will be processed. However, the operation won't fail, so the error may be hard to track down.\n\n *  ***Destination project*** (Required): ID or key of the project to which the issues are being moved.\n *  ***Destination issueType*** (Required): ID of the issueType to which the issues are being moved.\n *  ***Destination parent ID or key*** (Optional): ID or key of the issue which will become the parent of the issues being moved. Only required when the destination issueType is a subtask.",
  ),
  targetToMultipleSourceMapping: 'unknown',
  '+': 'reject',
}).describe('Issue Bulk Move Payload')

export type IssueBulkMovePayloadSchema = typeof IssueBulkMovePayloadSchema.infer

export const IssueBulkTransitionPayloadSchema = type({
  bulkTransitionInputs: type(BulkTransitionSubmitInputSchema)
    .array()
    .describe(
      'List of objects and each object has two properties:\n\n *  Issues that will be bulk transitioned.\n *  TransitionId that corresponds to a specific transition of issues that share the same workflow.',
    ),
  'sendBulkNotification?': type('boolean | null').describe(
    'A boolean value that indicates whether to send a bulk change notification when the issues are being transitioned.\n\nIf `true`, dispatches a bulk notification email to users about the updates.',
  ),
  '+': 'reject',
}).describe('Issue Bulk Transition Payload')

export type IssueBulkTransitionPayloadSchema = typeof IssueBulkTransitionPayloadSchema.infer

export const IssueBulkWatchOrUnwatchPayloadSchema = type({
  selectedIssueIdsOrKeys: type('string[]').describe(
    'List of issue IDs or keys which are to be bulk watched or unwatched. These IDs or keys can be from different projects and issue types.',
  ),
  '+': 'reject',
}).describe('Issue Bulk Watch Or Unwatch Payload')

export type IssueBulkWatchOrUnwatchPayloadSchema = typeof IssueBulkWatchOrUnwatchPayloadSchema.infer

export const IssueChangelogIdsSchema = type({
  changelogIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The list of changelog IDs.'),
  '+': 'reject',
}).describe('A list of changelog IDs.')

export type IssueChangelogIdsSchema = typeof IssueChangelogIdsSchema.infer

export const IssueCommentListRequestBeanSchema = type({
  ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The list of comment IDs. A maximum of 1000 IDs can be specified.'),
  '+': 'reject',
})

export type IssueCommentListRequestBeanSchema = typeof IssueCommentListRequestBeanSchema.infer

export const IssueTypeIssueCreateMetadataSchema = type({
  'avatarId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The ID of the issue type's avatar."),
  'description?': type('string').describe('The description of the issue type.'),
  'entityId?': type('string.uuid').describe('Unique ID for next-gen projects.'),
  'expand?': type('string').describe(
    'Expand options that include additional issue type metadata details in the response.',
  ),
  'fields?': type({ '[string]': FieldMetadataSchema }).describe(
    'List of the fields available when creating an issue for the issue type.',
  ),
  'hierarchyLevel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Hierarchy level of the issue type.',
  ),
  'iconUrl?': type('string').describe("The URL of the issue type's avatar."),
  'id?': type('string').describe('The ID of the issue type.'),
  'name?': type('string').describe('The name of the issue type.'),
  'scope?': ScopeSchema.describe(
    'Details of the next-gen projects the issue type is available in.',
  ),
  'self?': type('string').describe('The URL of these issue type details.'),
  'subtask?': type('boolean').describe('Whether this issue type is used to create subtasks.'),
  '+': 'reject',
}).describe('Details of the issue creation metadata for an issue type.')

export type IssueTypeIssueCreateMetadataSchema = typeof IssueTypeIssueCreateMetadataSchema.infer

export const ProjectIssueCreateMetadataSchema = type({
  'avatarUrls?': AvatarUrlsBeanSchema.describe(
    "List of the project's avatars, returning the avatar size and associated URL.",
  ),
  'expand?': type('string').describe(
    'Expand options that include additional project issue create metadata details in the response.',
  ),
  'id?': type('string').describe('The ID of the project.'),
  'issuetypes?': type(IssueTypeIssueCreateMetadataSchema)
    .array()
    .describe('List of the issue types supported by the project.'),
  'key?': type('string').describe('The key of the project.'),
  'name?': type('string').describe('The name of the project.'),
  'self?': type('string').describe('The URL of the project.'),
  '+': 'reject',
}).describe('Details of the issue creation metadata for a project.')

export type ProjectIssueCreateMetadataSchema = typeof ProjectIssueCreateMetadataSchema.infer

export const IssueCreateMetadataSchema = type({
  'expand?': type('string').describe(
    'Expand options that include additional project details in the response.',
  ),
  'projects?': type(ProjectIssueCreateMetadataSchema)
    .array()
    .describe('List of projects and their issue creation metadata.'),
  '+': 'reject',
}).describe('The wrapper for the issue creation metadata for a list of projects.')

export type IssueCreateMetadataSchema = typeof IssueCreateMetadataSchema.infer

export const JsonNodeSchema = type({
  'array?': 'boolean',
  'bigDecimal?': 'boolean',
  'bigInteger?': 'boolean',
  'bigIntegerValue?': 'number.integer',
  'binary?': 'boolean',
  'binaryValue?': 'string[]',
  'boolean?': 'boolean',
  'booleanValue?': 'boolean',
  'containerNode?': 'boolean',
  'decimalValue?': 'number',
  'double?': 'boolean',
  'doubleValue?': 'number',
  'elements?': type({}),
  'fieldNames?': type({}),
  'fields?': type({}),
  'floatingPointNumber?': 'boolean',
  'int?': 'boolean',
  'intValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'integralNumber?': 'boolean',
  'long?': 'boolean',
  'longValue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'missingNode?': 'boolean',
  'null?': 'boolean',
  'number?': 'boolean',
  'numberType?': "'INT' | 'LONG' | 'BIG_INTEGER' | 'FLOAT' | 'DOUBLE' | 'BIG_DECIMAL'",
  'numberValue?': 'number',
  'object?': 'boolean',
  'pojo?': 'boolean',
  'textValue?': 'string',
  'textual?': 'boolean',
  'valueAsBoolean?': 'boolean',
  'valueAsDouble?': 'number',
  'valueAsInt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'valueAsLong?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'valueAsText?': 'string',
  'valueNode?': 'boolean',
  '+': 'reject',
})
  .narrow((data) => Object.keys(data).length >= 1)
  .narrow((data) => Object.keys(data).length <= 10)

export type JsonNodeSchema = typeof JsonNodeSchema.infer

export const IssueEntityPropertiesSchema = type({
  'entitiesIds?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 10000'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('A list of entity property IDs.'),
  'properties?': type({ '[string]': JsonNodeSchema }).describe(
    'A list of entity property keys and values.',
  ),
  '+': 'reject',
}).describe(
  'Lists of issues and entity properties. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
)

export type IssueEntityPropertiesSchema = typeof IssueEntityPropertiesSchema.infer

export const IssueEntityPropertiesForMultiUpdateSchema = type({
  'issueID?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the issue.'),
  'properties?': type({ '[string]': JsonNodeSchema }).describe(
    'Entity properties to set on the issue. The maximum length of an issue property value is 32768 characters.',
  ),
  '+': 'reject',
})
  .narrow((data) => Object.keys(data).length >= 1)
  .narrow((data) => Object.keys(data).length <= 100)
  .describe(
    'An issue ID with entity property values. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
  )

export type IssueEntityPropertiesForMultiUpdateSchema =
  typeof IssueEntityPropertiesForMultiUpdateSchema.infer

export const IssueEventSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the event.'),
  'name?': type('string').describe('The name of the event.'),
  '+': 'reject',
}).describe('Details about an issue event.')

export type IssueEventSchema = typeof IssueEventSchema.infer

export const ProjectScopeBeanSchema = type({
  'attributes?': type("'notSelectable' | 'defaultValue'")
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      "Defines the behavior of the option in the project.If notSelectable is set, the option cannot be set as the field's value. This is useful for archiving an option that has previously been selected but shouldn't be used anymore.If defaultValue is set, the option is selected by default.",
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The ID of the project that the option's behavior applies to."),
  '+': 'reject',
})

export type ProjectScopeBeanSchema = typeof ProjectScopeBeanSchema.infer

export const IssueFieldOptionScopeBeanSchema = type({
  'global?': GlobalScopeBeanSchema.describe(
    'Defines the behavior of the option within the global context. If this property is set, even if set to an empty object, then the option is available in all projects.',
  ),
  'projects?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('DEPRECATED'),
  'projects2?': type(ProjectScopeBeanSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Defines the projects in which the option is available and the behavior of the option within each project. Specify one object per project. The behavior of the option in a project context overrides the behavior in the global context.',
    ),
  '+': 'reject',
})

export type IssueFieldOptionScopeBeanSchema = typeof IssueFieldOptionScopeBeanSchema.infer

export const IssueFieldOptionConfigurationSchema = type({
  'attributes?': type("'notSelectable' | 'defaultValue'")
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('DEPRECATED'),
  'scope?': IssueFieldOptionScopeBeanSchema.describe(
    'Defines the projects that the option is available in. If the scope is not defined, then the option is available in all projects.',
  ),
  '+': 'reject',
}).describe('Details of the projects the option is available in.')

export type IssueFieldOptionConfigurationSchema = typeof IssueFieldOptionConfigurationSchema.infer

export const IssueFieldOptionSchema = type({
  'config?': IssueFieldOptionConfigurationSchema,
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The unique identifier for the option. This is only unique within the select field's set of options.",
    ),
  'properties?': type({ '[string]': 'unknown' }).describe(
    'The properties of the object, as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see [Issue Field Option Property Index](https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/)) are defined in the descriptor for the issue field module.',
  ),
  value: type('string').describe("The option's name, which is displayed in Jira."),
  '+': 'reject',
}).describe('Details of the options for a select list issue field.')

export type IssueFieldOptionSchema = typeof IssueFieldOptionSchema.infer

export const IssueFieldOptionCreateBeanSchema = type({
  'config?': IssueFieldOptionConfigurationSchema,
  'properties?': type({ '[string]': 'unknown' }).describe(
    'The properties of the option as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/) are defined in the descriptor for the issue field module.',
  ),
  value: type('string').describe("The option's name, which is displayed in Jira."),
  '+': 'delete',
})

export type IssueFieldOptionCreateBeanSchema = typeof IssueFieldOptionCreateBeanSchema.infer

export const IssueFilterForBulkPropertyDeleteSchema = type({
  'currentValue?': type('unknown').describe(
    'The value of properties to perform the bulk operation on.',
  ),
  'entityIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of issues to perform the bulk delete operation on.'),
  '+': 'reject',
}).describe('Bulk operation filter details.')

export type IssueFilterForBulkPropertyDeleteSchema =
  typeof IssueFilterForBulkPropertyDeleteSchema.infer

export const IssueLimitReportResponseBeanSchema = type({
  'entitiesBreachingLimit?': type({
    '[string]': type({
      '[string]': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).array(),
    }),
  }).describe(
    'For each field, the ids of the individual entities breaching the limit, grouped by the id or key of the issue they belong to. Fields that hold a single value, such as description and environment, map to an empty list because the issue itself identifies the breaching content',
  ),
  'issuesApproachingLimit?': type({
    '[string]': type({
      '[string]': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  }).describe('A list of ids of issues approaching the limit and their field count'),
  'issuesBreachingLimit?': type({
    '[string]': type({
      '[string]': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  }).describe('A list of ids of issues breaching the limit and their field count'),
  'limits?': type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }).describe('The fields and their defined limits'),
  '+': 'reject',
})

export type IssueLimitReportResponseBeanSchema = typeof IssueLimitReportResponseBeanSchema.infer

export const LinkedIssueSchema = type({
  'fields?': FieldsSchema.describe('The fields associated with the issue.'),
  'id?': type('string').describe("The ID of an issue. Required if `key` isn't provided."),
  'key?': type('string').describe("The key of an issue. Required if `id` isn't provided."),
  'self?': type('string.url').describe('The URL of the issue.'),
  '+': 'reject',
}).describe('The ID or key of a linked issue.')

export type LinkedIssueSchema = typeof LinkedIssueSchema.infer

export const IssueLinkTypeSchema = type({
  'id?': type('string').describe(
    "The ID of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `name` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is read only.",
  ),
  'inward?': type('string').describe(
    'The description of the issue link type inward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
  ),
  'name?': type('string').describe(
    "The name of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `id` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.",
  ),
  'outward?': type('string').describe(
    'The description of the issue link type outward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
  ),
  'self?': type('string.url').describe('The URL of the issue link type. Read only.'),
  '+': 'reject',
}).describe(
  'This object is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it defines and reports on the type of link between the issues. Find a list of issue link types with [Get issue link types](#api-rest-api-3-issueLinkType-get).\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it defines and reports on issue link types.',
)

export type IssueLinkTypeSchema = typeof IssueLinkTypeSchema.infer

export const IssueLinkSchema = type({
  'id?': type('string').describe('The ID of the issue link.'),
  inwardIssue: LinkedIssueSchema.describe(
    'Provides details about the linked issue. If presenting this link in a user interface, use the `inward` field of the issue link type to label the link.',
  ),
  outwardIssue: LinkedIssueSchema.describe(
    'Provides details about the linked issue. If presenting this link in a user interface, use the `outward` field of the issue link type to label the link.',
  ),
  'self?': type('string.url').describe('The URL of the issue link.'),
  type: IssueLinkTypeSchema.describe('The type of link between the issues.'),
  '+': 'reject',
}).describe('Details of a link between issues.')

export type IssueLinkSchema = typeof IssueLinkSchema.infer

export const IssueLinkTypesSchema = type({
  'issueLinkTypes?': type(IssueLinkTypeSchema).array().describe('The issue link type bean.'),
  '+': 'reject',
}).describe('A list of issue link type beans.')

export type IssueLinkTypesSchema = typeof IssueLinkTypesSchema.infer

export const IssueListSchema = type({
  issueIds: type('string[]').describe('The list of issue IDs.'),
  '+': 'reject',
}).describe('A list of issue IDs.')

export type IssueListSchema = typeof IssueListSchema.infer

export const IssueMatchesForJQLSchema = type({
  errors: type(type('string').describe('A list of errors.'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('A list of errors.'),
  matchedIssues: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('A list of issue IDs.'),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('A list of issue IDs.'),
  '+': 'reject',
}).describe(
  'A list of the issues matched to a JQL query or details of errors encountered during matching.',
)

export type IssueMatchesForJQLSchema = typeof IssueMatchesForJQLSchema.infer

export const IssueMatchesSchema = type({
  matches: type(IssueMatchesForJQLSchema).array(),
  '+': 'reject',
}).describe(
  'A list of matched issues or errors for each JQL query, in the order the JQL queries were passed.',
)

export type IssueMatchesSchema = typeof IssueMatchesSchema.infer

export const SuggestedIssueSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the issue.'),
  'img?': type('string').describe("The URL of the issue type's avatar."),
  'key?': type('string').describe('The key of the issue.'),
  'keyHtml?': type('string').describe('The key of the issue in HTML format.'),
  'summary?': type('string').describe(
    'The phrase containing the query string in HTML format, with the string highlighted with HTML bold tags.',
  ),
  'summaryText?': type('string').describe('The phrase containing the query string, as plain text.'),
  '+': 'reject',
}).describe('An issue suggested for use in the issue picker auto-completion.')

export type SuggestedIssueSchema = typeof SuggestedIssueSchema.infer

export const IssuePickerSuggestionsIssueTypeSchema = type({
  'id?': type('string').describe(
    'The ID of the type of issues suggested for use in auto-completion.',
  ),
  'issues?': type(SuggestedIssueSchema)
    .array()
    .describe('A list of issues suggested for use in auto-completion.'),
  'label?': type('string').describe(
    'The label of the type of issues suggested for use in auto-completion.',
  ),
  'msg?': type('string').describe(
    'If no issue suggestions are found, returns a message indicating no suggestions were found,',
  ),
  'sub?': type('string').describe(
    'If issue suggestions are found, returns a message indicating the number of issues suggestions found and returned.',
  ),
  '+': 'reject',
}).describe('A type of issue suggested for use in auto-completion.')

export type IssuePickerSuggestionsIssueTypeSchema =
  typeof IssuePickerSuggestionsIssueTypeSchema.infer

export const IssuePickerSuggestionsSchema = type({
  'sections?': type(IssuePickerSuggestionsIssueTypeSchema)
    .array()
    .describe('A list of issues for an issue type suggested for use in auto-completion.'),
  '+': 'reject',
}).describe('A list of issues suggested for use in auto-completion.')

export type IssuePickerSuggestionsSchema = typeof IssuePickerSuggestionsSchema.infer

export const PermissionHolderSchema = type({
  'expand?': type('string').describe(
    'Expand options that include additional permission holder details in the response.',
  ),
  'parameter?': type('string').describe(
    "As a group's name can change, use of `value` is recommended. The identifier associated withthe `type` value that defines the holder of the permission.",
  ),
  type: type('string').describe('The type of permission holder.'),
  'value?': type('string').describe(
    'The identifier associated with the `type` value that defines the holder of the permission.',
  ),
  '+': 'reject',
}).describe(
  'Details of a user, group, field, or project role that holds a permission. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
)

export type PermissionHolderSchema = typeof PermissionHolderSchema.infer

export const IssueSecurityLevelMemberSchema = type({
  holder: PermissionHolderSchema.describe(
    'The user or group being granted the permission. It consists of a `type` and a type-dependent `parameter`. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the issue security level member.'),
  issueSecurityLevelId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the issue security level.'),
  '+': 'reject',
}).describe('Issue security level member.')

export type IssueSecurityLevelMemberSchema = typeof IssueSecurityLevelMemberSchema.infer

export const IssueSecuritySchemeToProjectMappingSchema = type({
  'issueSecuritySchemeId?': 'string',
  'projectId?': 'string',
  '+': 'delete',
}).describe('Details about an project using security scheme mapping.')

export type IssueSecuritySchemeToProjectMappingSchema =
  typeof IssueSecuritySchemeToProjectMappingSchema.infer

export const IssueTypeCreateBeanSchema = type({
  'description?': type('string').describe('The description of the issue type.'),
  'hierarchyLevel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The hierarchy level of the issue type. Use:\n\n *  `-1` for Subtask.\n *  `0` for Base.\n\nDefaults to `0`.',
  ),
  name: type('string').describe(
    'The unique name for the issue type. The maximum length is 60 characters.',
  ),
  'type?': type("'subtask' | 'standard'").describe(
    'Deprecated. Use `hierarchyLevel` instead. See the [deprecation notice](https://community.developer.atlassian.com/t/deprecation-of-the-epic-link-parent-link-and-other-related-fields-in-rest-apis-and-webhooks/54048) for details.\n\nWhether the issue type is `subtype` or `standard`. Defaults to `standard`.',
  ),
  '+': 'reject',
})

export type IssueTypeCreateBeanSchema = typeof IssueTypeCreateBeanSchema.infer

export const IssueTypeIdsSchema = type({
  issueTypeIds: type('string[]').describe('The list of issue type IDs.'),
  '+': 'reject',
}).describe('The list of issue type IDs.')

export type IssueTypeIdsSchema = typeof IssueTypeIdsSchema.infer

export const IssueTypeIdsToRemoveSchema = type({
  issueTypeIds: type('string[]').describe(
    'The list of issue type IDs. Must contain unique values not longer than 255 characters and not be empty. Maximum of 100 IDs.',
  ),
  '+': 'reject',
}).describe('The list of issue type IDs to be removed from the field configuration scheme.')

export type IssueTypeIdsToRemoveSchema = typeof IssueTypeIdsToRemoveSchema.infer

export const IssueTypeInfoSchema = type({
  'avatarId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The avatar of the issue type.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the issue type.'),
  'name?': type('string').describe('The name of the issue type.'),
  '+': 'reject',
}).describe('Details of an issue type.')

export type IssueTypeInfoSchema = typeof IssueTypeInfoSchema.infer

export const IssueTypeSchemeSchema = type({
  'defaultIssueTypeId?': type('string').describe(
    'The ID of the default issue type of the issue type scheme.',
  ),
  'description?': type('string').describe('The description of the issue type scheme.'),
  id: type('string').describe('The ID of the issue type scheme.'),
  'isDefault?': type('boolean').describe('Whether the issue type scheme is the default.'),
  name: type('string').describe('The name of the issue type scheme.'),
  '+': 'reject',
}).describe('Details of an issue type scheme.')

export type IssueTypeSchemeSchema = typeof IssueTypeSchemeSchema.infer

export const IssueTypeSchemeDetailsSchema = type({
  'defaultIssueTypeId?': type('string').describe(
    'The ID of the default issue type of the issue type scheme. This ID must be included in `issueTypeIds`.',
  ),
  'description?': type('string').describe(
    'The description of the issue type scheme. The maximum length is 4000 characters.',
  ),
  issueTypeIds: type('string[]').describe(
    'The list of issue types IDs of the issue type scheme. At least one standard issue type ID is required.',
  ),
  name: type('string').describe(
    'The name of the issue type scheme. The name must be unique. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('Details of an issue type scheme and its associated issue types.')

export type IssueTypeSchemeDetailsSchema = typeof IssueTypeSchemeDetailsSchema.infer

export const IssueTypeSchemeIDSchema = type({
  issueTypeSchemeId: type('string').describe('The ID of the issue type scheme.'),
  '+': 'reject',
}).describe('The ID of an issue type scheme.')

export type IssueTypeSchemeIDSchema = typeof IssueTypeSchemeIDSchema.infer

export const IssueTypeSchemeMappingSchema = type({
  issueTypeId: type('string').describe('The ID of the issue type.'),
  issueTypeSchemeId: type('string').describe('The ID of the issue type scheme.'),
  '+': 'reject',
}).describe('Issue type scheme item.')

export type IssueTypeSchemeMappingSchema = typeof IssueTypeSchemeMappingSchema.infer

export const IssueTypeSchemeProjectAssociationSchema = type({
  issueTypeSchemeId: type('string').describe('The ID of the issue type scheme.'),
  projectId: type('string').describe('The ID of the project.'),
  '+': 'reject',
}).describe('Details of the association between an issue type scheme and project.')

export type IssueTypeSchemeProjectAssociationSchema =
  typeof IssueTypeSchemeProjectAssociationSchema.infer

export const IssueTypeSchemeProjectsSchema = type({
  issueTypeScheme: IssueTypeSchemeSchema.describe('Details of an issue type scheme.'),
  projectIds: type('string[]').describe('The IDs of the projects using the issue type scheme.'),
  '+': 'reject',
}).describe('Issue type scheme with a list of the projects that use it.')

export type IssueTypeSchemeProjectsSchema = typeof IssueTypeSchemeProjectsSchema.infer

export const IssueTypeSchemeUpdateDetailsSchema = type({
  'defaultIssueTypeId?': type('string').describe(
    'The ID of the default issue type of the issue type scheme.',
  ),
  'description?': type('string').describe(
    'The description of the issue type scheme. The maximum length is 4000 characters.',
  ),
  'name?': type('string').describe(
    'The name of the issue type scheme. The name must be unique. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('Details of the name, description, and default issue type for an issue type scheme.')

export type IssueTypeSchemeUpdateDetailsSchema = typeof IssueTypeSchemeUpdateDetailsSchema.infer

export const IssueTypeScreenSchemeSchema = type({
  'description?': type('string').describe('The description of the issue type screen scheme.'),
  id: type('string').describe('The ID of the issue type screen scheme.'),
  name: type('string').describe('The name of the issue type screen scheme.'),
  '+': 'reject',
}).describe('Details of an issue type screen scheme.')

export type IssueTypeScreenSchemeSchema = typeof IssueTypeScreenSchemeSchema.infer

export const IssueTypeScreenSchemeMappingSchema = type({
  issueTypeId: type('string').describe(
    'The ID of the issue type or *default*. Only issue types used in classic projects are accepted. An entry for *default* must be provided and defines the mapping for all issue types without a screen scheme.',
  ),
  screenSchemeId: type('string').describe(
    'The ID of the screen scheme. Only screen schemes used in classic projects are accepted.',
  ),
  '+': 'reject',
}).describe('The IDs of the screen schemes for the issue type IDs.')

export type IssueTypeScreenSchemeMappingSchema = typeof IssueTypeScreenSchemeMappingSchema.infer

export const IssueTypeScreenSchemeDetailsSchema = type({
  'description?': type('string').describe(
    'The description of the issue type screen scheme. The maximum length is 255 characters.',
  ),
  issueTypeMappings: type(IssueTypeScreenSchemeMappingSchema)
    .array()
    .describe(
      'The IDs of the screen schemes for the issue type IDs and *default*. A *default* entry is required to create an issue type screen scheme, it defines the mapping for all issue types without a screen scheme.',
    ),
  name: type('string').describe(
    'The name of the issue type screen scheme. The name must be unique. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('The details of an issue type screen scheme.')

export type IssueTypeScreenSchemeDetailsSchema = typeof IssueTypeScreenSchemeDetailsSchema.infer

export const IssueTypeScreenSchemeIdSchema = type({
  id: type('string').describe('The ID of the issue type screen scheme.'),
  '+': 'reject',
}).describe('The ID of an issue type screen scheme.')

export type IssueTypeScreenSchemeIdSchema = typeof IssueTypeScreenSchemeIdSchema.infer

export const IssueTypeScreenSchemeItemSchema = type({
  issueTypeId: type('string').describe(
    "The ID of the issue type or *default*. Only issue types used in classic projects are accepted. When creating an issue screen scheme, an entry for *default* must be provided and defines the mapping for all issue types without a screen scheme. Otherwise, a *default* entry can't be provided.",
  ),
  issueTypeScreenSchemeId: type('string').describe('The ID of the issue type screen scheme.'),
  screenSchemeId: type('string').describe('The ID of the screen scheme.'),
  '+': 'reject',
}).describe('The screen scheme for an issue type.')

export type IssueTypeScreenSchemeItemSchema = typeof IssueTypeScreenSchemeItemSchema.infer

export const IssueTypeScreenSchemeMappingDetailsSchema = type({
  issueTypeMappings: type(IssueTypeScreenSchemeMappingSchema)
    .array()
    .describe(
      'The list of issue type to screen scheme mappings. A *default* entry cannot be specified because a default entry is added when an issue type screen scheme is created.',
    ),
  '+': 'reject',
}).describe('A list of issue type screen scheme mappings.')

export type IssueTypeScreenSchemeMappingDetailsSchema =
  typeof IssueTypeScreenSchemeMappingDetailsSchema.infer

export const IssueTypeScreenSchemeProjectAssociationSchema = type({
  'issueTypeScreenSchemeId?': type('string').describe('The ID of the issue type screen scheme.'),
  'projectId?': type('string').describe('The ID of the project.'),
  '+': 'reject',
}).describe('Associated issue type screen scheme and project.')

export type IssueTypeScreenSchemeProjectAssociationSchema =
  typeof IssueTypeScreenSchemeProjectAssociationSchema.infer

export const IssueTypeScreenSchemeUpdateDetailsSchema = type({
  'description?': type('string').describe(
    'The description of the issue type screen scheme. The maximum length is 255 characters.',
  ),
  'name?': type('string').describe(
    'The name of the issue type screen scheme. The name must be unique. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('Details of an issue type screen scheme.')

export type IssueTypeScreenSchemeUpdateDetailsSchema =
  typeof IssueTypeScreenSchemeUpdateDetailsSchema.infer

export const IssueTypeScreenSchemesProjectsSchema = type({
  issueTypeScreenScheme: IssueTypeScreenSchemeSchema.describe(
    'Details of an issue type screen scheme.',
  ),
  projectIds: type('string[]').describe(
    'The IDs of the projects using the issue type screen scheme.',
  ),
  '+': 'reject',
}).describe('Issue type screen scheme with a list of the projects that use it.')

export type IssueTypeScreenSchemesProjectsSchema = typeof IssueTypeScreenSchemesProjectsSchema.infer

export const IssueTypeToContextMappingSchema = type({
  contextId: type('string').describe('The ID of the context.'),
  'isAnyIssueType?': type('boolean').describe('Whether the context is mapped to any issue type.'),
  'issueTypeId?': type('string').describe('The ID of the issue type.'),
  '+': 'reject',
}).describe('Mapping of an issue type to a context.')

export type IssueTypeToContextMappingSchema = typeof IssueTypeToContextMappingSchema.infer

export const IssueTypeUpdateBeanSchema = type({
  'avatarId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of an issue type avatar. This can be obtained be obtained from the following endpoints:\n\n *  [System issue type avatar IDs only](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/#api-rest-api-3-avatar-type-system-get)\n *  [System and custom issue type avatar IDs](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/#api-rest-api-3-universal-avatar-type-type-owner-entityid-get)',
    ),
  'description?': type('string').describe('The description of the issue type.'),
  'name?': type('string').describe(
    'The unique name for the issue type. The maximum length is 60 characters.',
  ),
  '+': 'reject',
})

export type IssueTypeUpdateBeanSchema = typeof IssueTypeUpdateBeanSchema.infer

export const IssueTypeWithStatusSchema = type({
  id: type('string').describe('The ID of the issue type.'),
  name: type('string').describe('The name of the issue type.'),
  self: type('string').describe("The URL of the issue type's status details."),
  statuses: type(StatusDetailsSchema)
    .array()
    .describe('List of status details for the issue type.'),
  subtask: type('boolean').describe('Whether this issue type represents subtasks.'),
  '+': 'reject',
}).describe('Status details for an issue type.')

export type IssueTypeWithStatusSchema = typeof IssueTypeWithStatusSchema.infer

export const IssueTypeWorkflowMappingSchema = type({
  'issueType?': type('string').describe(
    'The ID of the issue type. Not required if updating the issue type-workflow mapping.',
  ),
  'updateDraftIfNeeded?': type('boolean').describe(
    'Set to true to create or update the draft of a workflow scheme and update the mapping in the draft, when the workflow scheme cannot be edited. Defaults to `false`. Only applicable when updating the workflow-issue types mapping.',
  ),
  'workflow?': type('string').describe('The name of the workflow.'),
  '+': 'reject',
}).describe('Details about the mapping between an issue type and a workflow.')

export type IssueTypeWorkflowMappingSchema = typeof IssueTypeWorkflowMappingSchema.infer

export const IssueTypesWorkflowMappingSchema = type({
  'defaultMapping?': type('boolean').describe(
    'Whether the workflow is the default workflow for the workflow scheme.',
  ),
  'issueTypes?': type('string[]').describe('The list of issue type IDs.'),
  'updateDraftIfNeeded?': type('boolean').describe(
    'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new workflow-issue types mapping. Defaults to `false`.',
  ),
  'workflow?': type('string').describe(
    'The name of the workflow. Optional if updating the workflow-issue types mapping.',
  ),
  '+': 'reject',
}).describe('Details about the mapping between issue types and a workflow.')

export type IssueTypesWorkflowMappingSchema = typeof IssueTypesWorkflowMappingSchema.infer

export const IssueUpdateDetailsSchema = type({
  'fields?': type({ '[string]': 'unknown' }).describe(
    'List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.',
  ),
  'historyMetadata?': HistoryMetadataSchema.describe('Additional issue history details.'),
  'properties?': type(EntityPropertySchema)
    .array()
    .describe('Details of issue properties to be add or update.'),
  'transition?': IssueTransitionSchema.describe(
    'Details of a transition. Required when performing a transition, optional when creating or editing an issue.',
  ),
  'update?': type({ '[string]': type(FieldUpdateOperationSchema).array() }).describe(
    'A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.',
  ),
  '+': 'delete',
}).describe('Details of an issue update request.')

export type IssueUpdateDetailsSchema = typeof IssueUpdateDetailsSchema.infer

export const IssuesAndJQLQueriesSchema = type({
  issueIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('A list of up to 50 issue IDs.'),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('A list of up to 50 issue IDs.'),
  jqls: type(type('string').describe('A list of up to 10 JQL queries.'))
    .array()
    .describe('A list of up to 10 JQL queries.'),
  '+': 'reject',
}).describe('List of issues and JQL queries.')

export type IssuesAndJQLQueriesSchema = typeof IssuesAndJQLQueriesSchema.infer

export const IssuesJqlMetaDataBeanSchema = type({
  count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of issues that were loaded in this evaluation.',
  ),
  maxResults: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of issues that could be loaded in this evaluation.',
  ),
  startAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first issue.'),
  totalCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of issues the JQL returned.'),
  'validationWarnings?': type('string[]').describe(
    'Any warnings related to the JQL query. Present only if the validation mode was set to `warn`.',
  ),
  '+': 'reject',
}).describe('The description of the page of issues loaded by the provided JQL query.')

export type IssuesJqlMetaDataBeanSchema = typeof IssuesJqlMetaDataBeanSchema.infer

export const IssuesMetaBeanSchema = type({
  'jql?': IssuesJqlMetaDataBeanSchema,
  '+': 'reject',
}).describe('Meta data describing the `issues` context variable.')

export type IssuesMetaBeanSchema = typeof IssuesMetaBeanSchema.infer

export const IssuesUpdateBeanSchema = type({
  'issueUpdates?': type(IssueUpdateDetailsSchema).array(),
  '+': 'delete',
})

export type IssuesUpdateBeanSchema = typeof IssuesUpdateBeanSchema.infer

export const JExpEvaluateIssuesJqlMetaDataBeanSchema = type({
  'isLast?': type('boolean').describe(
    'Indicates whether this is the last page of the paginated response.',
  ),
  nextPageToken: type('string').describe('Next Page token for the next page of issues.'),
  '+': 'reject',
}).describe(
  'The description of the page of issues loaded by the provided JQL query.This bean will be replacing IssuesJqlMetaDataBean bean as part of new `evaluate` endpoint',
)

export type JExpEvaluateIssuesJqlMetaDataBeanSchema =
  typeof JExpEvaluateIssuesJqlMetaDataBeanSchema.infer

export const JExpEvaluateIssuesMetaBeanSchema = type({
  'jql?': JExpEvaluateIssuesJqlMetaDataBeanSchema,
  '+': 'reject',
}).describe(
  'Meta data describing the `issues` context variable.This bean will be replacing IssuesMetaBean bean as part of new `evaluate` endpoint',
)

export type JExpEvaluateIssuesMetaBeanSchema = typeof JExpEvaluateIssuesMetaBeanSchema.infer

export const JiraExpressionsComplexityValueBeanSchema = type({
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum allowed complexity. The evaluation will fail if this value is exceeded.',
  ),
  value: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The complexity value of the current expression.',
  ),
  '+': 'reject',
})

export type JiraExpressionsComplexityValueBeanSchema =
  typeof JiraExpressionsComplexityValueBeanSchema.infer

export const JiraExpressionsComplexityBeanSchema = type({
  beans: JiraExpressionsComplexityValueBeanSchema.describe(
    'The number of Jira REST API beans returned in the response.',
  ),
  expensiveOperations: JiraExpressionsComplexityValueBeanSchema.describe(
    'The number of expensive operations executed while evaluating the expression. Expensive operations are those that load additional data, such as entity properties, comments, or custom fields.',
  ),
  primitiveValues: JiraExpressionsComplexityValueBeanSchema.describe(
    'The number of primitive values returned in the response.',
  ),
  steps: JiraExpressionsComplexityValueBeanSchema.describe(
    'The number of steps it took to evaluate the expression, where a step is a high-level operation performed by the expression. A step is an operation such as arithmetic, accessing a property, accessing a context variable, or calling a function.',
  ),
  '+': 'reject',
})

export type JiraExpressionsComplexityBeanSchema = typeof JiraExpressionsComplexityBeanSchema.infer

export const JExpEvaluateMetaDataBeanSchema = type({
  'complexity?': JiraExpressionsComplexityBeanSchema.describe(
    'Contains information about the expression complexity. For example, the number of steps it took to evaluate the expression.',
  ),
  'issues?': JExpEvaluateIssuesMetaBeanSchema.describe(
    'Contains information about the `issues` variable in the context. For example, is the issues were loaded with JQL, information about the page will be included here.',
  ),
  '+': 'reject',
}).describe(
  'Contains information about the expression evaluation. This bean will be replacing `JiraExpressionEvaluationMetaDataBean` bean as part of new `evaluate` endpoint',
)

export type JExpEvaluateMetaDataBeanSchema = typeof JExpEvaluateMetaDataBeanSchema.infer

export const JExpEvaluateJiraExpressionResultBeanSchema = type({
  'meta?': JExpEvaluateMetaDataBeanSchema.describe(
    'Contains various characteristics of the performed expression evaluation.',
  ),
  value: type('unknown').describe(
    "The value of the evaluated expression. It may be a primitive JSON value or a Jira REST API object. (Some expressions do not produce any meaningful results—for example, an expression that returns a lambda function—if that's the case a simple string representation is returned. These string representations should not be relied upon and may change without notice.)",
  ),
  '+': 'reject',
}).describe(
  'The result of evaluating a Jira expression.This bean will be replacing `JiraExpressionResultBean` bean as part of new evaluate endpoint',
)

export type JExpEvaluateJiraExpressionResultBeanSchema =
  typeof JExpEvaluateJiraExpressionResultBeanSchema.infer

export const JQLCountRequestBeanSchema = type({
  'jql?': type('string').describe(
    'A [JQL](https://confluence.atlassian.com/x/egORLQ) expression. For performance reasons, this parameter requires a bounded query. A bounded query is a query with a search restriction.',
  ),
  '+': 'reject',
})

export type JQLCountRequestBeanSchema = typeof JQLCountRequestBeanSchema.infer

export const JQLCountResultsBeanSchema = type({
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of issues matching JQL query.'),
  '+': 'reject',
})

export type JQLCountResultsBeanSchema = typeof JQLCountResultsBeanSchema.infer

export const JQLPersonalDataMigrationRequestSchema = type({
  'queryStrings?': type('string[]').describe(
    'A list of queries with user identifiers. Maximum of 100 queries.',
  ),
  '+': 'reject',
}).describe('The JQL queries to be converted.')

export type JQLPersonalDataMigrationRequestSchema =
  typeof JQLPersonalDataMigrationRequestSchema.infer

export const JQLReferenceDataSchema = type({
  'jqlReservedWords?': type('string[]').describe('List of JQL query reserved words.'),
  'visibleFieldNames?': type(FieldReferenceDataSchema)
    .array()
    .describe('List of fields usable in JQL queries.'),
  'visibleFunctionNames?': type(FunctionReferenceDataSchema)
    .array()
    .describe('List of functions usable in JQL queries.'),
  '+': 'reject',
}).describe('Lists of JQL reference data.')

export type JQLReferenceDataSchema = typeof JQLReferenceDataSchema.infer

export const JexpEvaluateCtxJqlIssuesSchema = type({
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of issues to return from the JQL query. max results value considered may be lower than the number specific here.',
  ),
  'nextPageToken?': type('string').describe(
    'The token for a page to fetch that is not the first page. The first page has a `nextPageToken` of `null`. Use the `nextPageToken` to fetch the next page of issues.',
  ),
  'query?': type('string').describe(
    'The JQL query, required to be bounded. Additionally, `orderBy` clause can contain a maximum of 7 fields',
  ),
  '+': 'reject',
}).describe(
  'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable. Not all issues returned by the JQL query are loaded, only those described by the `nextPageToken` and `maxResults` properties. This bean will be replacing JexpJqlIssues bean as part of new `evaluate` endpoint',
)

export type JexpEvaluateCtxJqlIssuesSchema = typeof JexpEvaluateCtxJqlIssuesSchema.infer

export const JexpEvaluateCtxIssuesSchema = type({
  'jql?': JexpEvaluateCtxJqlIssuesSchema.describe(
    'The JQL query that specifies the set of issues available in the Jira expression.',
  ),
  '+': 'reject',
}).describe(
  'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable. This bean will be replacing `JexpIssues` bean as part of new `evaluate` endpoint',
)

export type JexpEvaluateCtxIssuesSchema = typeof JexpEvaluateCtxIssuesSchema.infer

export const JexpJqlIssuesSchema = type({
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of issues to return from the JQL query. Inspect `meta.issues.jql.maxResults` in the response to ensure the maximum value has not been exceeded.',
  ),
  'query?': type('string').describe('The JQL query.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first issue to return from the JQL query.'),
  'validation?': type("'strict' | 'warn' | 'none'").describe(
    'Determines how to validate the JQL query and treat the validation results.',
  ),
  '+': 'reject',
}).describe(
  'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable. Not all issues returned by the JQL query are loaded, only those described by the `startAt` and `maxResults` properties. To determine whether it is necessary to iterate to ensure all the issues returned by the JQL query are evaluated, inspect `meta.issues.jql.count` in the response.',
)

export type JexpJqlIssuesSchema = typeof JexpJqlIssuesSchema.infer

export const JexpIssuesSchema = type({
  'jql?': JexpJqlIssuesSchema.describe(
    'The JQL query that specifies the set of issues available in the Jira expression.',
  ),
  '+': 'reject',
}).describe(
  'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable.',
)

export type JexpIssuesSchema = typeof JexpIssuesSchema.infer

export const JiraExpressionComplexitySchema = type({
  expensiveOperations: type('string').describe(
    'Information that can be used to determine how many [expensive operations](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#expensive-operations) the evaluation of the expression will perform. This information may be a formula or number. For example:\n\n *  `issues.map(i => i.comments)` performs as many expensive operations as there are issues on the issues list. So this parameter returns `N`, where `N` is the size of issue list.\n *  `new Issue(10010).comments` gets comments for one issue, so its complexity is `2` (`1` to retrieve issue 10010 from the database plus `1` to get its comments).',
  ),
  'variables?': type({
    '[string]': type('string').describe(
      'Variables used in the formula, mapped to the parts of the expression they refer to.',
    ),
  }).describe(
    'Variables used in the formula, mapped to the parts of the expression they refer to.',
  ),
  '+': 'reject',
}).describe('Details about the complexity of the analysed Jira expression.')

export type JiraExpressionComplexitySchema = typeof JiraExpressionComplexitySchema.infer

export const JiraExpressionValidationErrorSchema = type({
  'column?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The text column in which the error occurred.',
  ),
  'expression?': type('string').describe('The part of the expression in which the error occurred.'),
  'line?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The text line in which the error occurred.',
  ),
  message: type('string').describe('Details about the error.'),
  type: type("'syntax' | 'type' | 'other'").describe('The error type.'),
  '+': 'reject',
}).describe(
  'Details about syntax and type errors. The error details apply to the entire expression, unless the object includes:\n\n *  `line` and `column`\n *  `expression`',
)

export type JiraExpressionValidationErrorSchema = typeof JiraExpressionValidationErrorSchema.infer

export const JiraExpressionAnalysisSchema = type({
  'complexity?': JiraExpressionComplexitySchema,
  'errors?': type(JiraExpressionValidationErrorSchema)
    .array()
    .describe('A list of validation errors. Not included if the expression is valid.'),
  expression: type('string').describe('The analysed expression.'),
  'type?': type('string').describe('EXPERIMENTAL. The inferred type of the expression.'),
  valid: type('boolean').describe(
    'Whether the expression is valid and the interpreter will evaluate it. Note that the expression may fail at runtime (for example, if it executes too many expensive operations).',
  ),
  '+': 'reject',
}).describe('Details about the analysed Jira expression.')

export type JiraExpressionAnalysisSchema = typeof JiraExpressionAnalysisSchema.infer

export const JiraExpressionEvalContextBeanSchema = type({
  'board?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the board that is available under the `board` variable when evaluating the expression.',
    ),
  'custom?': type(CustomContextVariableSchema)
    .array()
    .describe(
      'Custom context variables and their types. These variable types are available for use in a custom context:\n\n *  `user`: A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.\n *  `issue`: An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.\n *  `json`: A JSON object containing custom content.\n *  `list`: A JSON list of `user`, `issue`, or `json` variable types.',
    ),
  'customerRequest?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the customer request that is available under the `customerRequest` variable when evaluating the expression. This is the same as the ID of the underlying Jira issue, but the customer request context variable will have a different type.',
    ),
  'issue?': IdOrKeyBeanSchema.describe(
    'The issue that is available under the `issue` variable when evaluating the expression.',
  ),
  'issues?': JexpIssuesSchema.describe(
    'The collection of issues that is available under the `issues` variable when evaluating the expression.',
  ),
  'project?': IdOrKeyBeanSchema.describe(
    'The project that is available under the `project` variable when evaluating the expression.',
  ),
  'serviceDesk?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the service desk that is available under the `serviceDesk` variable when evaluating the expression.',
    ),
  'sprint?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the sprint that is available under the `sprint` variable when evaluating the expression.',
    ),
  '+': 'reject',
})

export type JiraExpressionEvalContextBeanSchema = typeof JiraExpressionEvalContextBeanSchema.infer

export const JiraExpressionEvalRequestBeanSchema = type({
  'context?': JiraExpressionEvalContextBeanSchema.describe(
    'The context in which the Jira expression is evaluated.',
  ),
  expression: type('string').describe('The Jira expression to evaluate.'),
  '+': 'reject',
})

export type JiraExpressionEvalRequestBeanSchema = typeof JiraExpressionEvalRequestBeanSchema.infer

export const JiraExpressionEvaluateContextBeanSchema = type({
  'board?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the board that is available under the `board` variable when evaluating the expression.',
    ),
  'custom?': type(CustomContextVariableSchema)
    .array()
    .describe(
      'Custom context variables and their types. These variable types are available for use in a custom context:\n\n *  `user`: A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.\n *  `issue`: An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.\n *  `json`: A JSON object containing custom content.\n *  `list`: A JSON list of `user`, `issue`, or `json` variable types.',
    ),
  'customerRequest?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the customer request that is available under the `customerRequest` variable when evaluating the expression. This is the same as the ID of the underlying Jira issue, but the customer request context variable will have a different type.',
    ),
  'issue?': IdOrKeyBeanSchema.describe(
    'The issue that is available under the `issue` variable when evaluating the expression.',
  ),
  'issues?': JexpEvaluateCtxIssuesSchema.describe(
    'The collection of issues that is available under the `issues` variable when evaluating the expression.',
  ),
  'project?': IdOrKeyBeanSchema.describe(
    'The project that is available under the `project` variable when evaluating the expression.',
  ),
  'serviceDesk?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the service desk that is available under the `serviceDesk` variable when evaluating the expression.',
    ),
  'sprint?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the sprint that is available under the `sprint` variable when evaluating the expression.',
    ),
  '+': 'reject',
})

export type JiraExpressionEvaluateContextBeanSchema =
  typeof JiraExpressionEvaluateContextBeanSchema.infer

export const JiraExpressionEvaluateRequestBeanSchema = type({
  'context?': JiraExpressionEvaluateContextBeanSchema.describe(
    'The context in which the Jira expression is evaluated.',
  ),
  expression: type('string').describe('The Jira expression to evaluate.'),
  '+': 'reject',
}).describe(
  'The request to evaluate a Jira expression. This bean will be replacing `JiraExpressionEvaluateRequest` as part of new `evaluate` endpoint',
)

export type JiraExpressionEvaluateRequestBeanSchema =
  typeof JiraExpressionEvaluateRequestBeanSchema.infer

export const JiraExpressionEvaluationMetaDataBeanSchema = type({
  'complexity?': JiraExpressionsComplexityBeanSchema.describe(
    'Contains information about the expression complexity. For example, the number of steps it took to evaluate the expression.',
  ),
  'issues?': IssuesMetaBeanSchema.describe(
    'Contains information about the `issues` variable in the context. For example, is the issues were loaded with JQL, information about the page will be included here.',
  ),
  '+': 'reject',
})

export type JiraExpressionEvaluationMetaDataBeanSchema =
  typeof JiraExpressionEvaluationMetaDataBeanSchema.infer

export const JiraExpressionForAnalysisSchema = type({
  'contextVariables?': type({
    '[string]': type('string').describe(
      'Context variables and their types. The type checker assumes that <a href="https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables">common context variables</a>, such as <code>issue</code> or <code>project</code>, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
    ),
  }).describe(
    'Context variables and their types. The type checker assumes that [common context variables](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables), such as `issue` or `project`, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
  ),
  expressions: type(type('string').describe('The list of Jira expressions to analyse.'))
    .array()
    .describe('The list of Jira expressions to analyse.'),
  '+': 'reject',
}).describe('Details of Jira expressions for analysis.')

export type JiraExpressionForAnalysisSchema = typeof JiraExpressionForAnalysisSchema.infer

export const JiraExpressionResultSchema = type({
  'meta?': JiraExpressionEvaluationMetaDataBeanSchema.describe(
    'Contains various characteristics of the performed expression evaluation.',
  ),
  value: type('unknown').describe(
    "The value of the evaluated expression. It may be a primitive JSON value or a Jira REST API object. (Some expressions do not produce any meaningful results—for example, an expression that returns a lambda function—if that's the case a simple string representation is returned. These string representations should not be relied upon and may change without notice.)",
  ),
  '+': 'reject',
}).describe('The result of evaluating a Jira expression.')

export type JiraExpressionResultSchema = typeof JiraExpressionResultSchema.infer

export const JiraExpressionsAnalysisSchema = type({
  results: type(JiraExpressionAnalysisSchema)
    .array()
    .describe('The results of Jira expressions analysis.'),
  '+': 'reject',
}).describe('Details about the analysed Jira expression.')

export type JiraExpressionsAnalysisSchema = typeof JiraExpressionsAnalysisSchema.infer

export const ProjectIdSchema = type(
  type({ id: type('string').describe('The ID of the project.'), '+': 'reject' }),
)
  .or('null')
  .describe('Project ID details.')

export type ProjectIdSchema = typeof ProjectIdSchema.infer

export const StatusScopeSchema = type({
  'project?': ProjectIdSchema,
  type: type("'PROJECT' | 'GLOBAL'").describe(
    'The scope of the status. `GLOBAL` for company-managed projects and `PROJECT` for team-managed projects.',
  ),
  '+': 'reject',
}).describe('The scope of the status.')

export type StatusScopeSchema = typeof StatusScopeSchema.infer

export const JiraStatusSchema = type({
  'description?': type('string').describe('The description of the status.'),
  'id?': type('string').describe('The ID of the status.'),
  'name?': type('string').describe('The name of the status.'),
  'scope?': StatusScopeSchema,
  'statusCategory?': type("'TODO' | 'IN_PROGRESS' | 'DONE'").describe(
    'The category of the status.',
  ),
  '+': 'reject',
}).describe('Details of a status.')

export type JiraStatusSchema = typeof JiraStatusSchema.infer

export const WorkflowLayoutSchema = type(
  type({
    'x?': type('number').describe('The x axis location.'),
    'y?': type('number').describe('The y axis location.'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('The starting point for the statuses in the workflow.')

export type WorkflowLayoutSchema = typeof WorkflowLayoutSchema.infer

export const WorkflowScopeSchema = type({
  'project?': ProjectIdSchema,
  'type?': type("'PROJECT' | 'GLOBAL'").describe(
    'The scope of the workflow. `GLOBAL` for company-managed projects and `PROJECT` for team-managed projects.',
  ),
  '+': 'reject',
}).describe('The scope of the workflow.')

export type WorkflowScopeSchema = typeof WorkflowScopeSchema.infer

export const WorkflowStatusLayoutSchema = type(
  type({
    'x?': type('number | null').describe('The x axis location.'),
    'y?': type('number | null').describe('The y axis location.'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('The x and y location of the status in the workflow.')

export type WorkflowStatusLayoutSchema = typeof WorkflowStatusLayoutSchema.infer

export const WorkflowReferenceStatusSchema = type({
  'approvalConfiguration?': ApprovalConfigurationSchema,
  'deprecated?': type('boolean').describe('Indicates if the status is deprecated.'),
  'layout?': WorkflowStatusLayoutSchema,
  'properties?': type({
    '[string]': type('string').describe('The properties associated with the status.'),
  }).describe('The properties associated with the status.'),
  'statusReference?': type('string').describe('The reference of the status.'),
  '+': 'reject',
}).describe('The statuses referenced in the workflow.')

export type WorkflowReferenceStatusSchema = typeof WorkflowReferenceStatusSchema.infer

export const WorkflowTransitionLinksSchema = type(
  type({
    'fromPort?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    ).describe('The port that the transition starts from.'),
    'fromStatusReference?': type('string | null').describe(
      'The status that the transition starts from.',
    ),
    'toPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
      'The port that the transition goes to.',
    ),
    '+': 'reject',
  }),
)
  .or('null')
  .describe(
    'The statuses the transition can start from, and the mapping of ports between the statuses.',
  )

export type WorkflowTransitionLinksSchema = typeof WorkflowTransitionLinksSchema.infer

export const WorkflowTriggerSchema = type({
  'id?': type('string').describe('The ID of the trigger.'),
  parameters: type({
    '[string]': type('string').describe('The parameters of the trigger.'),
  }).describe('The parameters of the trigger.'),
  ruleKey: type('string').describe('The rule key of the trigger.'),
  '+': 'reject',
}).describe('The trigger configuration associated with a workflow.')

export type WorkflowTriggerSchema = typeof WorkflowTriggerSchema.infer

export const WorkflowTransitionsSchema = type({
  'actions?': type(WorkflowRuleConfigurationSchema)
    .array()
    .describe('The post-functions of the transition.'),
  'conditions?': ConditionGroupConfigurationSchema,
  'customIssueEventId?': type('string | null').describe('The custom event ID of the transition.'),
  'description?': type('string').describe('The description of the transition.'),
  'id?': type('string').describe('The ID of the transition.'),
  'links?': type(WorkflowTransitionLinksSchema)
    .array()
    .describe(
      'The statuses the transition can start from, and the mapping of ports between the statuses.',
    ),
  'name?': type('string').describe('The name of the transition.'),
  'properties?': type({
    '[string]': type('string').describe('The properties of the transition.'),
  }).describe('The properties of the transition.'),
  'toStatusReference?': type('string').describe('The status the transition goes to.'),
  'transitionScreen?': WorkflowRuleConfigurationSchema,
  'triggers?': type(WorkflowTriggerSchema).array().describe('The triggers of the transition.'),
  'type?': type("'INITIAL' | 'GLOBAL' | 'DIRECTED'").describe('The transition type.'),
  'validators?': type(WorkflowRuleConfigurationSchema)
    .array()
    .describe('The validators of the transition.'),
  '+': 'reject',
}).describe('The transitions of the workflow.')

export type WorkflowTransitionsSchema = typeof WorkflowTransitionsSchema.infer

export const JiraWorkflowSchema = type({
  'created?': type('string | null').describe('The creation date of the workflow.'),
  'description?': type('string').describe('The description of the workflow.'),
  'id?': type('string').describe('The ID of the workflow.'),
  'isEditable?': type('boolean').describe('Indicates if the workflow can be edited.'),
  'loopedTransitionContainerLayout?': WorkflowLayoutSchema,
  'name?': type('string').describe('The name of the workflow.'),
  'scope?': WorkflowScopeSchema,
  'startPointLayout?': WorkflowLayoutSchema,
  'statuses?': type(WorkflowReferenceStatusSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The statuses referenced in this workflow.'),
  'taskId?': type('string | null').describe(
    'If there is a current [asynchronous task](#async-operations) operation for this workflow.',
  ),
  'transitions?': type(WorkflowTransitionsSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The transitions of the workflow.'),
  'updated?': type('string | null').describe('The last edited date of the workflow.'),
  'version?': DocumentVersionSchema,
  '+': 'reject',
}).describe('Details of a workflow.')

export type JiraWorkflowSchema = typeof JiraWorkflowSchema.infer

export const WorkflowProjectIdScopeSchema = type(
  type({ 'id?': type('string').describe('The ID of the project.'), '+': 'reject' }),
)
  .or('null')
  .describe('Project ID details.')

export type WorkflowProjectIdScopeSchema = typeof WorkflowProjectIdScopeSchema.infer

export const WorkflowPreviewScopeSchema = type({
  'project?': WorkflowProjectIdScopeSchema,
  'type?': type("'PROJECT' | 'GLOBAL'").describe(
    'The scope of the workflow. `GLOBAL` for company-managed projects and `PROJECT` for team-managed projects.',
  ),
  '+': 'reject',
}).describe('The scope of the workflow.')

export type WorkflowPreviewScopeSchema = typeof WorkflowPreviewScopeSchema.infer

export const JiraWorkflowPreviewStatusSchema = type({
  'description?': type('string').describe('The description of the status.'),
  'id?': type('string').describe('The ID of the status.'),
  'name?': type('string').describe('The name of the status.'),
  'rawName?': type('string').describe('The raw name of the status.'),
  'scope?': WorkflowPreviewScopeSchema,
  'statusCategory?': type("'TODO' | 'IN_PROGRESS' | 'DONE'").describe(
    'The category of the status.',
  ),
  'statusReference?': type('string').describe(
    'The reference of the status. Unique within this response but not guaranteed to be stable across requests.',
  ),
  '+': 'reject',
}).describe('Details of a status.')

export type JiraWorkflowPreviewStatusSchema = typeof JiraWorkflowPreviewStatusSchema.infer

export const JiraWorkflowStatusSchema = type({
  'description?': type('string').describe('The description of the status.'),
  'id?': type('string').describe('The ID of the status.'),
  'name?': type('string').describe('The name of the status.'),
  'scope?': WorkflowScopeSchema,
  'statusCategory?': type("'TODO' | 'IN_PROGRESS' | 'DONE'").describe(
    'The category of the status.',
  ),
  'statusReference?': type('string').describe('The reference of the status.'),
  '+': 'reject',
}).describe('Details of a status.')

export type JiraWorkflowStatusSchema = typeof JiraWorkflowStatusSchema.infer

export const JqlFunctionPrecomputationBeanSchema = type({
  'arguments?': type('string[]').describe('The list of arguments function was invoked with.'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of the precomputation creation.'),
  'error?': type('string').describe('The error message to be displayed to the user.'),
  'field?': type('string').describe('The field the function was executed against.'),
  'functionKey?': type('string').describe('The function key.'),
  'functionName?': type('string').describe('The name of the function.'),
  'id?': type('string').describe('The id of the precomputation.'),
  'operator?': type('string').describe('The operator in context of which function was executed.'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of the precomputation last update.'),
  'used?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of the precomputation last usage.'),
  'value?': type('string').describe('The JQL fragment stored as the precomputation.'),
  '+': 'reject',
}).describe('Jql function precomputation.')

export type JqlFunctionPrecomputationBeanSchema = typeof JqlFunctionPrecomputationBeanSchema.infer

export const JqlFunctionPrecomputationGetByIdRequestSchema = type({
  'precomputationIDs?': 'string[]',
  '+': 'reject',
}).describe('Request to fetch precomputations by ID.')

export type JqlFunctionPrecomputationGetByIdRequestSchema =
  typeof JqlFunctionPrecomputationGetByIdRequestSchema.infer

export const JqlFunctionPrecomputationGetByIdResponseSchema = type({
  'notFoundPrecomputationIDs?': type('string[]').describe(
    'List of precomputations that were not found.',
  ),
  'precomputations?': type(JqlFunctionPrecomputationBeanSchema)
    .array()
    .describe('The list of precomputations.'),
  '+': 'reject',
}).describe('Get precomputations by ID response.')

export type JqlFunctionPrecomputationGetByIdResponseSchema =
  typeof JqlFunctionPrecomputationGetByIdResponseSchema.infer

export const JqlFunctionPrecomputationUpdateBeanSchema = type({
  'error?': type('string').describe(
    'The error message to be displayed to the user if the given function clause is no longer valid during recalculation of the precomputation.',
  ),
  id: type('string').describe('The id of the precomputation to update.'),
  'value?': type('string').describe('The new value of the precomputation.'),
  '+': 'reject',
}).describe('Precomputation id and its new value.')

export type JqlFunctionPrecomputationUpdateBeanSchema =
  typeof JqlFunctionPrecomputationUpdateBeanSchema.infer

export const JqlFunctionPrecomputationUpdateErrorResponseSchema = type({
  'errorMessages?': type('string[]').describe(
    'The list of error messages produced by this operation.',
  ),
  'notFoundPrecomputationIDs?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of precomputations that were not found.'),
  '+': 'reject',
}).describe('Error response returned updating JQL Function precomputations fails.')

export type JqlFunctionPrecomputationUpdateErrorResponseSchema =
  typeof JqlFunctionPrecomputationUpdateErrorResponseSchema.infer

export const JqlFunctionPrecomputationUpdateRequestBeanSchema = type({
  'values?': type(JqlFunctionPrecomputationUpdateBeanSchema).array(),
  '+': 'reject',
}).describe('List of pairs (id and value) for precomputation updates.')

export type JqlFunctionPrecomputationUpdateRequestBeanSchema =
  typeof JqlFunctionPrecomputationUpdateRequestBeanSchema.infer

export const JqlFunctionPrecomputationUpdateResponseSchema = type({
  'notFoundPrecomputationIDs?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'List of precomputations that were not found and skipped. Only returned if the request passed skipNotFoundPrecomputations=true.',
    ),
  '+': 'reject',
}).describe('Result of updating JQL Function precomputations.')

export type JqlFunctionPrecomputationUpdateResponseSchema =
  typeof JqlFunctionPrecomputationUpdateResponseSchema.infer

export const JqlQueriesToParseSchema = type({
  queries: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .array()
    .describe('A list of queries to parse.'),
  '+': 'reject',
}).describe('A list of JQL queries to parse.')

export type JqlQueriesToParseSchema = typeof JqlQueriesToParseSchema.infer

export const JqlQueryToSanitizeSchema = type({
  'accountId?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
    ),
  query: type('string').describe('The query to sanitize.'),
  '+': 'reject',
}).describe(
  'The JQL query to sanitize for the account ID. If the account ID is null, sanitizing is performed for an anonymous user.',
)

export type JqlQueryToSanitizeSchema = typeof JqlQueryToSanitizeSchema.infer

export const JqlQueriesToSanitizeSchema = type({
  queries: type(JqlQueryToSanitizeSchema)
    .array()
    .describe(
      'The list of JQL queries to sanitize. Must contain unique values. Maximum of 20 queries.',
    ),
  '+': 'reject',
}).describe('The list of JQL queries to sanitize for the given account IDs.')

export type JqlQueriesToSanitizeSchema = typeof JqlQueriesToSanitizeSchema.infer

export const JqlQueryOrderByClauseElementSchema = type({
  'direction?': type("'asc' | 'desc'").describe('The direction in which to order the results.'),
  field: JqlQueryFieldSchema,
  '+': 'reject',
}).describe('An element of the order-by JQL clause.')

export type JqlQueryOrderByClauseElementSchema = typeof JqlQueryOrderByClauseElementSchema.infer

export const JqlQueryOrderByClauseSchema = type({
  fields: type(JqlQueryOrderByClauseElementSchema)
    .array()
    .describe('The list of order-by clause fields and their ordering directives.'),
  '+': 'reject',
}).describe('Details of the order-by JQL clause.')

export type JqlQueryOrderByClauseSchema = typeof JqlQueryOrderByClauseSchema.infer

export const JqlQuerySchema = type({
  'orderBy?': JqlQueryOrderByClauseSchema,
  'where?': JqlQueryClauseSchema,
  '+': 'reject',
}).describe('A parsed JQL query.')

export type JqlQuerySchema = typeof JqlQuerySchema.infer

export const LegacyJackson1ListAttachmentSchema = type(AttachmentSchema).array()

export type LegacyJackson1ListAttachmentSchema = typeof LegacyJackson1ListAttachmentSchema.infer

export const LegacyJackson1ListColumnItemSchema = type(ColumnItemSchema).array()

export type LegacyJackson1ListColumnItemSchema = typeof LegacyJackson1ListColumnItemSchema.infer

export const LegacyJackson1ListIssueEventSchema = type(IssueEventSchema).array()

export type LegacyJackson1ListIssueEventSchema = typeof LegacyJackson1ListIssueEventSchema.infer

export const LegacyJackson1ListIssueTypeWithStatusSchema = type(IssueTypeWithStatusSchema).array()

export type LegacyJackson1ListIssueTypeWithStatusSchema =
  typeof LegacyJackson1ListIssueTypeWithStatusSchema.infer

export const LegacyJackson1ListProjectSchema = type(ProjectSchema).array()

export type LegacyJackson1ListProjectSchema = typeof LegacyJackson1ListProjectSchema.infer

export const LegacyJackson1ListProjectComponentSchema = type(ProjectComponentSchema).array()

export type LegacyJackson1ListProjectComponentSchema =
  typeof LegacyJackson1ListProjectComponentSchema.infer

export const ProjectRoleDetailsSchema = type({
  'admin?': type('boolean').describe('Whether this role is the admin role for the project.'),
  'default?': type('boolean').describe('Whether this role is the default role for the project.'),
  'description?': type('string').describe('The description of the project role.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the project role.'),
  'name?': type('string').describe('The name of the project role.'),
  'roleConfigurable?': type('boolean').describe(
    'Whether the roles are configurable for this project.',
  ),
  'scope?': ScopeSchema.describe(
    'The scope of the role. Indicated for roles associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
  ),
  'self?': type('string.url').describe('The URL the project role details.'),
  'translatedName?': type('string').describe('The translated name of the project role.'),
  'type?': type("'DEFAULT' | 'GUEST_ROLE' | 'AI_AGENT_ROLE'").describe(
    'The type of the project role. This is "DEFAULT" or "GUEST\\_ROLE".',
  ),
  '+': 'reject',
}).describe('Details about a project role.')

export type ProjectRoleDetailsSchema = typeof ProjectRoleDetailsSchema.infer

export const LegacyJackson1ListProjectRoleDetailsSchema = type(ProjectRoleDetailsSchema).array()

export type LegacyJackson1ListProjectRoleDetailsSchema =
  typeof LegacyJackson1ListProjectRoleDetailsSchema.infer

export const ProjectTypeSchema = type({
  'color?': type('string').describe('The color of the project type.'),
  'descriptionI18nKey?': type('string').describe("The key of the project type's description."),
  'formattedKey?': type('string').describe('The formatted key of the project type.'),
  'icon?': type('string').describe('The icon of the project type.'),
  'key?': type('string').describe('The key of the project type.'),
  '+': 'reject',
}).describe('Details about a project type.')

export type ProjectTypeSchema = typeof ProjectTypeSchema.infer

export const LegacyJackson1ListProjectTypeSchema = type(ProjectTypeSchema).array()

export type LegacyJackson1ListProjectTypeSchema = typeof LegacyJackson1ListProjectTypeSchema.infer

export const UserMigrationBeanSchema = type({
  'accountId?': 'string',
  'key?': 'string',
  'username?': 'string',
  '+': 'reject',
})

export type UserMigrationBeanSchema = typeof UserMigrationBeanSchema.infer

export const LegacyJackson1ListUserMigrationBeanSchema = type(UserMigrationBeanSchema).array()

export type LegacyJackson1ListUserMigrationBeanSchema =
  typeof LegacyJackson1ListUserMigrationBeanSchema.infer

export const LegacyJackson1ListVersionSchema = type(VersionSchema).array()

export type LegacyJackson1ListVersionSchema = typeof LegacyJackson1ListVersionSchema.infer

export const WorklogSchema = type({
  'author?': UserDetailsSchema.describe('Details of the user who created the worklog.'),
  'comment?': type('unknown').describe(
    'A comment about the worklog in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/). Optional when creating or updating a worklog.',
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The datetime on which the worklog was created.'),
  'id?': type('string').describe('The ID of the worklog record.'),
  'issueId?': type('string').describe('The ID of the issue this worklog is for.'),
  'properties?': type(EntityPropertySchema)
    .array()
    .describe(
      'Details of properties for the worklog. Optional when creating or updating a worklog.',
    ),
  'self?': type('string.url').describe('The URL of the worklog item.'),
  'started?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The datetime on which the worklog effort was started. Required when creating a worklog. Optional when updating a worklog.',
  ),
  'timeSpent?': type('string').describe(
    "The time spent working on the issue as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). Required when creating a worklog if `timeSpentSeconds` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpentSecond` is provided.",
  ),
  'timeSpentSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The time in seconds spent working on the issue. Required when creating a worklog if `timeSpent` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpent` is provided.",
    ),
  'updateAuthor?': UserDetailsSchema.describe('Details of the user who last updated the worklog.'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The datetime on which the worklog was last updated.'),
  'visibility?': VisibilitySchema.describe(
    'Details about any restrictions in the visibility of the worklog. Optional when creating or updating a worklog.',
  ),
  '+': 'delete',
}).describe('Details of a worklog.')

export type WorklogSchema = typeof WorklogSchema.infer

export const LegacyJackson1ListWorklogSchema = type(WorklogSchema).array()

export type LegacyJackson1ListWorklogSchema = typeof LegacyJackson1ListWorklogSchema.infer

export const LicensedApplicationSchema = type({
  id: type('string').describe('The ID of the application.'),
  plan: type("'UNLICENSED' | 'FREE' | 'PAID'").describe('The licensing plan.'),
  '+': 'reject',
}).describe('Details about a licensed Jira application.')

export type LicensedApplicationSchema = typeof LicensedApplicationSchema.infer

export const LicenseSchema = type({
  applications: type(LicensedApplicationSchema)
    .array()
    .describe('The applications under this license.'),
  '+': 'reject',
}).describe('Details about a license for the Jira instance.')

export type LicenseSchema = typeof LicenseSchema.infer

export const LicenseMetricSchema = type({
  'key?': type('string').describe('The key of a specific license metric.'),
  'value?': type('string').describe(
    'The calculated value of a licence metric linked to the key. An example licence metric is the approximate number of user accounts.',
  ),
  '+': 'reject',
}).describe('A metric that provides insight into the active licence details')

export type LicenseMetricSchema = typeof LicenseMetricSchema.infer

export const LimitExceededResponseBeanSchema = type({
  'current_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'entity_type?': 'string',
  'error_code?': 'string',
  'limit_type?': 'string',
  'max_allowed_limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'message?': 'string',
  'scope_id?': 'string',
  '+': 'reject',
})

export type LimitExceededResponseBeanSchema = typeof LimitExceededResponseBeanSchema.infer

export const LinkIssueRequestJsonBeanSchema = type({
  'comment?': CommentSchema,
  inwardIssue: LinkedIssueSchema,
  outwardIssue: LinkedIssueSchema,
  type: IssueLinkTypeSchema,
  '+': 'reject',
})

export type LinkIssueRequestJsonBeanSchema = typeof LinkIssueRequestJsonBeanSchema.infer

export const LocaleSchema = type({
  'locale?': type('string').describe(
    'The locale code. The Java the locale format is used: a two character language code (ISO 639), an underscore, and two letter country code (ISO 3166). For example, en\\_US represents a locale of English (United States). Required on create.',
  ),
  '+': 'reject',
}).describe('Details of a locale.')

export type LocaleSchema = typeof LocaleSchema.infer

export const WorkflowAssociationStatusMappingSchema = type({
  'newStatusId?': 'string',
  'oldStatusId?': 'string',
  '+': 'reject',
})

export type WorkflowAssociationStatusMappingSchema =
  typeof WorkflowAssociationStatusMappingSchema.infer

export const MappingsByIssueTypeOverrideSchema = type({
  'issueTypeId?': 'string',
  'statusMappings?': type(WorkflowAssociationStatusMappingSchema).array(),
  '+': 'reject',
}).describe(
  "The mappings for migrating issues from old statuses to new statuses when switching from one workflow scheme to another. This field is required if any statuses in the current project's workflows would no longer exist in the target workflow scheme. Each mapping defines how to update issues from an old status to the corresponding new status in the issue’s new workflow.",
)

export type MappingsByIssueTypeOverrideSchema = typeof MappingsByIssueTypeOverrideSchema.infer

export const MappingsByWorkflowSchema = type({
  newWorkflowId: type('string').describe('The ID of the new workflow.'),
  oldWorkflowId: type('string').describe('The ID of the old workflow.'),
  statusMappings: type(WorkflowAssociationStatusMappingSchema)
    .array()
    .describe('The list of status mappings.'),
  '+': 'reject',
}).describe(
  "The status mappings by workflows. Status mappings are required when the new workflow for an issue type doesn't contain all statuses that the old workflow has. Status mappings can be provided by a combination of `statusMappingsByWorkflows` and `statusMappingsByIssueTypeOverride`.",
)

export type MappingsByWorkflowSchema = typeof MappingsByWorkflowSchema.infer

export const MinimalFieldSchemeToFieldsPartialFailureSchema = type({
  'error?': 'string',
  fieldId: 'string',
  schemeId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  success: 'boolean',
  '+': 'reject',
}).describe('Minimal partial failure result when updating field scheme to fields associations.')

export type MinimalFieldSchemeToFieldsPartialFailureSchema =
  typeof MinimalFieldSchemeToFieldsPartialFailureSchema.infer

export const MinimalFieldSchemeToFieldsResponseSchema = type({
  results: type(MinimalFieldSchemeToFieldsPartialFailureSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
}).describe('Minimal response for updating field scheme to fields associations.')

export type MinimalFieldSchemeToFieldsResponseSchema =
  typeof MinimalFieldSchemeToFieldsResponseSchema.infer

export const MoveFieldBeanSchema = type({
  'after?': type('string.url').describe(
    "The ID of the screen tab field after which to place the moved screen tab field. Required if `position` isn't provided.",
  ),
  'position?': type("'Earlier' | 'Later' | 'First' | 'Last'").describe(
    "The named position to which the screen tab field should be moved. Required if `after` isn't provided.",
  ),
  '+': 'reject',
})

export type MoveFieldBeanSchema = typeof MoveFieldBeanSchema.infer

export const MultiIssueEntityPropertiesSchema = type({
  'issues?': type(IssueEntityPropertiesForMultiUpdateSchema)
    .array()
    .describe('A list of issue IDs and their respective properties.'),
  '+': 'reject',
}).describe(
  'A list of issues and their respective properties to set or update. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
)

export type MultiIssueEntityPropertiesSchema = typeof MultiIssueEntityPropertiesSchema.infer

export const ResourceSchema = type({
  'contentAsByteArray?': 'string[]',
  'description?': 'string',
  'file?': 'File',
  'filename?': 'string',
  'inputStream?': type({}),
  'open?': 'boolean',
  'readable?': 'boolean',
  'uri?': 'string.url',
  'url?': 'string.url',
  '+': 'reject',
})

export type ResourceSchema = typeof ResourceSchema.infer

export const MultipartFileSchema = type({
  'bytes?': 'string[]',
  'contentType?': 'string',
  'empty?': 'boolean',
  'inputStream?': type({}),
  'name?': 'string',
  'originalFilename?': 'string',
  'resource?': ResourceSchema,
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type MultipartFileSchema = typeof MultipartFileSchema.infer

export const MultipleCustomFieldValuesUpdateSchema = type({
  customField: type('string').describe(
    'The ID or key of the custom field. For example, `customfield_10010`.',
  ),
  issueIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The list of issue IDs.'),
  value: type('unknown').describe(
    'The value for the custom field. The value must be compatible with the [custom field type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#data-types) as follows:\n\n *  `string` the value must be a string.\n *  `number` the value must be a number.\n *  `datetime` the value must be a string that represents a date in the ISO format or the simplified extended ISO format. For example, `"2023-01-18T12:00:00-03:00"` or `"2023-01-18T12:00:00.000Z"`. However, the milliseconds part is ignored.\n *  `user` the value must be an object that contains the `accountId` field.\n *  `group` the value must be an object that contains the group `name` or `groupId` field. Because group names can change, we recommend using `groupId`.\n\nA list of appropriate values must be provided if the field is of the `list` [collection type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#collection-types).',
  ),
  '+': 'reject',
}).describe('A custom field and its new value with a list of issue to update.')

export type MultipleCustomFieldValuesUpdateSchema =
  typeof MultipleCustomFieldValuesUpdateSchema.infer

export const MultipleCustomFieldValuesUpdateDetailsSchema = type({
  'updates?': type(MultipleCustomFieldValuesUpdateSchema).array(),
  '+': 'reject',
}).describe('List of updates for a custom fields.')

export type MultipleCustomFieldValuesUpdateDetailsSchema =
  typeof MultipleCustomFieldValuesUpdateDetailsSchema.infer

export const NewUserDetailsSchema = type({
  'applicationKeys?': type('string[]').describe('Deprecated, do not use.'),
  'displayName?': type('string').describe(
    'This property is no longer available. If the user has an Atlassian account, their display name is not changed. If the user does not have an Atlassian account, they are sent an email asking them set up an account.',
  ),
  emailAddress: type('string').describe('The email address for the user.'),
  'key?': type('string').describe(
    'This property is no longer available. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'name?': type('string').describe(
    'This property is no longer available. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'password?': type('string').describe(
    'This property is no longer available. If the user has an Atlassian account, their password is not changed. If the user does not have an Atlassian account, they are sent an email asking them set up an account.',
  ),
  products: type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Products the new user has access to. Valid products are: jira-core, jira-servicedesk, jira-product-discovery, jira-software. To create a user without product access, set this field to be an empty array.',
    ),
  'self?': type('string').describe('The URL of the user.'),
  '+': 'delete',
}).describe('The user details.')

export type NewUserDetailsSchema = typeof NewUserDetailsSchema.infer

export const RestrictedPermissionSchema = type({
  'id?': type('string').describe(
    'The ID of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
  ),
  'key?': type('string').describe(
    'The key of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
  ),
  '+': 'delete',
}).describe('Details of the permission.')

export type RestrictedPermissionSchema = typeof RestrictedPermissionSchema.infer

export const NotificationRecipientsRestrictionsSchema = type({
  'groupIds?': type('string[]').describe(
    'List of groupId memberships required to receive the notification.',
  ),
  'groups?': type(GroupNameSchema)
    .array()
    .describe('List of group memberships required to receive the notification.'),
  'permissions?': type(RestrictedPermissionSchema)
    .array()
    .describe('List of permissions required to receive the notification.'),
  '+': 'reject',
}).describe('Details of the group membership or permissions needed to receive the notification.')

export type NotificationRecipientsRestrictionsSchema =
  typeof NotificationRecipientsRestrictionsSchema.infer

export const NotificationRecipientsSchema = type({
  'assignee?': type('boolean').describe(
    "Whether the notification should be sent to the issue's assignees.",
  ),
  'groupIds?': type('string[]').describe('List of groupIds to receive the notification.'),
  'groups?': type(GroupNameSchema).array().describe('List of groups to receive the notification.'),
  'reporter?': type('boolean').describe(
    "Whether the notification should be sent to the issue's reporter.",
  ),
  'users?': type(UserDetailsSchema).array().describe('List of users to receive the notification.'),
  'voters?': type('boolean').describe(
    "Whether the notification should be sent to the issue's voters.",
  ),
  'watchers?': type('boolean').describe(
    "Whether the notification should be sent to the issue's watchers.",
  ),
  '+': 'delete',
}).describe('Details of the users and groups to receive the notification.')

export type NotificationRecipientsSchema = typeof NotificationRecipientsSchema.infer

export const NotificationSchema = type({
  'htmlBody?': type('string').describe('The HTML body of the email notification for the issue.'),
  'restrict?': NotificationRecipientsRestrictionsSchema.describe(
    'Restricts the notifications to users with the specified permissions.',
  ),
  'subject?': type('string').describe(
    'The subject of the email notification for the issue. If this is not specified, then the subject is set to the issue key and summary.',
  ),
  'textBody?': type('string').describe(
    'The plain text body of the email notification for the issue.',
  ),
  'to?': NotificationRecipientsSchema.describe(
    'The recipients of the email notification for the issue.',
  ),
  '+': 'delete',
}).describe('Details about a notification.')

export type NotificationSchema = typeof NotificationSchema.infer

export const NotificationEventSchema = scope({
  NotificationEventSchema: [
    {
      'description?': ['string', '@', 'The description of the event.'],
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The ID of the event. The event can be a [Jira system event](https://confluence.atlassian.com/x/8YdKLg#Creatinganotificationscheme-eventsEvents) or a [custom event](https://confluence.atlassian.com/x/AIlKLg).',
        ),
      'name?': ['string', '@', 'The name of the event.'],
      'templateEvent?': [
        'NotificationEventSchema',
        '@',
        'The template of the event. Only custom events configured by Jira administrators have template.',
      ],
      '+': 'reject',
    },
    '@',
    'Details about a notification event.',
  ],
}).export().NotificationEventSchema

export type NotificationEventSchema = typeof NotificationEventSchema.infer

export const NotificationSchemeEventSchema = type({
  'event?': NotificationEventSchema,
  'notifications?': type(EventNotificationSchema).array(),
  '+': 'reject',
}).describe('Details about a notification scheme event.')

export type NotificationSchemeEventSchema = typeof NotificationSchemeEventSchema.infer

export const NotificationSchemeSchema = type({
  'description?': type('string').describe('The description of the notification scheme.'),
  'expand?': type('string').describe(
    'Expand options that include additional notification scheme details in the response.',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the notification scheme.'),
  'name?': type('string').describe('The name of the notification scheme.'),
  'notificationSchemeEvents?': type(NotificationSchemeEventSchema)
    .array()
    .describe('The notification events and associated recipients.'),
  'projects?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The list of project IDs associated with the notification scheme.'),
  'scope?': ScopeSchema.describe('The scope of the notification scheme.'),
  'self?': 'string',
  '+': 'reject',
}).describe('Details about a notification scheme.')

export type NotificationSchemeSchema = typeof NotificationSchemeSchema.infer

export const NotificationSchemeAndProjectMappingJsonBeanSchema = type({
  'notificationSchemeId?': 'string',
  'projectId?': 'string',
  '+': 'reject',
})

export type NotificationSchemeAndProjectMappingJsonBeanSchema =
  typeof NotificationSchemeAndProjectMappingJsonBeanSchema.infer

export const NotificationSchemeIdSchema = type({
  id: type('string').describe('The ID of a notification scheme.'),
  '+': 'delete',
}).describe('The ID of a notification scheme.')

export type NotificationSchemeIdSchema = typeof NotificationSchemeIdSchema.infer

export const OperationMessageSchema = type({
  message: type('string').describe('The human-readable message that describes the result.'),
  statusCode: type('number.integer').describe('The status code of the response.'),
  '+': 'reject',
})

export type OperationMessageSchema = typeof OperationMessageSchema.infer

export const OrderOfCustomFieldOptionsSchema = type({
  'after?': type('string').describe(
    "The ID of the custom field option or cascading option to place the moved options after. Required if `position` isn't provided.",
  ),
  customFieldOptionIds: type('string[]').describe(
    'A list of IDs of custom field options to move. The order of the custom field option IDs in the list is the order they are given after the move. The list must contain custom field options or cascading options, but not both.',
  ),
  'position?': type("'First' | 'Last'").describe(
    "The position the custom field options should be moved to. Required if `after` isn't provided.",
  ),
  '+': 'reject',
}).describe('An ordered list of custom field option IDs and information on where to move them.')

export type OrderOfCustomFieldOptionsSchema = typeof OrderOfCustomFieldOptionsSchema.infer

export const OrderOfIssueTypesSchema = type({
  'after?': type('string').describe(
    "The ID of the issue type to place the moved issue types after. Required if `position` isn't provided.",
  ),
  issueTypeIds: type('string[]').describe(
    'A list of the issue type IDs to move. The order of the issue type IDs in the list is the order they are given after the move.',
  ),
  'position?': type("'First' | 'Last'").describe(
    "The position the issue types should be moved to. Required if `after` isn't provided.",
  ),
  '+': 'reject',
}).describe('An ordered list of issue type IDs and information about where to move them.')

export type OrderOfIssueTypesSchema = typeof OrderOfIssueTypesSchema.infer

export const PageBean2ComponentJsonBeanSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ComponentJsonBeanSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBean2ComponentJsonBeanSchema = typeof PageBean2ComponentJsonBeanSchema.infer

export const PageBean2FieldAssociationSchemeFieldSearchResultSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(FieldAssociationSchemeFieldSearchResultSchema)
    .array()
    .describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBean2FieldAssociationSchemeFieldSearchResultSchema =
  typeof PageBean2FieldAssociationSchemeFieldSearchResultSchema.infer

export const PageBean2FieldAssociationSchemeProjectSearchResultSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(FieldAssociationSchemeProjectSearchResultSchema)
    .array()
    .describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBean2FieldAssociationSchemeProjectSearchResultSchema =
  typeof PageBean2FieldAssociationSchemeProjectSearchResultSchema.infer

export const PageBean2GetFieldAssociationSchemeResponseSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(GetFieldAssociationSchemeResponseSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBean2GetFieldAssociationSchemeResponseSchema =
  typeof PageBean2GetFieldAssociationSchemeResponseSchema.infer

export const PageBean2GetProjectsWithFieldSchemesResponseSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(GetProjectsWithFieldSchemesResponseSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBean2GetProjectsWithFieldSchemesResponseSchema =
  typeof PageBean2GetProjectsWithFieldSchemesResponseSchema.infer

export const PageBean2JqlFunctionPrecomputationBeanSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(JqlFunctionPrecomputationBeanSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBean2JqlFunctionPrecomputationBeanSchema =
  typeof PageBean2JqlFunctionPrecomputationBeanSchema.infer

export const ProjectFieldBeanSchema = type({
  'description?': 'string',
  'fieldId?': 'string',
  'isRequired?': 'boolean',
  'projectId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'workTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type ProjectFieldBeanSchema = typeof ProjectFieldBeanSchema.infer

export const PageBean2ProjectFieldBeanSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ProjectFieldBeanSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBean2ProjectFieldBeanSchema = typeof PageBean2ProjectFieldBeanSchema.infer

export const PageBeanBulkContextualConfigurationSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(BulkContextualConfigurationSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanBulkContextualConfigurationSchema =
  typeof PageBeanBulkContextualConfigurationSchema.infer

export const PageBeanChangelogSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ChangelogSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanChangelogSchema = typeof PageBeanChangelogSchema.infer

export const PageBeanCommentSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(CommentSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanCommentSchema = typeof PageBeanCommentSchema.infer

export const PageBeanComponentWithIssueCountSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ComponentWithIssueCountSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanComponentWithIssueCountSchema =
  typeof PageBeanComponentWithIssueCountSchema.infer

export const PageBeanContextSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ContextSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanContextSchema = typeof PageBeanContextSchema.infer

export const PageBeanContextDefaultValuesSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ContextDefaultValuesSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanContextDefaultValuesSchema = typeof PageBeanContextDefaultValuesSchema.infer

export const PageBeanContextForProjectAndIssueTypeSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ContextForProjectAndIssueTypeSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanContextForProjectAndIssueTypeSchema =
  typeof PageBeanContextForProjectAndIssueTypeSchema.infer

export const PageBeanContextualConfigurationSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ContextualConfigurationSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanContextualConfigurationSchema =
  typeof PageBeanContextualConfigurationSchema.infer

export const PageBeanCustomFieldContextSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(CustomFieldContextSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanCustomFieldContextSchema = typeof PageBeanCustomFieldContextSchema.infer

export const PageBeanCustomFieldContextDefaultValueSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(CustomFieldContextDefaultValueSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanCustomFieldContextDefaultValueSchema =
  typeof PageBeanCustomFieldContextDefaultValueSchema.infer

export const PageBeanCustomFieldContextOptionSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(CustomFieldContextOptionSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanCustomFieldContextOptionSchema =
  typeof PageBeanCustomFieldContextOptionSchema.infer

export const PageBeanCustomFieldContextProjectMappingSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(CustomFieldContextProjectMappingSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanCustomFieldContextProjectMappingSchema =
  typeof PageBeanCustomFieldContextProjectMappingSchema.infer

export const PageBeanDashboardSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(DashboardSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanDashboardSchema = typeof PageBeanDashboardSchema.infer

export const PageBeanFieldSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(FieldSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanFieldSchema = typeof PageBeanFieldSchema.infer

export const PageBeanFieldConfigurationDetailsSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(FieldConfigurationDetailsSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanFieldConfigurationDetailsSchema =
  typeof PageBeanFieldConfigurationDetailsSchema.infer

export const PageBeanFieldConfigurationIssueTypeItemSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(FieldConfigurationIssueTypeItemSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanFieldConfigurationIssueTypeItemSchema =
  typeof PageBeanFieldConfigurationIssueTypeItemSchema.infer

export const PageBeanFieldConfigurationItemSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(FieldConfigurationItemSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanFieldConfigurationItemSchema = typeof PageBeanFieldConfigurationItemSchema.infer

export const PageBeanFieldConfigurationSchemeSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(FieldConfigurationSchemeSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanFieldConfigurationSchemeSchema =
  typeof PageBeanFieldConfigurationSchemeSchema.infer

export const PageBeanFieldConfigurationSchemeProjectsSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(FieldConfigurationSchemeProjectsSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanFieldConfigurationSchemeProjectsSchema =
  typeof PageBeanFieldConfigurationSchemeProjectsSchema.infer

export const PageBeanFieldProjectAssociationSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(FieldProjectAssociationSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanFieldProjectAssociationSchema =
  typeof PageBeanFieldProjectAssociationSchema.infer

export const PageBeanFilterDetailsSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(FilterDetailsSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanFilterDetailsSchema = typeof PageBeanFilterDetailsSchema.infer

export const PageBeanGroupDetailsSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(GroupDetailsSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanGroupDetailsSchema = typeof PageBeanGroupDetailsSchema.infer

export const PageBeanIssueFieldOptionSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(IssueFieldOptionSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanIssueFieldOptionSchema = typeof PageBeanIssueFieldOptionSchema.infer

export const PageBeanIssueSecurityLevelMemberSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(IssueSecurityLevelMemberSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanIssueSecurityLevelMemberSchema =
  typeof PageBeanIssueSecurityLevelMemberSchema.infer

export const PageBeanIssueSecuritySchemeToProjectMappingSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(IssueSecuritySchemeToProjectMappingSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanIssueSecuritySchemeToProjectMappingSchema =
  typeof PageBeanIssueSecuritySchemeToProjectMappingSchema.infer

export const PageBeanIssueTypeSchemeSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(IssueTypeSchemeSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanIssueTypeSchemeSchema = typeof PageBeanIssueTypeSchemeSchema.infer

export const PageBeanIssueTypeSchemeMappingSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(IssueTypeSchemeMappingSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanIssueTypeSchemeMappingSchema = typeof PageBeanIssueTypeSchemeMappingSchema.infer

export const PageBeanIssueTypeSchemeProjectsSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(IssueTypeSchemeProjectsSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanIssueTypeSchemeProjectsSchema =
  typeof PageBeanIssueTypeSchemeProjectsSchema.infer

export const PageBeanIssueTypeScreenSchemeSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(IssueTypeScreenSchemeSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanIssueTypeScreenSchemeSchema = typeof PageBeanIssueTypeScreenSchemeSchema.infer

export const PageBeanIssueTypeScreenSchemeItemSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(IssueTypeScreenSchemeItemSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanIssueTypeScreenSchemeItemSchema =
  typeof PageBeanIssueTypeScreenSchemeItemSchema.infer

export const PageBeanIssueTypeScreenSchemesProjectsSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(IssueTypeScreenSchemesProjectsSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanIssueTypeScreenSchemesProjectsSchema =
  typeof PageBeanIssueTypeScreenSchemesProjectsSchema.infer

export const PageBeanIssueTypeToContextMappingSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(IssueTypeToContextMappingSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanIssueTypeToContextMappingSchema =
  typeof PageBeanIssueTypeToContextMappingSchema.infer

export const PageBeanNotificationSchemeSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(NotificationSchemeSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanNotificationSchemeSchema = typeof PageBeanNotificationSchemeSchema.infer

export const PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(NotificationSchemeAndProjectMappingJsonBeanSchema)
    .array()
    .describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema =
  typeof PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema.infer

export const PageBeanPrioritySchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(PrioritySchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanPrioritySchema = typeof PageBeanPrioritySchema.infer

export const PriorityWithSequenceSchema = type({
  'description?': type('string').describe('The description of the issue priority.'),
  'iconUrl?': type('string').describe('The URL of the icon for the issue priority.'),
  'id?': type('string').describe('The ID of the issue priority.'),
  'isDefault?': type('boolean').describe('Whether this priority is the default.'),
  'name?': type('string').describe('The name of the issue priority.'),
  'self?': type('string').describe('The URL of the issue priority.'),
  'sequence?': type('string').describe('The sequence of the issue priority.'),
  'statusColor?': type('string').describe('The color used to indicate the issue priority.'),
  '+': 'reject',
}).describe('An issue priority with sequence information.')

export type PriorityWithSequenceSchema = typeof PriorityWithSequenceSchema.infer

export const PageBeanPriorityWithSequenceSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(PriorityWithSequenceSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanPriorityWithSequenceSchema = typeof PageBeanPriorityWithSequenceSchema.infer

export const PageBeanProjectDetailsSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ProjectDetailsSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanProjectDetailsSchema = typeof PageBeanProjectDetailsSchema.infer

export const PrioritySchemeWithPaginatedPrioritiesAndProjectsSchema = type({
  'default?': 'boolean',
  'defaultPriorityId?': type('string').describe('The ID of the default issue priority.'),
  'description?': type('string').describe('The description of the priority scheme'),
  id: type('string').describe('The ID of the priority scheme.'),
  'isDefault?': 'boolean',
  name: type('string').describe('The name of the priority scheme'),
  'priorities?': PageBeanPriorityWithSequenceSchema.describe('The paginated list of priorities.'),
  'projects?': PageBeanProjectDetailsSchema.describe('The paginated list of projects.'),
  'self?': type('string').describe('The URL of the priority scheme.'),
  '+': 'delete',
}).describe('A priority scheme with paginated priorities and projects.')

export type PrioritySchemeWithPaginatedPrioritiesAndProjectsSchema =
  typeof PrioritySchemeWithPaginatedPrioritiesAndProjectsSchema.infer

export const PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjectsSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(PrioritySchemeWithPaginatedPrioritiesAndProjectsSchema)
    .array()
    .describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjectsSchema =
  typeof PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjectsSchema.infer

export const PageBeanProjectSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ProjectSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanProjectSchema = typeof PageBeanProjectSchema.infer

export const ResolutionJsonBeanSchema = type({
  'default?': 'boolean',
  'description?': 'string',
  'iconUrl?': 'string',
  'id?': 'string',
  'name?': 'string',
  'self?': 'string',
  '+': 'reject',
})

export type ResolutionJsonBeanSchema = typeof ResolutionJsonBeanSchema.infer

export const PageBeanResolutionJsonBeanSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ResolutionJsonBeanSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanResolutionJsonBeanSchema = typeof PageBeanResolutionJsonBeanSchema.infer

export const ScreenSchema = type({
  'description?': type('string').describe('The description of the screen.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the screen.'),
  'name?': type('string').describe('The name of the screen.'),
  'scope?': ScopeSchema.describe('The scope of the screen.'),
  '+': 'reject',
}).describe('A screen.')

export type ScreenSchema = typeof ScreenSchema.infer

export const PageBeanScreenSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ScreenSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanScreenSchema = typeof PageBeanScreenSchema.infer

export const ScreenTypesSchema = type({
  'create?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the create screen.'),
  default: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the default screen. Required when creating a screen scheme.'),
  'edit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the edit screen.'),
  'view?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the view screen.'),
  '+': 'reject',
}).describe('The IDs of the screens for the screen types of the screen scheme.')

export type ScreenTypesSchema = typeof ScreenTypesSchema.infer

export const ScreenSchemeSchema = type({
  'description?': type('string').describe('The description of the screen scheme.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the screen scheme.'),
  'issueTypeScreenSchemes?': PageBeanIssueTypeScreenSchemeSchema.describe(
    'Details of the issue type screen schemes associated with the screen scheme.',
  ),
  'name?': type('string').describe('The name of the screen scheme.'),
  'screens?': ScreenTypesSchema.describe(
    'The IDs of the screens for the screen types of the screen scheme.',
  ),
  '+': 'reject',
}).describe('A screen scheme.')

export type ScreenSchemeSchema = typeof ScreenSchemeSchema.infer

export const PageBeanScreenSchemeSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ScreenSchemeSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanScreenSchemeSchema = typeof PageBeanScreenSchemeSchema.infer

export const ScreenableTabSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the screen tab.'),
  name: type('string').describe(
    'The name of the screen tab. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('A screen tab.')

export type ScreenableTabSchema = typeof ScreenableTabSchema.infer

export const ScreenWithTabSchema = type({
  'description?': type('string').describe('The description of the screen.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the screen.'),
  'name?': type('string').describe('The name of the screen.'),
  'scope?': ScopeSchema.describe('The scope of the screen.'),
  'tab?': ScreenableTabSchema.describe('The tab for the screen.'),
  '+': 'reject',
}).describe('A screen with tab details.')

export type ScreenWithTabSchema = typeof ScreenWithTabSchema.infer

export const PageBeanScreenWithTabSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(ScreenWithTabSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanScreenWithTabSchema = typeof PageBeanScreenWithTabSchema.infer

export const SecurityLevelSchema = type({
  'description?': type('string').describe('The description of the issue level security item.'),
  'id?': type('string').describe('The ID of the issue level security item.'),
  'isDefault?': type('boolean').describe('Whether the issue level security item is the default.'),
  'issueSecuritySchemeId?': type('string').describe('The ID of the issue level security scheme.'),
  'name?': type('string').describe('The name of the issue level security item.'),
  'self?': type('string').describe('The URL of the issue level security item.'),
  '+': 'reject',
}).describe('Details of an issue level security item.')

export type SecurityLevelSchema = typeof SecurityLevelSchema.infer

export const PageBeanSecurityLevelSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(SecurityLevelSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanSecurityLevelSchema = typeof PageBeanSecurityLevelSchema.infer

export const SecurityLevelMemberSchema = type({
  holder: PermissionHolderSchema.describe(
    'The user or group being granted the permission. It consists of a `type` and a type-dependent `parameter`. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
  ),
  id: type('string').describe('The ID of the issue security level member.'),
  issueSecurityLevelId: type('string').describe('The ID of the issue security level.'),
  issueSecuritySchemeId: type('string').describe('The ID of the issue security scheme.'),
  'managed?': 'boolean',
  '+': 'delete',
}).describe('Issue security level member.')

export type SecurityLevelMemberSchema = typeof SecurityLevelMemberSchema.infer

export const PageBeanSecurityLevelMemberSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(SecurityLevelMemberSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanSecurityLevelMemberSchema = typeof PageBeanSecurityLevelMemberSchema.infer

export const SecuritySchemeWithProjectsSchema = type({
  'defaultLevel?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The default level ID of the issue security scheme.'),
  'description?': type('string').describe('The description of the issue security scheme.'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the issue security scheme.'),
  name: type('string').describe('The name of the issue security scheme.'),
  'projectIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The list of project IDs associated with the issue security scheme.'),
  self: type('string').describe('The URL of the issue security scheme.'),
  '+': 'delete',
}).describe('Details about an issue security scheme.')

export type SecuritySchemeWithProjectsSchema = typeof SecuritySchemeWithProjectsSchema.infer

export const PageBeanSecuritySchemeWithProjectsSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(SecuritySchemeWithProjectsSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanSecuritySchemeWithProjectsSchema =
  typeof PageBeanSecuritySchemeWithProjectsSchema.infer

export const PageBeanStringSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type('string[]').describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanStringSchema = typeof PageBeanStringSchema.infer

export const UiModificationDetailsSchema = type({
  'contexts?': type(UiModificationContextDetailsSchema)
    .array()
    .describe('List of contexts of the UI modification. The maximum number of contexts is 1000.'),
  'data?': type('string').describe(
    'The data of the UI modification. The maximum size of the data is 50000 characters.',
  ),
  'description?': type('string').describe(
    'The description of the UI modification. The maximum length is 255 characters.',
  ),
  id: type('string').describe('The ID of the UI modification.'),
  name: type('string').describe(
    'The name of the UI modification. The maximum length is 255 characters.',
  ),
  self: type('string').describe('The URL of the UI modification.'),
  '+': 'reject',
}).describe('The details of a UI modification.')

export type UiModificationDetailsSchema = typeof UiModificationDetailsSchema.infer

export const PageBeanUiModificationDetailsSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(UiModificationDetailsSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanUiModificationDetailsSchema = typeof PageBeanUiModificationDetailsSchema.infer

export const PageBeanUserSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(UserSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanUserSchema = typeof PageBeanUserSchema.infer

export const PageBeanUserDetailsSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(UserDetailsSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanUserDetailsSchema = typeof PageBeanUserDetailsSchema.infer

export const UserKeySchema = type({
  'accountId?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Returns *unknown* if the record is deleted and corrupted, for example, as the result of a server import.',
    ),
  'key?': type('string').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  '+': 'reject',
}).describe('List of user account IDs.')

export type UserKeySchema = typeof UserKeySchema.infer

export const PageBeanUserKeySchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(UserKeySchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanUserKeySchema = typeof PageBeanUserKeySchema.infer

export const PageBeanVersionSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(VersionSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanVersionSchema = typeof PageBeanVersionSchema.infer

export const WebhookSchema = type({
  events: type(
    type.enumerated(
      'jira:issue_created',
      'jira:issue_updated',
      'jira:issue_deleted',
      'comment_created',
      'comment_updated',
      'comment_deleted',
      'issue_property_set',
      'issue_property_deleted',
      'sprint_created',
      'sprint_updated',
      'sprint_closed',
      'sprint_deleted',
      'sprint_started',
      'jira:version_released',
      'jira:version_unreleased',
      'jira:version_created',
      'jira:version_moved',
      'jira:version_updated',
      'jira:version_merged',
      'jira:version_deleted',
    ),
  )
    .array()
    .describe('The Jira events that trigger the webhook.'),
  'expirationDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The date after which the webhook is no longer sent. Use [Extend webhook life](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-webhooks/#api-rest-api-3-webhook-refresh-put) to extend the date.',
    ),
  'fieldIdsFilter?': type(
    type('string').describe(
      'A list of field IDs. When the issue changelog contains any of the fields, the webhook <code>jira:issue_updated</code> is sent. If this parameter is not present, the app is notified about all field updates.',
    ),
  )
    .array()
    .describe(
      'A list of field IDs. When the issue changelog contains any of the fields, the webhook `jira:issue_updated` is sent. If this parameter is not present, the app is notified about all field updates.',
    ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the webhook.'),
  'issuePropertyKeysFilter?': type(
    type('string').describe(
      'A list of issue property keys. A change of those issue properties triggers the <code>issue_property_set</code> or <code>issue_property_deleted</code> webhooks. If this parameter is not present, the app is notified about all issue property updates.',
    ),
  )
    .array()
    .describe(
      'A list of issue property keys. A change of those issue properties triggers the `issue_property_set` or `issue_property_deleted` webhooks. If this parameter is not present, the app is notified about all issue property updates.',
    ),
  jqlFilter: type('string').describe(
    'The JQL filter that specifies which issues the webhook is sent for.',
  ),
  url: type('string').describe('The URL that specifies where the webhooks are sent.'),
  '+': 'reject',
}).describe('A webhook.')

export type WebhookSchema = typeof WebhookSchema.infer

export const PageBeanWebhookSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(WebhookSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanWebhookSchema = typeof PageBeanWebhookSchema.infer

export const PublishedWorkflowIdSchema = type({
  'entityId?': type('string').describe('The entity ID of the workflow.'),
  name: type('string').describe('The name of the workflow.'),
  '+': 'reject',
}).describe('Properties that identify a published workflow.')

export type PublishedWorkflowIdSchema = typeof PublishedWorkflowIdSchema.infer

export const WorkflowOperationsSchema = type({
  canDelete: type('boolean').describe('Whether the workflow can be deleted.'),
  canEdit: type('boolean').describe('Whether the workflow can be updated.'),
  '+': 'reject',
}).describe('Operations allowed on a workflow')

export type WorkflowOperationsSchema = typeof WorkflowOperationsSchema.infer

export const WorkflowSchemeIdNameSchema = type({
  id: type('string').describe('The ID of the workflow scheme.'),
  name: type('string').describe('The name of the workflow scheme.'),
  '+': 'reject',
}).describe('The ID and the name of the workflow scheme.')

export type WorkflowSchemeIdNameSchema = typeof WorkflowSchemeIdNameSchema.infer

export const WorkflowStatusSchema = type({
  id: type('string').describe('The ID of the issue status.'),
  name: type('string').describe('The name of the status in the workflow.'),
  'properties?': type({
    '[string]': type('unknown').describe(
      'Additional properties that modify the behavior of issues in this status. Supports the properties <code>jira.issue.editable</code> and <code>issueEditable</code> (deprecated) that indicate whether issues are editable.',
    ),
  }).describe(
    'Additional properties that modify the behavior of issues in this status. Supports the properties `jira.issue.editable` and `issueEditable` (deprecated) that indicate whether issues are editable.',
  ),
  '+': 'reject',
}).describe('Details of a workflow status.')

export type WorkflowStatusSchema = typeof WorkflowStatusSchema.infer

export const WorkflowSimpleConditionSchema = type({
  'configuration?': type({}).describe('EXPERIMENTAL. The configuration of the transition rule.'),
  nodeType: 'string',
  type: type('string').describe('The type of the transition rule.'),
}).describe('A workflow transition rule condition. This object returns `nodeType` as `simple`.')

export type WorkflowSimpleConditionSchema = typeof WorkflowSimpleConditionSchema.infer

export const WorkflowConditionSchema = scope({
  WorkflowSimpleConditionSchema: WorkflowSimpleConditionSchema,
  WorkflowConditionSchema: [
    [
      ['WorkflowSimpleConditionSchema', '&', { nodeType: "'simple'" }],
      '|',
      ['WorkflowCompoundConditionSchema', '&', { nodeType: "'compound'" }],
    ],
    '@',
    'The workflow transition rule conditions tree.',
  ],
  WorkflowCompoundConditionSchema: [
    {
      conditions: ['WorkflowConditionSchema[]', '@', 'The list of workflow conditions.'],
      nodeType: 'string',
      operator: ["'AND' | 'OR'", '@', 'The compound condition operator.'],
    },
    '@',
    'A compound workflow transition rule condition. This object returns `nodeType` as `compound`.',
  ],
}).export().WorkflowConditionSchema

export type WorkflowConditionSchema = typeof WorkflowConditionSchema.infer

export const WorkflowCompoundConditionSchema = scope({
  WorkflowSimpleConditionSchema: WorkflowSimpleConditionSchema,
  WorkflowConditionSchema: [
    [
      ['WorkflowSimpleConditionSchema', '&', { nodeType: "'simple'" }],
      '|',
      ['WorkflowCompoundConditionSchema', '&', { nodeType: "'compound'" }],
    ],
    '@',
    'The workflow transition rule conditions tree.',
  ],
  WorkflowCompoundConditionSchema: [
    {
      conditions: ['WorkflowConditionSchema[]', '@', 'The list of workflow conditions.'],
      nodeType: 'string',
      operator: ["'AND' | 'OR'", '@', 'The compound condition operator.'],
    },
    '@',
    'A compound workflow transition rule condition. This object returns `nodeType` as `compound`.',
  ],
}).export().WorkflowCompoundConditionSchema

export type WorkflowCompoundConditionSchema = typeof WorkflowCompoundConditionSchema.infer

export const WorkflowTransitionRuleSchema = type({
  'configuration?': type('unknown').describe(
    'EXPERIMENTAL. The configuration of the transition rule.',
  ),
  type: type('string').describe('The type of the transition rule.'),
  '+': 'reject',
}).describe('A workflow transition rule.')

export type WorkflowTransitionRuleSchema = typeof WorkflowTransitionRuleSchema.infer

export const WorkflowRulesSchema = type({
  'conditionsTree?': WorkflowConditionSchema,
  'postFunctions?': type(WorkflowTransitionRuleSchema)
    .array()
    .describe('The workflow post functions.'),
  'validators?': type(WorkflowTransitionRuleSchema).array().describe('The workflow validators.'),
  '+': 'reject',
}).describe('A collection of transition rules.')

export type WorkflowRulesSchema = typeof WorkflowRulesSchema.infer

export const TransitionScreenDetailsSchema = type({
  id: type('string').describe('The ID of the screen.'),
  'name?': type('string').describe('The name of the screen.'),
  '+': 'reject',
}).describe('The details of a transition screen.')

export type TransitionScreenDetailsSchema = typeof TransitionScreenDetailsSchema.infer

export const TransitionSchema = type({
  description: type('string').describe('The description of the transition.'),
  from: type(type('string').describe('The statuses the transition can start from.'))
    .array()
    .describe('The statuses the transition can start from.'),
  id: type('string').describe('The ID of the transition.'),
  name: type('string').describe('The name of the transition.'),
  'properties?': type({
    '[string]': type('unknown').describe('The properties of the transition.'),
  }).describe('The properties of the transition.'),
  'rules?': WorkflowRulesSchema,
  'screen?': TransitionScreenDetailsSchema,
  to: type('string').describe('The status the transition goes to.'),
  type: type("'global' | 'initial' | 'directed'").describe('The type of the transition.'),
  '+': 'reject',
}).describe('Details of a workflow transition.')

export type TransitionSchema = typeof TransitionSchema.infer

export const WorkflowSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation date of the workflow.'),
  description: type('string').describe('The description of the workflow.'),
  'hasDraftWorkflow?': type('boolean').describe('Whether the workflow has a draft version.'),
  id: PublishedWorkflowIdSchema,
  'isDefault?': type('boolean').describe('Whether this is the default workflow.'),
  'operations?': WorkflowOperationsSchema,
  'projects?': type(ProjectDetailsSchema)
    .array()
    .describe('The projects the workflow is assigned to, through workflow schemes.'),
  'schemes?': type(WorkflowSchemeIdNameSchema)
    .array()
    .describe('The workflow schemes the workflow is assigned to.'),
  'statuses?': type(WorkflowStatusSchema).array().describe('The statuses of the workflow.'),
  'transitions?': type(TransitionSchema).array().describe('The transitions of the workflow.'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last edited date of the workflow.'),
  '+': 'reject',
}).describe('Details about a workflow.')

export type WorkflowSchema = typeof WorkflowSchema.infer

export const PageBeanWorkflowSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(WorkflowSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanWorkflowSchema = typeof PageBeanWorkflowSchema.infer

export const PageBeanWorkflowSchemeSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(WorkflowSchemeSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanWorkflowSchemeSchema = typeof PageBeanWorkflowSchemeSchema.infer

export const WorkflowIdSchema = type({
  'draft?': type('boolean').describe(
    "**Deprecated:** Whether the workflow is in the draft state. The 'draft' parameter will be removed from this API on [November 2, 2026](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3147).",
  ),
  name: type('string').describe('The name of the workflow.'),
  '+': 'reject',
}).describe('Properties that identify a workflow.')

export type WorkflowIdSchema = typeof WorkflowIdSchema.infer

export const WorkflowTransitionRulesSchema = type({
  'conditions?': type(AppWorkflowTransitionRuleSchema)
    .array()
    .describe('The list of conditions within the workflow.'),
  'postFunctions?': type(AppWorkflowTransitionRuleSchema)
    .array()
    .describe('The list of post functions within the workflow.'),
  'validators?': type(AppWorkflowTransitionRuleSchema)
    .array()
    .describe('The list of validators within the workflow.'),
  workflowId: WorkflowIdSchema,
  '+': 'reject',
}).describe('A workflow with transition rules.')

export type WorkflowTransitionRulesSchema = typeof WorkflowTransitionRulesSchema.infer

export const PageBeanWorkflowTransitionRulesSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string.url').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string.url').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(WorkflowTransitionRulesSchema).array().describe('The list of items.'),
  '+': 'reject',
}).describe('A page of items.')

export type PageBeanWorkflowTransitionRulesSchema =
  typeof PageBeanWorkflowTransitionRulesSchema.infer

export const PageOfCommentsSchema = type({
  'comments?': type(CommentSchema).array().describe('The list of comments.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  '+': 'delete',
}).describe('A page of comments.')

export type PageOfCommentsSchema = typeof PageOfCommentsSchema.infer

export const PageOfCreateMetaIssueTypeWithFieldSchema = type({
  'fields?': type(FieldCreateMetadataSchema)
    .array()
    .describe('The collection of FieldCreateMetaBeans.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items to return per page.',
  ),
  'results?': type(FieldCreateMetadataSchema).array(),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of items in all pages.'),
  '+': 'delete',
}).describe('A page of CreateMetaIssueType with Field.')

export type PageOfCreateMetaIssueTypeWithFieldSchema =
  typeof PageOfCreateMetaIssueTypeWithFieldSchema.infer

export const PageOfCreateMetaIssueTypesSchema = type({
  'createMetaIssueType?': type(IssueTypeIssueCreateMetadataSchema).array(),
  'issueTypes?': type(IssueTypeIssueCreateMetadataSchema)
    .array()
    .describe('The list of CreateMetaIssueType.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items to return per page.',
  ),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of items in all pages.'),
  '+': 'delete',
}).describe('A page of CreateMetaIssueTypes.')

export type PageOfCreateMetaIssueTypesSchema = typeof PageOfCreateMetaIssueTypesSchema.infer

export const PageOfDashboardsSchema = type({
  'dashboards?': type(DashboardSchema).array().describe('List of dashboards.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of results that could be on the page.',
  ),
  'next?': type('string').describe('The URL of the next page of results, if any.'),
  'prev?': type('string').describe('The URL of the previous page of results, if any.'),
  'startAt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first item returned on the page.',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of results on the page.',
  ),
  '+': 'reject',
}).describe('A page containing dashboard details.')

export type PageOfDashboardsSchema = typeof PageOfDashboardsSchema.infer

export const PageOfStatusesSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string').describe('The URL of the next page of results, if any.'),
  'self?': type('string').describe('The URL of this page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned on the page.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of items that satisfy the search.'),
  'values?': type(JiraStatusSchema).array().describe('The list of items.'),
  '+': 'reject',
})

export type PageOfStatusesSchema = typeof PageOfStatusesSchema.infer

export const PageOfWorklogsSchema = type({
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of results that could be on the page.',
  ),
  'startAt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first item returned on the page.',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of results on the page.',
  ),
  'worklogs?': type(WorklogSchema).array().describe('List of worklogs.'),
  '+': 'delete',
}).describe('Paginated list of worklog details')

export type PageOfWorklogsSchema = typeof PageOfWorklogsSchema.infer

export const PageWithCursorGetPlanResponseForPageSchema = type({
  'cursor?': 'string',
  'last?': 'boolean',
  'nextPageCursor?': 'string',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'values?': type(GetPlanResponseForPageSchema).array(),
  '+': 'reject',
})

export type PageWithCursorGetPlanResponseForPageSchema =
  typeof PageWithCursorGetPlanResponseForPageSchema.infer

export const PageWithCursorGetTeamResponseForPageSchema = type({
  'cursor?': 'string',
  'last?': 'boolean',
  'nextPageCursor?': 'string',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'values?': type(GetTeamResponseForPageSchema).array(),
  '+': 'reject',
})

export type PageWithCursorGetTeamResponseForPageSchema =
  typeof PageWithCursorGetTeamResponseForPageSchema.infer

export const PaginatedResponseCommentSchema = type({
  'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'results?': type(CommentSchema).array(),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type PaginatedResponseCommentSchema = typeof PaginatedResponseCommentSchema.infer

export const PaginatedResponseFieldCreateMetadataSchema = type({
  'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'results?': type(FieldCreateMetadataSchema).array(),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type PaginatedResponseFieldCreateMetadataSchema =
  typeof PaginatedResponseFieldCreateMetadataSchema.infer

export const PaginatedResponseIssueTypeIssueCreateMetadataSchema = type({
  'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'results?': type(IssueTypeIssueCreateMetadataSchema).array(),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type PaginatedResponseIssueTypeIssueCreateMetadataSchema =
  typeof PaginatedResponseIssueTypeIssueCreateMetadataSchema.infer

export const ParameterRemovalDetailsSchema = type({
  'parameters?': type(type('string').describe('Set of parameter names to remove'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Set of parameter names to remove'),
  'schemeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the field scheme'),
  'workTypeIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Set of work type (issue type) IDs'),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Set of work type (issue type) IDs'),
  '+': 'reject',
})

export type ParameterRemovalDetailsSchema = typeof ParameterRemovalDetailsSchema.infer

export const ParsedJqlQuerySchema = type({
  'errors?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The list of syntax or validation errors.'),
  query: type('string').describe('The JQL query that was parsed and validated.'),
  'structure?': JqlQuerySchema.describe(
    'The syntax tree of the query. Empty if the query was invalid.',
  ),
  'warnings?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The list of warning messages'),
  '+': 'reject',
}).describe('Details of a parsed JQL query.')

export type ParsedJqlQuerySchema = typeof ParsedJqlQuerySchema.infer

export const ParsedJqlQueriesSchema = type({
  queries: type(ParsedJqlQuerySchema).array().describe('A list of parsed JQL queries.'),
  '+': 'reject',
}).describe('A list of parsed JQL queries.')

export type ParsedJqlQueriesSchema = typeof ParsedJqlQueriesSchema.infer

export const PermissionGrantSchema = type({
  'holder?': PermissionHolderSchema.describe(
    'The user or group being granted the permission. It consists of a `type`, a type-dependent `parameter` and a type-dependent `value`. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the permission granted details.'),
  'permission?': type('string').describe(
    'The permission to grant. This permission can be one of the built-in permissions or a custom permission added by an app. See [Built-in permissions](../api-group-permission-schemes/#built-in-permissions) in *Get all permission schemes* for more information about the built-in permissions. See the [project permission](https://developer.atlassian.com/cloud/jira/platform/modules/project-permission/) and [global permission](https://developer.atlassian.com/cloud/jira/platform/modules/global-permission/) module documentation for more information about custom permissions.',
  ),
  'self?': type('string.url').describe('The URL of the permission granted details.'),
  '+': 'delete',
}).describe('Details about a permission granted to a user or group.')

export type PermissionGrantSchema = typeof PermissionGrantSchema.infer

export const PermissionGrantsSchema = type({
  'expand?': type('string').describe(
    'Expand options that include additional permission grant details in the response.',
  ),
  'permissions?': type(PermissionGrantSchema).array().describe('Permission grants list.'),
  '+': 'reject',
}).describe('List of permission grants.')

export type PermissionGrantsSchema = typeof PermissionGrantsSchema.infer

export const PermissionSchemeSchema = type({
  'description?': type('string').describe('A description for the permission scheme.'),
  'expand?': type('string').describe('The expand options available for the permission scheme.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the permission scheme.'),
  name: type('string').describe('The name of the permission scheme. Must be unique.'),
  'permissions?': type(PermissionGrantSchema)
    .array()
    .describe(
      'The permission scheme to create or update. See [About permission schemes and grants](../api-group-permission-schemes/#about-permission-schemes-and-grants) for more information.',
    ),
  'scope?': ScopeSchema.describe('The scope of the permission scheme.'),
  'self?': type('string.url').describe('The URL of the permission scheme.'),
  '+': 'delete',
}).describe('Details of a permission scheme.')

export type PermissionSchemeSchema = typeof PermissionSchemeSchema.infer

export const PermissionSchemesSchema = type({
  'permissionSchemes?': type(PermissionSchemeSchema).array().describe('Permission schemes list.'),
  '+': 'reject',
}).describe('List of all permission schemes.')

export type PermissionSchemesSchema = typeof PermissionSchemesSchema.infer

export const UserPermissionSchema = type({
  'deprecatedKey?': type('boolean').describe(
    'Indicate whether the permission key is deprecated. Note that deprecated keys cannot be used in the `permissions parameter of Get my permissions. Deprecated keys are not returned by Get all permissions.`',
  ),
  'description?': type('string').describe('The description of the permission.'),
  'havePermission?': type('boolean').describe(
    'Whether the permission is available to the user in the queried context.',
  ),
  'id?': type('string').describe(
    'The ID of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
  ),
  'key?': type('string').describe(
    'The key of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
  ),
  'name?': type('string').describe('The name of the permission.'),
  'type?': type("'GLOBAL' | 'PROJECT'").describe('The type of the permission.'),
  '+': 'delete',
}).describe('Details of a permission and its availability to a user.')

export type UserPermissionSchema = typeof UserPermissionSchema.infer

export const PermissionsSchema = type({
  'permissions?': type({ '[string]': UserPermissionSchema }).describe('List of permissions.'),
  '+': 'reject',
}).describe('Details about permissions.')

export type PermissionsSchema = typeof PermissionsSchema.infer

export const PermissionsKeysBeanSchema = type({
  permissions: type('string[]').describe('A list of permission keys.'),
  '+': 'reject',
})

export type PermissionsKeysBeanSchema = typeof PermissionsKeysBeanSchema.infer

export const ProjectIdentifierBeanSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the project.'),
  'key?': type('string').describe('The key of the project.'),
  '+': 'reject',
}).describe('The identifiers for a project.')

export type ProjectIdentifierBeanSchema = typeof ProjectIdentifierBeanSchema.infer

export const PermittedProjectsSchema = type({
  'projects?': type(ProjectIdentifierBeanSchema).array().describe('A list of projects.'),
  '+': 'reject',
}).describe('A list of projects in which a user is granted permissions.')

export type PermittedProjectsSchema = typeof PermittedProjectsSchema.infer

export const PolicySummarySchema = type({
  'appliedProjectIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'id?': 'string',
  'isDefault?': 'boolean',
  'policyDescription?': 'string',
  'policyName?': 'string',
  'version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type PolicySummarySchema = typeof PolicySummarySchema.infer

export const PolicySummaryResponseSchema = type({
  'isLast?': 'boolean',
  'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'nextPageCursor?': 'string',
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'values?': type(PolicySummarySchema).array(),
  '+': 'reject',
})

export type PolicySummaryResponseSchema = typeof PolicySummaryResponseSchema.infer

export const PreviewRuleConfigurationSchema = type(
  type({
    'id?': type('string').describe(
      'A transient identifier for this element, unique within this response but not guaranteed to stable across requests.',
    ),
    'parameters?': type({
      '[string]': type('string').describe('The parameters of the rule.'),
    }).describe('The parameters of the rule.'),
    'ruleKey?': type('string').describe('The rule key of the rule.'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('Rule configuration for workflow transitions.')

export type PreviewRuleConfigurationSchema = typeof PreviewRuleConfigurationSchema.infer

export const PreviewConditionGroupConfigurationSchema = scope({
  PreviewRuleConfigurationSchema: PreviewRuleConfigurationSchema,
  PreviewConditionGroupConfigurationSchema: [
    [
      {
        'conditionGroups?': [
          'PreviewConditionGroupConfigurationSchema[]',
          '@',
          'The nested conditions of the condition group.',
        ],
        'conditions?': ['PreviewRuleConfigurationSchema[]', '@', 'The rules for this condition.'],
        'operation?': [
          "'ANY' | 'ALL'",
          '@',
          'Determines how the conditions in the group are evaluated. Accepts either `ANY` or `ALL`. If `ANY` is used, at least one condition in the group must be true for the group to evaluate to true. If `ALL` is used, all conditions in the group must be true for the group to evaluate to true.',
        ],
        '+': 'reject',
      },
      '|',
      'null',
    ],
    '@',
    'Condition group configuration for workflow transitions.',
  ],
}).export().PreviewConditionGroupConfigurationSchema

export type PreviewConditionGroupConfigurationSchema =
  typeof PreviewConditionGroupConfigurationSchema.infer

export const PreviewTriggerSchema = type({
  'id?': type('string').describe('The ID of the trigger.'),
  'ruleKey?': type('string').describe('The key of the trigger rule.'),
  '+': 'reject',
}).describe('Trigger configuration for workflow transitions.')

export type PreviewTriggerSchema = typeof PreviewTriggerSchema.infer

export const PriorityIdSchema = type({
  id: type('string').describe('The ID of the issue priority.'),
  '+': 'delete',
}).describe('The ID of an issue priority.')

export type PriorityIdSchema = typeof PriorityIdSchema.infer

export const PrioritySchemeChangesWithoutMappingsSchema = type({
  ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('Affected entity ids.'),
  '+': 'reject',
})

export type PrioritySchemeChangesWithoutMappingsSchema =
  typeof PrioritySchemeChangesWithoutMappingsSchema.infer

export const TaskProgressBeanJsonNodeSchema = type({
  'description?': type('string').describe('The description of the task.'),
  elapsedRuntime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The execution time of the task, in milliseconds.'),
  'finished?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A timestamp recording when the task was finished.'),
  id: type('string').describe('The ID of the task.'),
  lastUpdate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A timestamp recording when the task progress was last updated.'),
  'message?': type('string').describe('Information about the progress of the task.'),
  progress: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The progress of the task, as a percentage complete.'),
  'result?': JsonNodeSchema.describe('The result of the task execution.'),
  self: type('string.url').describe('The URL of the task.'),
  'started?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A timestamp recording when the task was started.'),
  status: type(
    "'ENQUEUED' | 'RUNNING' | 'COMPLETE' | 'FAILED' | 'CANCEL_REQUESTED' | 'CANCELLED' | 'DEAD'",
  ).describe('The status of the task.'),
  submitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A timestamp recording when the task was submitted.'),
  submittedBy: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the user who submitted the task.'),
  '+': 'reject',
}).describe('Details about a task.')

export type TaskProgressBeanJsonNodeSchema = typeof TaskProgressBeanJsonNodeSchema.infer

export const PrioritySchemeIdSchema = type({
  'id?': type('string').describe('The ID of the priority scheme.'),
  'task?': TaskProgressBeanJsonNodeSchema.describe('The in-progress issue migration task.'),
  '+': 'reject',
}).describe('The ID of a priority scheme.')

export type PrioritySchemeIdSchema = typeof PrioritySchemeIdSchema.infer

export const ProjectAndIssueTypePairSchema = type({
  issueTypeId: type('string').describe('The ID of the issue type.'),
  projectId: type('string').describe('The ID of the project.'),
  '+': 'reject',
}).describe('A project and issueType ID pair that identifies a status mapping.')

export type ProjectAndIssueTypePairSchema = typeof ProjectAndIssueTypePairSchema.infer

export const ProjectArchetypeSchema = type({
  'realType?':
    "'BUSINESS' | 'SOFTWARE' | 'PRODUCT_DISCOVERY' | 'SERVICE_DESK' | 'CUSTOMER_SERVICE' | 'OPS'",
  'style?': "'classic' | 'next-gen'",
  'type?':
    "'BUSINESS' | 'SOFTWARE' | 'PRODUCT_DISCOVERY' | 'SERVICE_DESK' | 'CUSTOMER_SERVICE' | 'OPS'",
  '+': 'reject',
})

export type ProjectArchetypeSchema = typeof ProjectArchetypeSchema.infer

export const ProjectAvatarsSchema = type({
  'custom?': type(AvatarSchema)
    .array()
    .describe('List of avatars added to Jira. These avatars may be deleted.'),
  'system?': type(AvatarSchema)
    .array()
    .describe('List of avatars included with Jira. These avatars cannot be deleted.'),
  '+': 'reject',
}).describe('List of project avatars.')

export type ProjectAvatarsSchema = typeof ProjectAvatarsSchema.infer

export const ProjectCustomTemplateCreateRequestDTOSchema = type({
  'details?': CustomTemplatesProjectDetailsSchema,
  'template?': CustomTemplateRequestDTOSchema,
  '+': 'reject',
}).describe('Request to create a project using a custom template')

export type ProjectCustomTemplateCreateRequestDTOSchema =
  typeof ProjectCustomTemplateCreateRequestDTOSchema.infer

export const ProjectDataPolicySchema = type({
  'anyContentBlocked?': type('boolean').describe(
    'Whether the project contains any content inaccessible to the requesting application.',
  ),
  '+': 'reject',
}).describe('Details about data policy.')

export type ProjectDataPolicySchema = typeof ProjectDataPolicySchema.infer

export const ProjectWithDataPolicySchema = type({
  'dataPolicy?': ProjectDataPolicySchema.describe('Data policy.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project ID.'),
  '+': 'reject',
}).describe('Details about data policies for a project.')

export type ProjectWithDataPolicySchema = typeof ProjectWithDataPolicySchema.infer

export const ProjectDataPoliciesSchema = type({
  'projectDataPolicies?': type(ProjectWithDataPolicySchema)
    .array()
    .describe('List of projects with data policies.'),
  '+': 'reject',
}).describe('Details about data policies for a list of projects.')

export type ProjectDataPoliciesSchema = typeof ProjectDataPoliciesSchema.infer

export const ProjectEmailAddressSchema = type({
  'emailAddress?': type('string').describe('The email address.'),
  'emailAddressStatus?': type('string[]').describe(
    'When using a custom domain, the status of the email address.',
  ),
  '+': 'reject',
}).describe("A project's sender email address.")

export type ProjectEmailAddressSchema = typeof ProjectEmailAddressSchema.infer

export const ProjectFeatureStateSchema = type({
  'state?': type("'ENABLED' | 'DISABLED' | 'COMING_SOON'").describe('The feature state.'),
  '+': 'reject',
}).describe('Details of the feature state.')

export type ProjectFeatureStateSchema = typeof ProjectFeatureStateSchema.infer

export const ProjectIdAssociationContextSchema = type(AssociationContextObjectSchema).and(
  type({
    'identifier?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
)

export type ProjectIdAssociationContextSchema = typeof ProjectIdAssociationContextSchema.infer

export const ProjectIdentifiersSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the created project.'),
  key: type('string').describe('The key of the created project.'),
  self: type('string.url').describe('The URL of the created project.'),
  '+': 'reject',
}).describe('Identifiers for a project.')

export type ProjectIdentifiersSchema = typeof ProjectIdentifiersSchema.infer

export const ProjectIdsSchema = type({
  projectIds: type('string[]').describe('The IDs of projects.'),
  '+': 'reject',
}).describe('A list of project IDs.')

export type ProjectIdsSchema = typeof ProjectIdsSchema.infer

export const ProjectIssueSecurityLevelsSchema = type({
  levels: type(SecurityLevelSchema).array().describe('Issue level security items list.'),
  '+': 'reject',
}).describe('List of issue level security items in a project.')

export type ProjectIssueSecurityLevelsSchema = typeof ProjectIssueSecurityLevelsSchema.infer

export const ProjectIssueTypesHierarchyLevelSchema = type({
  'entityId?': type('string.uuid').describe(
    'The ID of the issue type hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
  ),
  'issueTypes?': type(IssueTypeInfoSchema)
    .array()
    .describe('The list of issue types in the hierarchy level.'),
  'level?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The level of the issue type hierarchy level.',
  ),
  'name?': type('string').describe('The name of the issue type hierarchy level.'),
  '+': 'reject',
}).describe('Details of an issue type hierarchy level.')

export type ProjectIssueTypesHierarchyLevelSchema =
  typeof ProjectIssueTypesHierarchyLevelSchema.infer

export const ProjectIssueTypeHierarchySchema = type({
  'hierarchy?': type(ProjectIssueTypesHierarchyLevelSchema)
    .array()
    .describe('Details of an issue type hierarchy level.'),
  'projectId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the project.'),
  '+': 'reject',
}).describe('The hierarchy of issue types within a project.')

export type ProjectIssueTypeHierarchySchema = typeof ProjectIssueTypeHierarchySchema.infer

export const ProjectIssueTypeMappingSchema = type({
  issueTypeId: type('string').describe('The ID of the issue type.'),
  projectId: type('string').describe('The ID of the project.'),
  '+': 'reject',
}).describe('The project and issue type mapping.')

export type ProjectIssueTypeMappingSchema = typeof ProjectIssueTypeMappingSchema.infer

export const ProjectIssueTypeMappingsSchema = type({
  mappings: type(ProjectIssueTypeMappingSchema)
    .array()
    .describe('The project and issue type mappings.'),
  '+': 'reject',
}).describe('The project and issue type mappings.')

export type ProjectIssueTypeMappingsSchema = typeof ProjectIssueTypeMappingsSchema.infer

export const ProjectIssueTypeQueryContextSchema = type({
  'issueTypes?': type(type('string').describe('The set of issue type IDs.'))
    .array()
    .describe('The set of issue type IDs.'),
  'project?': type('string').describe('The ID of the project.'),
  '+': 'reject',
}).describe('Project and issue type context for workflow queries made using issue types.')

export type ProjectIssueTypeQueryContextSchema = typeof ProjectIssueTypeQueryContextSchema.infer

export const ProjectRoleActorsUpdateBeanSchema = type({
  'categorisedActors?': type({ '[string]': 'string[]' }).describe(
    'The actors to add to the project role.\n\nAdd groups using:\n\n *  `atlassian-group-role-actor` and a list of group names.\n *  `atlassian-group-role-actor-id` and a list of group IDs.\n\nAs a group\'s name can change, use of `atlassian-group-role-actor-id` is recommended. For example, `"atlassian-group-role-actor-id":["eef79f81-0b89-4fca-a736-4be531a10869","77f6ab39-e755-4570-a6ae-2d7a8df0bcb8"]`.\n\nAdd users using `atlassian-user-role-actor` and a list of account IDs. For example, `"atlassian-user-role-actor":["12345678-9abc-def1-2345-6789abcdef12", "abcdef12-3456-789a-bcde-f123456789ab"]`.',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the project role. Use [Get all project roles](#api-rest-api-3-role-get) to get a list of project role IDs.',
    ),
  '+': 'reject',
})

export type ProjectRoleActorsUpdateBeanSchema = typeof ProjectRoleActorsUpdateBeanSchema.infer

export const ProjectTemplateKeySchema = type({
  'key?': 'string',
  'uuid?': 'string.uuid',
  '+': 'reject',
})

export type ProjectTemplateKeySchema = typeof ProjectTemplateKeySchema.infer

export const ProjectTemplateModelSchema = type({
  'archetype?': ProjectArchetypeSchema,
  'defaultBoardView?': 'string',
  'description?': 'string',
  'liveTemplateProjectIdReference?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'projectTemplateKey?': ProjectTemplateKeySchema,
  'snapshotTemplate?': type({ '[string]': 'unknown' }),
  'templateGenerationOptions?': CustomTemplateOptionsSchema,
  'type?': "'LIVE' | 'SNAPSHOT'",
  '+': 'reject',
})

export type ProjectTemplateModelSchema = typeof ProjectTemplateModelSchema.infer

export const ProjectUsageSchema = type({
  'id?': type('string').describe('The project ID.'),
  '+': 'reject',
}).describe('The project.')

export type ProjectUsageSchema = typeof ProjectUsageSchema.infer

export const ProjectUsagePageSchema = type({
  'nextPageToken?': type('string').describe('Page token for the next page of project usages.'),
  'values?': type(ProjectUsageSchema).array().describe('The list of projects.'),
  '+': 'reject',
}).describe('A page of projects.')

export type ProjectUsagePageSchema = typeof ProjectUsagePageSchema.infer

export const PropertyKeySchema = type({
  'key?': type('string').describe('The key of the property.'),
  'self?': type('string').describe('The URL of the property.'),
  '+': 'reject',
}).describe('Property key details.')

export type PropertyKeySchema = typeof PropertyKeySchema.infer

export const PropertyKeysSchema = type({
  'keys?': type(PropertyKeySchema).array().describe('Property key details.'),
  '+': 'reject',
}).describe('List of property keys.')

export type PropertyKeysSchema = typeof PropertyKeysSchema.infer

export const StatusMappingSchema = type({
  issueTypeId: type('string').describe('The ID of the issue type.'),
  newStatusId: type('string').describe('The ID of the new status.'),
  statusId: type('string').describe('The ID of the status.'),
  '+': 'reject',
}).describe('Details about the mapping from a status to a new status for an issue type.')

export type StatusMappingSchema = typeof StatusMappingSchema.infer

export const PublishDraftWorkflowSchemeSchema = type({
  'statusMappings?': type(StatusMappingSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Mappings of statuses to new statuses for issue types.'),
  '+': 'reject',
}).describe('Details about the status mappings for publishing a draft workflow scheme.')

export type PublishDraftWorkflowSchemeSchema = typeof PublishDraftWorkflowSchemeSchema.infer

export const RedactionJobStatusResponseSchema = type({
  'bulkRedactionResponse?': BulkRedactionResponseSchema,
  'jobStatus?': "'PENDING' | 'IN_PROGRESS' | 'COMPLETED'",
  '+': 'reject',
})

export type RedactionJobStatusResponseSchema = typeof RedactionJobStatusResponseSchema.infer

export const StatusSchema = type({
  'icon?': IconSchema.describe(
    'Details of the icon representing the status. If not provided, no status icon displays in Jira.',
  ),
  'resolved?': type('boolean').describe(
    'Whether the item is resolved. If set to "true", the link to the issue is displayed in a strikethrough font, otherwise the link displays in normal font.',
  ),
  '+': 'delete',
}).describe('The status of the item.')

export type StatusSchema = typeof StatusSchema.infer

export const RemoteObjectSchema = type({
  'icon?': IconSchema.describe(
    'Details of the icon for the item. If no icon is defined, the default link icon is used in Jira.',
  ),
  'status?': StatusSchema.describe('The status of the item.'),
  'summary?': type('string').describe('The summary details of the item.'),
  title: type('string').describe('The title of the item.'),
  url: type('string').describe('The URL of the item.'),
  '+': 'delete',
}).describe('The linked item.')

export type RemoteObjectSchema = typeof RemoteObjectSchema.infer

export const RemoteIssueLinkSchema = type({
  'application?': ApplicationSchema.describe(
    'Details of the remote application the linked item is in.',
  ),
  'globalId?': type('string').describe(
    'The global ID of the link, such as the ID of the item on the remote system.',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the link.'),
  'object?': RemoteObjectSchema.describe('Details of the item linked to.'),
  'relationship?': type('string').describe(
    'Description of the relationship between the issue and the linked item.',
  ),
  'self?': type('string.url').describe('The URL of the link.'),
  '+': 'reject',
}).describe('Details of an issue remote link.')

export type RemoteIssueLinkSchema = typeof RemoteIssueLinkSchema.infer

export const RemoteIssueLinkIdentifiesSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the remote issue link, such as the ID of the item on the remote system.'),
  'self?': type('string').describe('The URL of the remote issue link.'),
  '+': 'reject',
}).describe('Details of the identifiers for a created or updated remote issue link.')

export type RemoteIssueLinkIdentifiesSchema = typeof RemoteIssueLinkIdentifiesSchema.infer

export const RemoteIssueLinkRequestSchema = type({
  'application?': ApplicationSchema.describe(
    'Details of the remote application the linked item is in. For example, trello.',
  ),
  'globalId?': type('string').describe(
    "An identifier for the remote item in the remote system. For example, the global ID for a remote item in Confluence would consist of the app ID and page ID, like this: `appId=456&pageId=123`.\n\nSetting this field enables the remote issue link details to be updated or deleted using remote system and item details as the record identifier, rather than using the record's Jira ID.\n\nThe maximum length is 255 characters.",
  ),
  object: RemoteObjectSchema.describe('Details of the item linked to.'),
  'relationship?': type('string').describe(
    'Description of the relationship between the issue and the linked item. If not set, the relationship description "links to" is used in Jira.',
  ),
  '+': 'delete',
}).describe('Details of a remote issue link.')

export type RemoteIssueLinkRequestSchema = typeof RemoteIssueLinkRequestSchema.infer

export const RemoveFieldAssociationsRequestItemSchema = type({
  schemeIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Set of scheme IDs from which to remove field associations'),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Set of scheme IDs from which to remove field associations'),
  '+': 'reject',
}).describe('Request item for removing field associations.')

export type RemoveFieldAssociationsRequestItemSchema =
  typeof RemoveFieldAssociationsRequestItemSchema.infer

export const RemoveFieldParametersResultErrorSchema = type({
  'code?': 'string',
  'message?': 'string',
  '+': 'reject',
}).describe('Error during remove field parameters operation.')

export type RemoveFieldParametersResultErrorSchema =
  typeof RemoveFieldParametersResultErrorSchema.infer

export const SuccessOrErrorResultsSchema = type({
  'error?': RemoveFieldParametersResultErrorSchema,
  'fieldId?': 'string',
  'schemeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'success?': 'boolean',
  'workTypeIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
})

export type SuccessOrErrorResultsSchema = typeof SuccessOrErrorResultsSchema.infer

export const RemoveFieldParametersResultSchema = type({
  'results?': type(SuccessOrErrorResultsSchema).array(),
  '+': 'reject',
}).describe('Result of remove field parameters operation.')

export type RemoveFieldParametersResultSchema = typeof RemoveFieldParametersResultSchema.infer

export const SimpleErrorCollectionSchema = type({
  'errorMessages?': type('string[]').describe(
    'The list of error messages produced by this operation. For example, "input parameter \'key\' must be provided"',
  ),
  'errors?': type({ '[string]': 'string' }).describe(
    'The list of errors by parameter returned by the operation. For example,"projectKey": "Project keys must start with an uppercase letter, followed by one or more uppercase alphanumeric characters."',
  ),
  'httpStatusCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SimpleErrorCollectionSchema = typeof SimpleErrorCollectionSchema.infer

export const RemoveOptionFromIssuesResultSchema = type({
  'errors?': SimpleErrorCollectionSchema.describe(
    'A collection of errors related to unchanged issues. The collection size is limited, which means not all errors may be returned.',
  ),
  'modifiedIssues?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The IDs of the modified issues.'),
  'unmodifiedIssues?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The IDs of the unchanged issues, those issues where errors prevent modification.'),
  '+': 'reject',
})

export type RemoveOptionFromIssuesResultSchema = typeof RemoveOptionFromIssuesResultSchema.infer

export const ReorderIssuePrioritiesSchema = type({
  'after?': type('string').describe(
    "The ID of the priority. Required if `position` isn't provided.",
  ),
  ids: type('string[]').describe(
    'The list of issue IDs to be reordered. Cannot contain duplicates nor after ID.',
  ),
  'position?': type('string').describe(
    "The position for issue priorities to be moved to. Required if `after` isn't provided.",
  ),
  '+': 'reject',
}).describe('Change the order of issue priorities.')

export type ReorderIssuePrioritiesSchema = typeof ReorderIssuePrioritiesSchema.infer

export const ReorderIssueResolutionsRequestSchema = type({
  'after?': type('string').describe(
    "The ID of the resolution. Required if `position` isn't provided.",
  ),
  ids: type('string[]').describe(
    'The list of resolution IDs to be reordered. Cannot contain duplicates nor after ID.',
  ),
  'position?': type('string').describe(
    "The position for issue resolutions to be moved to. Required if `after` isn't provided.",
  ),
  '+': 'reject',
}).describe('Change the order of issue resolutions.')

export type ReorderIssueResolutionsRequestSchema = typeof ReorderIssueResolutionsRequestSchema.infer

export const RequiredMappingByIssueTypeSchema = type({
  'issueTypeId?': type('string').describe('The ID of the issue type.'),
  'statusIds?': type(type('string').describe('The status IDs requiring mapping.'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The status IDs requiring mapping.'),
  '+': 'reject',
}).describe('The list of required status mappings by issue type.')

export type RequiredMappingByIssueTypeSchema = typeof RequiredMappingByIssueTypeSchema.infer

export const RequiredMappingByWorkflowsSchema = type({
  'sourceWorkflowId?': type('string').describe('The ID of the source workflow.'),
  'statusIds?': type(type('string').describe('The status IDs requiring mapping.'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The status IDs requiring mapping.'),
  'targetWorkflowId?': type('string').describe('The ID of the target workflow.'),
  '+': 'reject',
}).describe('The list of required status mappings by workflow.')

export type RequiredMappingByWorkflowsSchema = typeof RequiredMappingByWorkflowsSchema.infer

export const ResolutionSchema = type({
  'description?': type('string').describe('The description of the issue resolution.'),
  'id?': type('string').describe('The ID of the issue resolution.'),
  'name?': type('string').describe('The name of the issue resolution.'),
  'self?': type('string.url').describe('The URL of the issue resolution.'),
  '+': 'reject',
}).describe('Details of an issue resolution.')

export type ResolutionSchema = typeof ResolutionSchema.infer

export const ResolutionIdSchema = type({
  id: type('string').describe('The ID of the issue resolution.'),
  '+': 'delete',
}).describe('The ID of an issue resolution.')

export type ResolutionIdSchema = typeof ResolutionIdSchema.infer

export const RichTextSchema = type({
  'empty?': 'boolean',
  'emptyAdf?': 'boolean',
  'finalised?': 'boolean',
  'valueSet?': 'boolean',
})

export type RichTextSchema = typeof RichTextSchema.infer

export const SanitizedJqlQuerySchema = type({
  'accountId?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('The account ID of the user for whom sanitization was performed.'),
  'errors?': ErrorCollectionSchema.describe('The list of errors.'),
  'initialQuery?': type('string').describe('The initial query.'),
  'sanitizedQuery?': type('string | null').describe(
    'The sanitized query, if there were no errors.',
  ),
  '+': 'reject',
}).describe('Details of the sanitized JQL query.')

export type SanitizedJqlQuerySchema = typeof SanitizedJqlQuerySchema.infer

export const SanitizedJqlQueriesSchema = type({
  'queries?': type(SanitizedJqlQuerySchema).array().describe('The list of sanitized JQL queries.'),
  '+': 'reject',
}).describe('The sanitized JQL queries for the given account IDs.')

export type SanitizedJqlQueriesSchema = typeof SanitizedJqlQueriesSchema.infer

export const SaveProjectTemplateRequestSchema = type({
  'projectId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the target project'),
  'templateGenerationOptions?': CustomTemplateOptionsSchema,
  'templateType?': type("'LIVE' | 'SNAPSHOT'").describe(
    'The type of the template: LIVE | SNAPSHOT',
  ),
  '+': 'reject',
}).describe('The request details to generate template from a project')

export type SaveProjectTemplateRequestSchema = typeof SaveProjectTemplateRequestSchema.infer

export const SaveTemplateRequestSchema = type({
  'templateDescription?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('The description of the template'),
  'templateFromProjectRequest?': SaveProjectTemplateRequestSchema,
  'templateName?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the template'),
  '+': 'reject',
}).describe('Request to save a custom template')

export type SaveTemplateRequestSchema = typeof SaveTemplateRequestSchema.infer

export const SaveTemplateResponseSchema = type({
  'projectTemplateKey?': ProjectTemplateKeySchema,
  '+': 'reject',
})

export type SaveTemplateResponseSchema = typeof SaveTemplateResponseSchema.infer

export const ScreenDetailsSchema = type({
  'description?': type('string').describe(
    'The description of the screen. The maximum length is 255 characters.',
  ),
  name: type('string').describe(
    'The name of the screen. The name must be unique. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('Details of a screen.')

export type ScreenDetailsSchema = typeof ScreenDetailsSchema.infer

export const ScreenSchemeDetailsSchema = type({
  'description?': type('string').describe(
    'The description of the screen scheme. The maximum length is 255 characters.',
  ),
  name: type('string').describe(
    'The name of the screen scheme. The name must be unique. The maximum length is 255 characters.',
  ),
  screens: ScreenTypesSchema.describe(
    'The IDs of the screens for the screen types of the screen scheme. Only screens used in classic projects are accepted.',
  ),
  '+': 'reject',
}).describe('Details of a screen scheme.')

export type ScreenSchemeDetailsSchema = typeof ScreenSchemeDetailsSchema.infer

export const ScreenSchemeIdSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the screen scheme.'),
  '+': 'reject',
}).describe('The ID of a screen scheme.')

export type ScreenSchemeIdSchema = typeof ScreenSchemeIdSchema.infer

export const ScreenableFieldSchema = type({
  'id?': type('string').describe('The ID of the screen tab field.'),
  'name?': type('string').describe(
    'The name of the screen tab field. Required on create and update. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('A screen tab field.')

export type ScreenableFieldSchema = typeof ScreenableFieldSchema.infer

export const SearchAndReconcileRequestBeanSchema = type({
  'expand?': type('string').describe(
    'Use [expand](#expansion) to include additional information about issues in the response. Note that, unlike the majority of instances where `expand` is specified, `expand` is defined as a comma-delimited string of values. The expand options are:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `operations` Returns all possible operations for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent.\n *  `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each version of a field\'s value, with the highest numbered item representing the most recent version.\n\nExamples: `"names,changelog"` Returns the display name of each field as well as a list of recent updates to an issue.',
  ),
  'fields?': type('string[]').describe(
    'A list of fields to return for each issue. Use it to retrieve a subset of fields. This parameter accepts a comma-separated list. Expand options include:\n\n *  `*all` Returns all fields.\n *  `*navigable` Returns navigable fields.\n *  `id` Returns only issue IDs.\n *  Any issue field, prefixed with a dash to exclude.\n\nThe default is `id`.\n\nExamples:\n\n *  `summary,comment` Returns the summary and comments fields only.\n *  `*all,-comment` Returns all fields except comments.\n\nMultiple `fields` parameters can be included in a request.\n\nNote: By default, this resource returns IDs only. This differs from [GET issue](#api-rest-api-3-issue-issueIdOrKey-get) where the default is all fields.',
  ),
  'fieldsByKeys?': type('boolean').describe(
    'Reference fields by their key (rather than ID). The default is `false`.',
  ),
  'includeArchivedProjects?': type('boolean').describe(
    'Whether to also return issues that belong to archived projects. Archived projects are excluded by default. Requires *Browse projects* permission on the archived project. The default is `false`.',
  ),
  'jql?': type('string').describe(
    'A [JQL](https://confluence.atlassian.com/x/egORLQ) expression. For performance reasons, this parameter requires a bounded query. A bounded query is a query with a search restriction.\n\n *  Example of an unbounded query: `order by key desc`.\n *  Example of a bounded query: `assignee = currentUser() order by key`.\n\nAdditionally, `orderBy` clause can contain a maximum of 7 fields.',
  ),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items to return per page. To manage page size, API may return fewer items per page where a large number of fields are requested. The greatest number of items returned per page is achieved when requesting `id` or `key` only. It returns max 5000 issues.',
  ),
  'nextPageToken?': type('string').describe(
    'The token for a page to fetch that is not the first page. The first page has a `nextPageToken` of `null`. Use the `nextPageToken` to fetch the next page of issues.',
  ),
  'properties?': type('string[]').describe(
    'A list of up to 5 issue properties to include in the results. This parameter accepts a comma-separated list.',
  ),
  'reconcileIssues?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'Strong consistency issue ids to be reconciled with search results. Accepts max 50 ids. This list of ids should be consistent with each paginated request across different pages.',
    ),
  '+': 'reject',
})

export type SearchAndReconcileRequestBeanSchema = typeof SearchAndReconcileRequestBeanSchema.infer

export const SearchWarningLimitDetailsSchema = type({
  'actual?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The actual number of arguments supplied that exceeded the limit.'),
  'arguments?': type('string').describe('The arguments passed to the JQL clause.'),
  'clause?': type('string').describe(
    'The JQL clause that triggered the limit, e.g. issueHistory().',
  ),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The maximum number of arguments allowed for the clause.'),
  '+': 'reject',
}).describe('Experimental. Structured details about a JQL clause exceeding its argument limit.')

export type SearchWarningLimitDetailsSchema = typeof SearchWarningLimitDetailsSchema.infer

export const SearchWarningSchema = type({
  'details?': SearchWarningLimitDetailsSchema.describe(
    'Structured details about the warning, if available.',
  ),
  'message?': type('string').describe(
    'A human-readable explanation of the warning suitable for surfacing to end users.',
  ),
  'type?': type('string').describe('The type of warning, e.g. CLAUSE\\_LIMIT\\_EXCEEDED.'),
  '+': 'reject',
}).describe('Experimental. A warning returned alongside successful search results.')

export type SearchWarningSchema = typeof SearchWarningSchema.infer

export const SearchAndReconcileResultsSchema = type({
  'isLast?': type('boolean').describe(
    'Indicates whether this is the last page of the paginated response.',
  ),
  'issues?': type(IssueBeanSchema)
    .array()
    .describe('The list of issues found by the search or reconsiliation.'),
  'names?': type({ '[string]': 'string' }).describe(
    'The ID and name of each field in the search results.',
  ),
  'nextPageToken?': type('string').describe(
    'Continuation token to fetch the next page. If this result represents the last or the only page this token will be null. This token will expire in 7 days.',
  ),
  'schema?': type({ '[string]': JsonTypeBeanSchema }).describe(
    'The schema describing the field types in the search results.',
  ),
  'warnings?': type(SearchWarningSchema)
    .array()
    .describe(
      'Experimental. Warnings generated during the search, e.g. when a JQL clause exceeded its argument limit or when the result set was truncated due to an ingestion limit. This field is currently rolling out behind a feature flag and may be absent, empty, or change shape without notice until generally available.',
    ),
  '+': 'reject',
}).describe('The result of a JQL search with issues reconsilation.')

export type SearchAndReconcileResultsSchema = typeof SearchAndReconcileResultsSchema.infer

export const SearchAutoCompleteFilterSchema = type({
  'includeCollapsedFields?': type('boolean').describe(
    'Include collapsed fields for fields that have non-unique names.',
  ),
  'projectIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('List of project IDs used to filter the visible field details returned.'),
  '+': 'reject',
}).describe('Details of how to filter and list search auto complete information.')

export type SearchAutoCompleteFilterSchema = typeof SearchAutoCompleteFilterSchema.infer

export const SearchRequestBeanSchema = type({
  'expand?': type('string[]').describe(
    "Use [expand](#expansion) to include additional information about issues in the response. Note that, unlike the majority of instances where `expand` is specified, `expand` is defined as a list of values. The expand options are:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `operations` Returns all possible operations for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent.\n *  `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each version of a field's value, with the highest numbered item representing the most recent version.",
  ),
  'fields?': type('string[]').describe(
    'A list of fields to return for each issue, use it to retrieve a subset of fields. This parameter accepts a comma-separated list. Expand options include:\n\n *  `*all` Returns all fields.\n *  `*navigable` Returns navigable fields.\n *  Any issue field, prefixed with a minus to exclude.\n\nThe default is `*navigable`.\n\nExamples:\n\n *  `summary,comment` Returns the summary and comments fields only.\n *  `-description` Returns all navigable (default) fields except description.\n *  `*all,-comment` Returns all fields except comments.\n\nMultiple `fields` parameters can be included in a request.\n\nNote: All navigable fields are returned by default. This differs from [GET issue](#api-rest-api-3-issue-issueIdOrKey-get) where the default is all fields.',
  ),
  'fieldsByKeys?': type('boolean').describe(
    'Reference fields by their key (rather than ID). The default is `false`.',
  ),
  'jql?': type('string').describe('A [JQL](https://confluence.atlassian.com/x/egORLQ) expression.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items to return per page.',
  ),
  'properties?': type('string[]').describe(
    'A list of up to 5 issue properties to include in the results. This parameter accepts a comma-separated list.',
  ),
  'startAt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first item to return in the page of results (page offset). The base index is `0`.',
  ),
  'validateQuery?': type("'strict' | 'warn' | 'none' | 'true' | 'false'").describe(
    'Determines how to validate the JQL query and treat the validation results. Supported values:\n\n *  `strict` Returns a 400 response code if any errors are found, along with a list of all errors (and warnings).\n *  `warn` Returns all errors as warnings.\n *  `none` No validation is performed.\n *  `true` *Deprecated* A legacy synonym for `strict`.\n *  `false` *Deprecated* A legacy synonym for `warn`.\n\nThe default is `strict`.\n\nNote: If the JQL is not correctly formed a 400 response code is returned, regardless of the `validateQuery` value.',
  ),
  '+': 'reject',
})

export type SearchRequestBeanSchema = typeof SearchRequestBeanSchema.infer

export const SearchResultsSchema = type({
  'expand?': type('string').describe(
    'Expand options that include additional search result details in the response.',
  ),
  'issues?': type(IssueBeanSchema).array().describe('The list of issues found by the search.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of results that could be on the page.',
  ),
  'names?': type({ '[string]': 'string' }).describe(
    'The ID and name of each field in the search results.',
  ),
  'schema?': type({ '[string]': JsonTypeBeanSchema }).describe(
    'The schema describing the field types in the search results.',
  ),
  'startAt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first item returned on the page.',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of results on the page.',
  ),
  'warningMessages?': type('string[]').describe('Any warnings related to the JQL query.'),
  '+': 'reject',
}).describe('The result of a JQL search.')

export type SearchResultsSchema = typeof SearchResultsSchema.infer

export const SecuritySchemeSchema = type({
  'defaultSecurityLevelId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the default security level.'),
  'description?': type('string').describe('The description of the issue security scheme.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the issue security scheme.'),
  'levels?': type(SecurityLevelSchema).array(),
  'name?': type('string').describe('The name of the issue security scheme.'),
  'self?': type('string').describe('The URL of the issue security scheme.'),
  '+': 'reject',
}).describe('Details about a security scheme.')

export type SecuritySchemeSchema = typeof SecuritySchemeSchema.infer

export const SecuritySchemeIdSchema = type({
  id: type('string').describe('The ID of the issue security scheme.'),
  '+': 'delete',
}).describe('The ID of the issue security scheme.')

export type SecuritySchemeIdSchema = typeof SecuritySchemeIdSchema.infer

export const SecuritySchemeMembersRequestSchema = type({
  'members?': type(SecuritySchemeLevelMemberBeanSchema)
    .array()
    .describe(
      'The list of level members which should be added to the issue security scheme level.',
    ),
  securitySchemeLevelMembers: 'unknown',
  '+': 'reject',
}).describe('Details of issue security scheme level new members.')

export type SecuritySchemeMembersRequestSchema = typeof SecuritySchemeMembersRequestSchema.infer

export const SecuritySchemesSchema = type({
  'issueSecuritySchemes?': type(SecuritySchemeSchema).array().describe('List of security schemes.'),
  '+': 'reject',
}).describe('List of security schemes.')

export type SecuritySchemesSchema = typeof SecuritySchemesSchema.infer

export const ServerInformationSchema = type({
  'baseUrl?': type('string').describe('The base URL of the Jira instance.'),
  'buildDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the Jira version was built.'),
  'buildNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The build number of the Jira version.',
  ),
  'deploymentType?': type('string').describe(
    'The type of server deployment. This is always returned as *Cloud*.',
  ),
  'displayUrl?': type('string').describe('The display URL of the Jira instance.'),
  'displayUrlConfluence?': type('string').describe('The display URL of Confluence.'),
  'displayUrlServicedeskHelpCenter?': type('string').describe(
    'The display URL of the Servicedesk Help Center.',
  ),
  'healthChecks?': type(HealthCheckResultSchema)
    .array()
    .describe('Jira instance health check results. Deprecated and no longer returned.'),
  'scmInfo?': type('string').describe('The unique identifier of the Jira version.'),
  'serverTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time in Jira when this request was responded to.'),
  'serverTimeZone?': type('string').describe(
    'The default timezone of the Jira server. In a format known as Olson Time Zones, IANA Time Zones or TZ Database Time Zones.',
  ),
  'serverTitle?': type('string').describe('The name of the Jira instance.'),
  'version?': type('string').describe('The version of Jira.'),
  'versionNumbers?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('The major, minor, and revision version numbers of the Jira version.'),
  '+': 'reject',
}).describe('Details about the Jira instance.')

export type ServerInformationSchema = typeof ServerInformationSchema.infer

export const ServiceManagementNavigationInfoSchema = type({
  'queueCategory?': 'string',
  'queueId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'queueName?': 'string',
})

export type ServiceManagementNavigationInfoSchema =
  typeof ServiceManagementNavigationInfoSchema.infer

export const ServiceRegistryTierSchema = type({
  'description?': type('string | null').describe('tier description'),
  'id?': type('string.uuid').describe('tier ID'),
  'level?': type('number.integer').describe('tier level'),
  'name?': type('string | null').describe('tier name'),
  'nameKey?': type('string').describe('name key of the tier'),
})

export type ServiceRegistryTierSchema = typeof ServiceRegistryTierSchema.infer

export const ServiceRegistrySchema = type({
  'description?': type('string | null').describe('service description'),
  'id?': type('string.uuid').describe('service ID'),
  'name?': type('string').describe('service name'),
  'organizationId?': type('string').describe('organization ID'),
  'revision?': type('string').describe('service revision'),
  'serviceTier?': ServiceRegistryTierSchema,
})

export type ServiceRegistrySchema = typeof ServiceRegistrySchema.infer

export const SetDefaultLevelsRequestSchema = type({
  defaultValues: type(DefaultLevelValueSchema)
    .array()
    .describe('List of objects with issue security scheme ID and new default level ID.'),
  '+': 'delete',
}).describe('Details of new default levels.')

export type SetDefaultLevelsRequestSchema = typeof SetDefaultLevelsRequestSchema.infer

export const SetDefaultPriorityRequestSchema = type({
  id: type('string').describe(
    'The ID of the new default issue priority. Must be an existing ID or null. Setting this to null erases the default priority setting.',
  ),
  '+': 'reject',
}).describe('The new default issue priority.')

export type SetDefaultPriorityRequestSchema = typeof SetDefaultPriorityRequestSchema.infer

export const SetDefaultResolutionRequestSchema = type({
  id: type('string').describe(
    'The ID of the new default issue resolution. Must be an existing ID or null. Setting this to null erases the default resolution setting.',
  ),
  '+': 'reject',
}).describe('The new default issue resolution.')

export type SetDefaultResolutionRequestSchema = typeof SetDefaultResolutionRequestSchema.infer

export const SetProjectPoliciesRequestSchema = type({ 'policyIds?': 'string[]', '+': 'reject' })

export type SetProjectPoliciesRequestSchema = typeof SetProjectPoliciesRequestSchema.infer

export const SharePermissionInputBeanSchema = type({
  'accountId?': type('string').describe(
    'The user account ID that the filter is shared with. For a request, specify the `accountId` property for the user.',
  ),
  'groupId?': type('string').describe(
    'The ID of the group, which uniquely identifies the group across all Atlassian products.For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*. Cannot be provided with `groupname`.',
  ),
  'groupname?': type('string').describe(
    'The name of the group to share the filter with. Set `type` to `group`. Please note that the name of a group is mutable, to reliably identify a group use `groupId`.',
  ),
  'projectId?': type('string').describe(
    'The ID of the project to share the filter with. Set `type` to `project`.',
  ),
  'projectRoleId?': type('string').describe(
    'The ID of the project role to share the filter with. Set `type` to `projectRole` and the `projectId` for the project that the role is in.',
  ),
  'rights?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The rights for the share permission.',
  ),
  type: type("'user' | 'project' | 'group' | 'projectRole' | 'global' | 'authenticated'").describe(
    'The type of the share permission.Specify the type as follows:\n\n *  `user` Share with a user.\n *  `group` Share with a group. Specify `groupname` as well.\n *  `project` Share with a project. Specify `projectId` as well.\n *  `projectRole` Share with a project role in a project. Specify `projectId` and `projectRoleId` as well.\n *  `global` Share globally, including anonymous users. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.\n *  `authenticated` Share with all logged-in users. This shows as `loggedin` in the response. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.',
  ),
  '+': 'reject',
})

export type SharePermissionInputBeanSchema = typeof SharePermissionInputBeanSchema.infer

export const SimpleApplicationPropertyBeanSchema = type({
  'id?': type('string').describe('The ID of the application property.'),
  'value?': type('string').describe('The new value.'),
  '+': 'reject',
})

export type SimpleApplicationPropertyBeanSchema = typeof SimpleApplicationPropertyBeanSchema.infer

export const SoftwareNavigationInfoSchema = type({
  'boardId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'boardName?': 'string',
  'simpleBoard?': 'boolean',
  'totalBoardsInProject?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type SoftwareNavigationInfoSchema = typeof SoftwareNavigationInfoSchema.infer

export const StatePolicyRuleSchema = type({
  'description?': 'string',
  'domain?': 'string',
  'properties?': type({ '[string]': 'unknown' }),
  'ruleId?': 'string',
  'ruleTypeId?': 'string',
  '+': 'reject',
})

export type StatePolicyRuleSchema = typeof StatePolicyRuleSchema.infer

export const StatePolicyDocumentSchema = type({
  'id?': 'string',
  'isDefault?': 'boolean',
  'policyDescription?': 'string',
  'policyName?': 'string',
  'rulesByDomain?': type({ '[string]': type(StatePolicyRuleSchema).array() }),
  'version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type StatePolicyDocumentSchema = typeof StatePolicyDocumentSchema.infer

export const StatusCreateSchema = type({
  'description?': type('string').describe('The description of the status.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the status.'),
  statusCategory: type("'TODO' | 'IN_PROGRESS' | 'DONE'").describe('The category of the status.'),
  '+': 'reject',
}).describe('Details of the status being created.')

export type StatusCreateSchema = typeof StatusCreateSchema.infer

export const StatusCreateRequestSchema = type({
  scope: StatusScopeSchema,
  statuses: type(StatusCreateSchema).array().describe('Details of the statuses being created.'),
  '+': 'reject',
}).describe('Details of the statuses being created and their scope.')

export type StatusCreateRequestSchema = typeof StatusCreateRequestSchema.infer

export const StatusLayoutUpdateSchema = type({
  'approvalConfiguration?': ApprovalConfigurationSchema,
  'layout?': WorkflowLayoutSchema,
  properties: type({
    '[string]': type('string').describe('The properties for this status layout.'),
  }).describe('The properties for this status layout.'),
  statusReference: type('string').describe(
    'A unique ID which the status will use to refer to this layout configuration.',
  ),
  '+': 'delete',
}).describe('The statuses associated with this workflow.')

export type StatusLayoutUpdateSchema = typeof StatusLayoutUpdateSchema.infer

export const StatusMigrationSchema = type({
  newStatusReference: type('string').describe('The new status ID.'),
  oldStatusReference: type('string').describe('The old status ID.'),
  '+': 'delete',
}).describe('The mapping of old to new status ID.')

export type StatusMigrationSchema = typeof StatusMigrationSchema.infer

export const StatusMappingDTOSchema = type({
  issueTypeId: type('string').describe('The issue type for the status mapping.'),
  projectId: type('string').describe('The project for the status mapping.'),
  statusMigrations: type(StatusMigrationSchema)
    .array()
    .describe(
      'The list of old and new status ID mappings for the specified project and issue type.',
    ),
  '+': 'delete',
}).describe('The mapping of old to new status ID for a specific project and issue type.')

export type StatusMappingDTOSchema = typeof StatusMappingDTOSchema.infer

export const StatusMetadataSchema = type({
  'category?': type("'TODO' | 'IN_PROGRESS' | 'DONE'").describe('The category of the status.'),
  'id?': type('string').describe('The ID of the status.'),
  'name?': type('string').describe('The name of the status.'),
  '+': 'reject',
}).describe('The details of the statuses in the associated workflows.')

export type StatusMetadataSchema = typeof StatusMetadataSchema.infer

export const StatusProjectIssueTypeUsageSchema = type({
  'id?': type('string').describe('The issue type ID.'),
  '+': 'reject',
}).describe('The list of issue types.')

export type StatusProjectIssueTypeUsageSchema = typeof StatusProjectIssueTypeUsageSchema.infer

export const StatusProjectIssueTypeUsagePageSchema = type({
  'nextPageToken?': type('string').describe('Page token for the next page of issue type usages.'),
  'values?': type(StatusProjectIssueTypeUsageSchema).array().describe('The list of issue types.'),
  '+': 'reject',
}).describe('A page of issue types.')

export type StatusProjectIssueTypeUsagePageSchema =
  typeof StatusProjectIssueTypeUsagePageSchema.infer

export const StatusProjectIssueTypeUsageDTOSchema = type({
  'issueTypes?': StatusProjectIssueTypeUsagePageSchema,
  'projectId?': type('string').describe('The project ID.'),
  'statusId?': type('string').describe('The status ID.'),
  '+': 'reject',
}).describe('The issue types using this status in a project.')

export type StatusProjectIssueTypeUsageDTOSchema = typeof StatusProjectIssueTypeUsageDTOSchema.infer

export const StatusProjectUsageSchema = type({
  'id?': type('string').describe('The project ID.'),
  '+': 'reject',
}).describe('The project.')

export type StatusProjectUsageSchema = typeof StatusProjectUsageSchema.infer

export const StatusProjectUsagePageSchema = type({
  'nextPageToken?': type('string').describe('Page token for the next page of issue type usages.'),
  'values?': type(StatusProjectUsageSchema).array().describe('The list of projects.'),
  '+': 'reject',
}).describe('A page of projects.')

export type StatusProjectUsagePageSchema = typeof StatusProjectUsagePageSchema.infer

export const StatusProjectUsageDTOSchema = type({
  'projects?': StatusProjectUsagePageSchema,
  'statusId?': type('string').describe('The status ID.'),
  '+': 'reject',
}).describe('The projects using this status.')

export type StatusProjectUsageDTOSchema = typeof StatusProjectUsageDTOSchema.infer

export const StatusUpdateSchema = type({
  'description?': type('string').describe('The description of the status.'),
  id: type('string').describe('The ID of the status.'),
  name: type('string').describe('The name of the status.'),
  statusCategory: type("'TODO' | 'IN_PROGRESS' | 'DONE'").describe('The category of the status.'),
  '+': 'delete',
}).describe('Details of the status being updated.')

export type StatusUpdateSchema = typeof StatusUpdateSchema.infer

export const StatusUpdateRequestSchema = type({
  statuses: type(StatusUpdateSchema).array().describe('The list of statuses that will be updated.'),
  '+': 'reject',
}).describe('The list of statuses that will be updated.')

export type StatusUpdateRequestSchema = typeof StatusUpdateRequestSchema.infer

export const StatusWorkflowUsageWorkflowSchema = type({
  'id?': type('string').describe('The workflow ID.'),
  '+': 'reject',
}).describe('The worflow.')

export type StatusWorkflowUsageWorkflowSchema = typeof StatusWorkflowUsageWorkflowSchema.infer

export const StatusWorkflowUsagePageSchema = type({
  'nextPageToken?': type('string').describe('Page token for the next page of issue type usages.'),
  'values?': type(StatusWorkflowUsageWorkflowSchema).array().describe('The list of statuses.'),
  '+': 'reject',
}).describe('A page of workflows.')

export type StatusWorkflowUsagePageSchema = typeof StatusWorkflowUsagePageSchema.infer

export const StatusWorkflowUsageDTOSchema = type({
  'statusId?': type('string').describe('The status ID.'),
  'workflows?': StatusWorkflowUsagePageSchema,
  '+': 'reject',
}).describe('Workflows using the status.')

export type StatusWorkflowUsageDTOSchema = typeof StatusWorkflowUsageDTOSchema.infer

export const StatusesPerWorkflowSchema = type({
  'initialStatusId?': type('string').describe('The ID of the initial status for the workflow.'),
  'statuses?': type(type('string').describe('The status IDs associated with the workflow.'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The status IDs associated with the workflow.'),
  'workflowId?': type('string').describe('The ID of the workflow.'),
  '+': 'reject',
}).describe('The statuses associated with each workflow.')

export type StatusesPerWorkflowSchema = typeof StatusesPerWorkflowSchema.infer

export const StreamingResponseBodySchema = type({ '+': 'reject' })

export type StreamingResponseBodySchema = typeof StreamingResponseBodySchema.infer

export const StringListSchema = type({ '+': 'reject' })

export type StringListSchema = typeof StringListSchema.infer

export const SubmittedBulkOperationSchema = type({ 'taskId?': 'string', '+': 'reject' })

export type SubmittedBulkOperationSchema = typeof SubmittedBulkOperationSchema.infer

export const SuggestedMappingsForPrioritiesRequestBeanSchema = type({
  'add?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The ids of priorities being removed from the scheme.'),
  'remove?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The ids of priorities being removed from the scheme.'),
  '+': 'reject',
}).describe(
  "Details of changes to a priority scheme's priorities that require suggested priority mappings.",
)

export type SuggestedMappingsForPrioritiesRequestBeanSchema =
  typeof SuggestedMappingsForPrioritiesRequestBeanSchema.infer

export const SuggestedMappingsForProjectsRequestBeanSchema = type({
  'add?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The ids of projects being added to the scheme.'),
  '+': 'reject',
}).describe(
  "Details of changes to a priority scheme's projects that require suggested priority mappings.",
)

export type SuggestedMappingsForProjectsRequestBeanSchema =
  typeof SuggestedMappingsForProjectsRequestBeanSchema.infer

export const SuggestedMappingsRequestBeanSchema = type({
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of results that could be on the page.',
  ),
  'priorities?': SuggestedMappingsForPrioritiesRequestBeanSchema.describe(
    'The priority changes in the scheme.',
  ),
  'projects?': SuggestedMappingsForProjectsRequestBeanSchema.describe(
    'The project changes in the scheme.',
  ),
  'schemeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the priority scheme.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned on the page.'),
  '+': 'reject',
}).describe('Details of changes to a priority scheme that require suggested priority mappings.')

export type SuggestedMappingsRequestBeanSchema = typeof SuggestedMappingsRequestBeanSchema.infer

export const SystemAvatarsSchema = type({
  'system?': type(AvatarSchema).array().describe('A list of avatar details.'),
  '+': 'reject',
}).describe('List of system avatars.')

export type SystemAvatarsSchema = typeof SystemAvatarsSchema.infer

export const TaskProgressSchema = type({
  'description?': type('string').describe('The description of the task.'),
  elapsedRuntime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The execution time of the task, in milliseconds.'),
  'finished?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp recording when the task was finished.'),
  id: type('string').describe('The ID of the task.'),
  lastUpdate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp recording when the task progress was last updated.'),
  'message?': type('string').describe('Information about the progress of the task.'),
  progress: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The progress of the task, as a percentage complete.'),
  'result?': type('unknown').describe('The result of the task execution.'),
  self: type('string.url').describe('The URL of the task.'),
  'started?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp recording when the task was started.'),
  status: type(
    "'ENQUEUED' | 'RUNNING' | 'COMPLETE' | 'FAILED' | 'CANCEL_REQUESTED' | 'CANCELLED' | 'DEAD'",
  ).describe('The status of the task.'),
  'submitted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp recording when the task was submitted.'),
  submittedBy: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the user who submitted the task.'),
}).describe('Details about a task.')

export type TaskProgressSchema = typeof TaskProgressSchema.infer

export const TaskProgressBeanObjectSchema = type({
  'description?': type('string').describe('The description of the task.'),
  elapsedRuntime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The execution time of the task, in milliseconds.'),
  'finished?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A timestamp recording when the task was finished.'),
  id: type('string').describe('The ID of the task.'),
  lastUpdate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A timestamp recording when the task progress was last updated.'),
  'message?': type('string').describe('Information about the progress of the task.'),
  progress: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The progress of the task, as a percentage complete.'),
  'result?': type('unknown').describe('The result of the task execution.'),
  self: type('string.url').describe('The URL of the task.'),
  'started?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A timestamp recording when the task was started.'),
  status: type(
    "'ENQUEUED' | 'RUNNING' | 'COMPLETE' | 'FAILED' | 'CANCEL_REQUESTED' | 'CANCELLED' | 'DEAD'",
  ).describe('The status of the task.'),
  submitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A timestamp recording when the task was submitted.'),
  submittedBy: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the user who submitted the task.'),
  '+': 'reject',
}).describe('Details about a task.')

export type TaskProgressBeanObjectSchema = typeof TaskProgressBeanObjectSchema.infer

export const TaskProgressBeanRemoveOptionFromIssuesResultSchema = type({
  'description?': type('string').describe('The description of the task.'),
  elapsedRuntime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The execution time of the task, in milliseconds.'),
  'finished?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A timestamp recording when the task was finished.'),
  id: type('string').describe('The ID of the task.'),
  lastUpdate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A timestamp recording when the task progress was last updated.'),
  'message?': type('string').describe('Information about the progress of the task.'),
  progress: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The progress of the task, as a percentage complete.'),
  'result?': RemoveOptionFromIssuesResultSchema.describe('The result of the task execution.'),
  self: type('string.url').describe('The URL of the task.'),
  'started?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A timestamp recording when the task was started.'),
  status: type(
    "'ENQUEUED' | 'RUNNING' | 'COMPLETE' | 'FAILED' | 'CANCEL_REQUESTED' | 'CANCELLED' | 'DEAD'",
  ).describe('The status of the task.'),
  submitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A timestamp recording when the task was submitted.'),
  submittedBy: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the user who submitted the task.'),
  '+': 'reject',
}).describe('Details about a task.')

export type TaskProgressBeanRemoveOptionFromIssuesResultSchema =
  typeof TaskProgressBeanRemoveOptionFromIssuesResultSchema.infer

export const TimeTrackingProviderSchema = type({
  key: type('string').describe('The key for the time tracking provider. For example, *JIRA*.'),
  'name?': type('string').describe(
    'The name of the time tracking provider. For example, *JIRA provided time tracking*.',
  ),
  'url?': type('string').describe(
    'The URL of the configuration page for the time tracking provider app. For example, */example/config/url*. This property is only returned if the `adminPageKey` property is set in the module descriptor of the time tracking provider app.',
  ),
  '+': 'reject',
}).describe('Details about the time tracking provider.')

export type TimeTrackingProviderSchema = typeof TimeTrackingProviderSchema.infer

export const TransitionLinkSchema = type({
  'fromPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The from port number.',
  ),
  'fromStatusReference?': type('string').describe('The from status reference.'),
  'toPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The to port number.',
  ),
  '+': 'reject',
}).describe('Link information for workflow transitions.')

export type TransitionLinkSchema = typeof TransitionLinkSchema.infer

export const TransitionPreviewSchema = type({
  'actions?': type(PreviewRuleConfigurationSchema)
    .array()
    .describe('The post-functions of the transition.'),
  'conditions?': PreviewConditionGroupConfigurationSchema,
  'customIssueEventId?': type('string').describe('The custom issue event ID for the transition.'),
  'description?': type('string').describe('The description of the transition.'),
  'id?': type('string').describe('The ID of the transition.'),
  'links?': type(TransitionLinkSchema)
    .array()
    .describe(
      'The statuses the transition can start from, and the mapping of ports between the statuses.',
    ),
  'name?': type('string').describe('The name of the transition.'),
  'toStatusReference?': type('string').describe('The status the transition goes to.'),
  'transitionScreen?': PreviewRuleConfigurationSchema,
  'triggers?': type(PreviewTriggerSchema).array().describe('The triggers of the transition.'),
  'type?': type("'INITIAL' | 'GLOBAL' | 'DIRECTED'").describe('The transition type.'),
  'validators?': type(PreviewRuleConfigurationSchema)
    .array()
    .describe('The validators of the transition.'),
  '+': 'reject',
}).describe('Details about a workflow transition in preview context.')

export type TransitionPreviewSchema = typeof TransitionPreviewSchema.infer

export const TransitionUpdateDTOSchema = type({
  'actions?': type(WorkflowRuleConfigurationSchema)
    .array()
    .describe('The post-functions of the transition.'),
  'conditions?': ConditionGroupUpdateSchema,
  'customIssueEventId?': type('string').describe('The custom event ID of the transition.'),
  'description?': type('string').describe('The description of the transition.'),
  'id?': type('string').describe('The ID of the transition.'),
  'links?': type(WorkflowTransitionLinksSchema)
    .array()
    .describe(
      'The statuses the transition can start from, and the mapping of ports between the statuses.',
    ),
  'name?': type('string').describe('The name of the transition.'),
  'properties?': type({
    '[string]': type('string').describe('The properties of the transition.'),
  }).describe('The properties of the transition.'),
  'toStatusReference?': type('string').describe('The status the transition goes to.'),
  'transitionScreen?': WorkflowRuleConfigurationSchema,
  'triggers?': type(WorkflowTriggerSchema).array().describe('The triggers of the transition.'),
  'type?': type("'INITIAL' | 'GLOBAL' | 'DIRECTED'").describe('The transition type.'),
  'validators?': type(WorkflowRuleConfigurationSchema)
    .array()
    .describe('The validators of the transition.'),
  '+': 'delete',
}).describe('The transition update data.')

export type TransitionUpdateDTOSchema = typeof TransitionUpdateDTOSchema.infer

export const TransitionsSchema = type({
  'expand?': type('string').describe(
    'Expand options that include additional transitions details in the response.',
  ),
  'transitions?': type(IssueTransitionSchema).array().describe('List of issue transitions.'),
  '+': 'reject',
}).describe('List of issue transitions.')

export type TransitionsSchema = typeof TransitionsSchema.infer

export const UiModificationIdentifiersSchema = type({
  id: type('string').describe('The ID of the UI modification.'),
  self: type('string').describe('The URL of the UI modification.'),
  '+': 'reject',
}).describe('Identifiers for a UI modification.')

export type UiModificationIdentifiersSchema = typeof UiModificationIdentifiersSchema.infer

export const UnrestrictedUserEmailSchema = type({
  'accountId?': type('string').describe('The accountId of the user'),
  'email?': type('string').describe('The email of the user'),
  '+': 'delete',
})

export type UnrestrictedUserEmailSchema = typeof UnrestrictedUserEmailSchema.infer

export const UpdateCustomFieldDetailsSchema = type({
  'description?': type('string').describe(
    'The description of the custom field. The maximum length is 40000 characters.',
  ),
  'name?': type('string').describe(
    "The name of the custom field. It doesn't have to be unique. The maximum length is 255 characters.",
  ),
  'searcherKey?': type(
    "'com.atlassian.jira.plugin.system.customfieldtypes:cascadingselectsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:daterange' | 'com.atlassian.jira.plugin.system.customfieldtypes:datetimerange' | 'com.atlassian.jira.plugin.system.customfieldtypes:exactnumber' | 'com.atlassian.jira.plugin.system.customfieldtypes:exacttextsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:labelsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:multiselectsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:numberrange' | 'com.atlassian.jira.plugin.system.customfieldtypes:projectsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:textsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:userpickergroupsearcher' | 'com.atlassian.jira.plugin.system.customfieldtypes:versionsearcher'",
  ).describe(
    'The searcher that defines the way the field is searched in Jira. It can be set to `null`, otherwise you must specify the valid searcher for the field type, as listed below (abbreviated values shown):\n\n *  `cascadingselect`: `cascadingselectsearcher`\n *  `datepicker`: `daterange`\n *  `datetime`: `datetimerange`\n *  `float`: `exactnumber` or `numberrange`\n *  `grouppicker`: `grouppickersearcher`\n *  `importid`: `exactnumber` or `numberrange`\n *  `labels`: `labelsearcher`\n *  `multicheckboxes`: `multiselectsearcher`\n *  `multigrouppicker`: `multiselectsearcher`\n *  `multiselect`: `multiselectsearcher`\n *  `multiuserpicker`: `userpickergroupsearcher`\n *  `multiversion`: `versionsearcher`\n *  `project`: `projectsearcher`\n *  `radiobuttons`: `multiselectsearcher`\n *  `readonlyfield`: `textsearcher`\n *  `select`: `multiselectsearcher`\n *  `textarea`: `textsearcher`\n *  `textfield`: `textsearcher`\n *  `url`: `exacttextsearcher`\n *  `userpicker`: `userpickergroupsearcher`\n *  `version`: `versionsearcher`',
  ),
  '+': 'reject',
}).describe('Details of a custom field.')

export type UpdateCustomFieldDetailsSchema = typeof UpdateCustomFieldDetailsSchema.infer

export const UpdateDefaultProjectClassificationBeanSchema = type({
  id: type('string').describe('The ID of the project classification.'),
  '+': 'reject',
}).describe('The request for updating the default project classification level.')

export type UpdateDefaultProjectClassificationBeanSchema =
  typeof UpdateDefaultProjectClassificationBeanSchema.infer

export const UpdateDefaultScreenSchemeSchema = type({
  screenSchemeId: type('string').describe('The ID of the screen scheme.'),
  '+': 'reject',
}).describe('The ID of a screen scheme.')

export type UpdateDefaultScreenSchemeSchema = typeof UpdateDefaultScreenSchemeSchema.infer

export const UpdateFieldAssociationSchemeLinksBeanSchema = type({
  'associations?': 'string',
  'projects?': 'string',
  '+': 'reject',
})

export type UpdateFieldAssociationSchemeLinksBeanSchema =
  typeof UpdateFieldAssociationSchemeLinksBeanSchema.infer

export const UpdateFieldAssociationSchemeRequestSchema = type({
  'description?': type('string').describe('The description value to update'),
  'name?': type('string').describe('The name value to update'),
  '+': 'reject',
}).describe('Request object for updating an existing field association scheme.')

export type UpdateFieldAssociationSchemeRequestSchema =
  typeof UpdateFieldAssociationSchemeRequestSchema.infer

export const UpdateFieldAssociationSchemeResponseSchema = type({
  'description?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'links?': UpdateFieldAssociationSchemeLinksBeanSchema,
  'name?': 'string',
  '+': 'reject',
}).describe('Response object after successfully updating an existing field association scheme.')

export type UpdateFieldAssociationSchemeResponseSchema =
  typeof UpdateFieldAssociationSchemeResponseSchema.infer

export const UpdateFieldAssociationsRequestItemSchema = type({
  'restrictedToWorkTypes?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        '(optional) Work types to restrict field to. Replaces any existing work type associations for the field. If not provided, the field is associated to any work types.',
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      '(optional) Work types to restrict field to. Replaces any existing work type associations for the field. If not provided, the field is associated to any work types.',
    ),
  schemeIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Scheme IDs to associate field with'),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Scheme IDs to associate field with'),
  '+': 'reject',
}).describe('Represents an association between a field and its operations.')

export type UpdateFieldAssociationsRequestItemSchema =
  typeof UpdateFieldAssociationsRequestItemSchema.infer

export const UpdateFieldConfigurationSchemeDetailsSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('The description of the field configuration scheme.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the field configuration scheme. The name must be unique.'),
  '+': 'reject',
}).describe('The details of the field configuration scheme.')

export type UpdateFieldConfigurationSchemeDetailsSchema =
  typeof UpdateFieldConfigurationSchemeDetailsSchema.infer

export const UpdateFieldSchemeParametersPartialFailureSchema = type({
  'error?': 'string',
  fieldId: 'string',
  schemeId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  success: 'boolean',
  'workTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
}).describe(
  'Result of updating field scheme parameters for a specific field, scheme, and optional work type.',
)

export type UpdateFieldSchemeParametersPartialFailureSchema =
  typeof UpdateFieldSchemeParametersPartialFailureSchema.infer

export const UpdateFieldSchemeParametersRequestSchema = type({
  'parameters?': FieldsSchemeItemParameterSchema,
  'schemeIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The list of field scheme IDs to update'),
  )
    .array()
    .describe('The list of field scheme IDs to update'),
  'workTypeParameters?': type(FieldsSchemeItemWorkTypeParameterSchema)
    .array()
    .describe(
      'The list of work type-specific parameter overrides, may be empty if only default parameters are being updated',
    ),
  '+': 'reject',
}).describe(
  'Request bean for updating field scheme parameters across multiple schemes and work types.',
)

export type UpdateFieldSchemeParametersRequestSchema =
  typeof UpdateFieldSchemeParametersRequestSchema.infer

export const UpdateFieldSchemeParametersResponseSchema = type({
  results: type(UpdateFieldSchemeParametersPartialFailureSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
}).describe('Response bean for field scheme parameter update operations.')

export type UpdateFieldSchemeParametersResponseSchema =
  typeof UpdateFieldSchemeParametersResponseSchema.infer

export const UpdateIssueSecurityLevelDetailsSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The description of the issue security scheme level.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The name of the issue security scheme level. Must be unique.'),
  '+': 'delete',
}).describe('Details of issue security scheme level.')

export type UpdateIssueSecurityLevelDetailsSchema =
  typeof UpdateIssueSecurityLevelDetailsSchema.infer

export const UpdateIssueSecuritySchemeRequestBeanSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The description of the security scheme scheme.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The name of the security scheme scheme. Must be unique.'),
  '+': 'reject',
})

export type UpdateIssueSecuritySchemeRequestBeanSchema =
  typeof UpdateIssueSecuritySchemeRequestBeanSchema.infer

export const UpdateNotificationSchemeDetailsSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('The description of the notification scheme.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the notification scheme. Must be unique.'),
  '+': 'delete',
}).describe('Details of a notification scheme.')

export type UpdateNotificationSchemeDetailsSchema =
  typeof UpdateNotificationSchemeDetailsSchema.infer

export const UpdatePrioritiesInSchemeRequestBeanSchema = type({
  'add?': PrioritySchemeChangesWithoutMappingsSchema.describe('Priorities to add to a scheme'),
  'remove?': PrioritySchemeChangesWithoutMappingsSchema.describe(
    'Priorities to remove from a scheme',
  ),
  '+': 'delete',
}).describe('Update priorities in a scheme')

export type UpdatePrioritiesInSchemeRequestBeanSchema =
  typeof UpdatePrioritiesInSchemeRequestBeanSchema.infer

export const UpdatePriorityDetailsSchema = type({
  'avatarId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID for the avatar for the priority. This parameter is nullable and both iconUrl and avatarId cannot be defined.',
    ),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The description of the priority.'),
  'iconUrl?': type(
    type.enumerated(
      '/images/icons/priorities/blocker.png',
      '/images/icons/priorities/critical.png',
      '/images/icons/priorities/high.png',
      '/images/icons/priorities/highest.png',
      '/images/icons/priorities/low.png',
      '/images/icons/priorities/lowest.png',
      '/images/icons/priorities/major.png',
      '/images/icons/priorities/medium.png',
      '/images/icons/priorities/minor.png',
      '/images/icons/priorities/trivial.png',
      '/images/icons/priorities/blocker_new.png',
      '/images/icons/priorities/critical_new.png',
      '/images/icons/priorities/high_new.png',
      '/images/icons/priorities/highest_new.png',
      '/images/icons/priorities/low_new.png',
      '/images/icons/priorities/lowest_new.png',
      '/images/icons/priorities/major_new.png',
      '/images/icons/priorities/medium_new.png',
      '/images/icons/priorities/minor_new.png',
      '/images/icons/priorities/trivial_new.png',
    ),
  )
    .or('null')
    .describe(
      'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used. Both iconUrl and avatarId cannot be defined.',
    ),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
    ),
  )
    .or('null')
    .describe('The name of the priority. Must be unique.'),
  'statusColor?': type('string | null').describe(
    'The status color of the priority in 3-digit or 6-digit hexadecimal format.',
  ),
  '+': 'delete',
}).describe('Details of an issue priority.')

export type UpdatePriorityDetailsSchema = typeof UpdatePriorityDetailsSchema.infer

export const UpdateProjectsInSchemeRequestBeanSchema = type({
  'add?': PrioritySchemeChangesWithoutMappingsSchema.describe('Projects to add to a scheme'),
  'remove?': PrioritySchemeChangesWithoutMappingsSchema.describe(
    'Projects to remove from a scheme',
  ),
  '+': 'delete',
}).describe('Update projects in a scheme')

export type UpdateProjectsInSchemeRequestBeanSchema =
  typeof UpdateProjectsInSchemeRequestBeanSchema.infer

export const UpdatePrioritySchemeRequestBeanSchema = type({
  'defaultPriorityId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The default priority of the scheme.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('The description of the priority scheme.'),
  'mappings?': PriorityMappingSchema.describe(
    "Instructions to migrate the priorities of issues.\n\n`in` mappings are used to migrate the priorities of issues to priorities used within the priority scheme.\n\n`out` mappings are used to migrate the priorities of issues to priorities not used within the priority scheme.\n\n *  When **priorities** are **added** to the priority scheme, no mapping needs to be provided as the new priorities are not used by any issues.\n *  When **priorities** are **removed** from the priority scheme, issues that are using those priorities must be migrated to new priorities used by the priority scheme.\n    \n     *  An `in` mapping must be provided for each of these priorities.\n *  When **projects** are **added** to the priority scheme, the priorities of issues in those projects might need to be migrated to new priorities used by the priority scheme. This can occur when the current scheme does not use all the priorities in the project(s)' priority scheme(s).\n    \n     *  An `in` mapping must be provided for each of these priorities.\n *  When **projects** are **removed** from the priority scheme, the priorities of issues in those projects might need to be migrated to new priorities within the **Default Priority Scheme** that are not used by the priority scheme. This can occur when the **Default Priority Scheme** does not use all the priorities within the current scheme.\n    \n     *  An `out` mapping must be provided for each of these priorities.\n\nFor more information on `in` and `out` mappings, see the child properties documentation for the `PriorityMapping` object below.",
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the priority scheme. Must be unique.'),
  'priorities?': UpdatePrioritiesInSchemeRequestBeanSchema.describe(
    'The priorities in the scheme.',
  ),
  'projects?': UpdateProjectsInSchemeRequestBeanSchema.describe('The projects in the scheme.'),
  '+': 'reject',
}).describe('Details of a priority scheme.')

export type UpdatePrioritySchemeRequestBeanSchema =
  typeof UpdatePrioritySchemeRequestBeanSchema.infer

export const UpdatePrioritySchemeResponseBeanSchema = type({
  'priorityScheme?': PrioritySchemeWithPaginatedPrioritiesAndProjectsSchema,
  'task?': TaskProgressBeanJsonNodeSchema.describe('The in-progress issue migration task.'),
  '+': 'delete',
}).describe('Details of the updated priority scheme.')

export type UpdatePrioritySchemeResponseBeanSchema =
  typeof UpdatePrioritySchemeResponseBeanSchema.infer

export const UpdateProjectDetailsSchema = type({
  'assigneeType?': type("'PROJECT_LEAD' | 'UNASSIGNED'").describe(
    'The default assignee when creating issues for this project.',
  ),
  'avatarId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("An integer value for the project's avatar."),
  'categoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation. To remove the project category from the project, set the value to `-1.`",
    ),
  'description?': type('string').describe('A brief description of the project.'),
  'issueSecurityScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the issue security scheme for the project, which enables you to control who can and cannot view issues. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) resource to get all issue security scheme IDs.',
    ),
  'key?': type('string').describe(
    'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
  ),
  'lead?': type('string').describe(
    'This parameter is deprecated because of privacy changes. Use `leadAccountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. The user name of the project lead. Cannot be provided with `leadAccountId`.',
  ),
  'leadAccountId?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The account ID of the project lead. Cannot be provided with `lead`.'),
  'name?': type('string').describe('The name of the project.'),
  'notificationScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the notification scheme for the project. Use the [Get notification schemes](#api-rest-api-3-notificationscheme-get) resource to get a list of notification scheme IDs.',
    ),
  'permissionScheme?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the permission scheme for the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to see a list of all permission scheme IDs.',
    ),
  'releasedProjectKeys?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Previous project keys to be released from the current project. Released keys must belong to the current project and not contain the current project key',
    ),
  'url?': type('string').describe(
    'A link to information about this project, such as project documentation',
  ),
  '+': 'reject',
}).describe('Details about the project.')

export type UpdateProjectDetailsSchema = typeof UpdateProjectDetailsSchema.infer

export const UpdateResolutionDetailsSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The description of the resolution.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The name of the resolution. Must be unique.'),
  '+': 'delete',
}).describe('Details of an issue resolution.')

export type UpdateResolutionDetailsSchema = typeof UpdateResolutionDetailsSchema.infer

export const UpdateScreenDetailsSchema = type({
  'description?': type('string').describe(
    'The description of the screen. The maximum length is 255 characters.',
  ),
  'name?': type('string').describe(
    'The name of the screen. The name must be unique. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('Details of a screen.')

export type UpdateScreenDetailsSchema = typeof UpdateScreenDetailsSchema.infer

export const UpdateScreenTypesSchema = type({
  'create?': type('string').describe(
    'The ID of the create screen. To remove the screen association, pass a null.',
  ),
  'default?': type('string').describe(
    'The ID of the default screen. When specified, must include a screen ID as a default screen is required.',
  ),
  'edit?': type('string').describe(
    'The ID of the edit screen. To remove the screen association, pass a null.',
  ),
  'view?': type('string').describe(
    'The ID of the view screen. To remove the screen association, pass a null.',
  ),
  '+': 'reject',
}).describe('The IDs of the screens for the screen types of the screen scheme.')

export type UpdateScreenTypesSchema = typeof UpdateScreenTypesSchema.infer

export const UpdateScreenSchemeDetailsSchema = type({
  'description?': type('string').describe(
    'The description of the screen scheme. The maximum length is 255 characters.',
  ),
  'name?': type('string').describe(
    'The name of the screen scheme. The name must be unique. The maximum length is 255 characters.',
  ),
  'screens?': UpdateScreenTypesSchema.describe(
    'The IDs of the screens for the screen types of the screen scheme. Only screens used in classic projects are accepted.',
  ),
  '+': 'reject',
}).describe('Details of a screen scheme.')

export type UpdateScreenSchemeDetailsSchema = typeof UpdateScreenSchemeDetailsSchema.infer

export const UpdateUiModificationDetailsSchema = type({
  'contexts?': type(UiModificationContextDetailsSchema)
    .array()
    .describe(
      'List of contexts of the UI modification. The maximum number of contexts is 1000. If provided, replaces all existing contexts.',
    ),
  'data?': type('string').describe(
    'The data of the UI modification. The maximum size of the data is 50000 characters.',
  ),
  'description?': type('string').describe(
    'The description of the UI modification. The maximum length is 255 characters.',
  ),
  'name?': type('string').describe(
    'The name of the UI modification. The maximum length is 255 characters.',
  ),
  '+': 'reject',
}).describe('The details of a UI modification.')

export type UpdateUiModificationDetailsSchema = typeof UpdateUiModificationDetailsSchema.infer

export const UpdateUserToGroupBeanSchema = type({
  'accountId?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
    ),
  'name?': type('string').describe(
    'This property is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  '+': 'delete',
})

export type UpdateUserToGroupBeanSchema = typeof UpdateUserToGroupBeanSchema.infer

export const UserColumnRequestBodySchema = type({ 'columns?': 'string[]', '+': 'reject' })

export type UserColumnRequestBodySchema = typeof UserColumnRequestBodySchema.infer

export const ValidatePolicyRequestSchema = type({ 'policyIds?': 'string[]', '+': 'reject' })

export type ValidatePolicyRequestSchema = typeof ValidatePolicyRequestSchema.infer

export const ValidationOptionsForCreateSchema = type({
  'levels?': type(type("'WARNING' | 'ERROR'").array()).and(type('unknown[] <= 2')),
  '+': 'reject',
}).describe(
  'The level of validation to return from the API. If no values are provided, the default would return `WARNING` and `ERROR` level validation results.',
)

export type ValidationOptionsForCreateSchema = typeof ValidationOptionsForCreateSchema.infer

export const ValidationOptionsForUpdateSchema = type({
  'levels?': type(type("'WARNING' | 'ERROR'").array()).and(type('unknown[] <= 2')),
  '+': 'reject',
}).describe(
  'The level of validation to return from the API. If no values are provided, the default would return `WARNING` and `ERROR` level validation results.',
)

export type ValidationOptionsForUpdateSchema = typeof ValidationOptionsForUpdateSchema.infer

export const VersionUsageInCustomFieldSchema = type({
  'customFieldId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the custom field.'),
  'fieldName?': type('string').describe('The name of the custom field.'),
  'issueCountWithVersionInCustomField?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of the issues where the custom field contains the version.'),
  '+': 'reject',
}).describe('List of custom fields using the version.')

export type VersionUsageInCustomFieldSchema = typeof VersionUsageInCustomFieldSchema.infer

export const VersionIssueCountsSchema = type({
  'customFieldUsage?': type(VersionUsageInCustomFieldSchema)
    .array()
    .describe('List of custom fields using the version.'),
  'issueCountWithCustomFieldsShowingVersion?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of issues where a version custom field is set to the version.'),
  'issuesAffectedCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of issues where the `affectedVersion` is set to the version.'),
  'issuesFixedCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of issues where the `fixVersion` is set to the version.'),
  'self?': type('string.url').describe('The URL of these count details.'),
  '+': 'reject',
}).describe('Various counts of issues within a version.')

export type VersionIssueCountsSchema = typeof VersionIssueCountsSchema.infer

export const VersionMoveBeanSchema = type({
  'after?': type('string.url').describe(
    'The URL (self link) of the version after which to place the moved version. Cannot be used with `position`.',
  ),
  'position?': type("'Earlier' | 'Later' | 'First' | 'Last'").describe(
    'An absolute position in which to place the moved version. Cannot be used with `after`.',
  ),
  '+': 'reject',
})

export type VersionMoveBeanSchema = typeof VersionMoveBeanSchema.infer

export const VersionRelatedWorkSchema = type({
  category: type('string').describe('The category of the related work'),
  'issueId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the issue associated with the related work (if there is one). Cannot be updated via the Rest API.',
    ),
  'relatedWorkId?': type('string').describe(
    'The id of the related work. For the native release note related work item, this will be null, and Rest API does not support updating it.',
  ),
  'title?': type('string').describe('The title of the related work'),
  'url?': type('string.url').describe(
    'The URL of the related work. Will be null for the native release note related work item, but is otherwise required.',
  ),
  '+': 'reject',
}).describe('Associated related work to a version')

export type VersionRelatedWorkSchema = typeof VersionRelatedWorkSchema.infer

export const VersionUnresolvedIssuesCountSchema = type({
  'issuesCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of issues.'),
  'issuesUnresolvedCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of unresolved issues.'),
  'self?': type('string.url').describe('The URL of these count details.'),
  '+': 'reject',
}).describe("Count of a version's unresolved issues.")

export type VersionUnresolvedIssuesCountSchema = typeof VersionUnresolvedIssuesCountSchema.infer

export const VotesSchema = type({
  'hasVoted?': type('boolean').describe(
    'Whether the user making this request has voted on the issue.',
  ),
  'self?': type('string.url').describe('The URL of these issue vote details.'),
  'voters?': type(UserSchema)
    .array()
    .describe(
      "List of the users who have voted on this issue. An empty list is returned when the calling user doesn't have the *View voters and watchers* project permission.",
    ),
  'votes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of votes on the issue.'),
  '+': 'reject',
}).describe('The details of votes on an issue.')

export type VotesSchema = typeof VotesSchema.infer

export const WatchersSchema = type({
  'isWatching?': type('boolean').describe('Whether the calling user is watching this issue.'),
  'self?': type('string').describe('The URL of these issue watcher details.'),
  'watchCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of users watching this issue.',
  ),
  'watchers?': type(UserDetailsSchema)
    .array()
    .describe('Details of the users watching this issue.'),
  '+': 'reject',
}).describe('The details of watchers on an issue.')

export type WatchersSchema = typeof WatchersSchema.infer

export const WebhookDetailsSchema = type({
  events: type(
    type.enumerated(
      'jira:issue_created',
      'jira:issue_updated',
      'jira:issue_deleted',
      'comment_created',
      'comment_updated',
      'comment_deleted',
      'issue_property_set',
      'issue_property_deleted',
      'sprint_created',
      'sprint_updated',
      'sprint_closed',
      'sprint_deleted',
      'sprint_started',
      'jira:version_released',
      'jira:version_unreleased',
      'jira:version_created',
      'jira:version_moved',
      'jira:version_updated',
      'jira:version_merged',
      'jira:version_deleted',
    ),
  )
    .array()
    .describe('The Jira events that trigger the webhook.'),
  'fieldIdsFilter?': type(
    type('string').describe(
      'A list of field IDs. When the issue changelog contains any of the fields, the webhook <code>jira:issue_updated</code> is sent. If this parameter is not present, the app is notified about all field updates.',
    ),
  )
    .array()
    .describe(
      'A list of field IDs. When the issue changelog contains any of the fields, the webhook `jira:issue_updated` is sent. If this parameter is not present, the app is notified about all field updates.',
    ),
  'issuePropertyKeysFilter?': type(
    type('string').describe(
      'A list of issue property keys. A change of those issue properties triggers the <code>issue_property_set</code> or <code>issue_property_deleted</code> webhooks. If this parameter is not present, the app is notified about all issue property updates.',
    ),
  )
    .array()
    .describe(
      'A list of issue property keys. A change of those issue properties triggers the `issue_property_set` or `issue_property_deleted` webhooks. If this parameter is not present, the app is notified about all issue property updates.',
    ),
  jqlFilter: type('string').describe(
    'The JQL filter that specifies which issues the webhook is sent for. Only a subset of JQL can be used. The supported elements are:\n\n *  Fields: `issueKey`, `project`, `issuetype`, `status`, `assignee`, `reporter`, `issue.property`, and `cf[id]`. For custom fields (`cf[id]`), only the epic label custom field is supported.".\n *  Operators: `=`, `!=`, `IN`, and `NOT IN`.',
  ),
  '+': 'reject',
}).describe('A list of webhooks.')

export type WebhookDetailsSchema = typeof WebhookDetailsSchema.infer

export const WebhookRegistrationDetailsSchema = type({
  url: type('string').describe(
    'The URL that specifies where to send the webhooks. This URL must use the same base URL as the Connect app. Only a single URL per app is allowed to be registered.',
  ),
  webhooks: type(WebhookDetailsSchema).array().describe('A list of webhooks.'),
  '+': 'reject',
}).describe('Details of webhooks to register.')

export type WebhookRegistrationDetailsSchema = typeof WebhookRegistrationDetailsSchema.infer

export const WebhooksExpirationDateSchema = type({
  expirationDate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The expiration date of all the refreshed webhooks.'),
  '+': 'reject',
}).describe('The date the refreshed webhooks expire.')

export type WebhooksExpirationDateSchema = typeof WebhooksExpirationDateSchema.infer

export const WorkManagementNavigationInfoSchema = type({ 'boardName?': 'string' })

export type WorkManagementNavigationInfoSchema = typeof WorkManagementNavigationInfoSchema.infer

export const WorkflowCapabilitiesSchema = type({
  'connectRules?': type(AvailableWorkflowConnectRuleSchema)
    .array()
    .describe('The Connect provided ecosystem rules available.'),
  'editorScope?': type("'PROJECT' | 'GLOBAL'").describe(
    'The scope of the workflow capabilities. `GLOBAL` for company-managed projects and `PROJECT` for team-managed projects.',
  ),
  'forgeRules?': type(AvailableWorkflowForgeRuleSchema)
    .array()
    .describe('The Forge provided ecosystem rules available.'),
  'projectTypes?': type(
    "'software' | 'service_desk' | 'product_discovery' | 'business' | 'unknown'",
  )
    .array()
    .describe('The types of projects that this capability set is available for.'),
  'systemRules?': type(AvailableWorkflowSystemRuleSchema)
    .array()
    .describe('The Atlassian provided system rules available.'),
  'triggerRules?': type(AvailableWorkflowTriggersSchema)
    .array()
    .describe('The trigger rules available.'),
  '+': 'reject',
})

export type WorkflowCapabilitiesSchema = typeof WorkflowCapabilitiesSchema.infer

export const WorkflowCopyRequestSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('The description of the new workflow to create. Defaults to an empty description.'),
  workflowId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The ID of the workflow to copy.'),
  workflowName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the new workflow to create.'),
  '+': 'reject',
}).describe('The copy workflow payload.')

export type WorkflowCopyRequestSchema = typeof WorkflowCopyRequestSchema.infer

export const WorkflowCreateSchema = type({
  'description?': type('string').describe('The description of the workflow to create.'),
  'loopedTransitionContainerLayout?': WorkflowLayoutSchema,
  name: type('string').describe('The name of the workflow to create.'),
  'startPointLayout?': WorkflowLayoutSchema,
  statuses: type(StatusLayoutUpdateSchema)
    .array()
    .describe('The statuses associated with this workflow.'),
  transitions: type(TransitionUpdateDTOSchema)
    .array()
    .describe('The transitions of this workflow.'),
  '+': 'reject',
}).describe('The details of the workflows to create.')

export type WorkflowCreateSchema = typeof WorkflowCreateSchema.infer

export const WorkflowStatusUpdateSchema = type({
  'description?': type('string').describe('The description of the status.'),
  'id?': type('string').describe(
    'The ID of the status. When reusing an existing status, this field should be provided.',
  ),
  name: type('string').describe('The name of the status.'),
  statusCategory: type("'TODO' | 'IN_PROGRESS' | 'DONE'").describe('The category of the status.'),
  statusReference: type('string').describe(
    'The reference of the status. If adding a new status to a team-managed workflow, this must be a UUID (for company-managed a UUID is not needed).',
  ),
  '+': 'delete',
}).describe('Details of the status being updated.')

export type WorkflowStatusUpdateSchema = typeof WorkflowStatusUpdateSchema.infer

export const WorkflowCreateRequestSchema = type({
  'scope?': WorkflowScopeSchema,
  'statuses?': type(WorkflowStatusUpdateSchema)
    .array()
    .describe('The statuses to associate with the workflows.'),
  'workflows?': type(WorkflowCreateSchema)
    .array()
    .describe('The details of the workflows to create.'),
  '+': 'reject',
}).describe('The create workflows payload.')

export type WorkflowCreateRequestSchema = typeof WorkflowCreateRequestSchema.infer

export const WorkflowCreateResponseSchema = type({
  'statuses?': type(JiraWorkflowStatusSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of created statuses.'),
  'workflows?': type(JiraWorkflowSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of created workflows.'),
  '+': 'reject',
}).describe('Details of the created workflows and statuses.')

export type WorkflowCreateResponseSchema = typeof WorkflowCreateResponseSchema.infer

export const WorkflowCreateValidateRequestSchema = type({
  payload: WorkflowCreateRequestSchema,
  'validationOptions?': ValidationOptionsForCreateSchema,
  '+': 'reject',
})

export type WorkflowCreateValidateRequestSchema = typeof WorkflowCreateValidateRequestSchema.infer

export const WorkflowDocumentDTOSchema = type({
  'created?': 'string',
  'description?': 'string',
  'id?': 'string',
  'lastUpdateAuthorAAID?': 'string',
  'loopedTransitionContainerLayout?': WorkflowLayoutSchema,
  'name?': 'string',
  'scope?': WorkflowScopeSchema,
  'startPointLayout?': WorkflowLayoutSchema,
  'statuses?': type(WorkflowReferenceStatusSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'transitions?': type(WorkflowTransitionsSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'updated?': 'string',
  'version?': DocumentVersionSchema,
  '+': 'reject',
}).describe('The workflow stored for the specified version.')

export type WorkflowDocumentDTOSchema = typeof WorkflowDocumentDTOSchema.infer

export const WorkflowDocumentStatusDTOSchema = type({
  'description?': 'string',
  'id?': 'string',
  'name?': 'string',
  'scope?': WorkflowScopeSchema,
  'statusCategory?': 'string',
  'statusReference?': 'string',
  '+': 'reject',
}).describe('The statuses stored for the specified version.')

export type WorkflowDocumentStatusDTOSchema = typeof WorkflowDocumentStatusDTOSchema.infer

export const WorkflowDocumentVersionBeanSchema = type({
  'id?': type('string').describe('The version UUID.'),
  'versionNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The version number.'),
  '+': 'reject',
}).describe('The version details of the workflow.')

export type WorkflowDocumentVersionBeanSchema = typeof WorkflowDocumentVersionBeanSchema.infer

export const WorkflowElementReferenceSchema = type({
  'propertyKey?': type('string').describe('A property key.'),
  'ruleId?': type('string').describe('A rule ID.'),
  'statusMappingReference?': ProjectAndIssueTypePairSchema,
  'statusReference?': type('string').describe('A status reference.'),
  'transitionId?': type('string').describe('A transition ID.'),
  '+': 'reject',
}).describe(
  'A reference to the location of the error. This will be null if the error does not refer to a specific element.',
)

export type WorkflowElementReferenceSchema = typeof WorkflowElementReferenceSchema.infer

export const WorkflowHistoryItemDTOSchema = type({
  'isIntermediate?': type('boolean').describe(
    'Whether the version is an intermediate workflow state, sometimes created during workflow updates.',
  ),
  'workflowId?': 'string',
  'workflowVersion?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'writtenAt?': type('string').describe('The timestamp when this workflow version was created.'),
  '+': 'reject',
}).describe('A single entry in the WorkflowHistoryPage.')

export type WorkflowHistoryItemDTOSchema = typeof WorkflowHistoryItemDTOSchema.infer

export const WorkflowHistoryListRequestSchema = type({
  'workflowId?': type('string').describe('The id of the workflow to read the history for.'),
  '+': 'reject',
}).describe('A request to read all the workflow history entries for a specific workflow.')

export type WorkflowHistoryListRequestSchema = typeof WorkflowHistoryListRequestSchema.infer

export const WorkflowHistoryListResponseDTOSchema = type({
  'entries?': type(WorkflowHistoryItemDTOSchema).array(),
  '+': 'reject',
}).describe('A list of workflow history entries.')

export type WorkflowHistoryListResponseDTOSchema = typeof WorkflowHistoryListResponseDTOSchema.infer

export const WorkflowHistoryReadRequestSchema = type({
  'version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'workflowId?': 'string',
  '+': 'reject',
}).describe('A request to read a specific workflow version from history.')

export type WorkflowHistoryReadRequestSchema = typeof WorkflowHistoryReadRequestSchema.infer

export const WorkflowHistoryReadResponseDTOSchema = type({
  'statuses?': type(WorkflowDocumentStatusDTOSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'workflows?': type(WorkflowDocumentDTOSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  '+': 'reject',
}).describe('The specified workflow version read from history.')

export type WorkflowHistoryReadResponseDTOSchema = typeof WorkflowHistoryReadResponseDTOSchema.infer

export const WorkflowMetadataRestModelSchema = type({
  description: type('string').describe('The description of the workflow.'),
  id: type('string').describe('The ID of the workflow.'),
  name: type('string').describe('The name of the workflow.'),
  version: DocumentVersionSchema,
  '+': 'reject',
}).describe('Workflow metadata and usage detail.')

export type WorkflowMetadataRestModelSchema = typeof WorkflowMetadataRestModelSchema.infer

export const WorkflowMetadataAndIssueTypeRestModelSchema = type({
  issueTypeIds: type(type('string').describe('The list of issue type IDs for the mapping.'))
    .array()
    .describe('The list of issue type IDs for the mapping.'),
  workflow: WorkflowMetadataRestModelSchema,
  '+': 'reject',
}).describe('The workflow metadata and issue type IDs which use this workflow.')

export type WorkflowMetadataAndIssueTypeRestModelSchema =
  typeof WorkflowMetadataAndIssueTypeRestModelSchema.infer

export const WorkflowPreviewLayoutSchema = type({
  'x?': type('number').describe('The X coordinate.'),
  'y?': type('number').describe('The Y coordinate.'),
  '+': 'reject',
}).describe('Layout coordinates for workflow elements.')

export type WorkflowPreviewLayoutSchema = typeof WorkflowPreviewLayoutSchema.infer

export const WorkflowPreviewStatusSchema = type({
  'approvalConfiguration?': ApprovalConfigurationPreviewSchema,
  'deprecated?': type('boolean').describe('Whether the status is deprecated.'),
  'layout?': WorkflowPreviewLayoutSchema,
  'statusReference?': type('string').describe('The reference of the status.'),
  '+': 'reject',
}).describe('Details about a workflow status in preview context.')

export type WorkflowPreviewStatusSchema = typeof WorkflowPreviewStatusSchema.infer

export const WorkflowPreviewSchema = type({
  'description?': type('string').describe('The description of the workflow.'),
  'id?': type('string').describe('The ID of the workflow.'),
  'loopedTransitionContainerLayout?': WorkflowPreviewLayoutSchema,
  'name?': type('string').describe('The name of the workflow.'),
  'queryContext?': type(ProjectIssueTypeQueryContextSchema)
    .array()
    .describe('The project and issue type context for this workflow query.'),
  'scope?': WorkflowPreviewScopeSchema,
  'startPointLayout?': WorkflowPreviewLayoutSchema,
  'statuses?': type(WorkflowPreviewStatusSchema)
    .array()
    .describe('The statuses referenced in this workflow.'),
  'transitions?': type(TransitionPreviewSchema)
    .array()
    .describe('The transitions of the workflow.'),
  'version?': WorkflowDocumentVersionBeanSchema,
  '+': 'reject',
}).describe('Details of a workflow.')

export type WorkflowPreviewSchema = typeof WorkflowPreviewSchema.infer

export const WorkflowPreviewRequestSchema = type({
  'issueTypeIds?': type(
    type(
      type('string').describe(
        'The list of issue type IDs. At most 25 issue type IDs can be specified.',
      ),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 25'))
    .describe('The list of issue type IDs. At most 25 issue type IDs can be specified.'),
  projectId: type('string').describe(
    'The projectId parameter is required and will be used for permission checks. In addition, you must supply at least one of the following lookup terms: *workflowNames*, *workflowIds*, or *issueTypeIds*. The specified workflows must be associated with the given project.',
  ),
  'workflowIds?': type(
    type(
      type('string').describe(
        'The list of workflow IDs to be returned. At most 25 workflow IDs can be specified.',
      ),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 25'))
    .describe('The list of workflow IDs to be returned. At most 25 workflow IDs can be specified.'),
  'workflowNames?': type(
    type(
      type('string').describe(
        'The list of workflow names to be returned. At most 25 workflow names can be specified.',
      ),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 25'))
    .describe(
      'The list of workflow names to be returned. At most 25 workflow names can be specified.',
    ),
  '+': 'reject',
}).describe('The details of the preview workflow request.')

export type WorkflowPreviewRequestSchema = typeof WorkflowPreviewRequestSchema.infer

export const WorkflowPreviewResponseSchema = type({
  'statuses?': type(JiraWorkflowPreviewStatusSchema)
    .array()
    .describe('The list of statuses referenced by the workflows.'),
  'workflows?': type(WorkflowPreviewSchema)
    .array()
    .describe(
      'The list of workflows. The workflows are returned in the same order as specified in the request.',
    ),
  '+': 'reject',
}).describe('The preview workflow response containing workflows and statuses.')

export type WorkflowPreviewResponseSchema = typeof WorkflowPreviewResponseSchema.infer

export const WorkflowProjectIssueTypeUsageSchema = type({
  'id?': type('string').describe('The ID of the issue type.'),
  '+': 'reject',
}).describe('The issue type.')

export type WorkflowProjectIssueTypeUsageSchema = typeof WorkflowProjectIssueTypeUsageSchema.infer

export const WorkflowProjectIssueTypeUsagePageSchema = type({
  'nextPageToken?': type('string').describe('Token for the next page of issue type usages.'),
  'values?': type(WorkflowProjectIssueTypeUsageSchema).array().describe('The list of issue types.'),
  '+': 'reject',
}).describe('A page of issue types.')

export type WorkflowProjectIssueTypeUsagePageSchema =
  typeof WorkflowProjectIssueTypeUsagePageSchema.infer

export const WorkflowProjectIssueTypeUsageDTOSchema = type({
  'issueTypes?': WorkflowProjectIssueTypeUsagePageSchema,
  'projectId?': type('string').describe('The ID of the project.'),
  'workflowId?': type('string').describe('The ID of the workflow.'),
  '+': 'reject',
}).describe('Issue types associated with the workflow for a project.')

export type WorkflowProjectIssueTypeUsageDTOSchema =
  typeof WorkflowProjectIssueTypeUsageDTOSchema.infer

export const WorkflowProjectUsageDTOSchema = type({
  'projects?': ProjectUsagePageSchema,
  'workflowId?': type('string').describe('The workflow ID.'),
  '+': 'reject',
}).describe('Projects using the workflow.')

export type WorkflowProjectUsageDTOSchema = typeof WorkflowProjectUsageDTOSchema.infer

export const WorkflowReadRequestSchema = type({
  'projectAndIssueTypes?': type(ProjectAndIssueTypePairSchema)
    .array()
    .describe('The list of projects and issue types to query.'),
  'workflowIds?': type(type('string').describe('The list of workflow IDs to query.'))
    .array()
    .describe('The list of workflow IDs to query.'),
  'workflowNames?': type(type('string').describe('The list of workflow names to query.'))
    .array()
    .describe('The list of workflow names to query.'),
  '+': 'reject',
})

export type WorkflowReadRequestSchema = typeof WorkflowReadRequestSchema.infer

export const WorkflowReadResponseSchema = type({
  'statuses?': type(JiraWorkflowStatusSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of statuses.'),
  'workflows?': type(JiraWorkflowSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of workflows.'),
  '+': 'reject',
}).describe('Details of workflows and related statuses.')

export type WorkflowReadResponseSchema = typeof WorkflowReadResponseSchema.infer

export const WorkflowRulesSearchSchema = type({
  'expand?': type('string').describe(
    'Use expand to include additional information in the response. This parameter accepts `transition` which, for each rule, returns information about the transition the rule is assigned to.',
  ),
  ruleIds: type(type(type('string.uuid').describe('Workflow rule ID.')).array())
    .and(type('1 <= unknown[] <= 10'))
    .describe('The list of workflow rule IDs.'),
  workflowEntityId: type('string.uuid').describe('The workflow ID.'),
}).describe('Details of the workflow and its transition rules.')

export type WorkflowRulesSearchSchema = typeof WorkflowRulesSearchSchema.infer

export const WorkflowRulesSearchDetailsSchema = type({
  'invalidRules?': type(type('string.uuid').describe('Workflow rule ID.'))
    .array()
    .describe('List of workflow rule IDs that do not belong to the workflow or can not be found.'),
  'validRules?': type(WorkflowTransitionRulesSchema)
    .array()
    .describe('List of valid workflow transition rules.'),
  'workflowEntityId?': type('string.uuid').describe('The workflow ID.'),
}).describe('Details of workflow transition rules.')

export type WorkflowRulesSearchDetailsSchema = typeof WorkflowRulesSearchDetailsSchema.infer

export const WorkflowSchemeAssociationSchema = type({
  issueTypeIds: type(type('string').describe('The issue types assigned to the workflow.'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The issue types assigned to the workflow.'),
  workflowId: type('string').describe('The ID of the workflow.'),
  '+': 'reject',
}).describe('The explicit association between issue types and a workflow in a workflow scheme.')

export type WorkflowSchemeAssociationSchema = typeof WorkflowSchemeAssociationSchema.infer

export const WorkflowSchemeProjectAssociationSchema = type({
  projectId: type('string').describe('The ID of the project.'),
  'workflowSchemeId?': type('string').describe(
    'The ID of the workflow scheme. If the workflow scheme ID is `null`, the operation assigns the default workflow scheme.',
  ),
  '+': 'reject',
}).describe('An associated workflow scheme and project.')

export type WorkflowSchemeProjectAssociationSchema =
  typeof WorkflowSchemeProjectAssociationSchema.infer

export const WorkflowSchemeProjectSwitchBeanSchema = type({
  'mappingsByIssueTypeOverride?': type(MappingsByIssueTypeOverrideSchema)
    .array()
    .describe(
      "The mappings for migrating issues from old statuses to new statuses when switching from one workflow scheme to another. This field is required if any statuses in the current project's workflows would no longer exist in the target workflow scheme. Each mapping defines how to update issues from an old status to the corresponding new status in the issue’s new workflow.",
    ),
  'projectId?': type('string').describe('The ID of the project to switch the workflow scheme for'),
  'targetSchemeId?': type('string').describe('The ID of the target workflow scheme to switch to'),
  '+': 'delete',
}).describe("Request to switch a project's workflow scheme")

export type WorkflowSchemeProjectSwitchBeanSchema =
  typeof WorkflowSchemeProjectSwitchBeanSchema.infer

export const WorkflowSchemeProjectUsageDTOSchema = type({
  'projects?': ProjectUsagePageSchema,
  'workflowSchemeId?': type('string').describe('The workflow scheme ID.'),
  '+': 'reject',
}).describe('Projects using the workflow scheme.')

export type WorkflowSchemeProjectUsageDTOSchema = typeof WorkflowSchemeProjectUsageDTOSchema.infer

export const WorkflowSchemeReadRequestSchema = type({
  'projectIds?': type(
    type(type('string | null').describe('The list of project IDs to query.')).array(),
  )
    .or('null')
    .describe('The list of project IDs to query.'),
  'workflowSchemeIds?': type(
    type(type('string | null').describe('The list of workflow scheme IDs to query.')).array(),
  )
    .or('null')
    .describe('The list of workflow scheme IDs to query.'),
  '+': 'reject',
}).describe('The workflow scheme read request body.')

export type WorkflowSchemeReadRequestSchema = typeof WorkflowSchemeReadRequestSchema.infer

export const WorkflowSchemeReadResponseSchema = type({
  'defaultWorkflow?': WorkflowMetadataRestModelSchema,
  'description?': type('string | null').describe('The description of the workflow scheme.'),
  id: type('string').describe('The ID of the workflow scheme.'),
  name: type('string').describe('The name of the workflow scheme.'),
  scope: WorkflowScopeSchema,
  'taskId?': type('string | null').describe(
    "Indicates if there's an [asynchronous task](#async-operations) for this workflow scheme.",
  ),
  version: DocumentVersionSchema,
  workflowsForIssueTypes: type(WorkflowMetadataAndIssueTypeRestModelSchema)
    .array()
    .describe('Mappings from workflows to issue types.'),
  '+': 'reject',
})

export type WorkflowSchemeReadResponseSchema = typeof WorkflowSchemeReadResponseSchema.infer

export const WorkflowSchemeUpdateRequestSchema = type({
  'defaultWorkflowId?': type('string').describe(
    "The ID of the workflow for issue types without having a mapping defined in this workflow scheme. Only used in global-scoped workflow schemes. If the `defaultWorkflowId` isn't specified, this is set to *Jira Workflow (jira)*.",
  ),
  description: type('string').describe('The new description for this workflow scheme.'),
  id: type('string').describe('The ID of this workflow scheme.'),
  name: type('string').describe('The new name for this workflow scheme.'),
  'statusMappingsByIssueTypeOverride?': type(MappingsByIssueTypeOverrideSchema)
    .array()
    .describe(
      "Overrides, for the selected issue types, any status mappings provided in `statusMappingsByWorkflows`. Status mappings are required when the new workflow for an issue type doesn't contain all statuses that the old workflow has. Status mappings can be provided by a combination of `statusMappingsByWorkflows` and `statusMappingsByIssueTypeOverride`.",
    ),
  'statusMappingsByWorkflows?': type(MappingsByWorkflowSchema)
    .array()
    .describe(
      "The status mappings by workflows. Status mappings are required when the new workflow for an issue type doesn't contain all statuses that the old workflow has. Status mappings can be provided by a combination of `statusMappingsByWorkflows` and `statusMappingsByIssueTypeOverride`.",
    ),
  version: DocumentVersionSchema,
  'workflowsForIssueTypes?': type(WorkflowSchemeAssociationSchema)
    .array()
    .describe('Mappings from workflows to issue types.'),
  '+': 'delete',
}).describe('The update workflow scheme payload.')

export type WorkflowSchemeUpdateRequestSchema = typeof WorkflowSchemeUpdateRequestSchema.infer

export const WorkflowSchemeUpdateRequiredMappingsRequestSchema = type({
  'defaultWorkflowId?': type('string | null').describe(
    "The ID of the new default workflow for this workflow scheme. Only used in global-scoped workflow schemes. If it isn't specified, is set to *Jira Workflow (jira)*.",
  ),
  id: type('string').describe('The ID of the workflow scheme.'),
  workflowsForIssueTypes: type(WorkflowSchemeAssociationSchema)
    .array()
    .describe('The new workflow to issue type mappings for this workflow scheme.'),
  '+': 'reject',
}).describe('The request payload to get the required mappings for updating a workflow scheme.')

export type WorkflowSchemeUpdateRequiredMappingsRequestSchema =
  typeof WorkflowSchemeUpdateRequiredMappingsRequestSchema.infer

export const WorkflowSchemeUpdateRequiredMappingsResponseSchema = type({
  'statusMappingsByIssueTypes?': type(RequiredMappingByIssueTypeSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The list of required status mappings by issue type.'),
  'statusMappingsByWorkflows?': type(RequiredMappingByWorkflowsSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The list of required status mappings by workflow.'),
  'statuses?': type(StatusMetadataSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The details of the statuses in the associated workflows.'),
  'statusesPerWorkflow?': type(StatusesPerWorkflowSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The statuses associated with each workflow.'),
  '+': 'reject',
})

export type WorkflowSchemeUpdateRequiredMappingsResponseSchema =
  typeof WorkflowSchemeUpdateRequiredMappingsResponseSchema.infer

export const WorkflowSchemeUsageSchema = type({
  'id?': type('string').describe('The workflow scheme ID.'),
  '+': 'reject',
}).describe('The worflow scheme.')

export type WorkflowSchemeUsageSchema = typeof WorkflowSchemeUsageSchema.infer

export const WorkflowSchemeUsagePageSchema = type({
  'nextPageToken?': type('string').describe('Token for the next page of issue type usages.'),
  'values?': type(WorkflowSchemeUsageSchema).array().describe('The list of workflow schemes.'),
  '+': 'reject',
}).describe('A page of workflow schemes.')

export type WorkflowSchemeUsagePageSchema = typeof WorkflowSchemeUsagePageSchema.infer

export const WorkflowSchemeUsageDTOSchema = type({
  'workflowId?': type('string').describe('The workflow ID.'),
  'workflowSchemes?': WorkflowSchemeUsagePageSchema,
  '+': 'reject',
}).describe('Workflow schemes using the workflow.')

export type WorkflowSchemeUsageDTOSchema = typeof WorkflowSchemeUsageDTOSchema.infer

export const WorkflowSearchResponseSchema = type({
  'isLast?': type('boolean').describe('Whether this is the last page.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items that could be returned.',
  ),
  'nextPage?': type('string').describe(
    'If there is another page of results, the URL of the next page.',
  ),
  'self?': type('string').describe('The URL of the page.'),
  'startAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The index of the first item returned.'),
  'statuses?': type(JiraWorkflowStatusSchema).array().describe('List of statuses.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items returned.'),
  'values?': type(JiraWorkflowSchema).array().describe('List of workflows.'),
  '+': 'reject',
}).describe('Page of items, including workflows and related statuses.')

export type WorkflowSearchResponseSchema = typeof WorkflowSearchResponseSchema.infer

export const WorkflowTransitionRulesDetailsSchema = type({
  workflowId: WorkflowIdSchema,
  workflowRuleIds: type(type('string').describe('The list of connect workflow rule IDs.'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The list of connect workflow rule IDs.'),
  '+': 'reject',
}).describe('Details about a workflow configuration update request.')

export type WorkflowTransitionRulesDetailsSchema = typeof WorkflowTransitionRulesDetailsSchema.infer

export const WorkflowTransitionRulesUpdateSchema = type({
  workflows: type(WorkflowTransitionRulesSchema)
    .array()
    .describe('The list of workflows with transition rules to update.'),
  '+': 'reject',
}).describe('Details about a workflow configuration update request.')

export type WorkflowTransitionRulesUpdateSchema = typeof WorkflowTransitionRulesUpdateSchema.infer

export const WorkflowTransitionRulesUpdateErrorDetailsSchema = type({
  ruleUpdateErrors: type({
    '[string]': type(
      type('string').describe(
        "A list of transition rule update errors, indexed by the transition rule ID. Any transition rule that appears here wasn't updated.",
      ),
    )
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
      .describe(
        "A list of transition rule update errors, indexed by the transition rule ID. Any transition rule that appears here wasn't updated.",
      ),
  }).describe(
    "A list of transition rule update errors, indexed by the transition rule ID. Any transition rule that appears here wasn't updated.",
  ),
  updateErrors: type(type('string').describe('An error specifying why the workflow update failed.'))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'The list of errors that specify why the workflow update failed. The workflow was not updated if the list contains any entries.',
    ),
  workflowId: WorkflowIdSchema,
  '+': 'reject',
}).describe(
  'Details of any errors encountered while updating workflow transition rules for a workflow.',
)

export type WorkflowTransitionRulesUpdateErrorDetailsSchema =
  typeof WorkflowTransitionRulesUpdateErrorDetailsSchema.infer

export const WorkflowTransitionRulesUpdateErrorsSchema = type({
  updateResults: type(WorkflowTransitionRulesUpdateErrorDetailsSchema)
    .array()
    .describe('A list of workflows.'),
  '+': 'reject',
}).describe('Details of any errors encountered while updating workflow transition rules.')

export type WorkflowTransitionRulesUpdateErrorsSchema =
  typeof WorkflowTransitionRulesUpdateErrorsSchema.infer

export const WorkflowUpdateSchema = type({
  'defaultStatusMappings?': type(StatusMigrationSchema)
    .array()
    .describe('The mapping of old to new status ID.'),
  'description?': type('string').describe('The new description for this workflow.'),
  id: type('string').describe('The ID of this workflow.'),
  'loopedTransitionContainerLayout?': WorkflowLayoutSchema,
  'startPointLayout?': WorkflowLayoutSchema,
  'statusMappings?': type(StatusMappingDTOSchema)
    .array()
    .describe('The mapping of old to new status ID for a specific project and issue type.'),
  statuses: type(StatusLayoutUpdateSchema)
    .array()
    .describe('The statuses associated with this workflow.'),
  transitions: type(TransitionUpdateDTOSchema)
    .array()
    .describe('The transitions of this workflow.'),
  version: DocumentVersionSchema,
  '+': 'delete',
}).describe('The details of the workflows to update.')

export type WorkflowUpdateSchema = typeof WorkflowUpdateSchema.infer

export const WorkflowUpdateRequestSchema = type({
  'statuses?': type(WorkflowStatusUpdateSchema)
    .array()
    .describe('The statuses to associate with the workflows.'),
  'workflows?': type(WorkflowUpdateSchema)
    .array()
    .describe('The details of the workflows to update.'),
  '+': 'reject',
}).describe('The update workflows payload.')

export type WorkflowUpdateRequestSchema = typeof WorkflowUpdateRequestSchema.infer

export const WorkflowUpdateResponseSchema = type({
  'statuses?': type(JiraWorkflowStatusSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of updated statuses.'),
  'taskId?': type('string | null').describe(
    'If there is a [asynchronous task](#async-operations) operation, as a result of this update.',
  ),
  'workflows?': type(JiraWorkflowSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of updated workflows.'),
  '+': 'reject',
})

export type WorkflowUpdateResponseSchema = typeof WorkflowUpdateResponseSchema.infer

export const WorkflowUpdateValidateRequestBeanSchema = type({
  payload: WorkflowUpdateRequestSchema,
  'validationOptions?': ValidationOptionsForUpdateSchema,
  '+': 'reject',
})

export type WorkflowUpdateValidateRequestBeanSchema =
  typeof WorkflowUpdateValidateRequestBeanSchema.infer

export const WorkflowValidationErrorSchema = type({
  'additionalDetails?': type('string').describe('Additional details about the validation error.'),
  'code?': type('string').describe('An error code.'),
  'elementReference?': WorkflowElementReferenceSchema,
  'level?': type("'WARNING' | 'ERROR'").describe('The validation error level.'),
  'message?': type('string').describe('An error message.'),
  'type?': type(
    "'RULE' | 'STATUS' | 'STATUS_LAYOUT' | 'STATUS_PROPERTY' | 'WORKFLOW' | 'TRANSITION' | 'TRANSITION_PROPERTY' | 'SCOPE' | 'STATUS_MAPPING' | 'TRIGGER'",
  ).describe('The type of element the error or warning references.'),
  '+': 'reject',
}).describe('The details about a workflow validation error.')

export type WorkflowValidationErrorSchema = typeof WorkflowValidationErrorSchema.infer

export const WorkflowValidationErrorListSchema = type({
  'errors?': type(WorkflowValidationErrorSchema).array().describe('The list of validation errors.'),
  '+': 'reject',
})

export type WorkflowValidationErrorListSchema = typeof WorkflowValidationErrorListSchema.infer

export const WorkflowsWithTransitionRulesDetailsSchema = type({
  workflows: type(WorkflowTransitionRulesDetailsSchema)
    .array()
    .describe('The list of workflows with transition rules to delete.'),
  '+': 'reject',
}).describe('Details of workflows and their transition rules to delete.')

export type WorkflowsWithTransitionRulesDetailsSchema =
  typeof WorkflowsWithTransitionRulesDetailsSchema.infer

export const WorklogIdsRequestBeanSchema = type({
  ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('A list of worklog IDs.'),
  '+': 'reject',
})

export type WorklogIdsRequestBeanSchema = typeof WorklogIdsRequestBeanSchema.infer

export const WorklogsMoveRequestBeanSchema = type({
  'ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('A list of worklog IDs.'),
  'issueIdOrKey?': type('string').describe('The issue id or key of the destination issue'),
  '+': 'reject',
})

export type WorklogsMoveRequestBeanSchema = typeof WorklogsMoveRequestBeanSchema.infer

export const WorkspaceDataPolicySchema = type({
  'anyContentBlocked?': type('boolean').describe(
    'Whether the workspace contains any content inaccessible to the requesting application.',
  ),
  '+': 'reject',
}).describe('Details about data policy.')

export type WorkspaceDataPolicySchema = typeof WorkspaceDataPolicySchema.infer
