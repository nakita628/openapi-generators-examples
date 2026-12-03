import * as z from 'zod'

export const AccountIdSchema = z.object({ accountId: z.string() })

export type AccountIdSchema = z.infer<typeof AccountIdSchema>

export const AccountIdEmailRecordSchema = z.object({ accountId: z.string(), email: z.string() })

export type AccountIdEmailRecordSchema = z.infer<typeof AccountIdEmailRecordSchema>

export const AccountIdEmailRecordArraySchema = z.array(AccountIdEmailRecordSchema)

export type AccountIdEmailRecordArraySchema = z.infer<typeof AccountIdEmailRecordArraySchema>

export const AffectedObjectSchema = z.object({ name: z.string(), objectType: z.string() })

export type AffectedObjectSchema = z.infer<typeof AffectedObjectSchema>

export const AsyncIdSchema = z.object({ asyncId: z.string() })

export type AsyncIdSchema = z.infer<typeof AsyncIdSchema>

export const AsyncIdArraySchema = z.array(AsyncIdSchema)

export type AsyncIdArraySchema = z.infer<typeof AsyncIdArraySchema>

export const AttachmentUpdateSchema = z.object({
  version: z
    .object({ number: z.int32().meta({ description: 'The version number.' }) })
    .meta({
      description:
        'The attachment version. Set this to the current version number of the\nattachment. Note, the version number only needs to be incremented when\nupdating the actual attachment, not its properties.',
    }),
  id: z.string().meta({ description: 'The ID of the attachment to be updated.' }),
  type: z.literal('attachment').meta({ description: 'Set this to `attachment`.' }),
  title: z
    .string()
    .max(255)
    .meta({ description: 'The updated name of the attachment.' })
    .exactOptional(),
  metadata: z
    .object({
      mediaType: z
        .string()
        .meta({ description: "The media type of the attachment, e.g. 'img/jpg'." })
        .exactOptional(),
      comment: z.string().meta({ description: 'The comment for this update.' }).exactOptional(),
    })
    .exactOptional(),
  container: z
    .object({
      id: z.string().meta({ description: 'The `id` of the parent content.' }),
      type: z
        .string()
        .meta({
          description:
            'The content type. You can only attach attachments to content\nof type: `page`, `blogpost`.',
        }),
    })
    .meta({ description: 'The new content to attach the attachment to.' })
    .exactOptional(),
})

export type AttachmentUpdateSchema = z.infer<typeof AttachmentUpdateSchema>

export const OperationCheckResultSchema = z
  .object({
    operation: z
      .enum([
        'administer',
        'archive',
        'clear_permissions',
        'copy',
        'create',
        'create_space',
        'delete',
        'export',
        'move',
        'purge',
        'purge_version',
        'read',
        'restore',
        'restrict_content',
        'update',
        'use',
      ])
      .meta({ description: 'The operation itself.' }),
    targetType: z
      .string()
      .meta({
        description:
          'The space or content type that the operation applies to. Could be one of- - application - page - blogpost - comment - attachment - space',
      }),
  })
  .meta({ description: 'An operation and the target entity that it applies to, e.g. create page.' })

export type OperationCheckResultSchema = z.infer<typeof OperationCheckResultSchema>

export const GenericUserNameSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'This property is no longer available and will be removed from the documentation soon.\nUse `accountId` instead.\nSee the [deprecation notice](/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  })

export type GenericUserNameSchema = z.infer<typeof GenericUserNameSchema>

export const GenericUserKeySchema = z
  .string()
  .nullable()
  .meta({
    description:
      'This property is no longer available and will be removed from the documentation soon.\nUse `accountId` instead.\nSee the [deprecation notice](/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  })

export type GenericUserKeySchema = z.infer<typeof GenericUserKeySchema>

export const GenericAccountIdSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'The account ID of the user, which uniquely identifies the user across all Atlassian products.\nFor example, `384093:32b4d9w0-f6a5-3535-11a3-9c8c88d10192`.',
  })

export type GenericAccountIdSchema = z.infer<typeof GenericAccountIdSchema>

export const ChangedValueSchema = z.object({
  name: z.string(),
  oldValue: z.string(),
  hiddenOldValue: z.string().exactOptional(),
  newValue: z.string(),
  hiddenNewValue: z.string().exactOptional(),
})

export type ChangedValueSchema = z.infer<typeof ChangedValueSchema>

export const AuditRecordSchema = z.object({
  author: z.object({
    type: z.literal('user').default('user'),
    displayName: z.string(),
    operations: z.array(OperationCheckResultSchema).nullable().exactOptional(),
    username: GenericUserNameSchema.exactOptional(),
    userKey: GenericUserKeySchema.exactOptional(),
    accountId: GenericAccountIdSchema.exactOptional(),
    accountType: z.string().exactOptional(),
    externalCollaborator: z
      .boolean()
      .meta({ description: 'This is deprecated. Use `isGuest` instead.' })
      .exactOptional(),
    isExternalCollaborator: z
      .boolean()
      .meta({
        description:
          'This is deprecated. Use `isGuest` instead. Whether the user is an external collaborator user',
      })
      .exactOptional(),
    isGuest: z.boolean().meta({ description: 'Whether the user is a guest user' }).exactOptional(),
    publicName: z
      .string()
      .meta({
        description: 'The public name or nickname of the user. Will always contain a value.',
      })
      .exactOptional(),
  }),
  remoteAddress: z.string(),
  creationDate: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The creation date-time of the audit record, as a timestamp.' }),
  summary: z.string(),
  description: z.string(),
  category: z.string(),
  sysAdmin: z.boolean(),
  superAdmin: z.boolean().exactOptional(),
  affectedObject: AffectedObjectSchema,
  changedValues: z.array(ChangedValueSchema),
  associatedObjects: z.array(AffectedObjectSchema),
})

export type AuditRecordSchema = z.infer<typeof AuditRecordSchema>

export const GenericLinksSchema = z.record(z.string(), z.xor([z.any(), z.string()]))

export type GenericLinksSchema = z.infer<typeof GenericLinksSchema>

export const AuditRecordArraySchema = z.object({
  results: z.array(AuditRecordSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type AuditRecordArraySchema = z.infer<typeof AuditRecordArraySchema>

export const AuditRecordCreateSchema = z.object({
  author: z
    .object({
      type: z.literal('user').default('user').meta({ description: "Set to 'user'." }),
      displayName: z
        .string()
        .meta({ description: 'The name that is displayed on the audit log in the Confluence UI.' })
        .exactOptional(),
      operations: z
        .array(OperationCheckResultSchema)
        .meta({ description: 'Always defaults to null.' })
        .exactOptional(),
      username: GenericUserNameSchema.exactOptional(),
      userKey: GenericUserKeySchema.exactOptional(),
    })
    .meta({
      description:
        "The user that actioned the event. If `author` is not specified, then all\n`author` properties will be set to null/empty, except for `type` which\nwill be set to 'user'.",
    })
    .exactOptional(),
  remoteAddress: z
    .string()
    .meta({ description: 'The IP address of the computer where the event was initiated from.' }),
  creationDate: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The creation date-time of the audit record, as a timestamp. This is converted\nto a date-time display in the Confluence UI. If the `creationDate` is not\nspecified, then it will be set to the timestamp for the current date-time.',
    })
    .exactOptional(),
  summary: z
    .string()
    .meta({
      description:
        "The summary of the event, which is displayed in the 'Change' column on\nthe audit log in the Confluence UI.",
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        "A long description of the event, which is displayed in the 'Description'\nfield on the audit log in the Confluence UI.",
    })
    .exactOptional(),
  category: z
    .string()
    .meta({
      description:
        "The category of the event, which is displayed in the 'Event type' column\non the audit log in the Confluence UI.",
    })
    .exactOptional(),
  sysAdmin: z
    .boolean()
    .default(false)
    .meta({ description: 'Indicates whether the event was actioned by a system administrator.' })
    .exactOptional(),
  affectedObject: AffectedObjectSchema.exactOptional(),
  changedValues: z
    .array(ChangedValueSchema)
    .meta({ description: 'The values that were changed in the event.' })
    .exactOptional(),
  associatedObjects: z
    .array(AffectedObjectSchema)
    .meta({
      description:
        'Objects that were associated with the event. For example, if the event\nwas a space permission change then the associated object would be the\nspace.',
    })
    .exactOptional(),
})

export type AuditRecordCreateSchema = z.infer<typeof AuditRecordCreateSchema>

export const ContentStateSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'identifier of content state. If 0, 1, or 2, this is a default space state',
    }),
  name: z.string().meta({ description: 'name of content state.' }),
  color: z.string().meta({ description: 'hex string representing color of state' }),
})

export type ContentStateSchema = z.infer<typeof ContentStateSchema>

export const AvailableContentStatesSchema = z.object({
  spaceContentStates: z
    .array(ContentStateSchema)
    .meta({
      description:
        'Space suggested content states that can be used in the space.\nThis list can be empty if there are no space content states defined in the space or if space content states are disabled in the space.\nAll spaces start with 4 default space content states, and this can be modified in the UI under space settings.',
    }),
  customContentStates: z
    .array(ContentStateSchema)
    .meta({
      description:
        'Custom content states that can be used by the user on the content of this call.\nThis list can be empty if there are no custom content states defined by the user or if custom content states are disabled in the space of the content.\nThis will at most have 3 of the most recently published content states. \nOnly the calling user has access to place these states on content, but all users can see these states once they are placed.',
    }),
})

export type AvailableContentStatesSchema = z.infer<typeof AvailableContentStatesSchema>

export const LabelSchema = z.object({
  prefix: z.string(),
  name: z.string(),
  id: z.string(),
  label: z.string(),
})

export type LabelSchema = z.infer<typeof LabelSchema>

export const EmbeddableSchema = z.any()

export type EmbeddableSchema = z.infer<typeof EmbeddableSchema>

export const EmbeddedContentSchema = z.looseObject({
  entityId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  entityType: z.string().exactOptional(),
  entity: EmbeddableSchema.exactOptional(),
})

export type EmbeddedContentSchema = z.infer<typeof EmbeddedContentSchema>

export const SuperBatchWebResourcesSchema = z.object({
  uris: z
    .object({
      all: z.xor([z.array(z.string()), z.string()]).exactOptional(),
      css: z.xor([z.array(z.string()), z.string()]).exactOptional(),
      js: z.xor([z.array(z.string()), z.string()]).exactOptional(),
    })
    .exactOptional(),
  tags: z
    .object({
      all: z.string().exactOptional(),
      css: z.string().exactOptional(),
      data: z.string().exactOptional(),
      js: z.string().exactOptional(),
    })
    .exactOptional(),
  metatags: z.string().exactOptional(),
  _expandable: z.any().exactOptional(),
})

export type SuperBatchWebResourcesSchema = z.infer<typeof SuperBatchWebResourcesSchema>

export const WebResourceDependenciesSchema = z.object({
  _expandable: z
    .looseObject({ uris: z.xor([z.string(), z.any()]).exactOptional() })
    .exactOptional(),
  keys: z.array(z.string()).exactOptional(),
  contexts: z.array(z.string()).exactOptional(),
  uris: z
    .object({
      all: z.xor([z.array(z.string()), z.string()]).exactOptional(),
      css: z.xor([z.array(z.string()), z.string()]).exactOptional(),
      js: z.xor([z.array(z.string()), z.string()]).exactOptional(),
      _expandable: z
        .looseObject({
          css: z.xor([z.array(z.string()), z.string()]).exactOptional(),
          js: z.xor([z.array(z.string()), z.string()]).exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  tags: z
    .object({
      all: z.string().exactOptional(),
      css: z.string().exactOptional(),
      data: z.string().exactOptional(),
      js: z.string().exactOptional(),
      _expandable: z.any().exactOptional(),
    })
    .exactOptional(),
  superbatch: SuperBatchWebResourcesSchema.exactOptional(),
})

export type WebResourceDependenciesSchema = z.infer<typeof WebResourceDependenciesSchema>

export const ContentBodySchema = z.object({
  value: z.string(),
  representation: z.enum([
    'view',
    'export_view',
    'styled_view',
    'storage',
    'editor',
    'editor2',
    'anonymous_export_view',
    'wiki',
    'atlas_doc_format',
    'raw',
  ]),
  embeddedContent: z.array(EmbeddedContentSchema).exactOptional(),
  webresource: WebResourceDependenciesSchema.exactOptional(),
  mediaToken: z
    .object({
      collectionIds: z.array(z.string()).exactOptional(),
      contentId: z.string().exactOptional(),
      expiryDateTime: z.string().exactOptional(),
      fileIds: z.array(z.string()).exactOptional(),
      token: z.string().exactOptional(),
    })
    .exactOptional(),
  _expandable: z
    .object({
      content: z.string().exactOptional(),
      embeddedContent: z.string().exactOptional(),
      webresource: z.string().exactOptional(),
      mediaToken: z.string().exactOptional(),
    })
    .exactOptional(),
  _links: GenericLinksSchema.exactOptional(),
})

export type ContentBodySchema = z.infer<typeof ContentBodySchema>

export const ContentTemplateBodySchema = z
  .object({
    view: ContentBodySchema.exactOptional(),
    export_view: ContentBodySchema.exactOptional(),
    styled_view: ContentBodySchema.exactOptional(),
    storage: ContentBodySchema.exactOptional(),
    editor: ContentBodySchema.exactOptional(),
    editor2: ContentBodySchema.exactOptional(),
    wiki: ContentBodySchema.exactOptional(),
    atlas_doc_format: ContentBodySchema.exactOptional(),
    anonymous_export_view: ContentBodySchema.exactOptional(),
  })
  .meta({
    description:
      'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
  })

export type ContentTemplateBodySchema = z.infer<typeof ContentTemplateBodySchema>

export const BlueprintTemplateSchema = z.object({
  templateId: z.string(),
  originalTemplate: z.object({ pluginKey: z.string(), moduleKey: z.string() }),
  referencingBlueprint: z.string(),
  name: z.string(),
  description: z.string(),
  space: z.any().exactOptional(),
  labels: z.array(LabelSchema),
  templateType: z.string(),
  editorVersion: z.string().exactOptional(),
  body: ContentTemplateBodySchema.exactOptional(),
  _expandable: z.object({ body: z.string().exactOptional() }).exactOptional(),
  _links: GenericLinksSchema,
})

export type BlueprintTemplateSchema = z.infer<typeof BlueprintTemplateSchema>

export const BlueprintTemplateArraySchema = z.object({
  results: z.array(BlueprintTemplateSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type BlueprintTemplateArraySchema = z.infer<typeof BlueprintTemplateArraySchema>

export const ButtonLookAndFeelSchema = z
  .object({ backgroundColor: z.string(), color: z.string() })
  .nullable()

export type ButtonLookAndFeelSchema = z.infer<typeof ButtonLookAndFeelSchema>

export const BreadcrumbSchema = z.object({
  label: z.string(),
  url: z.string(),
  separator: z.string(),
})

export type BreadcrumbSchema = z.infer<typeof BreadcrumbSchema>

export const ConnectModuleSchema = z
  .object({})
  .meta({
    description:
      'A [Connect module](https://developer.atlassian.com/cloud/confluence/modules/admin-page/) in the same format as in the\n[app descriptor](https://developer.atlassian.com/cloud/confluence/app-descriptor/).',
    examples: [
      {
        key: 'my-webitem',
        location: 'system.admin/globalsettings',
        url: '/my-web-item',
        name: { value: 'My Web Item' },
      },
    ],
  })

export type ConnectModuleSchema = z.infer<typeof ConnectModuleSchema>

export const ConnectModulesSchema = z
  .object({
    modules: z
      .array(ConnectModuleSchema)
      .meta({
        description:
          'A list of app modules in the same format as the `modules` property in the\n[app descriptor](https://developer.atlassian.com/cloud/confluence/app-descriptor/).',
      }),
  })
  .meta({
    examples: [
      {
        webItems: [
          {
            key: 'my-webitem',
            location: 'system.admin/globalsettings',
            url: '/my-web-item',
            name: { value: 'My Web Item' },
          },
        ],
        adminPages: [
          { key: 'my-admin-page', name: { value: 'My Admin Page' }, url: '/my-admin-page' },
        ],
      },
    ],
  })

export type ConnectModulesSchema = z.infer<typeof ConnectModulesSchema>

export const ContainerSchema = z
  .any()
  .nullable()
  .meta({
    description:
      'Container for content. This can be either a space (containing a page or blogpost)\nor a page/blog post (containing an attachment or comment)',
  })

export type ContainerSchema = z.infer<typeof ContainerSchema>

export const ContainerLookAndFeelSchema = z
  .object({
    background: z.string(),
    backgroundAttachment: z.string().nullable().exactOptional(),
    backgroundBlendMode: z.string().nullable().exactOptional(),
    backgroundClip: z.string().nullable().exactOptional(),
    backgroundColor: z.string().nullable(),
    backgroundImage: z.string().nullable(),
    backgroundOrigin: z.string().nullable().exactOptional(),
    backgroundPosition: z.string().nullable().exactOptional(),
    backgroundRepeat: z.string().nullable().exactOptional(),
    backgroundSize: z.string().nullable(),
    padding: z.string(),
    borderRadius: z.string(),
  })
  .nullable()

export type ContainerLookAndFeelSchema = z.infer<typeof ContainerLookAndFeelSchema>

export const ContainerSummarySchema = z.object({ title: z.string(), displayUrl: z.string() })

export type ContainerSummarySchema = z.infer<typeof ContainerSummarySchema>

export const IconSchema = z
  .object({ path: z.string(), width: z.int32(), height: z.int32(), isDefault: z.boolean() })
  .nullable()
  .meta({
    description:
      "This object represents an icon. If used as a profilePicture, this may be returned as null, depending on the user's privacy setting.",
  })

export type IconSchema = z.infer<typeof IconSchema>

export const UserDetailsSchema = z.object({
  business: z
    .object({
      position: z
        .string()
        .meta({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        })
        .exactOptional(),
      department: z
        .string()
        .meta({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        })
        .exactOptional(),
      location: z
        .string()
        .meta({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        })
        .exactOptional(),
    })
    .exactOptional(),
  personal: z
    .object({
      phone: z
        .string()
        .meta({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        })
        .exactOptional(),
      im: z
        .string()
        .meta({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        })
        .exactOptional(),
      website: z
        .string()
        .meta({
          description:
            'This property has been deprecated due to privacy changes. There is no replacement. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        })
        .exactOptional(),
      email: z
        .string()
        .meta({
          description:
            'This property has been deprecated due to privacy changes. Use the `User.email` property instead. See the\n[migration guide](https://developer.atlassian.com/cloud/confluence/deprecation-notice-user-privacy-api-migration-guide/)\nfor details.',
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type UserDetailsSchema = z.infer<typeof UserDetailsSchema>

export const SpaceDescriptionSchema = z.looseObject({
  value: z.string(),
  representation: z.enum(['plain', 'view']),
  embeddedContent: z.array(z.object({})),
})

export type SpaceDescriptionSchema = z.infer<typeof SpaceDescriptionSchema>

export const ContentChildTypeSchema = z
  .looseObject({
    attachment: z.object({ value: z.boolean(), _links: GenericLinksSchema }).exactOptional(),
    comment: z.object({ value: z.boolean(), _links: GenericLinksSchema }).exactOptional(),
    page: z.object({ value: z.boolean(), _links: GenericLinksSchema }).exactOptional(),
    _expandable: z
      .object({
        all: z.string().exactOptional(),
        attachment: z.string().exactOptional(),
        comment: z.string().exactOptional(),
        page: z.string().exactOptional(),
        whiteboard: z.string().exactOptional(),
        database: z.string().exactOptional(),
        embed: z.string().exactOptional(),
        folder: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Shows whether a piece of content has attachments, comments, or child pages/whiteboards.\nNote, this doesn't actually contain the child objects.",
  })

export type ContentChildTypeSchema = z.infer<typeof ContentChildTypeSchema>

export const GroupSchema = z.object({
  type: z.literal('group').default('group'),
  name: z.string(),
  id: z.string(),
  usageType: z
    .enum(['USERBASE_GROUP', 'TEAM_COLLABORATION'])
    .default('USERBASE_GROUP')
    .meta({
      description:
        'This property represents how this collection of users is used:\n  - `USERBASE_GROUP`: This value indicates that the collection of users is used as a group.\n  - `TEAM_COLLABORATION`: This value indicates that the collection of users is used as a team.',
    })
    .exactOptional(),
  managedBy: z
    .enum(['ADMINS', 'EXTERNAL', 'TEAM_MEMBERS', 'OPEN'])
    .default('ADMINS')
    .meta({
      description:
        'This property represents how this collection of users is managed:\n  - `ADMINS`: This value indicates that the collection of users is managed by org, site or product admins.\n  - `EXTERNAL`: This value indicates that the collection of users is managed externally (through SCIM, HRIS, etc.).\n  - `TEAM_MEMBERS`: This value indicates that the collection of users is managed by its members.\n  - `OPEN`: This value indicates that the collection of users is not actively managed by any users.',
    })
    .exactOptional(),
  _links: GenericLinksSchema.exactOptional(),
})

export type GroupSchema = z.infer<typeof GroupSchema>

export const GroupArraySchema = z.object({
  results: z.array(GroupSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
})

export type GroupArraySchema = z.infer<typeof GroupArraySchema>

export const LabelArraySchema = z.object({
  results: z.array(LabelSchema),
  start: z.int32().exactOptional(),
  limit: z.int32().exactOptional(),
  size: z.int32(),
  _links: GenericLinksSchema.exactOptional(),
})

export type LabelArraySchema = z.infer<typeof LabelArraySchema>

export const SpaceSettingsSchema = z
  .object({
    routeOverrideEnabled: z
      .boolean()
      .meta({
        description:
          'Defines whether an override for the space home should be used. This is\nused in conjunction with a space theme provided by an app. For\nexample, if this property is set to true, a theme can display a page\nother than the space homepage when users visit the root URL for a\nspace. This property allows apps to provide content-only theming\nwithout overriding the space home.',
      }),
    editor: z
      .object({ page: z.string(), blogpost: z.string(), default: z.string() })
      .exactOptional(),
    contentMode: z
      .enum(['standard', 'compact'])
      .nullable()
      .meta({
        description:
          'The content rendering mode for the space. Controls spacing and typography\nin the editor and renderer. Valid values are "standard" and "compact".\nWhen set to "compact", content is rendered more densely with smaller\nspacing and typography.',
      })
      .exactOptional(),
    spaceKey: z.string().exactOptional(),
    _links: GenericLinksSchema,
  })
  .nullable()

export type SpaceSettingsSchema = z.infer<typeof SpaceSettingsSchema>

export const ThemeSchema = z.object({
  themeKey: z.string(),
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
  icon: IconSchema.exactOptional(),
  _links: GenericLinksSchema.exactOptional(),
})

export type ThemeSchema = z.infer<typeof ThemeSchema>

export const MenusLookAndFeelSchema = z.object({
  hoverOrFocus: z.object({ backgroundColor: z.string() }),
  color: z.string(),
})

export type MenusLookAndFeelSchema = z.infer<typeof MenusLookAndFeelSchema>

export const NavigationLookAndFeelSchema = z
  .object({
    color: z.string(),
    highlightColor: z.string().nullable().exactOptional(),
    hoverOrFocus: z.object({ backgroundColor: z.string(), color: z.string() }),
  })
  .nullable()

export type NavigationLookAndFeelSchema = z.infer<typeof NavigationLookAndFeelSchema>

export const SearchFieldLookAndFeelSchema = z
  .object({ backgroundColor: z.string(), color: z.string() })
  .nullable()

export type SearchFieldLookAndFeelSchema = z.infer<typeof SearchFieldLookAndFeelSchema>

export const HeaderLookAndFeelSchema = z.object({
  backgroundColor: z.string(),
  button: ButtonLookAndFeelSchema,
  primaryNavigation: NavigationLookAndFeelSchema,
  secondaryNavigation: NavigationLookAndFeelSchema,
  search: SearchFieldLookAndFeelSchema,
})

export type HeaderLookAndFeelSchema = z.infer<typeof HeaderLookAndFeelSchema>

export const TopNavigationLookAndFeelSchema = z.object({
  color: z.string().nullable().exactOptional(),
  highlightColor: z.string(),
  hoverOrFocus: z
    .object({ backgroundColor: z.string().exactOptional(), color: z.string().exactOptional() })
    .exactOptional(),
})

export type TopNavigationLookAndFeelSchema = z.infer<typeof TopNavigationLookAndFeelSchema>

export const HorizontalHeaderLookAndFeelSchema = z.object({
  backgroundColor: z.string(),
  button: ButtonLookAndFeelSchema.exactOptional(),
  primaryNavigation: TopNavigationLookAndFeelSchema,
  secondaryNavigation: NavigationLookAndFeelSchema.exactOptional(),
  search: SearchFieldLookAndFeelSchema.exactOptional(),
})

export type HorizontalHeaderLookAndFeelSchema = z.infer<typeof HorizontalHeaderLookAndFeelSchema>

export const ScreenLookAndFeelSchema = z.object({
  background: z.string(),
  backgroundAttachment: z.string().nullable().exactOptional(),
  backgroundBlendMode: z.string().nullable().exactOptional(),
  backgroundClip: z.string().nullable().exactOptional(),
  backgroundColor: z.string().nullable().exactOptional(),
  backgroundImage: z.string().nullable().exactOptional(),
  backgroundOrigin: z.string().nullable().exactOptional(),
  backgroundPosition: z.string().nullable().exactOptional(),
  backgroundRepeat: z.string().nullable().exactOptional(),
  backgroundSize: z.string().nullable().exactOptional(),
  layer: z
    .object({ width: z.string().exactOptional(), height: z.string().exactOptional() })
    .nullable()
    .exactOptional(),
  gutterTop: z.string().nullable().exactOptional(),
  gutterRight: z.string().nullable().exactOptional(),
  gutterBottom: z.string().nullable().exactOptional(),
  gutterLeft: z.string().nullable().exactOptional(),
})

export type ScreenLookAndFeelSchema = z.infer<typeof ScreenLookAndFeelSchema>

export const ContentLookAndFeelSchema = z.object({
  screen: ScreenLookAndFeelSchema.exactOptional(),
  container: ContainerLookAndFeelSchema.exactOptional(),
  header: ContainerLookAndFeelSchema.exactOptional(),
  body: ContainerLookAndFeelSchema.exactOptional(),
})

export type ContentLookAndFeelSchema = z.infer<typeof ContentLookAndFeelSchema>

export const LookAndFeelSchema = z.object({
  headings: z.object({ color: z.string() }),
  links: z.object({ color: z.string() }),
  menus: MenusLookAndFeelSchema,
  header: HeaderLookAndFeelSchema,
  horizontalHeader: HorizontalHeaderLookAndFeelSchema.exactOptional(),
  content: ContentLookAndFeelSchema,
  bordersAndDividers: z.object({ color: z.string() }),
  spaceReference: z.object({}).nullable().exactOptional(),
})

export type LookAndFeelSchema = z.infer<typeof LookAndFeelSchema>

type VersionType = {
  by?: z.infer<typeof UserSchema>
  when: string | null
  friendlyWhen?: string | null
  message?: string | null
  number: number
  minorEdit: boolean
  content?: z.infer<typeof ContentSchema>
  collaborators?: z.infer<typeof UsersUserKeysSchema>
  _expandable?: { content?: string; collaborators?: string }
  _links?: z.infer<typeof GenericLinksSchema>
  contentTypeModified?: boolean
  confRev?: string | null
  syncRev?: string | null
  syncRevSource?: string | null
} | null

export const VersionSchema: z.ZodType<VersionType> = z
  .looseObject({
    by: z.lazy(() => UserSchema).exactOptional(),
    when: z.iso.datetime({ offset: true }).nullable(),
    friendlyWhen: z.string().nullable().exactOptional(),
    message: z.string().nullable().exactOptional(),
    number: z
      .int32()
      .meta({ description: 'Set this to the current version number incremented by one' }),
    minorEdit: z
      .boolean()
      .meta({
        description:
          "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
      }),
    content: z.lazy(() => ContentSchema).exactOptional(),
    collaborators: z.lazy(() => UsersUserKeysSchema).exactOptional(),
    _expandable: z
      .object({ content: z.string().exactOptional(), collaborators: z.string().exactOptional() })
      .exactOptional(),
    _links: GenericLinksSchema.exactOptional(),
    contentTypeModified: z
      .boolean()
      .meta({ description: 'True if content type is modifed in this version (e.g. page to blog)' })
      .exactOptional(),
    confRev: z
      .string()
      .nullable()
      .meta({
        description: 'The revision id provided by confluence to be used as a revision in Synchrony',
      })
      .exactOptional(),
    syncRev: z
      .string()
      .nullable()
      .meta({ description: 'The revision id provided by Synchrony' })
      .exactOptional(),
    syncRevSource: z
      .string()
      .nullable()
      .meta({ description: 'Source of the synchrony revision' })
      .exactOptional(),
  })
  .nullable()

export type VersionSchema = z.infer<typeof VersionSchema>

type UserType = {
  type: 'known' | 'unknown' | 'anonymous' | 'user'
  username?: z.infer<typeof GenericUserNameSchema>
  userKey?: z.infer<typeof GenericUserKeySchema>
  accountId?: z.infer<typeof GenericAccountIdSchema>
  accountType?: 'atlassian' | 'app' | ''
  email?: string | null
  publicName?: string
  profilePicture?: z.infer<typeof IconSchema>
  displayName?: string | null
  timeZone?: string | null
  externalCollaborator?: boolean
  isExternalCollaborator?: boolean
  isGuest?: boolean
  operations?: z.infer<typeof OperationCheckResultSchema>[] | null
  details?: z.infer<typeof UserDetailsSchema>
  personalSpace?: z.infer<typeof SpaceSchema>
  _expandable?: { operations?: string; details?: string; personalSpace?: string }
  _links?: z.infer<typeof GenericLinksSchema>
} | null

export const UserSchema: z.ZodType<UserType> = z
  .looseObject({
    type: z.enum(['known', 'unknown', 'anonymous', 'user']),
    username: GenericUserNameSchema.exactOptional(),
    userKey: GenericUserKeySchema.exactOptional(),
    accountId: GenericAccountIdSchema.exactOptional(),
    accountType: z
      .enum(['atlassian', 'app', ''])
      .meta({
        description:
          'The account type of the user, may return empty string if unavailable. App is if the user is a bot user created on behalf of an Atlassian app.',
      })
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({
        description:
          "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
      })
      .exactOptional(),
    publicName: z
      .string()
      .meta({
        description: 'The public name or nickname of the user. Will always contain a value.',
      })
      .exactOptional(),
    profilePicture: IconSchema.exactOptional(),
    displayName: z
      .string()
      .nullable()
      .meta({
        description:
          "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
      })
      .exactOptional(),
    timeZone: z
      .string()
      .nullable()
      .meta({
        description:
          "This displays user time zone. Depending on the user's privacy setting, this may return null.",
      })
      .exactOptional(),
    externalCollaborator: z
      .boolean()
      .meta({
        description:
          'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      })
      .exactOptional(),
    isExternalCollaborator: z
      .boolean()
      .meta({
        description:
          'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
      })
      .exactOptional(),
    isGuest: z.boolean().meta({ description: 'Whether the user is a guest user' }).exactOptional(),
    operations: z.array(OperationCheckResultSchema).nullable().exactOptional(),
    details: UserDetailsSchema.exactOptional(),
    personalSpace: z.lazy(() => SpaceSchema).exactOptional(),
    _expandable: z
      .object({
        operations: z.string().exactOptional(),
        details: z.string().exactOptional(),
        personalSpace: z.string().exactOptional(),
      })
      .exactOptional(),
    _links: GenericLinksSchema.exactOptional(),
  })
  .nullable()

export type UserSchema = z.infer<typeof UserSchema>

type SpaceType = {
  id?: number
  key: string
  alias?: string
  name: string
  icon?: z.infer<typeof IconSchema>
  description?: {
    plain?: z.infer<typeof SpaceDescriptionSchema>
    view?: z.infer<typeof SpaceDescriptionSchema>
    _expandable?: { view?: string; plain?: string }
  }
  homepage?: z.infer<typeof ContentSchema>
  type: string
  metadata?: { labels?: z.infer<typeof LabelArraySchema>; _expandable?: { [key: string]: unknown } }
  operations?: z.infer<typeof OperationCheckResultSchema>[]
  permissions?: z.infer<typeof SpacePermissionSchema>[]
  status: string
  settings?: z.infer<typeof SpaceSettingsSchema>
  theme?: z.infer<typeof ThemeSchema>
  lookAndFeel?: z.infer<typeof LookAndFeelSchema>
  history?: { createdDate: string; createdBy?: z.infer<typeof UserSchema> }
  _expandable: {
    settings?: string
    metadata?: string
    operations?: string
    lookAndFeel?: string
    permissions?: string
    icon?: string
    description?: string
    theme?: string
    history?: string
    homepage?: string
    identifiers?: string
  }
  _links: z.infer<typeof GenericLinksSchema>
} | null

export const SpaceSchema: z.ZodType<SpaceType> = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    key: z.string(),
    alias: z.string().exactOptional(),
    name: z.string(),
    icon: IconSchema.exactOptional(),
    description: z
      .object({
        plain: SpaceDescriptionSchema.exactOptional(),
        view: SpaceDescriptionSchema.exactOptional(),
        _expandable: z
          .object({ view: z.string().exactOptional(), plain: z.string().exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    homepage: z.lazy(() => ContentSchema).exactOptional(),
    type: z.string(),
    metadata: z
      .object({
        labels: LabelArraySchema.exactOptional(),
        _expandable: z.object({}).exactOptional(),
      })
      .exactOptional(),
    operations: z.array(OperationCheckResultSchema).exactOptional(),
    permissions: z.array(z.lazy(() => SpacePermissionSchema)).exactOptional(),
    status: z.string(),
    settings: SpaceSettingsSchema.exactOptional(),
    theme: ThemeSchema.exactOptional(),
    lookAndFeel: LookAndFeelSchema.exactOptional(),
    history: z
      .object({
        createdDate: z.iso.datetime({ offset: true }),
        createdBy: z.lazy(() => UserSchema).exactOptional(),
      })
      .exactOptional(),
    _expandable: z.object({
      settings: z.string().exactOptional(),
      metadata: z.string().exactOptional(),
      operations: z.string().exactOptional(),
      lookAndFeel: z.string().exactOptional(),
      permissions: z.string().exactOptional(),
      icon: z.string().exactOptional(),
      description: z.string().exactOptional(),
      theme: z.string().exactOptional(),
      history: z.string().exactOptional(),
      homepage: z.string().exactOptional(),
      identifiers: z.string().exactOptional(),
    }),
    _links: GenericLinksSchema,
  })
  .nullable()

export type SpaceSchema = z.infer<typeof SpaceSchema>

type ContentType = {
  id?: string
  type: string
  status: string
  title?: string
  space?: z.infer<typeof SpaceSchema>
  history?: z.infer<typeof ContentHistorySchema>
  version?: z.infer<typeof VersionSchema>
  ancestors?: ContentType[] | null
  operations?: z.infer<typeof OperationCheckResultSchema>[]
  children?: z.infer<typeof ContentChildrenSchema>
  childTypes?: z.infer<typeof ContentChildTypeSchema>
  descendants?: z.infer<typeof ContentChildrenSchema>
  container?: z.infer<typeof ContainerSchema>
  body?: {
    view?: z.infer<typeof ContentBodySchema>
    export_view?: z.infer<typeof ContentBodySchema>
    styled_view?: z.infer<typeof ContentBodySchema>
    storage?: z.infer<typeof ContentBodySchema>
    wiki?: z.infer<typeof ContentBodySchema>
    editor?: z.infer<typeof ContentBodySchema>
    editor2?: z.infer<typeof ContentBodySchema>
    anonymous_export_view?: z.infer<typeof ContentBodySchema>
    atlas_doc_format?: z.infer<typeof ContentBodySchema>
    dynamic?: z.infer<typeof ContentBodySchema>
    raw?: z.infer<typeof ContentBodySchema>
    _expandable?: {
      editor?: string
      view?: string
      export_view?: string
      styled_view?: string
      storage?: string
      editor2?: string
      anonymous_export_view?: string
      atlas_doc_format?: string
      wiki?: string
      dynamic?: string
      raw?: string
    }
  }
  restrictions?: {
    read?: z.infer<typeof ContentRestrictionSchema>
    update?: z.infer<typeof ContentRestrictionSchema>
    _expandable?: { read?: string; update?: string }
    _links?: z.infer<typeof GenericLinksSchema>
  }
  metadata?: z.infer<typeof ContentMetadataSchema>
  macroRenderedOutput?: { [key: string]: { [key: string]: unknown } }
  extensions?: { [key: string]: unknown }
  _expandable?: {
    childTypes?: string
    container?: string
    metadata?: string
    operations?: string
    children?: string
    restrictions?: string
    history?: string
    ancestors?: string
    body?: string
    version?: string
    descendants?: string
    space?: string
    extensions?: string
    schedulePublishDate?: string
    schedulePublishInfo?: string
    macroRenderedOutput?: string
  }
  _links?: z.infer<typeof GenericLinksSchema>
} | null

export const ContentSchema: z.ZodType<ContentType> = z
  .looseObject({
    id: z.string().exactOptional(),
    type: z.string().meta({ description: 'Can be "page", "blogpost", "attachment" or "content"' }),
    status: z.string(),
    title: z.string().exactOptional(),
    space: z.lazy(() => SpaceSchema).exactOptional(),
    history: z.lazy(() => ContentHistorySchema).exactOptional(),
    version: z.lazy(() => VersionSchema).exactOptional(),
    ancestors: z
      .array(z.lazy(() => ContentSchema))
      .nullable()
      .exactOptional(),
    operations: z.array(OperationCheckResultSchema).exactOptional(),
    children: z.lazy(() => ContentChildrenSchema).exactOptional(),
    childTypes: ContentChildTypeSchema.exactOptional(),
    descendants: z.lazy(() => ContentChildrenSchema).exactOptional(),
    container: ContainerSchema.exactOptional(),
    body: z
      .object({
        view: ContentBodySchema.exactOptional(),
        export_view: ContentBodySchema.exactOptional(),
        styled_view: ContentBodySchema.exactOptional(),
        storage: ContentBodySchema.exactOptional(),
        wiki: ContentBodySchema.exactOptional(),
        editor: ContentBodySchema.exactOptional(),
        editor2: ContentBodySchema.exactOptional(),
        anonymous_export_view: ContentBodySchema.exactOptional(),
        atlas_doc_format: ContentBodySchema.exactOptional(),
        dynamic: ContentBodySchema.exactOptional(),
        raw: ContentBodySchema.exactOptional(),
        _expandable: z
          .object({
            editor: z.string().exactOptional(),
            view: z.string().exactOptional(),
            export_view: z.string().exactOptional(),
            styled_view: z.string().exactOptional(),
            storage: z.string().exactOptional(),
            editor2: z.string().exactOptional(),
            anonymous_export_view: z.string().exactOptional(),
            atlas_doc_format: z.string().exactOptional(),
            wiki: z.string().exactOptional(),
            dynamic: z.string().exactOptional(),
            raw: z.string().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    restrictions: z
      .object({
        read: z.lazy(() => ContentRestrictionSchema).exactOptional(),
        update: z.lazy(() => ContentRestrictionSchema).exactOptional(),
        _expandable: z
          .object({ read: z.string().exactOptional(), update: z.string().exactOptional() })
          .exactOptional(),
        _links: GenericLinksSchema.exactOptional(),
      })
      .exactOptional(),
    metadata: z.lazy(() => ContentMetadataSchema).exactOptional(),
    macroRenderedOutput: z.record(z.string(), z.object({})).exactOptional(),
    extensions: z.object({}).exactOptional(),
    _expandable: z
      .object({
        childTypes: z.string().exactOptional(),
        container: z.string().exactOptional(),
        metadata: z.string().exactOptional(),
        operations: z.string().exactOptional(),
        children: z.string().exactOptional(),
        restrictions: z.string().exactOptional(),
        history: z.string().exactOptional(),
        ancestors: z.string().exactOptional(),
        body: z.string().exactOptional(),
        version: z.string().exactOptional(),
        descendants: z.string().exactOptional(),
        space: z.string().exactOptional(),
        extensions: z.string().exactOptional(),
        schedulePublishDate: z.string().exactOptional(),
        schedulePublishInfo: z.string().exactOptional(),
        macroRenderedOutput: z.string().exactOptional(),
      })
      .exactOptional(),
    _links: GenericLinksSchema.exactOptional(),
  })
  .nullable()
  .meta({ description: 'Base object for all content types.' })

export type ContentSchema = z.infer<typeof ContentSchema>

type ContentHistoryType = {
  latest: boolean
  createdBy?: z.infer<typeof UserSchema>
  ownedBy?: z.infer<typeof UserSchema>
  lastOwnedBy?: z.infer<typeof UserSchema>
  createdDate?: string
  lastUpdated?: z.infer<typeof VersionSchema>
  previousVersion?: z.infer<typeof VersionSchema>
  contributors?: { publishers?: z.infer<typeof UsersUserKeysSchema> }
  nextVersion?: z.infer<typeof VersionSchema>
  _expandable?: {
    lastUpdated?: string
    previousVersion?: string
    contributors?: string
    nextVersion?: string
    ownedBy?: string
    lastOwnedBy?: string
  }
  _links?: z.infer<typeof GenericLinksSchema>
} | null

export const ContentHistorySchema: z.ZodType<ContentHistoryType> = z
  .object({
    latest: z.boolean(),
    createdBy: z.lazy(() => UserSchema).exactOptional(),
    ownedBy: z.lazy(() => UserSchema).exactOptional(),
    lastOwnedBy: z.lazy(() => UserSchema).exactOptional(),
    createdDate: z.iso.datetime({ offset: true }).exactOptional(),
    lastUpdated: z.lazy(() => VersionSchema).exactOptional(),
    previousVersion: z.lazy(() => VersionSchema).exactOptional(),
    contributors: z
      .object({ publishers: z.lazy(() => UsersUserKeysSchema).exactOptional() })
      .exactOptional(),
    nextVersion: z.lazy(() => VersionSchema).exactOptional(),
    _expandable: z
      .object({
        lastUpdated: z.string().exactOptional(),
        previousVersion: z.string().exactOptional(),
        contributors: z.string().exactOptional(),
        nextVersion: z.string().exactOptional(),
        ownedBy: z.string().exactOptional(),
        lastOwnedBy: z.string().exactOptional(),
      })
      .exactOptional(),
    _links: GenericLinksSchema.exactOptional(),
  })
  .nullable()

export type ContentHistorySchema = z.infer<typeof ContentHistorySchema>

type UsersUserKeysType = {
  users?: z.infer<typeof UserSchema>[]
  userKeys?: string[]
  _links?: z.infer<typeof GenericLinksSchema>
} | null

export const UsersUserKeysSchema: z.ZodType<UsersUserKeysType> = z
  .looseObject({
    users: z.array(z.lazy(() => UserSchema)).exactOptional(),
    userKeys: z.array(z.string()).exactOptional(),
    _links: GenericLinksSchema.exactOptional(),
  })
  .refine((val) => ['userAccountIds'].every((key) => key in val))
  .nullable()

export type UsersUserKeysSchema = z.infer<typeof UsersUserKeysSchema>

type ContentChildrenType = {
  attachment?: z.infer<typeof ContentArraySchema>
  comment?: z.infer<typeof ContentArraySchema>
  page?: z.infer<typeof ContentArraySchema>
  whiteboard?: z.infer<typeof ContentArraySchema>
  database?: z.infer<typeof ContentArraySchema>
  embed?: z.infer<typeof ContentArraySchema>
  folder?: z.infer<typeof ContentArraySchema>
  _expandable?: {
    attachment?: string
    comment?: string
    page?: string
    whiteboard?: string
    database?: string
    embed?: string
    folder?: string
  }
  _links?: z.infer<typeof GenericLinksSchema>
}

export const ContentChildrenSchema: z.ZodType<ContentChildrenType> = z.looseObject({
  attachment: z.lazy(() => ContentArraySchema).exactOptional(),
  comment: z.lazy(() => ContentArraySchema).exactOptional(),
  page: z.lazy(() => ContentArraySchema).exactOptional(),
  whiteboard: z.lazy(() => ContentArraySchema).exactOptional(),
  database: z.lazy(() => ContentArraySchema).exactOptional(),
  embed: z.lazy(() => ContentArraySchema).exactOptional(),
  folder: z.lazy(() => ContentArraySchema).exactOptional(),
  _expandable: z
    .looseObject({
      attachment: z.string().exactOptional(),
      comment: z.string().exactOptional(),
      page: z.string().exactOptional(),
      whiteboard: z.string().exactOptional(),
      database: z.string().exactOptional(),
      embed: z.string().exactOptional(),
      folder: z.string().exactOptional(),
    })
    .exactOptional(),
  _links: GenericLinksSchema.exactOptional(),
})

export type ContentChildrenSchema = z.infer<typeof ContentChildrenSchema>

type ContentArrayType = {
  results: z.infer<typeof ContentSchema>[]
  start?: number
  limit?: number
  size: number
  _links: z.infer<typeof GenericLinksSchema>
}

export const ContentArraySchema: z.ZodType<ContentArrayType> = z.object({
  results: z.array(z.lazy(() => ContentSchema)),
  start: z.int32().exactOptional(),
  limit: z.int32().exactOptional(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type ContentArraySchema = z.infer<typeof ContentArraySchema>

type ContentRestrictionType = {
  operation:
    | 'administer'
    | 'copy'
    | 'create'
    | 'delete'
    | 'export'
    | 'move'
    | 'purge'
    | 'purge_version'
    | 'read'
    | 'restore'
    | 'update'
    | 'use'
  restrictions?: {
    user?: z.infer<typeof UserArraySchema>
    group?: z.infer<typeof GroupArraySchema>
    _expandable?: { user?: string; group?: string }
  }
  content?: z.infer<typeof ContentSchema>
  _expandable: { restrictions?: string; content?: string }
  _links: z.infer<typeof GenericLinksSchema>
}

export const ContentRestrictionSchema: z.ZodType<ContentRestrictionType> = z.object({
  operation: z.enum([
    'administer',
    'copy',
    'create',
    'delete',
    'export',
    'move',
    'purge',
    'purge_version',
    'read',
    'restore',
    'update',
    'use',
  ]),
  restrictions: z
    .object({
      user: z.lazy(() => UserArraySchema).exactOptional(),
      group: GroupArraySchema.exactOptional(),
      _expandable: z
        .object({ user: z.string().exactOptional(), group: z.string().exactOptional() })
        .exactOptional(),
    })
    .exactOptional(),
  content: z.lazy(() => ContentSchema).exactOptional(),
  _expandable: z.object({
    restrictions: z.string().exactOptional(),
    content: z.string().exactOptional(),
  }),
  _links: GenericLinksSchema,
})

export type ContentRestrictionSchema = z.infer<typeof ContentRestrictionSchema>

type UserArrayType = {
  results: z.infer<typeof UserSchema>[]
  start?: number
  limit?: number
  size?: number
  totalSize?: number
  _links?: z.infer<typeof GenericLinksSchema>
}

export const UserArraySchema: z.ZodType<UserArrayType> = z.object({
  results: z.array(z.lazy(() => UserSchema)),
  start: z.int32().exactOptional(),
  limit: z.int32().exactOptional(),
  size: z.int32().exactOptional(),
  totalSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .default(0n)
    .meta({
      description:
        'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
    })
    .exactOptional(),
  _links: GenericLinksSchema.exactOptional(),
})

export type UserArraySchema = z.infer<typeof UserArraySchema>

type ContentMetadataType = {
  currentuser?: {
    favourited?: { isFavourite?: boolean; favouritedDate?: string }
    lastmodified?: { version?: z.infer<typeof VersionSchema>; friendlyLastModified?: string }
    lastcontributed?: { status?: string; when?: string }
    viewed?: { lastSeen?: string; friendlyLastSeen?: string }
    scheduled?: { [key: string]: unknown }
    _expandable?: {
      favourited?: string
      lastmodified?: string
      lastcontributed?: string
      viewed?: string
      scheduled?: string
    }
  }
  properties?: z.infer<typeof GenericLinksSchema>
  frontend?: { [key: string]: unknown }
  labels?: z.infer<typeof LabelArraySchema> | z.infer<typeof LabelSchema>[]
}

export const ContentMetadataSchema: z.ZodType<ContentMetadataType> = z
  .looseObject({
    currentuser: z
      .object({
        favourited: z
          .object({
            isFavourite: z.boolean().exactOptional(),
            favouritedDate: z.iso.datetime({ offset: true }).exactOptional(),
          })
          .exactOptional(),
        lastmodified: z
          .object({
            version: z.lazy(() => VersionSchema).exactOptional(),
            friendlyLastModified: z.string().exactOptional(),
          })
          .exactOptional(),
        lastcontributed: z
          .object({
            status: z.string().exactOptional(),
            when: z.iso.datetime({ offset: true }).exactOptional(),
          })
          .exactOptional(),
        viewed: z
          .object({
            lastSeen: z.iso.datetime({ offset: true }).exactOptional(),
            friendlyLastSeen: z.string().exactOptional(),
          })
          .exactOptional(),
        scheduled: z.object({}).exactOptional(),
        _expandable: z
          .object({
            favourited: z.string().exactOptional(),
            lastmodified: z.string().exactOptional(),
            lastcontributed: z.string().exactOptional(),
            viewed: z.string().exactOptional(),
            scheduled: z.string().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    properties: GenericLinksSchema.exactOptional(),
    frontend: z.any().exactOptional(),
    labels: z.xor([LabelArraySchema, z.array(LabelSchema)]).exactOptional(),
  })
  .meta({ description: 'Metadata object for page, blogpost, comment content' })

export type ContentMetadataSchema = z.infer<typeof ContentMetadataSchema>

type SpacePermissionType = {
  id?: number
  subjects?: {
    user?: { results: z.infer<typeof UserSchema>[]; size: number; start?: number; limit?: number }
    group?: { results: z.infer<typeof GroupSchema>[]; size: number; start?: number; limit?: number }
    _expandable?: { user?: string; group?: string }
  }
  operation: z.infer<typeof OperationCheckResultSchema>
  anonymousAccess: boolean
  unlicensedAccess: boolean
}

export const SpacePermissionSchema: z.ZodType<SpacePermissionType> = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    subjects: z
      .object({
        user: z
          .object({
            results: z.array(z.lazy(() => UserSchema)),
            size: z.int32(),
            start: z.int32().exactOptional(),
            limit: z.int32().exactOptional(),
          })
          .exactOptional(),
        group: z
          .object({
            results: z.array(GroupSchema),
            size: z.int32(),
            start: z.int32().exactOptional(),
            limit: z.int32().exactOptional(),
          })
          .exactOptional(),
        _expandable: z
          .object({ user: z.string().exactOptional(), group: z.string().exactOptional() })
          .exactOptional(),
      })
      .meta({ description: 'The users and/or groups that the permission applies to.' })
      .exactOptional(),
    operation: OperationCheckResultSchema,
    anonymousAccess: z
      .boolean()
      .default(false)
      .meta({ description: 'Grant anonymous users permission to use the operation.' }),
    unlicensedAccess: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
      }),
  })
  .meta({
    description:
      "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
  })

export type SpacePermissionSchema = z.infer<typeof SpacePermissionSchema>

export const AttachmentPropertiesUpdateBodySchema = z.looseObject({
  id: z.string(),
  type: z.string().meta({ description: 'Set this to "attachment"' }),
  status: z.string().exactOptional(),
  title: z.string().exactOptional(),
  container: ContainerSchema.exactOptional(),
  metadata: z.object({ mediaType: z.string().exactOptional() }).exactOptional(),
  extensions: z.object({}).exactOptional(),
  version: VersionSchema,
})

export type AttachmentPropertiesUpdateBodySchema = z.infer<
  typeof AttachmentPropertiesUpdateBodySchema
>

export const ContentBlogpostSchema = z
  .intersection(
    ContentSchema,
    z.object({ metadata: ContentMetadataSchema, _links: GenericLinksSchema }),
  )
  .meta({ description: 'Representation of a blogpost (content)' })

export type ContentBlogpostSchema = z.infer<typeof ContentBlogpostSchema>

export const ContentBlueprintDraftSchema = z.looseObject({
  version: z
    .looseObject({
      number: z.int32().meta({ description: 'The version number. Set this to `1`.' }),
    })
    .meta({ description: 'The version for the new content.' }),
  title: z
    .string()
    .max(255)
    .meta({
      description:
        "The title of the content. If you don't want to change the title,\nset this to the current title of the draft.",
    }),
  type: z.literal('page').meta({ description: 'The type of content. Set this to `page`.' }),
  status: z
    .literal('current')
    .default('current')
    .meta({
      description: 'The status of the content. Set this to `current` or omit it altogether.',
    })
    .exactOptional(),
  space: z
    .looseObject({ key: z.string().meta({ description: 'The key of the space' }) })
    .meta({ description: 'The space for the content.' })
    .exactOptional(),
  ancestors: z
    .array(z.object({ id: z.string().meta({ description: 'The content ID of the ancestor.' }) }))
    .nullable()
    .meta({
      description:
        'The new ancestor (i.e. parent page) for the content. If you have\nspecified an ancestor, you must also specify a `space` property\nin the request body for the space that the ancestor is in.\n\nNote, if you specify more than one ancestor, the last ID in the array\nwill be selected as the parent page for the content.',
    })
    .exactOptional(),
})

export type ContentBlueprintDraftSchema = z.infer<typeof ContentBlueprintDraftSchema>

export const AsyncContentBodySchema = z.object({
  value: z.string().exactOptional(),
  representation: z
    .enum([
      'view',
      'export_view',
      'styled_view',
      'storage',
      'editor',
      'editor2',
      'anonymous_export_view',
      'wiki',
      'atlas_doc_format',
    ])
    .exactOptional(),
  renderTaskId: z.string().exactOptional(),
  error: z.string().exactOptional(),
  status: z
    .enum(['WORKING', 'QUEUED', 'FAILED', 'COMPLETED', 'RERUNNING'])
    .meta({
      description:
        "Rerunning is reserved for when the job is working, but there is a previous run's value in the cache. You may choose to continue polling, or use the cached value.",
    })
    .exactOptional(),
  embeddedContent: z.array(EmbeddedContentSchema).exactOptional(),
  webresource: WebResourceDependenciesSchema.exactOptional(),
  mediaToken: z
    .object({
      collectionIds: z.array(z.string()).exactOptional(),
      contentId: z.string().exactOptional(),
      expiryDateTime: z.string().exactOptional(),
      fileIds: z.array(z.string()).exactOptional(),
      token: z.string().exactOptional(),
    })
    .exactOptional(),
  _expandable: z
    .object({
      content: z.string().exactOptional(),
      embeddedContent: z.string().exactOptional(),
      webresource: z.string().exactOptional(),
      mediaToken: z.string().exactOptional(),
    })
    .exactOptional(),
  _links: GenericLinksSchema.exactOptional(),
})

export type AsyncContentBodySchema = z.infer<typeof AsyncContentBodySchema>

export const AsyncContentBodyArraySchema = z.array(AsyncContentBodySchema)

export type AsyncContentBodyArraySchema = z.infer<typeof AsyncContentBodyArraySchema>

export const ContentBodyCreateSchema = z
  .looseObject({
    value: z.string().meta({ description: 'The body of the content in the relevant format.' }),
    representation: z
      .enum([
        'view',
        'export_view',
        'styled_view',
        'storage',
        'editor',
        'editor2',
        'anonymous_export_view',
        'wiki',
        'atlas_doc_format',
        'plain',
        'raw',
      ])
      .meta({
        description:
          "The content format type. Set the value of this property to\nthe name of the format being used, e.g. 'storage'.",
      }),
  })
  .meta({ description: 'This object is used when creating or updating content.' })

export type ContentBodyCreateSchema = z.infer<typeof ContentBodyCreateSchema>

export const ContentBodyCreateStorageSchema = z
  .looseObject({
    value: z.string().meta({ description: 'The body of the content in the relevant format.' }),
    representation: z
      .enum([
        'storage',
        'view',
        'export_view',
        'styled_view',
        'editor',
        'editor2',
        'anonymous_export_view',
        'wiki',
        'atlas_doc_format',
      ])
      .meta({
        description:
          "The content format type. Set the value of this property to\nthe name of the format being used, e.g. 'storage'.",
      }),
  })
  .meta({ description: 'This object is used when creating or updating content.' })

export type ContentBodyCreateStorageSchema = z.infer<typeof ContentBodyCreateStorageSchema>

export const GlobalSpaceIdentifierSchema = z.object({ spaceIdentifier: z.string() }).nullable()

export type GlobalSpaceIdentifierSchema = z.infer<typeof GlobalSpaceIdentifierSchema>

export const ContentCreateSchema = z
  .looseObject({
    id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the draft content. Required when publishing a draft.' })
      .exactOptional(),
    title: z.string().max(255).nullable().exactOptional(),
    type: z
      .string()
      .meta({
        description:
          "The type of the new content. Custom content types defined by apps are also supported. eg. 'page', 'blogpost', 'comment' etc.",
      }),
    space: z
      .object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .exactOptional(),
        name: z.string().nullable().exactOptional(),
        icon: IconSchema.exactOptional(),
        identifiers: GlobalSpaceIdentifierSchema.exactOptional(),
        description: z
          .object({
            plain: SpaceDescriptionSchema.exactOptional(),
            view: SpaceDescriptionSchema.exactOptional(),
            _expandable: z
              .object({ view: z.string().exactOptional(), plain: z.string().exactOptional() })
              .exactOptional(),
          })
          .nullable()
          .exactOptional(),
        homepage: ContentSchema.exactOptional(),
        type: z.string().nullable().exactOptional(),
        metadata: z
          .object({
            labels: LabelArraySchema.exactOptional(),
            _expandable: z.object({}).exactOptional(),
          })
          .nullable()
          .exactOptional(),
        operations: z.array(OperationCheckResultSchema).nullable().exactOptional(),
        permissions: z.array(SpacePermissionSchema).nullable().exactOptional(),
        status: z.string().nullable().exactOptional(),
        settings: SpaceSettingsSchema.exactOptional(),
        theme: ThemeSchema.exactOptional(),
        lookAndFeel: LookAndFeelSchema.exactOptional(),
        history: z
          .object({
            createdDate: z.iso.datetime({ offset: true }),
            createdBy: UserSchema.exactOptional(),
          })
          .exactOptional(),
        key: z.string().meta({ description: 'The key of the space.' }),
        links: z.any().nullable().exactOptional(),
      })
      .nullable()
      .meta({ description: 'The space that the content is being created in.' })
      .exactOptional(),
    status: z
      .enum(['current', 'deleted', 'historical', 'draft'])
      .default('current')
      .meta({ description: 'The status of the new content.' })
      .exactOptional(),
    container: z
      .looseObject({
        id: z.xor([z.int(), z.string()]).meta({ description: 'The `id` of the container.' }),
        type: z.string().meta({ description: 'The `type` of the container.' }),
      })
      .nullable()
      .meta({
        description:
          'The container of the content. Required if type is `comment` or certain types of\ncustom content. If you are trying to create a comment that is a child of another comment,\nspecify the parent comment in the ancestors field, not in this field.',
      })
      .exactOptional(),
    ancestors: z
      .array(
        z.looseObject({ id: z.string().meta({ description: 'The `id` of the parent content.' }) }),
      )
      .nullable()
      .meta({
        description:
          'The parent content of the new content.  If you are creating a top-level `page` or `comment`,\nthis can be left blank. If you are creating a child page, this is where the parent page id goes.\nIf you are creating a child comment, this is where the parent comment id goes. Only one parent\ncontent id can be specified.',
      })
      .exactOptional(),
    body: z
      .object({
        view: ContentBodyCreateSchema.exactOptional(),
        export_view: ContentBodyCreateSchema.exactOptional(),
        styled_view: ContentBodyCreateSchema.exactOptional(),
        storage: ContentBodyCreateSchema.exactOptional(),
        editor: ContentBodyCreateSchema.exactOptional(),
        editor2: ContentBodyCreateSchema.exactOptional(),
        wiki: ContentBodyCreateSchema.exactOptional(),
        anonymous_export_view: ContentBodyCreateSchema.exactOptional(),
        plain: ContentBodyCreateSchema.exactOptional(),
        atlas_doc_format: ContentBodyCreateSchema.exactOptional(),
        raw: ContentBodyCreateSchema.exactOptional(),
      })
      .meta({
        description:
          'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
      })
      .exactOptional(),
  })
  .nullable()

export type ContentCreateSchema = z.infer<typeof ContentCreateSchema>

export const ContentIdSchema = z.string()

export type ContentIdSchema = z.infer<typeof ContentIdSchema>

export const ContentPropertySchema = z.looseObject({
  id: z.string(),
  key: z.string(),
  value: z
    .xor([z.array(z.string()), z.boolean(), z.looseObject({}), z.string()])
    .meta({
      description: 'The value of the content property. This can be empty or a complex object.',
    }),
  version: z
    .looseObject({
      when: z.iso.datetime({ offset: true }),
      message: z.string(),
      number: z.int32(),
      minorEdit: z.boolean(),
      contentTypeModified: z
        .boolean()
        .meta({
          description: 'True if content type is modifed in this version (e.g. page to blog)',
        })
        .exactOptional(),
    })
    .exactOptional(),
  _links: GenericLinksSchema,
  _expandable: z
    .object({
      content: z.string().exactOptional(),
      additionalProperties: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type ContentPropertySchema = z.infer<typeof ContentPropertySchema>

export const ContentPropertyArraySchema = z.object({
  results: z.array(ContentPropertySchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type ContentPropertyArraySchema = z.infer<typeof ContentPropertyArraySchema>

export const ContentPropertyCreateSchema = z.looseObject({
  key: z.string().max(255).meta({ description: 'The key of the new property.' }),
  value: z
    .xor([z.array(z.string()), z.boolean(), z.looseObject({}), z.string()])
    .meta({
      description: 'The value of the content property. This can be empty or a complex object.',
    }),
})

export type ContentPropertyCreateSchema = z.infer<typeof ContentPropertyCreateSchema>

export const ContentPropertyCreateNoKeySchema = z.looseObject({
  value: z
    .xor([z.array(z.string()), z.boolean(), z.looseObject({}), z.string()])
    .meta({
      description: 'The value of the content property. This can be empty or a complex object.',
    }),
})

export type ContentPropertyCreateNoKeySchema = z.infer<typeof ContentPropertyCreateNoKeySchema>

export const ContentPropertyUpdateSchema = z.looseObject({
  value: z
    .xor([z.array(z.string()), z.boolean(), z.looseObject({}), z.string()])
    .meta({
      description: 'The value of the content property. This can be empty or a complex object.',
    }),
  version: z
    .looseObject({
      number: z
        .xor([z.int(), z.string()])
        .meta({
          description:
            "The new version for the updated content property. Set this to the\ncurrent version number incremented by one. To get the current\nversion number, use 'Get content property' and retrieve\n`version.number`.",
        }),
      minorEdit: z
        .boolean()
        .default(true)
        .meta({
          description:
            "If `minorEdit` is set to 'true', no notification email or activity\nstream will be generated for the change.",
        })
        .exactOptional(),
    })
    .nullable()
    .meta({ description: 'The version number of the property.' }),
})

export type ContentPropertyUpdateSchema = z.infer<typeof ContentPropertyUpdateSchema>

export const ContentRestrictionArraySchema = z.object({
  results: z.array(ContentRestrictionSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  restrictionsHash: z
    .string()
    .meta({
      description:
        'This property is used by the UI to figure out whether a set of restrictions\nhas changed.',
    }),
  _links: GenericLinksSchema,
})

export type ContentRestrictionArraySchema = z.infer<typeof ContentRestrictionArraySchema>

export const ContentRestrictionUserInputSchema = z
  .object({
    accountId: z.string().meta({ description: 'The Atlassian Account ID of the user.' }),
    type: z
      .literal('known')
      .meta({ description: 'Optional user type. If supplied, use `known`.' })
      .exactOptional(),
  })
  .meta({ description: 'A user to restrict. Only the Atlassian Account ID is required.' })

export type ContentRestrictionUserInputSchema = z.infer<typeof ContentRestrictionUserInputSchema>

export const ContentRestrictionGroupInputSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the group.' }),
    type: z
      .literal('group')
      .meta({ description: 'Optional group type. If supplied, use `group`.' })
      .exactOptional(),
  })
  .meta({ description: 'A group to restrict. Only the group ID is required.' })

export type ContentRestrictionGroupInputSchema = z.infer<typeof ContentRestrictionGroupInputSchema>

export const ContentRestrictionUpdateSchema = z.object({
  operation: z
    .enum(['read', 'update'])
    .meta({
      description: 'The operation to restrict. Include each operation at most once per request.',
    }),
  restrictions: z
    .union([z.any(), z.any()])
    .meta({
      description:
        'At least one of `user` or `group` must be supplied. On PUT, a supplied list\nreplaces the existing list for this operation and subject type; an empty\nlist clears it. Omitted lists are preserved. On POST, supplied lists add\nto existing restrictions and empty lists add nothing.',
    }),
  content: z
    .object({ id: z.string().meta({ description: 'The ID of the content to restrict.' }) })
    .meta({
      description: 'Optional content reference. If supplied, its ID must match the path parameter.',
    })
    .exactOptional(),
})

export type ContentRestrictionUpdateSchema = z.infer<typeof ContentRestrictionUpdateSchema>

export const ContentRestrictionAddOrUpdateArraySchema = z
  .xor([
    z.object({ results: z.array(ContentRestrictionUpdateSchema).min(1) }),
    z.array(ContentRestrictionUpdateSchema).min(1),
  ])
  .meta({
    description:
      'Restrictions to add or update. Supply at least one entry and at most one entry\nper operation. Both the results wrapper and a plain array are accepted.',
  })

export type ContentRestrictionAddOrUpdateArraySchema = z.infer<
  typeof ContentRestrictionAddOrUpdateArraySchema
>

export const AddContentRestrictionSchema = z.object({
  operation: z
    .enum(['read', 'update'])
    .meta({ description: 'The restriction operation applied to content.' }),
  restrictions: z
    .object({
      user: z
        .array(
          z
            .object({
              type: z
                .enum(['known', 'unknown', 'anonymous', 'user'])
                .meta({ description: "Set to 'known'." }),
              username: GenericUserNameSchema.exactOptional(),
              userKey: GenericUserKeySchema.exactOptional(),
              accountId: GenericAccountIdSchema,
            })
            .meta({
              description:
                'A user that the restriction will be applied to. Either the `username`\nor the `userKey` must be specified to identify the user.',
            }),
        )
        .meta({
          description:
            'The users that the restrictions will be applied to. This array must\nhave at least one item, otherwise it should be omitted.',
        })
        .exactOptional(),
      group: z
        .array(
          z
            .object({
              type: z.literal('group').meta({ description: "Set to 'group'." }),
              name: z.string().meta({ description: 'The name of the group.' }),
            })
            .meta({ description: 'A group that the restriction will be applied to.' }),
        )
        .meta({
          description:
            'The groups that the restrictions will be applied to. This array must\nhave at least one item, otherwise it should be omitted.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The users/groups that the restrictions will be applied to. At least one of\n`user` or `group` must be specified for this object.',
    }),
})

export type AddContentRestrictionSchema = z.infer<typeof AddContentRestrictionSchema>

export const AddContentRestrictionUpdateArraySchema = z.array(AddContentRestrictionSchema)

export type AddContentRestrictionUpdateArraySchema = z.infer<
  typeof AddContentRestrictionUpdateArraySchema
>

export const ContentPageResponseSchema = z.object({
  results: z.array(ContentSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
})

export type ContentPageResponseSchema = z.infer<typeof ContentPageResponseSchema>

export const ContentStateRestInputSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Name of content state. Maximum 20 characters.' })
    .exactOptional(),
  color: z
    .string()
    .meta({
      description:
        'Color of state. Must be in 6 digit hex form (#FFFFFF). The default colors offered in the UI are:\n #ff7452 (red),\n #2684ff (blue),\n #ffc400 (yellow),\n #57d9a3 (green), and\n #8777d9 (purple)',
    })
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'id of state. This can be 0,1, or 2 if you wish to specify a default space state.',
    })
    .exactOptional(),
})

export type ContentStateRestInputSchema = z.infer<typeof ContentStateRestInputSchema>

export const ContentStateResponseSchema = z.object({
  contentState: ContentStateSchema.meta({ description: 'Null or content state' }).exactOptional(),
  lastUpdated: z
    .string()
    .meta({ description: 'Timestamp of last publish event where content state changed' })
    .exactOptional(),
})

export type ContentStateResponseSchema = z.infer<typeof ContentStateResponseSchema>

export const ContentStateSettingsSchema = z.object({
  contentStatesAllowed: z
    .boolean()
    .meta({ description: 'Whether users can place any content states on content' }),
  customContentStatesAllowed: z
    .boolean()
    .meta({ description: 'Whether users can place their custom states on content' }),
  spaceContentStatesAllowed: z
    .boolean()
    .meta({ description: 'Whether users can place space suggested states on content' }),
  spaceContentStates: z
    .array(ContentStateSchema)
    .meta({ description: 'space suggested content states that users can choose from' })
    .exactOptional(),
})

export type ContentStateSettingsSchema = z.infer<typeof ContentStateSettingsSchema>

export const ContentTemplateSchema = z.object({
  templateId: z.string(),
  originalTemplate: z
    .object({ pluginKey: z.string().exactOptional(), moduleKey: z.string().exactOptional() })
    .exactOptional(),
  referencingBlueprint: z.string().exactOptional(),
  name: z.string(),
  description: z.string(),
  space: z.any().exactOptional(),
  labels: z.array(LabelSchema),
  templateType: z.string(),
  editorVersion: z.string().exactOptional(),
  body: ContentTemplateBodySchema.exactOptional(),
  _expandable: z.object({ body: z.string().exactOptional() }).exactOptional(),
  _links: GenericLinksSchema,
})

export type ContentTemplateSchema = z.infer<typeof ContentTemplateSchema>

export const ContentTemplateArraySchema = z.object({
  results: z.array(ContentTemplateSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type ContentTemplateArraySchema = z.infer<typeof ContentTemplateArraySchema>

export const ContentTemplateBodyCreateSchema = z
  .object({
    view: ContentBodyCreateSchema.exactOptional(),
    export_view: ContentBodyCreateSchema.exactOptional(),
    styled_view: ContentBodyCreateSchema.exactOptional(),
    storage: ContentBodyCreateSchema.exactOptional(),
    editor: ContentBodyCreateSchema.exactOptional(),
    editor2: ContentBodyCreateSchema.exactOptional(),
    wiki: ContentBodyCreateSchema.exactOptional(),
    atlas_doc_format: ContentBodyCreateSchema.exactOptional(),
    anonymous_export_view: ContentBodyCreateSchema.exactOptional(),
  })
  .meta({
    description:
      'The body of the new content. Does not apply to attachments.\nOnly one body format should be specified as the property for\nthis object, e.g. `storage`.\n\nNote, `editor2` format is used by Atlassian only. `anonymous_export_view` is\nthe same as `export_view` format but only content viewable by an anonymous\nuser is included.',
  })

export type ContentTemplateBodyCreateSchema = z.infer<typeof ContentTemplateBodyCreateSchema>

export const ContentTemplateCreateSchema = z
  .looseObject({
    name: z.string().meta({ description: 'The name of the new template.' }),
    templateType: z.string().meta({ description: 'The type of the new template. Set to `page`.' }),
    body: ContentTemplateBodyCreateSchema,
    description: z
      .string()
      .max(255)
      .meta({ description: 'A description of the new template.' })
      .exactOptional(),
    labels: z
      .array(LabelSchema)
      .meta({ description: 'Labels for the new template.' })
      .exactOptional(),
    space: z
      .looseObject({ key: z.string() })
      .nullable()
      .meta({
        description:
          'The key for the space of the new template. Only applies to space templates.\nIf the spaceKey is not specified, the template will be created as a global\ntemplate.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This object is used to create content templates.' })

export type ContentTemplateCreateSchema = z.infer<typeof ContentTemplateCreateSchema>

export const ContentTemplateUpdateSchema = z
  .looseObject({
    templateId: z.string().meta({ description: 'The ID of the template being updated.' }),
    name: z
      .string()
      .meta({
        description:
          'The name of the template. Set to the current `name` if this field is\nnot being updated.',
      }),
    templateType: z
      .literal('page')
      .meta({ description: 'The type of the template. Set to `page`.' }),
    body: ContentTemplateBodyCreateSchema,
    description: z
      .string()
      .max(100)
      .meta({ description: 'A description of the template.' })
      .exactOptional(),
    labels: z.array(LabelSchema).meta({ description: 'Labels for the template.' }).exactOptional(),
    space: z
      .looseObject({ key: z.string() })
      .nullable()
      .meta({
        description:
          'The key for the space of the template. Required if the template is a\nspace template. Set this to the current `space.key`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This object is used to update content templates.' })

export type ContentTemplateUpdateSchema = z.infer<typeof ContentTemplateUpdateSchema>

export const ContentUpdateSchema = z.looseObject({
  version: z
    .looseObject({
      number: z.int32().meta({ description: 'The version number.' }),
      message: z
        .string()
        .nullable()
        .meta({ description: 'An optional message to be stored with the corresponding version.' })
        .exactOptional(),
    })
    .nullable()
    .meta({
      description:
        "The new version for the updated content. Set this to the current version number incremented by one, unless you are changing the status to 'draft' which must have a version number of 1.\n\nTo get the current version number, use [Get content by ID](#api-content-id-get) and retrieve `version.number`.",
    }),
  title: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description:
        'The updated title of the content. If you are updating a non-draft `page` or `blogpost`, title is required. If you are not changing the title, set this field to the the current title.',
    })
    .exactOptional(),
  type: z
    .string()
    .nullable()
    .meta({
      description:
        'The type of content. Set this to the current type of the content. For example, - page - blogpost - comment - attachment',
    }),
  status: z
    .enum(['current', 'trashed', 'deleted', 'historical', 'draft'])
    .meta({
      description:
        "The updated status of the content. Note, if you change the status of a page from\n'current' to 'draft' and it has an existing draft, the existing draft will be deleted\nin favor of the updated page.",
    })
    .exactOptional(),
  ancestors: z
    .array(
      z.looseObject({
        id: z.xor([z.int(), z.string()]).meta({ description: 'The `id` of the parent content.' }),
      }),
    )
    .nullable()
    .meta({
      description: "The new parent for the content. Only one parent content 'id' can be specified.",
    })
    .exactOptional(),
  body: z
    .object({
      view: ContentBodyCreateSchema.exactOptional(),
      export_view: ContentBodyCreateSchema.exactOptional(),
      styled_view: ContentBodyCreateSchema.exactOptional(),
      storage: ContentBodyCreateStorageSchema.exactOptional(),
      editor: ContentBodyCreateSchema.exactOptional(),
      editor2: ContentBodyCreateSchema.exactOptional(),
      wiki: ContentBodyCreateSchema.exactOptional(),
      atlas_doc_format: ContentBodyCreateSchema.exactOptional(),
      anonymous_export_view: ContentBodyCreateSchema.exactOptional(),
    })
    .meta({
      description:
        'The updated body of the content. Does not apply to attachments.\nIf you are not sure how to generate these formats, you can create a page in the\nConfluence application, retrieve the content using [Get content](#api-content-get),\nand expand the desired content format, e.g. `expand=body.storage`.',
    })
    .exactOptional(),
})

export type ContentUpdateSchema = z.infer<typeof ContentUpdateSchema>

export const ContentBodyConversionInputSchema = z.object({
  to: z
    .string()
    .meta({ description: 'The name of the target format for the content body conversion.' }),
  allowCache: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Controls whether conversion results are cached and reused for identical requests.\n\n- `false`: Each request creates a new conversion task, even if an identical request was made previously.\n- `true`: Enables caching behavior for identical requests from the same user.\n  - If no cached result exists, a new conversion task is created\n  - If a cached result exists, the existing task is marked as RERUNNING and will complete with status COMPLETED\n  - Returns the same task ID for identical requests, allowing you to retrieve the cached result',
    })
    .exactOptional(),
  spaceKeyContext: z
    .string()
    .meta({
      description:
        'The space key used for resolving embedded content (page includes, files, and links) in the content body. For example, if the source content contains the link `<ac:link><ri:page ri:content-title="Example page" /><ac:link>` and the `spaceKeyContext=TEST` parameter is provided, then the link will be converted into a link to the "Example page" page in the "TEST" space.',
    })
    .exactOptional(),
  contentIdContext: z
    .string()
    .meta({
      description:
        'The content ID used to find the space for resolving embedded content (page includes, files, and links) in the content body. For example, if the source content contains the link `<ac:link><ri:page ri:content-title="Example page" /><ac:link>` and the `contentIdContext=123` parameter is provided, then the link will be converted into a link to the "Example page" page in the same space that has the content with ID=123. Note that `spaceKeyContext` will be ignored if this parameter is provided.',
    })
    .exactOptional(),
  embeddedContentRender: z
    .enum(['current', 'version-at-save'])
    .default('current')
    .meta({
      description:
        'Mode used for rendering embedded content, such as attachments. - `current` renders the embedded content using the latest version. - `version-at-save` renders the embedded content using the version at the time of save.',
    })
    .exactOptional(),
  expand: z
    .array(z.string())
    .meta({
      description:
        'A multi-value, comma-separated parameter indicating which properties of the content to expand and populate. Expands are dependent\non the `to` conversion format and may be irrelevant for certain conversions (e.g. `macroRenderedOutput` is redundant when\nconverting to `view` format). \n\nIf rendering to `view` format, and the body content being converted includes arbitrary nested content (such as macros); then it is \nnecessary to include webresource expands in the request. Webresources for content body are the batched JS and CSS dependencies for\nany nested dynamic content (i.e. macros).\n\n- `embeddedContent` returns metadata for nested content (e.g. page included using page include macro)\n- `mediaToken` returns JWT token for retrieving attachment data from Media API\n- `macroRenderedOutput` additionally converts body to view format\n- `webresource.superbatch.uris.js` returns all common JS dependencies as static URLs\n- `webresource.superbatch.uris.css` returns all common CSS dependencies as static URLs\n- `webresource.superbatch.uris.all` returns all common dependencies as static URLs\n- `webresource.superbatch.tags.all` returns all common JS dependencies as html `<script>` tags\n- `webresource.superbatch.tags.css` returns all common CSS dependencies as html `<style>` tags\n- `webresource.superbatch.tags.js` returns all common dependencies as html `<script>` and `<style>` tags\n- `webresource.uris.js` returns JS dependencies specific to conversion\n- `webresource.uris.css` returns CSS dependencies specific to conversion\n- `webresource.uris.all` returns all dependencies specific to conversion     \n- `webresource.tags.all` returns common JS dependencies as html `<script>` tags\n- `webresource.tags.css` returns common CSS dependencies as html `<style>` tags\n- `webresource.tags.js` returns common dependencies as html `<script>` and `<style>` tags',
    })
    .exactOptional(),
  body: ContentBodyCreateSchema,
})

export type ContentBodyConversionInputSchema = z.infer<typeof ContentBodyConversionInputSchema>

export const BulkContentBodyConversionInputSchema = z.object({
  conversionInputs: z.array(ContentBodyConversionInputSchema).exactOptional(),
})

export type BulkContentBodyConversionInputSchema = z.infer<
  typeof BulkContentBodyConversionInputSchema
>

export const CopyPageHierarchyTitleOptionsSchema = z
  .object({
    prefix: z.string().exactOptional(),
    replace: z.string().exactOptional(),
    search: z.string().exactOptional(),
  })
  .meta({ description: 'Required for copying page in the same space.' })

export type CopyPageHierarchyTitleOptionsSchema = z.infer<
  typeof CopyPageHierarchyTitleOptionsSchema
>

export const CopyPageHierarchyRequestSchema = z.object({
  copyAttachments: z
    .boolean()
    .default(false)
    .meta({ description: 'If set to `true`, attachments are copied to the destination page.' })
    .exactOptional(),
  copyPermissions: z
    .boolean()
    .default(false)
    .meta({ description: 'If set to `true`, page permissions are copied to the destination page.' })
    .exactOptional(),
  copyProperties: z
    .boolean()
    .default(false)
    .meta({
      description: 'If set to `true`, content properties are copied to the destination page.',
    })
    .exactOptional(),
  copyLabels: z
    .boolean()
    .default(false)
    .meta({ description: 'If set to `true`, labels are copied to the destination page.' })
    .exactOptional(),
  copyCustomContents: z
    .boolean()
    .default(false)
    .meta({ description: 'If set to `true`, custom contents are copied to the destination page.' })
    .exactOptional(),
  copyDescendants: z
    .boolean()
    .default(true)
    .meta({ description: 'If set to `true`, descendants are copied to the destination page.' })
    .exactOptional(),
  destinationPageId: ContentIdSchema,
  titleOptions: CopyPageHierarchyTitleOptionsSchema.exactOptional(),
})

export type CopyPageHierarchyRequestSchema = z.infer<typeof CopyPageHierarchyRequestSchema>

export const CopyPageRequestDestinationSchema = z
  .object({
    type: z.enum(['space', 'existing_page', 'parent_page', 'parent_content']),
    value: z
      .string()
      .meta({
        description:
          'The space key for `space` type, and content id for `parent_page`, `parent_content`, and `existing_page`',
      }),
  })
  .meta({
    description:
      'Defines where the page will be copied to, and can be one of the following types.\n\n  - `parent_page`: page will be copied as a child of the specified parent page\n  - `parent_content`: page will be copied as a child of the specified parent content\n  - `space`: page will be copied to the specified space as a root page on the space\n  - `existing_page`: page will be copied and replace the specified page',
  })

export type CopyPageRequestDestinationSchema = z.infer<typeof CopyPageRequestDestinationSchema>

export const CopyPageRequestSchema = z.object({
  copyAttachments: z
    .boolean()
    .default(false)
    .meta({ description: 'If set to `true`, attachments are copied to the destination page.' })
    .exactOptional(),
  copyPermissions: z
    .boolean()
    .default(false)
    .meta({ description: 'If set to `true`, page permissions are copied to the destination page.' })
    .exactOptional(),
  copyProperties: z
    .boolean()
    .default(false)
    .meta({
      description: 'If set to `true`, content properties are copied to the destination page.',
    })
    .exactOptional(),
  copyLabels: z
    .boolean()
    .default(false)
    .meta({ description: 'If set to `true`, labels are copied to the destination page.' })
    .exactOptional(),
  copyCustomContents: z
    .boolean()
    .default(false)
    .meta({ description: 'If set to `true`, custom contents are copied to the destination page.' })
    .exactOptional(),
  destination: CopyPageRequestDestinationSchema,
  pageTitle: z
    .string()
    .meta({ description: 'If defined, this will replace the title of the destination page.' })
    .exactOptional(),
  body: z
    .object({
      storage: ContentBodyCreateSchema.exactOptional(),
      editor2: ContentBodyCreateSchema.exactOptional(),
    })
    .meta({ description: 'If defined, this will replace the body of the destination page.' })
    .exactOptional(),
})

export type CopyPageRequestSchema = z.infer<typeof CopyPageRequestSchema>

export const CQLPersonalDataConvertedQueriesSchema = z
  .object({
    queryStrings: z
      .array(z.string())
      .meta({
        description:
          'The list of converted CQL query strings with account IDs in\nplace of user identifiers.',
      }),
  })
  .meta({ description: 'The converted CQL queries.' })

export type CQLPersonalDataConvertedQueriesSchema = z.infer<
  typeof CQLPersonalDataConvertedQueriesSchema
>

export const CQLPersonalDataMigrationRequestSchema = z
  .object({
    queryStrings: z
      .array(z.string())
      .meta({
        description: 'A list of queries with user identifiers. Maximum of 100 queries.',
        examples: [['type = page and creator != admin and space = DEV']],
      }),
  })
  .meta({ description: 'The CQL queries to be converted.' })

export type CQLPersonalDataMigrationRequestSchema = z.infer<
  typeof CQLPersonalDataMigrationRequestSchema
>

export const DynamicModulesErrorMessageSchema = z
  .object({ message: z.string().meta({ description: 'The error message.' }) })
  .meta({ examples: [{ message: 'The request is not from a Connect app.' }] })

export type DynamicModulesErrorMessageSchema = z.infer<typeof DynamicModulesErrorMessageSchema>

export const GroupCreateSchema = z.looseObject({
  type: z.literal('group').default('group'),
  id: z.string().exactOptional(),
})

export type GroupCreateSchema = z.infer<typeof GroupCreateSchema>

export const GroupArrayWithLinksSchema = z
  .object({
    results: z.array(GroupSchema),
    start: z.int32(),
    limit: z.int32(),
    size: z.int32(),
    totalSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(0n)
      .meta({
        description:
          'This property will return total count of the objects before pagination is applied.\nThis value is returned if `shouldReturnTotalSize` is set to `true`.',
      })
      .exactOptional(),
    _links: GenericLinksSchema,
  })
  .meta({ description: 'Same as GroupArray but with `_links` property.' })

export type GroupArrayWithLinksSchema = z.infer<typeof GroupArrayWithLinksSchema>

export const GroupNameSchema = z.object({ name: z.string() })

export type GroupNameSchema = z.infer<typeof GroupNameSchema>

export const LabeledContentTypeSchema = z.enum(['page', 'blogpost', 'attachment', 'page_template'])

export type LabeledContentTypeSchema = z.infer<typeof LabeledContentTypeSchema>

export const LabeledContentSchema = z.object({
  contentType: LabeledContentTypeSchema,
  contentId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  title: z.string().meta({ description: 'Title of the content.' }),
})

export type LabeledContentSchema = z.infer<typeof LabeledContentSchema>

export const LabeledContentPageResponseSchema = z.object({
  results: z.array(LabeledContentSchema),
  start: z.int32().exactOptional(),
  limit: z.int32().exactOptional(),
  size: z.int32(),
})

export type LabeledContentPageResponseSchema = z.infer<typeof LabeledContentPageResponseSchema>

export const LabelDetailsSchema = z.object({
  label: LabelSchema,
  associatedContents: LabeledContentPageResponseSchema.exactOptional(),
})

export type LabelDetailsSchema = z.infer<typeof LabelDetailsSchema>

export const LabelCreateSchema = z.looseObject({
  prefix: z.string().meta({ description: 'The prefix for the label. `global`, `my` `team`, etc.' }),
  name: z.string().meta({ description: 'The name of the label, which will be shown in the UI.' }),
})

export type LabelCreateSchema = z.infer<typeof LabelCreateSchema>

export const LabelCreateArraySchema = z.array(LabelCreateSchema)

export type LabelCreateArraySchema = z.infer<typeof LabelCreateArraySchema>

export const LongTaskSchema = z.object({
  ari: z
    .string()
    .meta({ description: 'the ARI for the long task, based on its ID' })
    .exactOptional(),
  id: z.string().meta({ description: 'a unique identifier for the long task' }),
  links: z.looseObject({
    status: z
      .string()
      .meta({ description: 'The URL to retrive status of long task.' })
      .exactOptional(),
  }),
})

export type LongTaskSchema = z.infer<typeof LongTaskSchema>

export const LookAndFeelWithLinksSchema = z
  .intersection(LookAndFeelSchema, z.object({ _links: GenericLinksSchema.exactOptional() }))
  .meta({ description: 'Look and feel settings returned after an update.' })

export type LookAndFeelWithLinksSchema = z.infer<typeof LookAndFeelWithLinksSchema>

export const LookAndFeelSelectionSchema = z
  .object({
    spaceKey: z
      .string()
      .meta({
        description: 'The key of the space for which the look and feel settings will be\nset.',
      }),
    lookAndFeelType: z.enum(['global', 'custom', 'theme']),
  })
  .meta({ description: 'Look and feel selection' })

export type LookAndFeelSelectionSchema = z.infer<typeof LookAndFeelSelectionSchema>

export const LookAndFeelSettingsSchema = z.object({
  selected: z.enum(['global', 'custom']),
  global: LookAndFeelSchema,
  theme: LookAndFeelSchema.exactOptional(),
  custom: LookAndFeelSchema,
})

export type LookAndFeelSettingsSchema = z.infer<typeof LookAndFeelSettingsSchema>

export const MessageSchema = z.looseObject({
  translation: z.string().exactOptional(),
  args: z.array(z.xor([z.string(), z.any()])),
})

export type MessageSchema = z.infer<typeof MessageSchema>

export const LongTaskStatusSchema = z
  .object({
    ari: z
      .string()
      .meta({ description: 'the ARI for the long task, based on its ID' })
      .exactOptional(),
    id: z.string(),
    name: z.object({ key: z.string(), args: z.array(z.object({})) }),
    elapsedTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    percentageComplete: z.int32(),
    successful: z.boolean(),
    finished: z.boolean(),
    messages: z.array(MessageSchema),
    status: z.string().exactOptional(),
    errors: z.array(MessageSchema).exactOptional(),
    additionalDetails: z
      .object({
        destinationId: z.string().exactOptional(),
        destinationUrl: z.string().exactOptional(),
        totalPageNeedToCopy: z.int().exactOptional(),
        additionalProperties: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Current status of a long running task\n\nStatus keys:\n\n- `ERROR_UNKNOWN` - Generic error\n- `ERROR_LOCK_FAILED` - Could not get the lock on destination space\n- `ERROR_RELINK` - Error when relink pages/attachments\n- `ERROR_COPY_PAGE` - Error while copying 1 page\n- `WARN_RENAME_PAGE` - Warning page is rename during copy\n- `WARN_IGNORE_COPY_PERMISSION` - Warning could not copy permission\n- `WARN_IGNORE_COPY_ATTACHMENT` - Warning could not copy attachment\n- `WARN_IGNORE_DELETE_PAGE` - Warning ignoring delete of a non agreed on page\n- `STATUS_COPIED_PAGES` - Message total pages are copied\n- `STATUS_COPYING_PAGES` - Message copy pages\n- `STATUS_RELINK_PAGES` - Message relink pages/attachments\n- `STATUS_DELETING_PAGES` - Message delete pages\n- `STATUS_DELETED_PAGES` - Message total pages are deleted\n- `STATUS_MOVING_PAGES` - Message move pages\n- `WARN_IGNORE_VIEW_RESTRICTED` - Permission changed - view restricted\n- `WARN_IGNORE_EDIT_RESTRICTED` - Permission changed - edit restricted\n- `INITIALIZING_TASK` - Message when initializing task\n- `UNKNOWN_STATUS` - Message when status is unknown',
  })

export type LongTaskStatusSchema = z.infer<typeof LongTaskStatusSchema>

export const LongTaskStatusArraySchema = z.object({
  results: z.array(LongTaskStatusSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type LongTaskStatusArraySchema = z.infer<typeof LongTaskStatusArraySchema>

export const LongTaskStatusWithLinksSchema = z
  .object({
    ari: z
      .string()
      .meta({ description: 'the ARI for the long task, based on its ID' })
      .exactOptional(),
    id: z.string(),
    name: z.object({ key: z.string(), args: z.array(z.object({})) }),
    elapsedTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    percentageComplete: z.int32(),
    successful: z.boolean(),
    finished: z.boolean(),
    messages: z.array(MessageSchema),
    _links: GenericLinksSchema,
    status: z.string().exactOptional(),
    errors: z.array(MessageSchema).exactOptional(),
    additionalDetails: z
      .object({
        destinationId: z.string().nullable().exactOptional(),
        destinationUrl: z.string().exactOptional(),
        totalPageNeedToCopy: z.int().exactOptional(),
        additionalProperties: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Same as LongTaskStatus but with `_links` property.\n\nStatus keys:\n\n- `ERROR_UNKNOWN` - Generic error\n- `ERROR_LOCK_FAILED` - Could not get the lock on destination space\n- `ERROR_RELINK` - Error when relink pages/attachments\n- `ERROR_COPY_PAGE` - Error while copying 1 page\n- `WARN_RENAME_PAGE` - Warning page is rename during copy\n- `WARN_IGNORE_COPY_PERMISSION` - Warning could not copy permission\n- `WARN_IGNORE_COPY_ATTACHMENT` - Warning could not copy attachment\n- `WARN_IGNORE_DELETE_PAGE` - Warning ignoring delete of a non agreed on page\n- `STATUS_COPIED_PAGES` - Message total pages are copied\n- `STATUS_COPYING_PAGES` - Message copy pages\n- `STATUS_RELINK_PAGES` - Message relink pages/attachments\n- `STATUS_DELETING_PAGES` - Message delete pages\n- `STATUS_DELETED_PAGES` - Message total pages are deleted\n- `STATUS_MOVING_PAGES` - Message move pages\n- `WARN_IGNORE_VIEW_RESTRICTED` - Permission changed - view restricted\n- `WARN_IGNORE_EDIT_RESTRICTED` - Permission changed - edit restricted\n- `INITIALIZING_TASK` - Message when initializing task\n- `UNKNOWN_STATUS` - Message when status is unknown',
  })

export type LongTaskStatusWithLinksSchema = z.infer<typeof LongTaskStatusWithLinksSchema>

export const MacroInstanceSchema = z.object({
  name: z.string().exactOptional(),
  body: z.string().exactOptional(),
  parameters: z.object({}).exactOptional(),
  _links: GenericLinksSchema.exactOptional(),
})

export type MacroInstanceSchema = z.infer<typeof MacroInstanceSchema>

export const BulkUserLookupSchema = z.object({
  type: z.enum(['known', 'unknown', 'anonymous', 'user']),
  username: GenericUserNameSchema.exactOptional(),
  userKey: GenericUserKeySchema.exactOptional(),
  accountId: GenericAccountIdSchema,
  accountType: z
    .string()
    .meta({ description: 'The account type of the user, may return empty string if unavailable.' }),
  email: z
    .string()
    .meta({
      description:
        "The email address of the user. Depending on the user's privacy setting, this may return an empty string.",
    }),
  publicName: z
    .string()
    .meta({ description: 'The public name or nickname of the user. Will always contain a value.' }),
  profilePicture: IconSchema,
  displayName: z
    .string()
    .meta({
      description:
        "The displays name of the user. Depending on the user's privacy setting, this may be the same as publicName.",
    }),
  timeZone: z
    .string()
    .nullable()
    .meta({
      description:
        "This displays user time zone. Depending on the user's privacy setting, this may return null.",
    })
    .exactOptional(),
  isExternalCollaborator: z
    .boolean()
    .meta({
      description:
        'This is deprecated. Use `isGuest` instead to find out whether the user is a guest user.',
    })
    .exactOptional(),
  isGuest: z.boolean().meta({ description: 'Whether the user is a guest user' }).exactOptional(),
  operations: z.array(OperationCheckResultSchema).exactOptional(),
  details: UserDetailsSchema.exactOptional(),
  personalSpace: SpaceSchema.exactOptional(),
  _expandable: z.object({
    operations: z.string().exactOptional(),
    details: z.string().exactOptional(),
    personalSpace: z.string().exactOptional(),
  }),
  _links: GenericLinksSchema,
})

export type BulkUserLookupSchema = z.infer<typeof BulkUserLookupSchema>

export const BulkUserLookupArraySchema = z.object({
  results: z.array(BulkUserLookupSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type BulkUserLookupArraySchema = z.infer<typeof BulkUserLookupArraySchema>

export const PropertyValueSchema = z
  .xor([z.array(z.string()), z.boolean(), z.looseObject({}), z.string()])
  .meta({
    description:
      'The value of the property. This can be empty or a complex object. 64KB Size Limit\nFor example,\n```\n"value": {\n  "example1": "value",\n  "example2": true,\n  "example3": 123,\n  "example4": ["value1", "value2"],\n}\n```',
  })

export type PropertyValueSchema = z.infer<typeof PropertyValueSchema>

export const RelationDataSchema = z.object({
  createdBy: UserSchema.exactOptional(),
  createdDate: z.iso.datetime({ offset: true }).exactOptional(),
  friendlyCreatedDate: z.string().exactOptional(),
})

export type RelationDataSchema = z.infer<typeof RelationDataSchema>

export const RelationSchema = z.object({
  name: z.string(),
  relationData: RelationDataSchema.exactOptional(),
  source: z.xor([ContentSchema, UserSchema, SpaceSchema]).exactOptional(),
  target: z.xor([ContentSchema, UserSchema, SpaceSchema]).exactOptional(),
  _expandable: z
    .object({
      relationData: z.string().exactOptional(),
      source: z.string().exactOptional(),
      target: z.string().exactOptional(),
    })
    .exactOptional(),
  _links: GenericLinksSchema,
})

export type RelationSchema = z.infer<typeof RelationSchema>

export const RelationArraySchema = z.object({
  results: z.array(RelationSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type RelationArraySchema = z.infer<typeof RelationArraySchema>

export const RetentionPeriodSchema = z.object({
  number: z.int32().meta({ description: 'The number of units for the retention period.' }),
  units: z
    .enum([
      'NANOS',
      'MICROS',
      'MILLIS',
      'SECONDS',
      'MINUTES',
      'HOURS',
      'HALF_DAYS',
      'DAYS',
      'WEEKS',
      'MONTHS',
      'YEARS',
      'DECADES',
      'CENTURIES',
      'MILLENNIA',
      'ERAS',
      'FOREVER',
    ])
    .meta({ description: 'The unit of time that the retention period is measured in.' }),
})

export type RetentionPeriodSchema = z.infer<typeof RetentionPeriodSchema>

export const SearchResultSchema = z.object({
  content: ContentSchema.exactOptional(),
  user: UserSchema.exactOptional(),
  space: SpaceSchema.exactOptional(),
  title: z.string(),
  excerpt: z.string(),
  url: z.string(),
  resultParentContainer: ContainerSummarySchema.exactOptional(),
  resultGlobalContainer: ContainerSummarySchema.exactOptional(),
  breadcrumbs: z.array(BreadcrumbSchema),
  entityType: z.string(),
  iconCssClass: z.string(),
  lastModified: z.iso.datetime({ offset: true }),
  friendlyLastModified: z.string().exactOptional(),
  score: z.number().exactOptional(),
})

export type SearchResultSchema = z.infer<typeof SearchResultSchema>

export const SearchPageResponseSearchResultSchema = z.object({
  results: z.array(SearchResultSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  totalSize: z.int32(),
  cqlQuery: z.string(),
  searchDuration: z.int32(),
  archivedResultCount: z.int32().exactOptional(),
  _links: GenericLinksSchema,
})

export type SearchPageResponseSearchResultSchema = z.infer<
  typeof SearchPageResponseSearchResultSchema
>

export const SpaceArraySchema = z.object({
  results: z.array(SpaceSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type SpaceArraySchema = z.infer<typeof SpaceArraySchema>

export const SpaceDescriptionCreateSchema = z
  .object({
    plain: z.looseObject({
      value: z.string().meta({ description: 'The space description.' }).exactOptional(),
      representation: z.string().meta({ description: "Set to 'plain'." }).exactOptional(),
    }),
  })
  .nullable()
  .meta({
    description:
      "The description of the new/updated space. Note, only the 'plain' representation\ncan be used for the description when creating or updating a space.",
  })

export type SpaceDescriptionCreateSchema = z.infer<typeof SpaceDescriptionCreateSchema>

export const SpacePermissionCreateSchema = z
  .looseObject({
    subjects: z
      .object({
        user: z.object({ results: z.array(UserSchema), size: z.int32() }).exactOptional(),
        group: z.object({ results: z.array(GroupCreateSchema), size: z.int32() }).exactOptional(),
      })
      .meta({ description: 'The users and/or groups that the permission applies to.' })
      .exactOptional(),
    operation: OperationCheckResultSchema,
    anonymousAccess: z
      .boolean()
      .default(false)
      .meta({ description: 'Grant anonymous users permission to use the operation.' }),
    unlicensedAccess: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Grants access to unlicensed users from JIRA Service Desk when used\nwith the 'read space' operation.",
      }),
  })
  .meta({
    description:
      "This object represents a permission for given space. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation` and `targetType` values are\nvalid for the `operation` object:\n\n  - 'create': 'page', 'blogpost', 'comment', 'attachment'\n  - 'read': 'space'\n  - 'delete': 'page', 'blogpost', 'comment', 'attachment'\n  - 'export': 'space'\n  - 'administer': 'space'",
  })

export type SpacePermissionCreateSchema = z.infer<typeof SpacePermissionCreateSchema>

export const SpaceCreateSchema = z
  .looseObject({
    name: z.string().max(200).meta({ description: 'The name of the new space.' }),
    key: z
      .string()
      .meta({
        description:
          'The key for the new space. Format: See [Space\nkeys](https://confluence.atlassian.com/x/lqNMMQ). If `alias` is not provided, this is required.',
      })
      .exactOptional(),
    alias: z
      .string()
      .meta({
        description:
          'This field will be used as the new identifier for the space in confluence page URLs.\nIf the property is not provided the alias will be the provided key.\nThis property is experimental and may be changed or removed in the future.',
      })
      .exactOptional(),
    description: SpaceDescriptionCreateSchema.exactOptional(),
    permissions: z
      .array(SpacePermissionCreateSchema)
      .nullable()
      .meta({
        description:
          'The permissions for the new space. If no permissions are provided, the\n[Confluence default space permissions](https://confluence.atlassian.com/x/UAgzKw#CreateaSpace-Spacepermissions)\nare applied. Note that if permissions are provided, the space is\ncreated with only the provided set of permissions, not\nincluding the default space permissions. Space permissions\ncan be modified after creation using the space permissions\nendpoints, and a private space can be created using the\ncreate private space endpoint.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This is the request object used when creating a new space.' })

export type SpaceCreateSchema = z.infer<typeof SpaceCreateSchema>

export const SpaceUpdateSchema = z
  .looseObject({
    name: z
      .string()
      .max(200)
      .nullable()
      .meta({ description: 'The updated name of the space.' })
      .exactOptional(),
    description: SpaceDescriptionCreateSchema.exactOptional(),
    homepage: z
      .object({})
      .nullable()
      .meta({ description: 'The updated homepage for this space' })
      .exactOptional(),
    type: z.string().meta({ description: 'The updated type for this space.' }).exactOptional(),
    status: z
      .string()
      .nullable()
      .meta({ description: 'The updated status for this space.' })
      .exactOptional(),
  })
  .meta({ description: 'The properties of a space that can be updated.' })

export type SpaceUpdateSchema = z.infer<typeof SpaceUpdateSchema>

export const SpacePropertySchema = z.object({
  id: z.string(),
  key: z.string(),
  value: z.xor([z.array(z.string()), z.boolean(), z.looseObject({}), z.string()]),
  version: VersionSchema.exactOptional(),
  space: SpaceSchema.exactOptional(),
  _links: GenericLinksSchema.exactOptional(),
  _expandable: z.object({ version: z.string().exactOptional(), space: z.string().exactOptional() }),
})

export type SpacePropertySchema = z.infer<typeof SpacePropertySchema>

export const SpacePropertyArraySchema = z.object({
  results: z.array(SpacePropertySchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type SpacePropertyArraySchema = z.infer<typeof SpacePropertyArraySchema>

export const SpacePropertyCreateSchema = z.object({
  key: z.string().meta({ description: 'The key of the new property.' }),
  value: PropertyValueSchema,
  space: z
    .looseObject({ key: z.string().meta({ description: 'The key of the space' }).exactOptional() })
    .exactOptional(),
})

export type SpacePropertyCreateSchema = z.infer<typeof SpacePropertyCreateSchema>

export const SpacePropertyCreateNoKeySchema = z.object({ value: PropertyValueSchema })

export type SpacePropertyCreateNoKeySchema = z.infer<typeof SpacePropertyCreateNoKeySchema>

export const SpacePropertyUpdateSchema = z.object({
  key: z.string().exactOptional(),
  value: z.xor([z.array(z.string()), z.boolean(), z.looseObject({}), z.string()]),
  version: VersionSchema,
  space: z
    .looseObject({ key: z.string().meta({ description: 'The key of the space' }).exactOptional() })
    .exactOptional(),
})

export type SpacePropertyUpdateSchema = z.infer<typeof SpacePropertyUpdateSchema>

export const SpaceSettingsUpdateSchema = z.object({
  routeOverrideEnabled: z
    .boolean()
    .meta({
      description:
        'Defines whether an override for the space home should be used. This is\nused in conjunction with a space theme provided by an app. For\nexample, if this property is set to true, a theme can display a page\nother than the space homepage when users visit the root URL for a\nspace. This property allows apps to provide content-only theming\nwithout overriding the space home.',
    })
    .exactOptional(),
  contentMode: z
    .enum(['standard', 'compact'])
    .nullable()
    .meta({
      description:
        'The content rendering mode for the space. Controls spacing and typography\nin the editor and renderer. Valid values are "standard" and "compact".\nWhen set to "compact", content is rendered more densely with smaller\nspacing and typography.',
    })
    .exactOptional(),
})

export type SpaceSettingsUpdateSchema = z.infer<typeof SpaceSettingsUpdateSchema>

export const WatchUserSchema = z
  .object({
    type: z.string(),
    username: GenericUserNameSchema.exactOptional(),
    userKey: GenericUserKeySchema.exactOptional(),
    accountId: GenericAccountIdSchema,
    profilePicture: IconSchema,
    displayName: z.string(),
    timeZone: z.string().nullable().exactOptional(),
    operations: z.array(OperationCheckResultSchema).nullable(),
    externalCollaborator: z.boolean(),
    isGuest: z.boolean().nullable(),
    isExternalCollaborator: z.boolean(),
    details: UserDetailsSchema.exactOptional(),
    accountType: z.string(),
    email: z.string(),
    publicName: z.string(),
    personalSpace: z.object({}).nullable(),
  })
  .meta({
    description:
      'This essentially the same as the `User` object, but no `_links` property and\nno `_expandable` property (therefore, different required fields).',
  })

export type WatchUserSchema = z.infer<typeof WatchUserSchema>

export const SpaceWatchSchema = z.object({
  type: z.string(),
  watcher: WatchUserSchema,
  spaceKey: z.string().exactOptional(),
  labelName: z.string().exactOptional(),
  prefix: z.string().exactOptional(),
})

export type SpaceWatchSchema = z.infer<typeof SpaceWatchSchema>

export const SpaceWatchArraySchema = z.object({
  results: z.array(SpaceWatchSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema.exactOptional(),
})

export type SpaceWatchArraySchema = z.infer<typeof SpaceWatchArraySchema>

export const SystemInfoEntitySchema = z
  .object({
    cloudId: z.string(),
    commitHash: z.string(),
    baseUrl: z.string().exactOptional(),
    fallbackBaseUrl: z.string().exactOptional(),
    edition: z.string().exactOptional(),
    siteTitle: z.string().exactOptional(),
    defaultLocale: z.string().exactOptional(),
    defaultTimeZone: z.string().exactOptional(),
    microsPerimeter: z.string().exactOptional(),
  })
  .nullable()

export type SystemInfoEntitySchema = z.infer<typeof SystemInfoEntitySchema>

export const TaskStatusUpdateSchema = z.object({ status: z.enum(['complete', 'incomplete']) })

export type TaskStatusUpdateSchema = z.infer<typeof TaskStatusUpdateSchema>

export const TaskSchema = z.object({
  globalId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  contentId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  status: z.string(),
  title: z.string().exactOptional(),
  description: z.string().exactOptional(),
  body: z.string().exactOptional(),
  creator: z.string(),
  assignee: z.string().exactOptional(),
  completeUser: z.string().exactOptional(),
  createDate: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  dueDate: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  updateDate: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  completeDate: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  _links: GenericLinksSchema.exactOptional(),
})

export type TaskSchema = z.infer<typeof TaskSchema>

export const TaskPageResponseSchema = z.object({
  results: z.array(TaskSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
})

export type TaskPageResponseSchema = z.infer<typeof TaskPageResponseSchema>

export const ThemeNoLinksSchema = z
  .object({
    themeKey: z.string(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    icon: IconSchema.exactOptional(),
  })
  .meta({ description: 'Theme object without links. Used in ThemeArray.' })

export type ThemeNoLinksSchema = z.infer<typeof ThemeNoLinksSchema>

export const ThemeArraySchema = z.object({
  results: z.array(ThemeNoLinksSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type ThemeArraySchema = z.infer<typeof ThemeArraySchema>

export const ThemeUpdateSchema = z.object({
  themeKey: z.string().meta({ description: 'The key of the theme to be set as the space theme.' }),
})

export type ThemeUpdateSchema = z.infer<typeof ThemeUpdateSchema>

export const UserAnonymousSchema = z.object({
  type: z.string(),
  profilePicture: IconSchema,
  displayName: z.string(),
  operations: z.array(OperationCheckResultSchema).exactOptional(),
  _expandable: z.object({ operations: z.string().exactOptional() }).exactOptional(),
  _links: GenericLinksSchema,
})

export type UserAnonymousSchema = z.infer<typeof UserAnonymousSchema>

export const UserPropertySchema = z.object({
  key: z.string(),
  value: z.looseObject({}).meta({ description: 'The value of the content property.' }),
  id: z.string().meta({ description: 'a unique identifier for the user property' }),
  lastModifiedDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'datetime when the property was last modified such as `2022-02-01T12:00:00.111Z`',
    }),
  createdDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'datetime when the property was created such as `2022-01-01T12:00:00.111Z`',
    }),
  _links: GenericLinksSchema.exactOptional(),
})

export type UserPropertySchema = z.infer<typeof UserPropertySchema>

export const UserPropertyKeyArraySchema = z.object({
  results: z.array(z.object({ key: z.string().exactOptional() })),
  start: z.int32().exactOptional(),
  limit: z.int32().exactOptional(),
  size: z.int32().exactOptional(),
  _links: GenericLinksSchema.exactOptional(),
})

export type UserPropertyKeyArraySchema = z.infer<typeof UserPropertyKeyArraySchema>

export const UserPropertyCreateSchema = z.strictObject({
  value: z.looseObject({}).meta({ description: 'The value of the user property.' }),
})

export type UserPropertyCreateSchema = z.infer<typeof UserPropertyCreateSchema>

export const UserPropertyUpdateSchema = z.strictObject({
  value: z.looseObject({}).meta({ description: 'The value of the user property.' }),
})

export type UserPropertyUpdateSchema = z.infer<typeof UserPropertyUpdateSchema>

export const UserWatchSchema = z.object({ watching: z.boolean() })

export type UserWatchSchema = z.infer<typeof UserWatchSchema>

export const VersionArraySchema = z.object({
  results: z.array(VersionSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type VersionArraySchema = z.infer<typeof VersionArraySchema>

export const VersionRestoreSchema = z.object({
  operationKey: z.literal('restore').meta({ description: "Set to 'restore'." }),
  params: z.object({
    versionNumber: z.int32().meta({ description: 'The version number to be restored.' }),
    message: z.string().meta({ description: 'Description for the version.' }),
    restoreTitle: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, the content title will be the same as the title from the version restored. Defaults to `false`.',
      })
      .exactOptional(),
  }),
})

export type VersionRestoreSchema = z.infer<typeof VersionRestoreSchema>

export const WatchSchema = z.object({
  type: z.string(),
  watcher: WatchUserSchema,
  contentId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type WatchSchema = z.infer<typeof WatchSchema>

export const WatchArraySchema = z.object({
  results: z.array(WatchSchema),
  start: z.int32(),
  limit: z.int32(),
  size: z.int32(),
  _links: GenericLinksSchema,
})

export type WatchArraySchema = z.infer<typeof WatchArraySchema>

export const PermissionSubjectSchema = z
  .object({
    type: z.enum(['user', 'group']),
    identifier: z
      .string()
      .meta({
        description:
          "for `type=user`, identifier should be user's accountId or `anonymous` for anonymous users\n\nfor `type=group`, identifier should be the groupId.",
      }),
  })
  .meta({ description: 'The user or group that the permission applies to.' })

export type PermissionSubjectSchema = z.infer<typeof PermissionSubjectSchema>

export const PermissionSubjectWithGroupIdSchema = z
  .object({
    type: z.enum(['user', 'group']),
    identifier: z
      .string()
      .meta({
        description:
          "for `type=user`, identifier should be user's accountId or `anonymous` for anonymous users\n\nfor `type=group`, identifier should be ID of the group",
      }),
  })
  .meta({ description: 'The user or group that the permission applies to.' })

export type PermissionSubjectWithGroupIdSchema = z.infer<typeof PermissionSubjectWithGroupIdSchema>

export const SpacePermissionV2Schema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    subject: PermissionSubjectSchema,
    operation: z.object({
      key: z.enum([
        'administer',
        'archive',
        'copy',
        'create',
        'delete',
        'export',
        'move',
        'purge',
        'purge_version',
        'read',
        'restore',
        'restrict_content',
        'update',
        'use',
      ]),
      target: z
        .enum(['page', 'blogpost', 'comment', 'attachment', 'space'])
        .meta({ description: 'The space or content type that the operation applies to.' }),
    }),
    _links: GenericLinksSchema.exactOptional(),
  })
  .meta({
    description:
      "This object represents a single space permission. Permissions consist of\nat least one operation object with an accompanying subjects object.\n\nThe following combinations of `operation.key` and `operation.target` values are\nvalid for the `operation` object:\n``` bash\n'create': 'page', 'blogpost', 'comment', 'attachment'\n'read': 'space'\n'delete': 'page', 'blogpost', 'comment', 'attachment', 'space'\n'export': 'space'\n'administer': 'space'\n'archive': 'page'\n'restrict_content': 'space'\n```\n\nFor example, to enable Delete Own permission, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"delete\",\n    \"target\": \"space\"\n}\n```\nTo enable Add/Delete Restrictions permissions, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"restrict_content\",\n    \"target\": \"space\"\n}\n```",
  })

export type SpacePermissionV2Schema = z.infer<typeof SpacePermissionV2Schema>

export const SpacePermissionRequestSchema = z
  .looseObject({
    subject: PermissionSubjectSchema,
    operation: z.object({
      key: z.enum([
        'administer',
        'archive',
        'copy',
        'create',
        'delete',
        'export',
        'move',
        'purge',
        'purge_version',
        'read',
        'restore',
        'restrict_content',
        'update',
        'use',
      ]),
      target: z
        .enum(['page', 'blogpost', 'comment', 'attachment', 'space'])
        .meta({ description: 'The space or content type that the operation applies to.' }),
    }),
    _links: GenericLinksSchema.exactOptional(),
  })
  .meta({
    description:
      "This object represents the request for the single space permission. Permissions consist of\none operation object with an accompanying subjects object.\n\nThe following combinations of `operation.key` and `operation.target` values are\nvalid for the `operation` object:\n``` bash\n'create': 'page', 'blogpost', 'comment', 'attachment'\n'read': 'space'\n'delete': 'page', 'blogpost', 'comment', 'attachment', 'space'\n'export': 'space'\n'administer': 'space'\n'archive': 'page'\n'restrict_content': 'space'\n```\n\nFor example, to enable Delete Own permission, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"delete\",\n    \"target\": \"space\"\n}\n```\nTo enable Add/Delete Restrictions permissions, set the `operation` object to the following:\n```\n\"operation\": {\n    \"key\": \"restrict_content\",\n    \"target\": \"space\"\n}\n```",
  })

export type SpacePermissionRequestSchema = z.infer<typeof SpacePermissionRequestSchema>

export const SpacePermissionCustomContentSchema = z
  .object({
    subject: PermissionSubjectSchema,
    operations: z.array(
      z.object({
        key: z.enum(['read', 'create', 'delete']).meta({ description: 'The operation type' }),
        target: z.string().meta({ description: 'The custom content type' }),
        access: z.boolean().meta({ description: 'Grant or restrict access' }),
      }),
    ),
  })
  .meta({
    description:
      'This object represents a list of space permissions for custom content type for an individual user. Permissions consist of\na subjects object and a list with at least one operation object.',
  })

export type SpacePermissionCustomContentSchema = z.infer<typeof SpacePermissionCustomContentSchema>

export const ContentPermissionRequestSchema = z
  .object({
    subject: PermissionSubjectWithGroupIdSchema,
    operation: z
      .enum(['read', 'update', 'delete'])
      .meta({ description: 'The content permission operation to check.' }),
  })
  .meta({ description: 'This object represents the request for the content permission check API.' })

export type ContentPermissionRequestSchema = z.infer<typeof ContentPermissionRequestSchema>

export const PermissionCheckResponseSchema = z
  .object({
    hasPermission: z.boolean(),
    errors: z.array(MessageSchema).exactOptional(),
    _links: GenericLinksSchema.exactOptional(),
  })
  .meta({
    description:
      'This object represents the response for the content permission check API. If the user or group does not have\npermissions, the following errors may be returned:\n\n- Group does not have permission to the space\n- Group does not have permission to the content\n- User is not allowed to use Confluence\n- User does not have permission to the space\n- User does not have permission to the content\n- Anonymous users are not allowed to use Confluence\n- Anonymous user does not have permission to the space\n- Anonymous user does not have permission to the content',
  })

export type PermissionCheckResponseSchema = z.infer<typeof PermissionCheckResponseSchema>
