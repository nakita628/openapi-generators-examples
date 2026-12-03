import * as z from 'zod'

export const ApplicationsDatapointSchema = z.object({
  count: z.number().meta({ description: 'Count associated with timestamp' }).exactOptional(),
  time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp for the related count.' })
    .exactOptional(),
})

export type ApplicationsDatapointSchema = z.infer<typeof ApplicationsDatapointSchema>

export const ApplicationsSeriesSchema = z.object({
  datapoints: z
    .array(ApplicationsDatapointSchema)
    .meta({ description: 'Collection of samples with time and value.' })
    .exactOptional(),
  target: z.string().meta({ description: 'Target to which to datapoints apply.' }).exactOptional(),
})

export type ApplicationsSeriesSchema = z.infer<typeof ApplicationsSeriesSchema>

export const ApplicationsApiUsageSchema = z.object({
  apiCalls: z
    .array(ApplicationsSeriesSchema)
    .meta({ description: 'Counts for on API calls made for the time range.' })
    .exactOptional(),
  throttledRequests: z
    .array(ApplicationsSeriesSchema)
    .meta({
      description:
        'Instances of blocked requests or requests that crossed the warn threshold during the time range.',
    })
    .exactOptional(),
})

export type ApplicationsApiUsageSchema = z.infer<typeof ApplicationsApiUsageSchema>

export const Schema5Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
])

export type Schema5Schema = z.infer<typeof Schema5Schema>

export const Schema6Schema = z.union([z.literal('0'), z.literal('1'), z.literal('2')])

export type Schema6Schema = z.infer<typeof Schema6Schema>

export const Schema7Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('3'),
    z.literal('4'),
    z.literal('5'),
    z.literal('6'),
    z.literal('10'),
    z.literal('254'),
    z.literal('-1'),
  ])
  .meta({
    description:
      'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
  })

export type Schema7Schema = z.infer<typeof Schema7Schema>

export const UserUserInfoCardSchema = z
  .object({
    applicableMembershipTypes: z
      .array(
        z
          .int32()
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      )
      .meta({
        description:
          'The list of Membership Types indicating the platforms on which this Membership can be used.\r\n Not in Cross Save = its original membership type. Cross Save Primary = Any membership types it is overridding, and its original membership type Cross Save Overridden = Empty list',
      })
      .exactOptional(),
    bungieGlobalDisplayName: z
      .string()
      .meta({ description: 'The bungie global display name, if set.' })
      .exactOptional(),
    bungieGlobalDisplayNameCode: z
      .int()
      .meta({ description: 'The bungie global display name code, if set.' })
      .exactOptional(),
    crossSaveOverride: z
      .int32()
      .meta({
        description:
          'If there is a cross save override in effect, this value will tell you the type that is overridding this one.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Display Name the player has chosen for themselves. The display name is optional when the data type is used as input to a platform API.',
      })
      .exactOptional(),
    iconPath: z.string().meta({ description: 'URL the Icon if available.' }).exactOptional(),
    isPublic: z
      .boolean()
      .meta({ description: 'If True, this is a public user membership.' })
      .exactOptional(),
    membershipId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Membership ID as they user is known in the Accounts service' })
      .exactOptional(),
    membershipType: z
      .int32()
      .meta({ description: 'Type of the membership. Not necessarily the native type.' })
      .exactOptional(),
    supplementalDisplayName: z
      .string()
      .meta({
        description:
          'A platform specific additional display name - ex: psn Real Name, bnet Unique Name, etc.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This contract supplies basic information commonly used to display a minimal amount of information about a user. Take care to not add more properties here unless the property applies in all (or at least the majority) of the situations where UserInfoCard is used. Avoid adding game specific or platform specific details here. In cases where UserInfoCard is a subset of the data needed in a contract, use UserInfoCard as a property of other contracts.',
  })

export type UserUserInfoCardSchema = z.infer<typeof UserUserInfoCardSchema>

export const ApplicationsApplicationDeveloperSchema = z.object({
  apiEulaVersion: z.int32().exactOptional(),
  role: z.int32().exactOptional(),
  user: UserUserInfoCardSchema.exactOptional(),
})

export type ApplicationsApplicationDeveloperSchema = z.infer<
  typeof ApplicationsApplicationDeveloperSchema
>

export const ApplicationsApplicationSchema = z.object({
  applicationId: z
    .int32()
    .meta({ description: 'Unique ID assigned to the application' })
    .exactOptional(),
  creationDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date the application was first added to our database.' })
    .exactOptional(),
  firstPublished: z.iso
    .datetime({ offset: true })
    .meta({
      description: "Date the first time the application status entered the 'Public' status.",
    })
    .exactOptional(),
  link: z
    .string()
    .meta({
      description: 'Link to website for the application where a user can learn more about the app.',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of the application' }).exactOptional(),
  origin: z
    .string()
    .meta({
      description: 'Value of the Origin header sent in requests generated by this application.',
    })
    .exactOptional(),
  overrideAuthorizeViewName: z
    .string()
    .meta({ description: 'An optional override for the Authorize view name.' })
    .exactOptional(),
  redirectUrl: z
    .string()
    .meta({ description: "URL used to pass the user's authorization code to the application" })
    .exactOptional(),
  scope: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Permissions the application needs to work' })
    .exactOptional(),
  status: z.int32().meta({ description: 'Current status of the application.' }).exactOptional(),
  statusChanged: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date the application status last changed.' })
    .exactOptional(),
  team: z
    .array(ApplicationsApplicationDeveloperSchema)
    .meta({
      description:
        'List of team members who manage this application on Bungie.net. Will always consist of at least the application owner.',
    })
    .exactOptional(),
})

export type ApplicationsApplicationSchema = z.infer<typeof ApplicationsApplicationSchema>

export const ApplicationsApplicationScopesSchema = z.union([
  z.literal('1'),
  z.literal('2'),
  z.literal('4'),
  z.literal('8'),
  z.literal('16'),
  z.literal('32'),
  z.literal('64'),
  z.literal('128'),
  z.literal('256'),
  z.literal('512'),
  z.literal('1024'),
  z.literal('2048'),
  z.literal('4096'),
  z.literal('8192'),
  z.literal('16384'),
])

export type ApplicationsApplicationScopesSchema = z.infer<
  typeof ApplicationsApplicationScopesSchema
>

export const ApplicationsApplicationStatusSchema = Schema5Schema

export type ApplicationsApplicationStatusSchema = z.infer<
  typeof ApplicationsApplicationStatusSchema
>

export const ApplicationsDeveloperRoleSchema = Schema6Schema

export type ApplicationsDeveloperRoleSchema = z.infer<typeof ApplicationsDeveloperRoleSchema>

export const Schema9Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('3'),
    z.literal('4'),
    z.literal('5'),
    z.literal('8'),
    z.literal('9'),
    z.literal('10'),
    z.literal('12'),
    z.literal('14'),
    z.literal('16'),
    z.literal('18'),
    z.literal('20'),
  ])
  .meta({
    description:
      'The types of credentials the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.CredentialType.',
  })

export type Schema9Schema = z.infer<typeof Schema9Schema>

export const BungieCredentialTypeSchema = Schema9Schema

export type BungieCredentialTypeSchema = z.infer<typeof BungieCredentialTypeSchema>

export const BungieMembershipTypeSchema = Schema7Schema

export type BungieMembershipTypeSchema = z.infer<typeof BungieMembershipTypeSchema>

export const BungieMembershipTypeArraySchema = z.array(
  z
    .int32()
    .meta({
      description:
        'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
    }),
)

export type BungieMembershipTypeArraySchema = z.infer<typeof BungieMembershipTypeArraySchema>

type CommonModelsCoreSettingType = {
  childSettings?: CommonModelsCoreSettingType[]
  displayName?: string
  identifier?: string
  imagePath?: string
  isDefault?: boolean
  summary?: string
}

export const CommonModelsCoreSettingSchema: z.ZodType<CommonModelsCoreSettingType> = z.object({
  childSettings: z.array(z.lazy(() => CommonModelsCoreSettingSchema)).exactOptional(),
  displayName: z.string().exactOptional(),
  identifier: z.string().exactOptional(),
  imagePath: z.string().exactOptional(),
  isDefault: z.boolean().exactOptional(),
  summary: z.string().exactOptional(),
})

export type CommonModelsCoreSettingSchema = z.infer<typeof CommonModelsCoreSettingSchema>

export const DestinyDefinitionsCommonDestinyIconSequenceDefinitionSchema = z.object({
  frames: z.array(z.string()).exactOptional(),
})

export type DestinyDefinitionsCommonDestinyIconSequenceDefinitionSchema = z.infer<
  typeof DestinyDefinitionsCommonDestinyIconSequenceDefinitionSchema
>

export const DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema = z
  .object({
    description: z.string().exactOptional(),
    hasIcon: z.boolean().exactOptional(),
    highResIcon: z
      .string()
      .meta({
        description:
          "If this item has a high-res icon (at least for now, many things won't), then the path to that icon will be here.",
      })
      .exactOptional(),
    icon: z
      .string()
      .meta({
        description:
          'Note that "icon" is sometimes misleading, and should be interpreted in the context of the entity. For instance, in Destiny 1 the DestinyRecordBookDefinition\'s icon was a big picture of a book.\r\nBut usually, it will be a small square image that you can use as... well, an icon.\r\nThey are currently represented as 96px x 96px images.',
      })
      .exactOptional(),
    iconSequences: z
      .array(DestinyDefinitionsCommonDestinyIconSequenceDefinitionSchema)
      .exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({
    description:
      'Many Destiny*Definition contracts - the "first order" entities of Destiny that have their own tables in the Manifest Database - also have displayable information. This is the base class for that display information.',
  })

export type DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema = z.infer<
  typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
>

export const DestinyDefinitionsDestinyProgressionMappingDefinitionSchema = z
  .object({
    displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
      description:
        "Infrequently defined in practice. Defer to the individual progressions' display properties.",
    }).exactOptional(),
    displayUnits: z
      .string()
      .meta({
        description:
          "The localized unit of measurement for progression across the progressions defined in this mapping. Unfortunately, this is very infrequently defined. Defer to the individual progressions' display units.",
      })
      .exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Aggregations of multiple progressions.\r\nThese are used to apply rewards to multiple progressions at once. They can sometimes have human readable data as well, but only extremely sporadically.',
  })

export type DestinyDefinitionsDestinyProgressionMappingDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyProgressionMappingDefinitionSchema
>

export const DestinyDefinitionsDestinyProgressionRewardDefinitionSchema = z
  .object({
    amount: z
      .int32()
      .meta({ description: 'The amount of experience to give to each of the mapped progressions.' })
      .exactOptional(),
    applyThrottles: z
      .boolean()
      .meta({
        description:
          "If true, the game's internal mechanisms to throttle progression should be applied.",
      })
      .exactOptional(),
    progressionMappingHash: z
      .uint32()
      .meta({
        description:
          'The hash identifier of the DestinyProgressionMappingDefinition that contains the progressions for which experience should be applied.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Inventory Items can reward progression when actions are performed on them. A common example of this in Destiny 1 was Bounties, which would reward Experience on your Character and the like when you completed the bounty.\r\nNote that this maps to a DestinyProgressionMappingDefinition, and *not* a DestinyProgressionDefinition directly. This is apparently so that multiple progressions can be granted progression points/experience at the same time.',
  })

export type DestinyDefinitionsDestinyProgressionRewardDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyProgressionRewardDefinitionSchema
>

export const DestinyDefinitionsAnimationsDestinyAnimationReferenceSchema = z.object({
  animIdentifier: z.string().exactOptional(),
  animName: z.string().exactOptional(),
  path: z.string().exactOptional(),
})

export type DestinyDefinitionsAnimationsDestinyAnimationReferenceSchema = z.infer<
  typeof DestinyDefinitionsAnimationsDestinyAnimationReferenceSchema
>

export const DestinyMiscDestinyColorSchema = z
  .object({
    alpha: z.string().exactOptional(),
    blue: z.string().exactOptional(),
    green: z.string().exactOptional(),
    red: z.string().exactOptional(),
  })
  .meta({
    description:
      'Represents a color whose RGBA values are all represented as values between 0 and 255.',
  })

export type DestinyMiscDestinyColorSchema = z.infer<typeof DestinyMiscDestinyColorSchema>

export const Schema29Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2'), z.literal('3')])
  .meta({
    description:
      'A plug can optionally have a "Breaker Type": a special ability that can affect units in unique ways. Activating this plug can grant one of these types.',
  })

export type Schema29Schema = z.infer<typeof Schema29Schema>

export const DestinyDefinitionsBreakerTypesDestinyBreakerTypeDefinitionSchema = z.object({
  displayProperties:
    DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
  enumValue: z
    .int32()
    .meta({
      description:
        "We have an enumeration for Breaker types for quick reference. This is the current definition's breaker type enum value.",
    })
    .exactOptional(),
  hash: z
    .uint32()
    .meta({
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    })
    .exactOptional(),
  index: z
    .int32()
    .meta({ description: 'The index of the entity as it was found in the investment tables.' })
    .exactOptional(),
  redacted: z
    .boolean()
    .meta({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    })
    .exactOptional(),
})

export type DestinyDefinitionsBreakerTypesDestinyBreakerTypeDefinitionSchema = z.infer<
  typeof DestinyDefinitionsBreakerTypesDestinyBreakerTypeDefinitionSchema
>

export const Schema28Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
])

export type Schema28Schema = z.infer<typeof Schema28Schema>

export const Schema32Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2')])
  .meta({ description: 'Indicates the type of actions that can be performed' })

export type Schema32Schema = z.infer<typeof Schema32Schema>

export const DestinyDefinitionsSocketsDestinyInsertPlugActionDefinitionSchema = z
  .object({
    actionExecuteSeconds: z
      .int32()
      .meta({
        description:
          'How long it takes for the Plugging of the item to be completed once it is initiated, if you care.',
      })
      .exactOptional(),
    actionType: z
      .int32()
      .meta({
        description:
          'The type of action being performed when you act on this Socket Type. The most common value is "insert plug", but there are others as well (for instance, a "Masterwork" socket may allow for Re-initialization, and an Infusion socket allows for items to be consumed to upgrade the item)',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Data related to what happens while a plug is being inserted, mostly for UI purposes.',
  })

export type DestinyDefinitionsSocketsDestinyInsertPlugActionDefinitionSchema = z.infer<
  typeof DestinyDefinitionsSocketsDestinyInsertPlugActionDefinitionSchema
>

export const DestinyDefinitionsSocketsDestinyPlugWhitelistEntryDefinitionSchema = z
  .object({
    categoryHash: z
      .uint32()
      .meta({
        description:
          "The hash identifier of the Plug Category to compare against the plug item's plug.plugCategoryHash.\r\nNote that this does NOT relate to any Definition in itself, it is only used for comparison purposes.",
      })
      .exactOptional(),
    categoryIdentifier: z
      .string()
      .meta({
        description:
          'The string identifier for the category, which is here mostly for debug purposes.',
      })
      .exactOptional(),
    reinitializationPossiblePlugHashes: z
      .array(z.uint32())
      .meta({
        description:
          'The list of all plug items (DestinyInventoryItemDefinition) that the socket may randomly be populated with when reinitialized.\r\nWhich ones you should actually show are determined by the plug being inserted into the socket, and the socket’s type.\r\nWhen you inspect the plug that could go into a Masterwork Socket, look up the socket type of the socket being inspected and find the DestinySocketTypeDefinition.\r\nThen, look at the Plugs that can fit in that socket. Find the Whitelist in the DestinySocketTypeDefinition that matches the plug item’s categoryhash.\r\nThat whitelist entry will potentially have a new “reinitializationPossiblePlugHashes” property.If it does, that means we know what it will roll if you try to insert this plug into this socket.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a plug "Category" that is allowed to be plugged into a socket of this type.\r\nThis should be compared against a given plug item\'s DestinyInventoryItemDefinition.plug.plugCategoryHash, which indicates the plug item\'s category.',
  })

export type DestinyDefinitionsSocketsDestinyPlugWhitelistEntryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsSocketsDestinyPlugWhitelistEntryDefinitionSchema
>

export const Schema33Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('3'),
    z.literal('4'),
    z.literal('5'),
    z.literal('6'),
    z.literal('7'),
    z.literal('8'),
  ])
  .meta({
    description:
      'Represents the possible and known UI styles used by the game for rendering Socket Categories.',
  })

export type Schema33Schema = z.infer<typeof Schema33Schema>

export const DestinyDefinitionsSocketsDestinySocketCategoryDefinitionSchema = z
  .object({
    categoryStyle: z
      .int32()
      .meta({ description: 'Same as uiCategoryStyle, but in a more usable enumeration form.' })
      .exactOptional(),
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
    uiCategoryStyle: z
      .uint32()
      .meta({
        description:
          "A string hinting to the game's UI system about how the sockets in this category should be displayed.\r\nBNet doesn't use it: it's up to you to find valid values and make your own special UI if you want to honor this category style.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Sockets on an item are organized into Categories visually.\r\nYou can find references to the socket category defined on an item's DestinyInventoryItemDefinition.sockets.socketCategories property.\r\nThis has the display information for rendering the categories' header, and a hint for how the UI should handle showing this category.\r\nThe shitty thing about this, however, is that the socket categories' UI style can be overridden by the item's UI style. For instance, the Socket Category used by Emote Sockets says it's \"consumable,\" but that's a lie: they're all reusable, and overridden by the detail UI pages in ways that we can't easily account for in the API.\r\nAs a result, I will try to compile these rules into the individual sockets on items, and provide the best hint possible there through the plugSources property. In the future, I may attempt to use this information in conjunction with the item to provide a more usable UI hint on the socket layer, but for now improving the consistency of plugSources is the best I have time to provide. (See https://github.com/Bungie-net/api/issues/522 for more info)",
  })

export type DestinyDefinitionsSocketsDestinySocketCategoryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsSocketsDestinySocketCategoryDefinitionSchema
>

export const Schema31Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
])

export type Schema31Schema = z.infer<typeof Schema31Schema>

export const Schema30Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
  z.literal('5'),
  z.literal('6'),
  z.literal('7'),
])

export type Schema30Schema = z.infer<typeof Schema30Schema>

export const DestinyDefinitionsDestinyDamageTypeDefinitionSchema = z
  .object({
    color: DestinyMiscDestinyColorSchema.meta({
      description:
        'A color associated with the damage type. The displayProperties icon is tinted with a color close to this.',
    }).exactOptional(),
    displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
      description: 'The description of the damage type, icon etc...',
    }).exactOptional(),
    enumValue: z
      .int32()
      .meta({
        description:
          "We have an enumeration for damage types for quick reference. This is the current definition's damage type enum value.",
      })
      .exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
    showIcon: z
      .boolean()
      .meta({
        description:
          "If TRUE, the game shows this damage type's icon. Otherwise, it doesn't. Whether you show it or not is up to you.",
      })
      .exactOptional(),
    transparentIconPath: z
      .string()
      .meta({ description: 'A variant of the icon that is transparent and colorless.' })
      .exactOptional(),
  })
  .meta({
    description:
      'All damage types that are possible in the game are defined here, along with localized info and icons as needed.',
  })

export type DestinyDefinitionsDestinyDamageTypeDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyDamageTypeDefinitionSchema
>

export const Schema41Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
])

export type Schema41Schema = z.infer<typeof Schema41Schema>

export const Schema40Schema = z.union([z.literal('0'), z.literal('1')])

export type Schema40Schema = z.infer<typeof Schema40Schema>

export const DestinyDefinitionsDestinyArtDyeReferenceSchema = z.object({
  artDyeChannelHash: z.uint32().exactOptional(),
})

export type DestinyDefinitionsDestinyArtDyeReferenceSchema = z.infer<
  typeof DestinyDefinitionsDestinyArtDyeReferenceSchema
>

export const Schema36Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
])

export type Schema36Schema = z.infer<typeof Schema36Schema>

export const Schema37Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
])

export type Schema37Schema = z.infer<typeof Schema37Schema>

export const Schema35Schema = z.union([z.literal('0'), z.literal('1')])

export type Schema35Schema = z.infer<typeof Schema35Schema>

export const DestinyDefinitionsDestinyInventoryBucketDefinitionSchema = z
  .object({
    bucketOrder: z
      .int32()
      .meta({
        description:
          'Use this property to provide a quick-and-dirty recommended ordering for buckets in the UI. Most UIs will likely want to forsake this for something more custom and manual.',
      })
      .exactOptional(),
    category: z
      .int32()
      .meta({
        description:
          'An enum value for what items can be found in the bucket. See the BucketCategory enum for more details.',
      })
      .exactOptional(),
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description:
          'If True, this bucket is enabled. Disabled buckets may include buckets that were included for test purposes, or that were going to be used but then were abandoned but never removed from content *cough*.',
      })
      .exactOptional(),
    fifo: z
      .boolean()
      .meta({
        description:
          "if a FIFO bucket fills up, it will delete the oldest item from said bucket when a new item tries to be added to it. If this is FALSE, the bucket will not allow new items to be placed in it until room is made by the user manually deleting items from it. You can see an example of this with the Postmaster's bucket.",
      })
      .exactOptional(),
    hasTransferDestination: z
      .boolean()
      .meta({
        description:
          "If TRUE, there is at least one Vendor that can transfer items to/from this bucket. See the DestinyVendorDefinition's acceptedItems property for more information on how transferring works.",
      })
      .exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    itemCount: z
      .int32()
      .meta({
        description:
          'The maximum # of item "slots" in a bucket. A slot is a given combination of item + quantity.\r\nFor instance, a Weapon will always take up a single slot, and always have a quantity of 1. But a material could take up only a single slot with hundreds of quantity.',
      })
      .exactOptional(),
    location: z
      .int32()
      .meta({
        description:
          'Sometimes, inventory buckets represent conceptual "locations" in the game that might not be expected. This value indicates the conceptual location of the bucket, regardless of where it is actually contained on the character/account. \r\nSee ItemLocation for details. \r\nNote that location includes the Vault and the Postmaster (both of whom being just inventory buckets with additional actions that can be performed on them through a Vendor)',
      })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
    scope: z
      .int32()
      .meta({ description: 'Where the bucket is found. 0 = Character, 1 = Account' })
      .exactOptional(),
  })
  .meta({
    description:
      'An Inventory (be it Character or Profile level) is comprised of many Buckets. An example of a bucket is "Primary Weapons", where all of the primary weapons on a character are gathered together into a single visual element in the UI: a subset of the inventory that has a limited number of slots, and in this case also has an associated Equipment Slot for equipping an item in the bucket.\r\nItem definitions declare what their "default" bucket is (DestinyInventoryItemDefinition.inventory.bucketTypeHash), and Item instances will tell you which bucket they are currently residing in (DestinyItemComponent.bucketHash). You can use this information along with the DestinyInventoryBucketDefinition to show these items grouped by bucket.\r\nYou cannot transfer an item to a bucket that is not its Default without going through a Vendor\'s "accepted items" (DestinyVendorDefinition.acceptedItems). This is how transfer functionality like the Vault is implemented, as a feature of a Vendor. See the vendor\'s acceptedItems property for more details.',
  })

export type DestinyDefinitionsDestinyInventoryBucketDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyInventoryBucketDefinitionSchema
>

export const DestinyDefinitionsDestinyEquipmentSlotDefinitionSchema = z
  .object({
    applyCustomArtDyes: z
      .boolean()
      .meta({
        description:
          'If True, equipped items should have their custom art dyes applied when rendering the item. Otherwise, custom art dyes on an item should be ignored if the item is equipped in this slot.',
      })
      .exactOptional(),
    artDyeChannels: z
      .array(DestinyDefinitionsDestinyArtDyeReferenceSchema)
      .meta({ description: 'The Art Dye Channels that apply to this equipment slot.' })
      .exactOptional(),
    bucketTypeHash: z
      .uint32()
      .meta({ description: 'The inventory bucket that owns this equipment slot.' })
      .exactOptional(),
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    equipmentCategoryHash: z
      .uint32()
      .meta({
        description:
          "These technically point to \"Equipment Category Definitions\". But don't get excited. There's nothing of significant value in those definitions, so I didn't bother to expose them. You can use the hash here to group equipment slots by common functionality, which serves the same purpose as if we had the Equipment Category definitions exposed.",
      })
      .exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Characters can not only have Inventory buckets (containers of items that are generally matched by their type or functionality), they can also have Equipment Slots.\r\nThe Equipment Slot is an indicator that the related bucket can have instanced items equipped on the character. For instance, the Primary Weapon bucket has an Equipment Slot that determines whether you can equip primary weapons, and holds the association between its slot and the inventory bucket from which it can have items equipped.\r\nAn Equipment Slot must have a related Inventory Bucket, but not all inventory buckets must have Equipment Slots.',
  })

export type DestinyDefinitionsDestinyEquipmentSlotDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyEquipmentSlotDefinitionSchema
>

export const Schema34Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
  z.literal('5'),
  z.literal('6'),
])

export type Schema34Schema = z.infer<typeof Schema34Schema>

export const DestinyDefinitionsItemsDestinyItemTierTypeInfusionBlockSchema = z.object({
  baseQualityTransferRatio: z
    .float32()
    .meta({
      description:
        'The default portion of quality that will transfer from the infuser to the infusee item. (InfuserQuality - InfuseeQuality) * baseQualityTransferRatio = base quality transferred.',
    })
    .exactOptional(),
  minimumQualityIncrement: z
    .int32()
    .meta({
      description:
        "As long as InfuserQuality > InfuseeQuality, the amount of quality bestowed is guaranteed to be at least this value, even if the transferRatio would dictate that it should be less. The total amount of quality that ends up in the Infusee cannot exceed the Infuser's quality however (for instance, if you infuse a 300 item with a 301 item and the minimum quality increment is 10, the infused item will not end up with 310 quality)",
    })
    .exactOptional(),
})

export type DestinyDefinitionsItemsDestinyItemTierTypeInfusionBlockSchema = z.infer<
  typeof DestinyDefinitionsItemsDestinyItemTierTypeInfusionBlockSchema
>

export const DestinyDefinitionsItemsDestinyItemTierTypeDefinitionSchema = z
  .object({
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    infusionProcess: DestinyDefinitionsItemsDestinyItemTierTypeInfusionBlockSchema.meta({
      description: 'If this tier defines infusion properties, they will be contained here.',
    }).exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines the tier type of an item. Mostly this provides human readable properties for types like Common, Rare, etc...\r\nIt also provides some base data for infusion that could be useful.',
  })

export type DestinyDefinitionsItemsDestinyItemTierTypeDefinitionSchema = z.infer<
  typeof DestinyDefinitionsItemsDestinyItemTierTypeDefinitionSchema
>

export const Schema38Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2')])
  .meta({
    description:
      "When a Stat (DestinyStatDefinition) is aggregated, this is the rules used for determining the level and formula used for aggregation.\r\n* CharacterAverage = apply a weighted average using the related DestinyStatGroupDefinition on the DestinyInventoryItemDefinition across the character's equipped items. See both of those definitions for details. * Character = don't aggregate: the stat should be located and used directly on the character. * Item = don't aggregate: the stat should be located and used directly on the item.",
  })

export type Schema38Schema = z.infer<typeof Schema38Schema>

export const Schema39Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2'), z.literal('3')])
  .meta({
    description: 'At last, stats have categories. Use this for whatever purpose you might wish.',
  })

export type Schema39Schema = z.infer<typeof Schema39Schema>

export const DestinyDefinitionsDestinyStatDefinitionSchema = z
  .object({
    aggregationType: z
      .int32()
      .meta({
        description:
          'Stats can exist on a character or an item, and they may potentially be aggregated in different ways. The DestinyStatAggregationType enum value indicates the way that this stat is being aggregated.',
      })
      .exactOptional(),
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    hasComputedBlock: z
      .boolean()
      .meta({
        description:
          'True if the stat is computed rather than being delivered as a raw value on items.\r\nFor instance, the Light stat in Destiny 1 was a computed stat.',
      })
      .exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
    statCategory: z
      .int32()
      .meta({ description: 'The category of the stat, according to the game.' })
      .exactOptional(),
  })
  .meta({
    description:
      'This represents a stat that\'s applied to a character or an item (such as a weapon, piece of armor, or a vehicle).\r\nAn example of a stat might be Attack Power on a weapon.\r\nStats go through a complex set of transformations before they end up being shown to the user as a number or a progress bar, and those transformations are fundamentally intertwined with the concept of a "Stat Group" (DestinyStatGroupDefinition). Items have both Stats and a reference to a Stat Group, and it is the Stat Group that takes the raw stat information and gives it both rendering metadata (such as whether to show it as a number or a progress bar) and the final transformation data (interpolation tables to turn the raw investment stat into a display stat). Please see DestinyStatGroupDefinition for more information on that transformational process.\r\nStats are segregated from Stat Groups because different items and types of items can refer to the same stat, but have different "scales" for the stat while still having the same underlying value. For example, both a Shotgun and an Auto Rifle may have a "raw" impact stat of 50, but the Auto Rifle\'s Stat Group will scale that 50 down so that, when it is displayed, it is a smaller value relative to the shotgun. (this is a totally made up example, don\'t assume shotguns have naturally higher impact than auto rifles because of this)\r\nA final caveat is that some stats, even after this "final" transformation, go through yet another set of transformations directly in the game as a result of dynamic, stateful scripts that get run. BNet has no access to these scripts, nor any way to know which scripts get executed. As a result, the stats for an item that you see in-game - particularly for stats that are often impacted by Perks, like Magazine Size - can change dramatically from what we return on Bungie.Net. This is a known issue with no fix coming down the pipeline. Take these stats with a grain of salt.\r\nStats actually go through four transformations, for those interested:\r\n1) "Sandbox" stat, the "most raw" form. These are pretty much useless without transformations applied, and thus are not currently returned in the API. If you really want these, we can provide them. Maybe someone could do something cool with it?\r\n2) "Investment" stat (the stat\'s value after DestinyStatDefinition\'s interpolation tables and aggregation logic is applied to the "Sandbox" stat value)\r\n3) "Display" stat (the stat\'s base UI-visible value after DestinyStatGroupDefinition\'s interpolation tables are applied to the Investment Stat value. For most stats, this is what is displayed.)\r\n4) Underlying in-game stat (the stat\'s actual value according to the game, after the game runs dynamic scripts based on the game and character\'s state. This is the final transformation that BNet does not have access to. For most stats, this is not actually displayed to the user, with the exception of Magazine Size which is then piped back to the UI for display in-game, but not to BNet.)',
  })

export type DestinyDefinitionsDestinyStatDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyStatDefinitionSchema
>

export const DestinyDefinitionsDestinyItemInvestmentStatDefinitionSchema = z
  .object({
    isConditionallyActive: z
      .boolean()
      .meta({
        description:
          'If this is true, the stat will only be applied on the item in certain game state conditions, and we can\'t know statically whether or not this stat will be applied. Check the "live" API data instead for whether this value is being applied on a specific instance of the item in question, and you can use this to decide whether you want to show the stat on the generic view of the item, or whether you want to show some kind of caveat or warning about the stat value being conditional on game state.',
      })
      .exactOptional(),
    statTypeHash: z
      .uint32()
      .meta({
        description: 'The hash identifier for the DestinyStatDefinition defining this stat.',
      })
      .exactOptional(),
    value: z
      .int32()
      .meta({
        description:
          'The raw "Investment" value for the stat, before transformations are performed to turn this raw stat into stats that are displayed in the game UI.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a "raw" investment stat, before calculated stats are calculated and before any DestinyStatGroupDefinition is applied to transform the stat into something closer to what you see in-game.\r\nBecause these won\'t match what you see in-game, consider carefully whether you really want to use these stats. I have left them in case someone can do something useful or interesting with the pre-processed statistics.',
  })

export type DestinyDefinitionsDestinyItemInvestmentStatDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemInvestmentStatDefinitionSchema
>

export const Schema26Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('3'),
    z.literal('7'),
    z.literal('8'),
    z.literal('9'),
    z.literal('10'),
    z.literal('11'),
    z.literal('12'),
    z.literal('13'),
    z.literal('14'),
    z.literal('15'),
    z.literal('16'),
    z.literal('17'),
    z.literal('18'),
    z.literal('19'),
    z.literal('20'),
    z.literal('21'),
    z.literal('22'),
    z.literal('23'),
    z.literal('24'),
    z.literal('25'),
    z.literal('26'),
    z.literal('27'),
    z.literal('28'),
    z.literal('29'),
    z.literal('30'),
  ])
  .meta({
    description:
      'An enumeration that indicates the high-level "type" of the item, attempting to iron out the context specific differences for specific instances of an entity. For instance, though a weapon may be of various weapon "Types", in DestinyItemType they are all classified as "Weapon". This allows for better filtering on a higher level of abstraction for the concept of types.\r\n This enum is provided for historical compatibility with Destiny 1, but an ideal alternative is to use DestinyItemCategoryDefinitions and the DestinyItemDefinition.itemCategories property instead. Item Categories allow for arbitrary hierarchies of specificity, and for items to belong to multiple categories across multiple hierarchies simultaneously. For this enum, we pick a single type as a "best guess" fit.\r\n NOTE: This is not all of the item types available, and some of these are holdovers from Destiny 1 that may or may not still exist.\r\n I keep updating these because they\'re so damn convenient. I guess I shouldn\'t fight it.',
  })

export type Schema26Schema = z.infer<typeof Schema26Schema>

export const Schema27Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('5'),
    z.literal('6'),
    z.literal('7'),
    z.literal('8'),
    z.literal('9'),
    z.literal('10'),
    z.literal('11'),
    z.literal('12'),
    z.literal('13'),
    z.literal('14'),
    z.literal('16'),
    z.literal('17'),
    z.literal('18'),
    z.literal('19'),
    z.literal('20'),
    z.literal('21'),
    z.literal('22'),
    z.literal('23'),
    z.literal('24'),
    z.literal('25'),
    z.literal('26'),
    z.literal('27'),
    z.literal('28'),
    z.literal('29'),
    z.literal('30'),
    z.literal('31'),
    z.literal('32'),
    z.literal('33'),
  ])
  .meta({
    description:
      'This Enumeration further classifies items by more specific categorizations than DestinyItemType. The "Sub-Type" is where we classify and categorize items one step further in specificity: "Auto Rifle" instead of just "Weapon" for example, or "Vanguard Bounty" instead of merely "Bounty".\r\nThese sub-types are provided for historical compatibility with Destiny 1, but an ideal alternative is to use DestinyItemCategoryDefinitions and the DestinyItemDefinition.itemCategories property instead. Item Categories allow for arbitrary hierarchies of specificity, and for items to belong to multiple categories across multiple hierarchies simultaneously. For this enum, we pick a single type as a "best guess" fit.\r\nNOTE: This is not all of the item types available, and some of these are holdovers from Destiny 1 that may or may not still exist.',
  })

export type Schema27Schema = z.infer<typeof Schema27Schema>

type DestinyDefinitionsDestinyItemCategoryDefinitionType = {
  deprecated?: boolean
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  grantDestinyBreakerType?: number
  grantDestinyClass?: number
  grantDestinyItemType?: number
  grantDestinySubType?: number
  groupCategoryOnly?: boolean
  groupedCategoryHashes?: number[]
  hash?: number
  index?: number
  itemTypeRegex?: string
  itemTypeRegexNot?: string
  originBucketIdentifier?: string
  parentCategoryHashes?: number[]
  plugCategoryIdentifier?: string
  redacted?: boolean
  shortTitle?: string
  traitId?: string
  visible?: boolean
}

export const DestinyDefinitionsDestinyItemCategoryDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemCategoryDefinitionType> =
  z
    .object({
      deprecated: z
        .boolean()
        .meta({
          description:
            'If True, this category has been deprecated: it may have no items left, or there may be only legacy items that remain in it which are no longer relevant to the game.',
        })
        .exactOptional(),
      displayProperties:
        DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
      grantDestinyBreakerType: z
        .int32()
        .meta({
          description:
            'If the item in question has this category, it also should have this breaker type.',
        })
        .exactOptional(),
      grantDestinyClass: z
        .int32()
        .meta({
          description:
            'If an item belongs to this category, it will also get this class restriction enum value.\r\nSee the other "grant"-prefixed properties on this definition for my color commentary.',
        })
        .exactOptional(),
      grantDestinyItemType: z
        .int32()
        .meta({
          description:
            "If an item belongs to this category, it will also receive this item type. This is now how DestinyItemType is populated for items: it used to be an even jankier process, but that's a story that requires more alcohol.",
        })
        .exactOptional(),
      grantDestinySubType: z
        .int32()
        .meta({
          description:
            "If an item belongs to this category, it will also receive this subtype enum value.\r\nI know what you're thinking - what if it belongs to multiple categories that provide sub-types?\r\nThe last one processed wins, as is the case with all of these \"grant\" enums. Now you can see one reason why we moved away from these enums... but they're so convenient when they work, aren't they?",
        })
        .exactOptional(),
      groupCategoryOnly: z
        .boolean()
        .meta({
          description:
            'If true, this category is only used for grouping, and should not be evaluated with its own checks. Rather, the item only has this category if it has one of its child categories.',
        })
        .exactOptional(),
      groupedCategoryHashes: z
        .array(z.uint32())
        .meta({
          description:
            'If this category is a "parent" category of other categories, those children will have their hashes listed in rendering order here, and can be looked up using these hashes against DestinyItemCategoryDefinition.\r\nIn this way, you can build up a visual hierarchy of item categories. That\'s what we did, and you can do it too. I believe in you. Yes, you, Carl.\r\n(I hope someone named Carl reads this someday)',
        })
        .exactOptional(),
      hash: z
        .uint32()
        .meta({
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        })
        .exactOptional(),
      index: z
        .int32()
        .meta({ description: 'The index of the entity as it was found in the investment tables.' })
        .exactOptional(),
      itemTypeRegex: z
        .string()
        .meta({
          description:
            'The janky regular expression we used against the item type to try and discern whether the item belongs to this category.',
        })
        .exactOptional(),
      itemTypeRegexNot: z
        .string()
        .meta({
          description:
            'If the item type matches this janky regex, it does *not* belong to this category.',
        })
        .exactOptional(),
      originBucketIdentifier: z
        .string()
        .meta({
          description: 'If the item belongs to this bucket, it does belong to this category.',
        })
        .exactOptional(),
      parentCategoryHashes: z
        .array(z.uint32())
        .meta({
          description:
            'All item category hashes of "parent" categories: categories that contain this as a child through the hierarchy of groupedCategoryHashes. It\'s a bit redundant, but having this child-centric list speeds up some calculations.',
        })
        .exactOptional(),
      plugCategoryIdentifier: z
        .string()
        .meta({
          description:
            'If the item is a plug, this is the identifier we expect to find associated with it if it is in this category.',
        })
        .exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        })
        .exactOptional(),
      shortTitle: z
        .string()
        .meta({
          description:
            "A shortened version of the title. The reason why we have this is because the Armory in German had titles that were too long to display in our UI, so these were localized abbreviated versions of those categories. The property still exists today, even though the Armory doesn't exist for D2... yet.",
        })
        .exactOptional(),
      traitId: z
        .string()
        .meta({
          description: 'The traitId that can be found on items that belong to this category.',
        })
        .exactOptional(),
      visible: z
        .boolean()
        .meta({
          description:
            "If True, this category should be visible in UI. Sometimes we make categories that we don't think are interesting externally. It's up to you if you want to skip on showing them.",
        })
        .exactOptional(),
    })
    .meta({
      description:
        "In an attempt to categorize items by type, usage, and other interesting properties, we created DestinyItemCategoryDefinition: information about types that is assembled using a set of heuristics that examine the properties of an item such as what inventory bucket it's in, its item type name, and whether it has or is missing certain blocks of data.\r\nThis heuristic is imperfect, however. If you find an item miscategorized, let us know on the Bungie API forums!\r\nWe then populate all of the categories that we think an item belongs to in its DestinyInventoryItemDefinition.itemCategoryHashes property. You can use that to provide your own custom item filtering, sorting, aggregating... go nuts on it! And let us know if you see more categories that you wish would be added!",
    })

export type DestinyDefinitionsDestinyItemCategoryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemCategoryDefinitionSchema
>

export const LinksHyperlinkReferenceSchema = z.object({
  title: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type LinksHyperlinkReferenceSchema = z.infer<typeof LinksHyperlinkReferenceSchema>

export const DestinyDefinitionsLoreDestinyLoreDefinitionSchema = z
  .object({
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
    subtitle: z.string().exactOptional(),
  })
  .meta({
    description:
      'These are definitions for in-game "Lore," meant to be narrative enhancements of the game experience.\r\nDestinyInventoryItemDefinitions for interesting items point to these definitions, but nothing\'s stopping you from scraping all of these and doing something cool with them. If they end up having cool data.',
  })

export type DestinyDefinitionsLoreDestinyLoreDefinitionSchema = z.infer<
  typeof DestinyDefinitionsLoreDestinyLoreDefinitionSchema
>

export const DestinyDefinitionsCommonDestinyPositionDefinitionSchema = z.object({
  x: z.int32().exactOptional(),
  y: z.int32().exactOptional(),
  z: z.int32().exactOptional(),
})

export type DestinyDefinitionsCommonDestinyPositionDefinitionSchema = z.infer<
  typeof DestinyDefinitionsCommonDestinyPositionDefinitionSchema
>

export const DestinyDefinitionsDirectorDestinyActivityGraphArtElementDefinitionSchema = z
  .object({
    position: DestinyDefinitionsCommonDestinyPositionDefinitionSchema.meta({
      description: 'The position on the map of the art element.',
    }).exactOptional(),
  })
  .meta({
    description:
      'These Art Elements are meant to represent one-off visual effects overlaid on the map. Currently, we do not have a pipeline to import the assets for these overlays, so this info exists as a placeholder for when such a pipeline exists (if it ever will)',
  })

export type DestinyDefinitionsDirectorDestinyActivityGraphArtElementDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDirectorDestinyActivityGraphArtElementDefinitionSchema
>

export const DestinyDefinitionsDirectorDestinyActivityGraphConnectionDefinitionSchema = z
  .object({ destNodeHash: z.uint32().exactOptional(), sourceNodeHash: z.uint32().exactOptional() })
  .meta({
    description:
      'Nodes on a graph can be visually connected: this appears to be the information about which nodes to link. It appears to lack more detailed information, such as the path for that linking.',
  })

export type DestinyDefinitionsDirectorDestinyActivityGraphConnectionDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDirectorDestinyActivityGraphConnectionDefinitionSchema
>

export const Schema52Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('3'),
    z.literal('4'),
    z.literal('5'),
    z.literal('6'),
    z.literal('7'),
    z.literal('8'),
    z.literal('9'),
    z.literal('10'),
    z.literal('11'),
    z.literal('12'),
    z.literal('13'),
    z.literal('14'),
  ])
  .meta({
    description:
      "If you're showing an unlock value in the UI, this is the format in which it should be shown. You'll have to build your own algorithms on the client side to determine how best to render these options.",
  })

export type Schema52Schema = z.infer<typeof Schema52Schema>

export const DestinyDefinitionsDestinyDestinationBubbleSettingDefinitionSchema = z
  .object({
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
  })
  .meta({
    description:
      'Human readable data about the bubble. Combine with DestinyBubbleDefinition - see DestinyDestinationDefinition.bubbleSettings for more information.\r\nDEPRECATED - Just use bubbles.',
  })

export type DestinyDefinitionsDestinyDestinationBubbleSettingDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyDestinationBubbleSettingDefinitionSchema
>

export const DestinyDefinitionsDestinyBubbleDefinitionSchema = z
  .object({
    displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
      description:
        "The display properties of this bubble, so you don't have to look them up in a separate list anymore.",
    }).exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The identifier for the bubble: only guaranteed to be unique within the Destination.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Basic identifying data about the bubble. Combine with DestinyDestinationBubbleSettingDefinition - see DestinyDestinationDefinition.bubbleSettings for more information.',
  })

export type DestinyDefinitionsDestinyBubbleDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyBubbleDefinitionSchema
>

export const DestinyDefinitionsDestinyPlaceDefinitionSchema = z
  .object({
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Okay, so Activities (DestinyActivityDefinition) take place in Destinations (DestinyDestinationDefinition). Destinations are part of larger locations known as Places (you\'re reading its documentation right now).\r\nPlaces are more on the planetary scale, like "Earth" and "Your Mom."',
  })

export type DestinyDefinitionsDestinyPlaceDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyPlaceDefinitionSchema
>

export const Schema60Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
  z.literal('5'),
  z.literal('6'),
  z.literal('7'),
  z.literal('8'),
  z.literal('9'),
  z.literal('10'),
  z.literal('11'),
  z.literal('12'),
  z.literal('13'),
  z.literal('14'),
  z.literal('15'),
  z.literal('16'),
])

export type Schema60Schema = z.infer<typeof Schema60Schema>

export const DestinyDefinitionsDestinyVendorAcceptedItemDefinitionSchema = z
  .object({
    acceptedInventoryBucketHash: z
      .uint32()
      .meta({
        description:
          'The "source" bucket for a transfer. When a user wants to transfer an item, the appropriate DestinyVendorDefinition\'s acceptedItems property is evaluated, looking for an entry where acceptedInventoryBucketHash matches the bucket that the item being transferred is currently located. If it exists, the item will be transferred into whatever bucket is defined by destinationInventoryBucketHash.',
      })
      .exactOptional(),
    destinationInventoryBucketHash: z
      .uint32()
      .meta({
        description:
          'This is the bucket where the item being transferred will be put, given that it was being transferred *from* the bucket defined in acceptedInventoryBucketHash.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "If you ever wondered how the Vault works, here it is.\r\nThe Vault is merely a set of inventory buckets that exist on your Profile/Account level. When you transfer items in the Vault, the game is using the Vault Vendor's DestinyVendorAcceptedItemDefinitions to see where the appropriate destination bucket is for the source bucket from whence your item is moving. If it finds such an entry, it transfers the item to the other bucket.\r\nThe mechanics for Postmaster works similarly, which is also a vendor. All driven by Accepted Items.",
  })

export type DestinyDefinitionsDestinyVendorAcceptedItemDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyVendorAcceptedItemDefinitionSchema
>

export const DestinyDefinitionsDestinyVendorActionDefinitionSchema = z
  .object({
    actionHash: z.uint32().exactOptional(),
    actionId: z.string().exactOptional(),
    autoPerformAction: z.boolean().exactOptional(),
    description: z.string().exactOptional(),
    executeSeconds: z.int32().exactOptional(),
    icon: z.string().exactOptional(),
    isPositive: z.boolean().exactOptional(),
    name: z.string().exactOptional(),
    verb: z.string().exactOptional(),
  })
  .meta({
    description:
      "If a vendor can ever end up performing actions, these are the properties that will be related to those actions. I'm not going to bother documenting this yet, as it is unused and unclear if it will ever be used... but in case it is ever populated and someone finds it useful, it is defined here.",
  })

export type DestinyDefinitionsDestinyVendorActionDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyVendorActionDefinitionSchema
>

export const DestinyDefinitionsDestinyProgressionDisplayPropertiesDefinitionSchema = z.object({
  description: z.string().exactOptional(),
  displayUnitsName: z
    .string()
    .meta({
      description:
        'When progressions show your "experience" gained, that bar has units (i.e. "Experience", "Bad Dudes Snuffed Out", whatever). This is the localized string for that unit of measurement.',
    })
    .exactOptional(),
  hasIcon: z.boolean().exactOptional(),
  highResIcon: z
    .string()
    .meta({
      description:
        "If this item has a high-res icon (at least for now, many things won't), then the path to that icon will be here.",
    })
    .exactOptional(),
  icon: z
    .string()
    .meta({
      description:
        'Note that "icon" is sometimes misleading, and should be interpreted in the context of the entity. For instance, in Destiny 1 the DestinyRecordBookDefinition\'s icon was a big picture of a book.\r\nBut usually, it will be a small square image that you can use as... well, an icon.\r\nThey are currently represented as 96px x 96px images.',
    })
    .exactOptional(),
  iconSequences: z
    .array(DestinyDefinitionsCommonDestinyIconSequenceDefinitionSchema)
    .exactOptional(),
  name: z.string().exactOptional(),
})

export type DestinyDefinitionsDestinyProgressionDisplayPropertiesDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyProgressionDisplayPropertiesDefinitionSchema
>

export const Schema75Schema = z
  .union([z.literal('0'), z.literal('1')])
  .meta({
    description:
      'Represents the different kinds of acquisition behavior for progression reward items.',
  })

export type Schema75Schema = z.infer<typeof Schema75Schema>

export const Schema23Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('3'),
    z.literal('4'),
    z.literal('5'),
    z.literal('6'),
    z.literal('7'),
    z.literal('8'),
  ])
  .meta({
    description:
      'There are many Progressions in Destiny (think Character Level, or Reputation). These are the various "Scopes" of Progressions, which affect many things: * Where/if they are stored * How they are calculated * Where they can be used in other game logic',
  })

export type Schema23Schema = z.infer<typeof Schema23Schema>

export const Schema24Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2')])
  .meta({
    description:
      'If progression is earned, this determines whether the progression shows visual effects on the character or its item - or neither.',
  })

export type Schema24Schema = z.infer<typeof Schema24Schema>

export const Schema44Schema = z
  .union([z.literal('0'), z.literal('1')])
  .meta({
    description: 'Display categories can have custom sort orders. These are the possible options.',
  })

export type Schema44Schema = z.infer<typeof Schema44Schema>

export const DestinyDefinitionsDestinyVendorRequirementDisplayEntryDefinitionSchema = z
  .object({
    icon: z.string().exactOptional(),
    name: z.string().exactOptional(),
    source: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({
    description:
      'The localized properties of the requirementsDisplay, allowing information about the requirement or item being featured to be seen.',
  })

export type DestinyDefinitionsDestinyVendorRequirementDisplayEntryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyVendorRequirementDisplayEntryDefinitionSchema
>

export const DestinyDefinitionsDestinyVendorDisplayPropertiesDefinitionSchema = z.object({
  description: z.string().exactOptional(),
  hasIcon: z.boolean().exactOptional(),
  highResIcon: z
    .string()
    .meta({
      description:
        "If this item has a high-res icon (at least for now, many things won't), then the path to that icon will be here.",
    })
    .exactOptional(),
  icon: z
    .string()
    .meta({
      description:
        'Note that "icon" is sometimes misleading, and should be interpreted in the context of the entity. For instance, in Destiny 1 the DestinyRecordBookDefinition\'s icon was a big picture of a book.\r\nBut usually, it will be a small square image that you can use as... well, an icon.\r\nThey are currently represented as 96px x 96px images.',
    })
    .exactOptional(),
  iconSequences: z
    .array(DestinyDefinitionsCommonDestinyIconSequenceDefinitionSchema)
    .exactOptional(),
  largeIcon: z
    .string()
    .meta({
      description:
        'I regret calling this a "large icon". It\'s more like a medium-sized image with a picture of the vendor\'s mug on it, trying their best to look cool. Not what one would call an icon.',
    })
    .exactOptional(),
  largeTransparentIcon: z
    .string()
    .meta({
      description:
        'This is apparently the "Watermark". I am not certain offhand where this is actually used in the Game UI, but some people may find it useful.',
    })
    .exactOptional(),
  mapIcon: z
    .string()
    .meta({
      description:
        'This is the icon used in the map overview, when the vendor is located on the map.',
    })
    .exactOptional(),
  name: z.string().exactOptional(),
  originalIcon: z
    .string()
    .meta({
      description:
        "If we replaced the icon with something more glitzy, this is the original icon that the vendor had according to the game's content. It may be more lame and/or have less razzle-dazzle. But who am I to tell you which icon to use.",
    })
    .exactOptional(),
  requirementsDisplay: z
    .array(DestinyDefinitionsDestinyVendorRequirementDisplayEntryDefinitionSchema)
    .meta({
      description:
        'Vendors, in addition to expected display property data, may also show some "common requirements" as statically defined definition data. This might be when a vendor accepts a single type of currency, or when the currency is unique to the vendor and the designers wanted to show that currency when you interact with the vendor.',
    })
    .exactOptional(),
  smallTransparentIcon: z
    .string()
    .meta({
      description: "This is the icon used in parts of the game UI such as the vendor's waypoint.",
    })
    .exactOptional(),
  subtitle: z.string().exactOptional(),
})

export type DestinyDefinitionsDestinyVendorDisplayPropertiesDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyVendorDisplayPropertiesDefinitionSchema
>

export const DestinyDefinitionsDestinyVendorGroupDefinitionSchema = z
  .object({
    categoryName: z
      .string()
      .meta({ description: 'For now, a group just has a name.' })
      .exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    order: z
      .int32()
      .meta({
        description: 'The recommended order in which to render the groups, Ascending order.',
      })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "BNet attempts to group vendors into similar collections. These groups aren't technically game canonical, but they are helpful for filtering vendors or showing them organized into a clean view on a webpage or app.\r\nThese definitions represent the groups we've built. Unlike in Destiny 1, a Vendors' group may change dynamically as the game state changes: thus, you will want to check DestinyVendorComponent responses to find a vendor's currently active Group (if you care).\r\nUsing this will let you group your vendors in your UI in a similar manner to how we will do grouping in the Companion.",
  })

export type DestinyDefinitionsDestinyVendorGroupDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyVendorGroupDefinitionSchema
>

export const DestinyDefinitionsDestinyVendorGroupReferenceSchema = z.object({
  vendorGroupHash: z
    .uint32()
    .meta({ description: 'The DestinyVendorGroupDefinition to which this Vendor can belong.' })
    .exactOptional(),
})

export type DestinyDefinitionsDestinyVendorGroupReferenceSchema = z.infer<
  typeof DestinyDefinitionsDestinyVendorGroupReferenceSchema
>

export const Schema45Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('3'),
    z.literal('4'),
    z.literal('5'),
    z.literal('6'),
    z.literal('7'),
    z.literal('8'),
    z.literal('9'),
    z.literal('10'),
  ])
  .meta({ description: 'An enumeration of the known UI interactions for Vendors.' })

export type Schema45Schema = z.infer<typeof Schema45Schema>

export const Schema46Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2')])
  .meta({
    description:
      "When a Vendor Interaction provides rewards, they'll either let you choose one or let you have all of them. This determines which it will be.",
  })

export type Schema46Schema = z.infer<typeof Schema46Schema>

export const Schema47Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2')])
  .meta({
    description: 'This determines the type of reply that a Vendor will have during an Interaction.',
  })

export type Schema47Schema = z.infer<typeof Schema47Schema>

export const DestinyDefinitionsDestinyVendorInteractionReplyDefinitionSchema = z
  .object({
    itemRewardsSelection: z
      .int32()
      .meta({ description: 'The rewards granted upon responding to the vendor.' })
      .exactOptional(),
    reply: z.string().meta({ description: 'The localized text for the reply.' }).exactOptional(),
    replyType: z
      .int32()
      .meta({ description: 'An enum indicating the type of reply being made.' })
      .exactOptional(),
  })
  .meta({
    description:
      'When the interaction is replied to, Reward sites will fire and items potentially selected based on whether the given unlock expression is TRUE.\r\nYou can potentially choose one from multiple replies when replying to an interaction: this is how you get either/or rewards from vendors.',
  })

export type DestinyDefinitionsDestinyVendorInteractionReplyDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyVendorInteractionReplyDefinitionSchema
>

export const DestinyDefinitionsDestinyVendorInteractionSackEntryDefinitionSchema = z
  .object({ sackType: z.uint32().exactOptional() })
  .meta({
    description:
      'Compare this sackType to the sack identifier in the DestinyInventoryItemDefinition.vendorSackType property of items. If they match, show this sack with this interaction.',
  })

export type DestinyDefinitionsDestinyVendorInteractionSackEntryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyVendorInteractionSackEntryDefinitionSchema
>

export const Schema48Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2')])
  .meta({ description: 'Determines how items are sorted in an inventory bucket.' })

export type Schema48Schema = z.infer<typeof Schema48Schema>

export const DestinyDefinitionsDestinyVendorInventoryFlyoutBucketDefinitionSchema = z
  .object({
    collapsible: z
      .boolean()
      .meta({
        description: 'If true, the inventory bucket should be able to be collapsed visually.',
      })
      .exactOptional(),
    inventoryBucketHash: z
      .uint32()
      .meta({ description: 'The inventory bucket whose contents should be shown.' })
      .exactOptional(),
    sortItemsBy: z
      .int32()
      .meta({ description: 'The methodology to use for sorting items from the flyout.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a single inventory bucket in a vendor flyout UI and how it is shown.',
  })

export type DestinyDefinitionsDestinyVendorInventoryFlyoutBucketDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyVendorInventoryFlyoutBucketDefinitionSchema
>

export const DestinyDefinitionsDestinyVendorInventoryFlyoutDefinitionSchema = z
  .object({
    buckets: z
      .array(DestinyDefinitionsDestinyVendorInventoryFlyoutBucketDefinitionSchema)
      .meta({
        description: 'A list of inventory buckets and other metadata to show on the screen.',
      })
      .exactOptional(),
    displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
      description: 'The title and other common properties of the flyout.',
    }).exactOptional(),
    equipmentSlotHash: z
      .uint32()
      .meta({
        description:
          "If this flyout is meant to show you the contents of the player's equipment slot, this is the slot to show.",
      })
      .exactOptional(),
    flyoutId: z
      .uint32()
      .meta({
        description: 'An identifier for the flyout, in case anything else needs to refer to them.',
      })
      .exactOptional(),
    lockedDescription: z
      .string()
      .meta({ description: 'If the flyout is locked, this is the reason why.' })
      .exactOptional(),
    suppressNewness: z
      .boolean()
      .meta({
        description:
          'If this is true, don\'t show any of the glistening "this is a new item" UI elements, like we show on the inventory items themselves in in-game UI.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The definition for an "inventory flyout": a UI screen where we show you part of an otherwise hidden vendor inventory: like the Vault inventory buckets.',
  })

export type DestinyDefinitionsDestinyVendorInventoryFlyoutDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyVendorInventoryFlyoutDefinitionSchema
>

export const DestinyDefinitionsDestinyVendorSaleItemActionBlockDefinitionSchema = z
  .object({ executeSeconds: z.float32().exactOptional(), isPositive: z.boolean().exactOptional() })
  .meta({ description: 'Not terribly useful, some basic cooldown interaction info.' })

export type DestinyDefinitionsDestinyVendorSaleItemActionBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyVendorSaleItemActionBlockDefinitionSchema
>

export const DestinyDefinitionsDestinyItemCreationEntryLevelDefinitionSchema = z
  .object({ level: z.int32().exactOptional() })
  .meta({
    description: 'An overly complicated wrapper for the item level at which the item should spawn.',
  })

export type DestinyDefinitionsDestinyItemCreationEntryLevelDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemCreationEntryLevelDefinitionSchema
>

export const Schema50Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('3'),
    z.literal('4'),
    z.literal('5'),
    z.literal('6'),
  ])
  .meta({
    description:
      "This enumeration represents the most restrictive type of gating that is being performed by an entity. This is useful as a shortcut to avoid a lot of lookups when determining whether the gating on an Entity applies to everyone equally, or to their specific Profile or Character states.\r\nNone = There is no gating on this item.\r\nGlobal = The gating on this item is based entirely on global game state. It will be gated the same for everyone.\r\nClan = The gating on this item is at the Clan level. For instance, if you're gated by Clan level this will be the case.\r\nProfile = The gating includes Profile-specific checks, but not on the Profile's characters. An example of this might be when you acquire an Emblem: the Emblem will be available in your Kiosk for all characters in your Profile from that point onward.\r\nCharacter = The gating includes Character-specific checks, including character level restrictions. An example of this might be an item that you can't purchase from a Vendor until you reach a specific Character Level.\r\nItem = The gating includes item-specific checks. For BNet, this generally implies that we'll show this data only on a character level or deeper.\r\nAssumedWorstCase = The unlocks and checks being used for this calculation are of an unknown type and are used for unknown purposes. For instance, if some great person decided that an unlock value should be globally scoped, but then the game changes it using character-specific data in a way that BNet doesn't know about. Because of the open-ended potential for this to occur, many unlock checks for \"globally\" scoped unlock data may be assumed as the worst case unless it has been specifically whitelisted as otherwise. That sucks, but them's the breaks.",
  })

export type Schema50Schema = z.infer<typeof Schema50Schema>

export const Schema49Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2')])
  .meta({ description: 'The action that happens when the user attempts to refund an item.' })

export type Schema49Schema = z.infer<typeof Schema49Schema>

export const DestinyDefinitionsDestinyVendorServiceDefinitionSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The localized name of a service provided.' })
      .exactOptional(),
  })
  .meta({
    description: 'When a vendor provides services, this is the localized name of those services.',
  })

export type DestinyDefinitionsDestinyVendorServiceDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyVendorServiceDefinitionSchema
>

export const DatesDateRangeSchema = z.object({
  end: z.iso.datetime({ offset: true }).exactOptional(),
  start: z.iso.datetime({ offset: true }).exactOptional(),
})

export type DatesDateRangeSchema = z.infer<typeof DatesDateRangeSchema>

export const Schema43Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2')])
  .meta({ description: 'Describes the type of progression that a vendor has.' })

export type Schema43Schema = z.infer<typeof Schema43Schema>

export const Schema59Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('4'),
  z.literal('8'),
  z.literal('15'),
])

export type Schema59Schema = z.infer<typeof Schema59Schema>

export const Schema57Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('4'),
  z.literal('8'),
  z.literal('16'),
  z.literal('32'),
  z.literal('64'),
  z.literal('128'),
  z.literal('255'),
])

export type Schema57Schema = z.infer<typeof Schema57Schema>

export const Schema56Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('4'),
  z.literal('8'),
  z.literal('16'),
  z.literal('32'),
  z.literal('63'),
])

export type Schema56Schema = z.infer<typeof Schema56Schema>

export const Schema58Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('4'),
  z.literal('8'),
  z.literal('16'),
  z.literal('32'),
  z.literal('63'),
])

export type Schema58Schema = z.infer<typeof Schema58Schema>

export const Schema55Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('4'),
  z.literal('8'),
  z.literal('16'),
  z.literal('32'),
  z.literal('64'),
  z.literal('128'),
  z.literal('256'),
  z.literal('512'),
  z.literal('1024'),
  z.literal('2048'),
  z.literal('4096'),
  z.literal('8191'),
])

export type Schema55Schema = z.infer<typeof Schema55Schema>

export const DestinyDefinitionsDestinyTalentNodeStepGroupsSchema = z
  .object({
    damageTypes: z.int32().exactOptional(),
    guardianAttributes: z.int32().exactOptional(),
    impactEffects: z.int32().exactOptional(),
    lightAbilities: z.int32().exactOptional(),
    weaponPerformance: z.int32().exactOptional(),
  })
  .meta({
    description:
      'These properties are an attempt to categorize talent node steps by certain common properties. See the related enumerations for the type of properties being categorized.',
  })

export type DestinyDefinitionsDestinyTalentNodeStepGroupsSchema = z.infer<
  typeof DestinyDefinitionsDestinyTalentNodeStepGroupsSchema
>

export const DestinyDefinitionsDestinySandboxPerkDefinitionSchema = z
  .object({
    damageType: z
      .int32()
      .meta({
        description:
          'If this perk grants a damage type to a weapon, the damage type will be defined here.\r\nUnless you have a compelling reason to use this enum value, use the damageTypeHash instead to look up the actual DestinyDamageTypeDefinition.',
      })
      .exactOptional(),
    damageTypeHash: z
      .uint32()
      .meta({
        description:
          'The hash identifier for looking up the DestinyDamageTypeDefinition, if this perk has a damage type.\r\nThis is preferred over using the damageType enumeration value, which has been left purely because it is occasionally convenient.',
      })
      .exactOptional(),
    displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
      description:
        "These display properties are by no means guaranteed to be populated. Usually when it is, it's only because we back-filled them with the displayProperties of some Talent Node or Plug item that happened to be uniquely providing that perk.",
    }).exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    isDisplayable: z
      .boolean()
      .meta({
        description:
          "If true, you can actually show the perk in the UI. Otherwise, it doesn't have useful player-facing information.",
      })
      .exactOptional(),
    perkGroups: DestinyDefinitionsDestinyTalentNodeStepGroupsSchema.meta({
      description:
        'An old holdover from the original Armory, this was an attempt to group perks by functionality.\r\nIt is as yet unpopulated, and there will be quite a bit of work needed to restore it to its former working order.',
    }).exactOptional(),
    perkIdentifier: z
      .string()
      .meta({ description: 'The string identifier for the perk.' })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Perks are modifiers to a character or item that can be applied situationally.\r\n- Perks determine a weapons' damage type.\r\n- Perks put the Mods in Modifiers (they are literally the entity that bestows the Sandbox benefit for whatever fluff text about the modifier in the Socket, Plug or Talent Node)\r\n- Perks are applied for unique alterations of state in Objectives\r\nAnyways, I'm sure you can see why perks are so interesting.\r\nWhat Perks often don't have is human readable information, so we attempt to reverse engineer that by pulling that data from places that uniquely refer to these perks: namely, Talent Nodes and Plugs. That only gives us a subset of perks that are human readable, but those perks are the ones people generally care about anyways. The others are left as a mystery, their true purpose mostly unknown and undocumented.",
  })

export type DestinyDefinitionsDestinySandboxPerkDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinySandboxPerkDefinitionSchema
>

export const Schema54Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2')])
  .meta({
    description:
      'Some Objectives provide perks, generally as part of providing some kind of interesting modifier for a Challenge or Quest. This indicates when the Perk is granted.',
  })

export type Schema54Schema = z.infer<typeof Schema54Schema>

export const DestinyDefinitionsDestinyObjectivePerkEntryDefinitionSchema = z
  .object({
    perkHash: z
      .uint32()
      .meta({
        description:
          'The hash identifier of the DestinySandboxPerkDefinition that will be applied to the character.',
      })
      .exactOptional(),
    style: z
      .int32()
      .meta({
        description:
          "An enumeration indicating whether it will be applied as long as the Objective is active, when it's completed, or until it's completed.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines the conditions under which an intrinsic perk is applied while participating in an Objective.\r\nThese perks will generally not be benefit-granting perks, but rather a perk that modifies gameplay in some interesting way.',
  })

export type DestinyDefinitionsDestinyObjectivePerkEntryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyObjectivePerkEntryDefinitionSchema
>

export const DestinyDefinitionsDestinyObjectiveStatEntryDefinitionSchema = z
  .object({
    stat: DestinyDefinitionsDestinyItemInvestmentStatDefinitionSchema.meta({
      description: 'The stat being modified, and the value used.',
    }).exactOptional(),
    style: z
      .int32()
      .meta({
        description:
          "Whether it will be applied as long as the objective is active, when it's completed, or until it's completed.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines the conditions under which stat modifications will be applied to a Character while participating in an objective.',
  })

export type DestinyDefinitionsDestinyObjectiveStatEntryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyObjectiveStatEntryDefinitionSchema
>

export const Schema53Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('3'),
    z.literal('4'),
    z.literal('5'),
    z.literal('6'),
  ])
  .meta({
    description: 'If the objective has a known UI label, this enumeration will represent it.',
  })

export type Schema53Schema = z.infer<typeof Schema53Schema>

export const DestinyDefinitionsDirectorDestinyActivityGraphDisplayProgressionDefinitionSchema = z
  .object({ id: z.uint32().exactOptional(), progressionHash: z.uint32().exactOptional() })
  .meta({
    description:
      'When a Graph needs to show active Progressions, this defines those objectives as well as an identifier.',
  })

export type DestinyDefinitionsDirectorDestinyActivityGraphDisplayProgressionDefinitionSchema =
  z.infer<typeof DestinyDefinitionsDirectorDestinyActivityGraphDisplayProgressionDefinitionSchema>

export const DestinyDefinitionsDirectorDestinyLinkedGraphEntryDefinitionSchema = z.object({
  activityGraphHash: z.uint32().exactOptional(),
})

export type DestinyDefinitionsDirectorDestinyLinkedGraphEntryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDirectorDestinyLinkedGraphEntryDefinitionSchema
>

export const DestinyDefinitionsDestinyUnlockExpressionDefinitionSchema = z
  .object({
    scope: z
      .int32()
      .meta({
        description:
          "A shortcut for determining the most restrictive gating that this expression performs. See the DestinyGatingScope enum's documentation for more details.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Where the sausage gets made. Unlock Expressions are the foundation of the game's gating mechanics and investment-related restrictions. They can test Unlock Flags and Unlock Values for certain states, using a sufficient amount of logical operators such that unlock expressions are effectively Turing complete.\r\nUse UnlockExpressionParser to evaluate expressions using an IUnlockContext parsed from Babel.",
  })

export type DestinyDefinitionsDestinyUnlockExpressionDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyUnlockExpressionDefinitionSchema
>

export const DestinyDefinitionsDirectorDestinyLinkedGraphDefinitionSchema = z
  .object({
    description: z.string().exactOptional(),
    linkedGraphId: z.uint32().exactOptional(),
    linkedGraphs: z
      .array(DestinyDefinitionsDirectorDestinyLinkedGraphEntryDefinitionSchema)
      .exactOptional(),
    name: z.string().exactOptional(),
    overview: z.string().exactOptional(),
    unlockExpression: DestinyDefinitionsDestinyUnlockExpressionDefinitionSchema.exactOptional(),
  })
  .meta({
    description:
      'This describes links between the current graph and others, as well as when that link is relevant.',
  })

export type DestinyDefinitionsDirectorDestinyLinkedGraphDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDirectorDestinyLinkedGraphDefinitionSchema
>

export const Schema51Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2'), z.literal('3'), z.literal('4')])
  .meta({
    description:
      "The various known UI styles in which an item can be highlighted. It'll be up to you to determine what you want to show based on this highlighting, BNet doesn't have any assets that correspond to these states. And yeah, RiseOfIron and Comet have their own special highlight states. Don't ask me, I can't imagine they're still used.",
  })

export type Schema51Schema = z.infer<typeof Schema51Schema>

export const DestinyDefinitionsDirectorDestinyActivityGraphNodeFeaturingStateDefinitionSchema = z
  .object({
    highlightType: z
      .int32()
      .meta({
        description:
          'The node can be highlighted in a variety of ways - the game iterates through these and finds the first FeaturingState that is valid at the present moment given the Game, Account, and Character state, and renders the node in that state. See the ActivityGraphNodeHighlightType enum for possible values.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Nodes can have different visual states. This object represents a single visual state ("highlight type") that a node can be in, and the unlock expression condition to determine whether it should be set.',
  })

export type DestinyDefinitionsDirectorDestinyActivityGraphNodeFeaturingStateDefinitionSchema =
  z.infer<typeof DestinyDefinitionsDirectorDestinyActivityGraphNodeFeaturingStateDefinitionSchema>

export const Schema62Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2'), z.literal('3'), z.literal('4')])
  .meta({ description: 'Represents a potential state of an Activity Graph node.' })

export type Schema62Schema = z.infer<typeof Schema62Schema>

export const DestinyDefinitionsDirectorDestinyActivityGraphNodeStateEntrySchema = z
  .object({ state: z.int32().exactOptional() })
  .meta({
    description:
      "Represents a single state that a graph node might end up in. Depending on what's going on in the game, graph nodes could be shown in different ways or even excluded from view entirely.",
  })

export type DestinyDefinitionsDirectorDestinyActivityGraphNodeStateEntrySchema = z.infer<
  typeof DestinyDefinitionsDirectorDestinyActivityGraphNodeStateEntrySchema
>

export const Schema61Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2'), z.literal('3')])
  .meta({ description: 'Activity Modes are grouped into a few possible broad categories.' })

export type Schema61Schema = z.infer<typeof Schema61Schema>

export const Schema4Schema = z
  .union([
    z.literal('0'),
    z.literal('2'),
    z.literal('3'),
    z.literal('4'),
    z.literal('5'),
    z.literal('6'),
    z.literal('7'),
    z.literal('9'),
    z.literal('10'),
    z.literal('11'),
    z.literal('12'),
    z.literal('13'),
    z.literal('15'),
    z.literal('16'),
    z.literal('17'),
    z.literal('18'),
    z.literal('19'),
    z.literal('20'),
    z.literal('21'),
    z.literal('22'),
    z.literal('24'),
    z.literal('25'),
    z.literal('26'),
    z.literal('27'),
    z.literal('28'),
    z.literal('29'),
    z.literal('30'),
    z.literal('31'),
    z.literal('32'),
    z.literal('37'),
    z.literal('38'),
    z.literal('39'),
    z.literal('40'),
    z.literal('41'),
    z.literal('42'),
    z.literal('43'),
    z.literal('44'),
    z.literal('45'),
    z.literal('46'),
    z.literal('47'),
    z.literal('48'),
    z.literal('49'),
    z.literal('50'),
    z.literal('51'),
    z.literal('52'),
    z.literal('53'),
    z.literal('54'),
    z.literal('55'),
    z.literal('56'),
    z.literal('57'),
    z.literal('58'),
    z.literal('59'),
    z.literal('60'),
    z.literal('61'),
    z.literal('62'),
    z.literal('63'),
    z.literal('64'),
    z.literal('65'),
    z.literal('66'),
    z.literal('67'),
    z.literal('68'),
    z.literal('69'),
    z.literal('70'),
    z.literal('71'),
    z.literal('72'),
    z.literal('73'),
    z.literal('74'),
    z.literal('75'),
    z.literal('76'),
    z.literal('77'),
    z.literal('78'),
    z.literal('79'),
    z.literal('80'),
    z.literal('81'),
    z.literal('82'),
    z.literal('83'),
    z.literal('84'),
    z.literal('85'),
    z.literal('86'),
    z.literal('87'),
    z.literal('88'),
    z.literal('89'),
    z.literal('90'),
    z.literal('91'),
  ])
  .meta({
    description:
      "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
  })

export type Schema4Schema = z.infer<typeof Schema4Schema>

export const DestinyDefinitionsDestinyActivityModeDefinitionSchema = z
  .object({
    activityModeCategory: z
      .int32()
      .meta({ description: 'The type of play being performed in broad terms (PVP, PVE)' })
      .exactOptional(),
    activityModeMappings: z
      .record(
        z.string(),
        z
          .int32()
          .meta({
            description:
              "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
          }),
      )
      .meta({
        description:
          'If this exists, the mode has specific Activities (referred to by the Key) that should instead map to other Activity Modes when they are played. This was useful in D1 for Private Matches, where we wanted to have Private Matches as an activity mode while still referring to the specific mode being played.',
      })
      .exactOptional(),
    display: z
      .boolean()
      .meta({
        description:
          "If FALSE, we want to ignore this type when we're showing activity modes in BNet UI. It will still be returned in case 3rd parties want to use it for any purpose.",
      })
      .exactOptional(),
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    friendlyName: z
      .string()
      .meta({
        description:
          "A Friendly identifier you can use for referring to this Activity Mode. We really only used this in our URLs, so... you know, take that for whatever it's worth.",
      })
      .exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    isAggregateMode: z
      .boolean()
      .meta({
        description:
          'If true, this mode is an aggregation of other, more specific modes rather than being a mode in itself. This includes modes that group Features/Events rather than Gameplay, such as Trials of The Nine: Trials of the Nine being an Event that is interesting to see aggregate data for, but when you play the activities within Trials of the Nine they are more specific activity modes such as Clash.',
      })
      .exactOptional(),
    isTeamBased: z
      .boolean()
      .meta({
        description:
          'If True, this mode has oppositional teams fighting against each other rather than "Free-For-All" or Co-operative modes of play.\r\nNote that Aggregate modes are never marked as team based, even if they happen to be team based at the moment. At any time, an aggregate whose subordinates are only team based could be changed so that one or more aren\'t team based, and then this boolean won\'t make much sense (the aggregation would become "sometimes team based"). Let\'s not deal with that right now.',
      })
      .exactOptional(),
    modeType: z
      .int32()
      .meta({
        description:
          'The Enumeration value for this Activity Mode. Pass this identifier into Stats endpoints to get aggregate stats for this mode.',
      })
      .exactOptional(),
    order: z
      .int32()
      .meta({ description: 'The relative ordering of activity modes.' })
      .exactOptional(),
    parentHashes: z
      .array(z.uint32())
      .meta({
        description:
          'The hash identifiers of the DestinyActivityModeDefinitions that represent all of the "parent" modes for this mode. For instance, the Nightfall Mode is also a member of AllStrikes and AllPvE.',
      })
      .exactOptional(),
    pgcrImage: z
      .string()
      .meta({
        description:
          'If this activity mode has a related PGCR image, this will be the path to said image.',
      })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This definition represents an "Activity Mode" as it exists in the Historical Stats endpoints. An individual Activity Mode represents a collection of activities that are played in a certain way. For example, Nightfall Strikes are part of a "Nightfall" activity mode, and any activities played as the PVP mode "Clash" are part of the "Clash activity mode.\r\nActivity modes are nested under each other in a hierarchy, so that if you ask for - for example - "AllPvP", you will get any PVP activities that the user has played, regardless of what specific PVP mode was being played.',
  })

export type DestinyDefinitionsDestinyActivityModeDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyActivityModeDefinitionSchema
>

export const DestinyDefinitionsDestinyActivityTypeDefinitionSchema = z
  .object({
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The definition for an Activity Type.\r\nIn Destiny 2, an Activity Type represents a conceptual categorization of Activities.\r\nThese are most commonly used in the game for the subtitle under Activities, but BNet uses them extensively to identify and group activities by their common properties.\r\nUnfortunately, there has been a movement away from providing the richer data in Destiny 2 that we used to get in Destiny 1 for Activity Types. For instance, Nightfalls are grouped under the same Activity Type as regular Strikes. \r\nFor this reason, BNet will eventually migrate toward Activity Modes as a better indicator of activity category. But for the time being, it is still referred to in many places across our codebase.',
  })

export type DestinyDefinitionsDestinyActivityTypeDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyActivityTypeDefinitionSchema
>

export const DestinyDefinitionsDestinyActivityGuidedBlockDefinitionSchema = z
  .object({
    guidedDisbandCount: z
      .int32()
      .meta({
        description:
          'If -1, the guided group cannot be disbanded. Otherwise, take the total # of players in the activity and subtract this number: that is the total # of votes needed for the guided group to disband.',
      })
      .exactOptional(),
    guidedMaxLobbySize: z
      .int32()
      .meta({ description: 'The maximum amount of people that can be in the waiting lobby.' })
      .exactOptional(),
    guidedMinLobbySize: z
      .int32()
      .meta({ description: 'The minimum amount of people that can be in the waiting lobby.' })
      .exactOptional(),
  })
  .meta({ description: 'Guided Game information for this activity.' })

export type DestinyDefinitionsDestinyActivityGuidedBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyActivityGuidedBlockDefinitionSchema
>

export const DestinyDefinitionsDestinyActivityInsertionPointDefinitionSchema = z
  .object({
    phaseHash: z
      .uint32()
      .meta({
        description:
          'A unique hash value representing the phase. This can be useful for, for example, comparing how different instances of Raids have phases in different orders!',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A point of entry into an activity, gated by an unlock flag and with some more-or-less useless (for our purposes) phase information. I'm including it in case we end up being able to bolt more useful information onto it in the future.\r\nUPDATE: Turns out this information isn't actually useless, and is in fact actually useful for people. Who would have thought? We still don't have localized info for it, but at least this will help people when they're looking at phase indexes in stats data, or when they want to know what phases have been completed on a weekly achievement.",
  })

export type DestinyDefinitionsDestinyActivityInsertionPointDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyActivityInsertionPointDefinitionSchema
>

export const DestinyDefinitionsDestinyActivityMatchmakingBlockDefinitionSchema = z
  .object({
    isMatchmade: z
      .boolean()
      .meta({
        description:
          'If TRUE, the activity is matchmade. Otherwise, it requires explicit forming of a party.',
      })
      .exactOptional(),
    maxParty: z
      .int32()
      .meta({ description: 'The maximum # of people allowed in a Fireteam.' })
      .exactOptional(),
    maxPlayers: z
      .int32()
      .meta({ description: 'The maximum # of people allowed across all teams in the activity.' })
      .exactOptional(),
    minParty: z
      .int32()
      .meta({ description: 'The minimum # of people in the fireteam for the activity to launch.' })
      .exactOptional(),
    requiresGuardianOath: z
      .boolean()
      .meta({
        description:
          'If true, you have to Solemnly Swear to be up to Nothing But Good(tm) to play.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about matchmaking and party size for the activity.' })

export type DestinyDefinitionsDestinyActivityMatchmakingBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyActivityMatchmakingBlockDefinitionSchema
>

export const DestinyDefinitionsActivityModifiersDestinyActivityModifierDefinitionSchema = z
  .object({
    displayInActivitySelection: z.boolean().exactOptional(),
    displayInNavMode: z.boolean().exactOptional(),
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Modifiers - in Destiny 1, these were referred to as "Skulls" - are changes that can be applied to an Activity.',
  })

export type DestinyDefinitionsActivityModifiersDestinyActivityModifierDefinitionSchema = z.infer<
  typeof DestinyDefinitionsActivityModifiersDestinyActivityModifierDefinitionSchema
>

export const DestinyDefinitionsDestinyActivityModifierReferenceDefinitionSchema = z
  .object({
    activityModifierHash: z
      .uint32()
      .meta({
        description:
          'The hash identifier for the DestinyActivityModifierDefinition referenced by this activity.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A reference to an Activity Modifier from another entity, such as an Activity (for now, just Activities).\r\nThis defines some',
  })

export type DestinyDefinitionsDestinyActivityModifierReferenceDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyActivityModifierReferenceDefinitionSchema
>

export const DestinyDefinitionsDestinyActivityUnlockStringDefinitionSchema = z
  .object({
    displayString: z
      .string()
      .meta({ description: 'The string to be displayed if the conditions are met.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a status string that could be conditionally displayed about an activity. Note that externally, you can only see the strings themselves. Internally we combine this information with server state to determine which strings should be shown.',
  })

export type DestinyDefinitionsDestinyActivityUnlockStringDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyActivityUnlockStringDefinitionSchema
>

export const Schema74Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2')])
  .meta({
    description:
      'Indicates how a perk should be shown, or if it should be, in the game UI. Maybe useful for those of you trying to filter out internal-use-only perks (or for those of you trying to figure out what they do!)',
  })

export type Schema74Schema = z.infer<typeof Schema74Schema>

export const DestinyDefinitionsDestinyItemPerkEntryDefinitionSchema = z
  .object({
    perkHash: z
      .uint32()
      .meta({
        description:
          'A hash identifier for the DestinySandboxPerkDefinition being provided on the item.',
      })
      .exactOptional(),
    perkVisibility: z
      .int32()
      .meta({
        description:
          'Indicates whether this perk should be shown, or if it should be shown disabled.',
      })
      .exactOptional(),
    requirementDisplayString: z
      .string()
      .meta({
        description:
          "If this perk is not active, this is the string to show for why it's not providing its benefits.",
      })
      .exactOptional(),
  })
  .meta({
    description: 'An intrinsic perk on an item, and the requirements for it to be activated.',
  })

export type DestinyDefinitionsDestinyItemPerkEntryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemPerkEntryDefinitionSchema
>

export const Schema70Schema = z
  .union([z.literal('0'), z.literal('1')])
  .meta({
    description:
      'If the plug has a specific custom style, this enumeration will represent that style/those styles.',
  })

export type Schema70Schema = z.infer<typeof Schema70Schema>

export const DestinyDefinitionsItemsDestinyPlugRuleDefinitionSchema = z
  .object({
    failureMessage: z
      .string()
      .meta({ description: 'The localized string to show if this rule fails.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Dictates a rule around whether the plug is enabled or insertable.\r\nIn practice, the live Destiny data will refer to these entries by index. You can then look up that index in the appropriate property (enabledRules or insertionRules) to get the localized string for the failure message if it failed.',
  })

export type DestinyDefinitionsItemsDestinyPlugRuleDefinitionSchema = z.infer<
  typeof DestinyDefinitionsItemsDestinyPlugRuleDefinitionSchema
>

export const Schema72Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('3'),
    z.literal('4'),
    z.literal('5'),
    z.literal('6'),
  ])
  .meta({
    description:
      'Represents the socket energy types for Armor 2.0, Ghosts 2.0, and Stasis subclasses.',
  })

export type Schema72Schema = z.infer<typeof Schema72Schema>

export const DestinyDefinitionsEnergyTypesDestinyEnergyTypeDefinitionSchema = z
  .object({
    capacityStatHash: z
      .uint32()
      .meta({
        description:
          'If this Energy Type can be used for determining the Type of Energy that an item can consume, this is the hash for the DestinyInvestmentStatDefinition that represents the stat which holds the Capacity for that energy type. (Note that this is optional because "Any" is a valid cost, but not valid for Capacity - an Armor must have a specific Energy Type for determining the energy type that the Armor is restricted to use)',
      })
      .exactOptional(),
    costStatHash: z
      .uint32()
      .meta({
        description:
          "If this Energy Type can be used as a cost to pay for socketing Armor 2.0 items, this is the hash for the DestinyInvestmentStatDefinition that stores the plug's raw cost.",
      })
      .exactOptional(),
    displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
      description: 'The description of the energy type, icon etc...',
    }).exactOptional(),
    enumValue: z
      .int32()
      .meta({
        description:
          "We have an enumeration for Energy types for quick reference. This is the current definition's Energy type enum value.",
      })
      .exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
    showIcon: z
      .boolean()
      .meta({
        description:
          "If TRUE, the game shows this Energy type's icon. Otherwise, it doesn't. Whether you show it or not is up to you.",
      })
      .exactOptional(),
    transparentIconPath: z
      .string()
      .meta({ description: 'A variant of the icon that is transparent and colorless.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents types of Energy that can be used for costs and payments related to Armor 2.0 mods.',
  })

export type DestinyDefinitionsEnergyTypesDestinyEnergyTypeDefinitionSchema = z.infer<
  typeof DestinyDefinitionsEnergyTypesDestinyEnergyTypeDefinitionSchema
>

export const DestinyDefinitionsItemsDestinyEnergyCapacityEntrySchema = z
  .object({
    capacityValue: z
      .int32()
      .meta({ description: 'How much energy capacity this plug provides.' })
      .exactOptional(),
    energyType: z
      .int32()
      .meta({ description: 'The Energy Type for this energy capacity, in enum form for easy use.' })
      .exactOptional(),
    energyTypeHash: z
      .uint32()
      .meta({
        description:
          'Energy provided by a plug is always of a specific type - this is the hash identifier for the energy type for which it provides Capacity.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Items can have Energy Capacity, and plugs can provide that capacity such as on a piece of Armor in Armor 2.0. This is how much "Energy" can be spent on activating plugs for this item.',
  })

export type DestinyDefinitionsItemsDestinyEnergyCapacityEntrySchema = z.infer<
  typeof DestinyDefinitionsItemsDestinyEnergyCapacityEntrySchema
>

export const DestinyDefinitionsItemsDestinyEnergyCostEntrySchema = z
  .object({
    energyCost: z
      .int32()
      .meta({ description: 'The Energy cost for inserting this plug.' })
      .exactOptional(),
    energyType: z
      .int32()
      .meta({ description: 'The type of energy that this plug costs, in enum form.' })
      .exactOptional(),
    energyTypeHash: z
      .uint32()
      .meta({
        description:
          'The type of energy that this plug costs, as a reference to the DestinyEnergyTypeDefinition of the energy type.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Some plugs cost Energy, which is a stat on the item that can be increased by other plugs (that, at least in Armor 2.0, have a "masterworks-like" mechanic for upgrading). If a plug has costs, the details of that cost are defined here.',
  })

export type DestinyDefinitionsItemsDestinyEnergyCostEntrySchema = z.infer<
  typeof DestinyDefinitionsItemsDestinyEnergyCostEntrySchema
>

export const DestinyDefinitionsItemsDestinyParentItemOverrideSchema = z.object({
  additionalEquipRequirementsDisplayStrings: z.array(z.string()).exactOptional(),
  pipIcon: z.string().exactOptional(),
})

export type DestinyDefinitionsItemsDestinyParentItemOverrideSchema = z.infer<
  typeof DestinyDefinitionsItemsDestinyParentItemOverrideSchema
>

export const Schema71Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2')])
  .meta({
    description:
      'This enum determines whether the plug is available to be inserted.\r\n- Normal means that all existing rules for plug insertion apply.\r\n- UnavailableIfSocketContainsMatchingPlugCategory means that the plug is only available if the socket does NOT match the plug category.\r\n- AvailableIfSocketContainsMatchingPlugCategory means that the plug is only available if the socket DOES match the plug category.\r\nFor category matching, use the plug\'s "plugCategoryIdentifier" property, comparing it to',
  })

export type Schema71Schema = z.infer<typeof Schema71Schema>

export const Schema42Schema = z.union([z.literal('0'), z.literal('1'), z.literal('2')])

export type Schema42Schema = z.infer<typeof Schema42Schema>

export const DestinyDefinitionsDestinyGenderDefinitionSchema = z
  .object({
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    genderType: z
      .int32()
      .meta({
        description:
          'This is a quick reference enumeration for all of the currently defined Genders. We use the enumeration for quicker lookups in related data, like DestinyClassDefinition.genderedClassNames.',
      })
      .exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Gender is a social construct, and as such we have definitions for Genders. Right now there happens to only be two, but we'll see what the future holds.",
  })

export type DestinyDefinitionsDestinyGenderDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyGenderDefinitionSchema
>

export const DestinyDyeReferenceSchema = z.object({
  channelHash: z.uint32().exactOptional(),
  dyeHash: z.uint32().exactOptional(),
})

export type DestinyDyeReferenceSchema = z.infer<typeof DestinyDyeReferenceSchema>

export const DestinyDefinitionsDestinyArrangementRegionFilterDefinitionSchema = z.object({
  arrangementIndexByStatValue: z.record(z.string(), z.int32()).exactOptional(),
  artArrangementRegionHash: z.uint32().exactOptional(),
  artArrangementRegionIndex: z.int32().exactOptional(),
  statHash: z.uint32().exactOptional(),
})

export type DestinyDefinitionsDestinyArrangementRegionFilterDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyArrangementRegionFilterDefinitionSchema
>

export const DestinyDefinitionsDestinySandboxPatternDefinitionSchema = z.object({
  filters: z
    .array(DestinyDefinitionsDestinyArrangementRegionFilterDefinitionSchema)
    .exactOptional(),
  hash: z
    .uint32()
    .meta({
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    })
    .exactOptional(),
  index: z
    .int32()
    .meta({ description: 'The index of the entity as it was found in the investment tables.' })
    .exactOptional(),
  patternGlobalTagIdHash: z.uint32().exactOptional(),
  patternHash: z.uint32().exactOptional(),
  redacted: z
    .boolean()
    .meta({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    })
    .exactOptional(),
  weaponContentGroupHash: z.uint32().exactOptional(),
  weaponTranslationGroupHash: z.uint32().exactOptional(),
  weaponType: z.int32().exactOptional(),
  weaponTypeHash: z.uint32().exactOptional(),
})

export type DestinyDefinitionsDestinySandboxPatternDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinySandboxPatternDefinitionSchema
>

export const DestinyDefinitionsItemsDestinyDerivedItemDefinitionSchema = z
  .object({
    iconPath: z.string().meta({ description: 'An icon for the item.' }).exactOptional(),
    itemDescription: z
      .string()
      .meta({ description: 'A brief description of the item.' })
      .exactOptional(),
    itemDetail: z
      .string()
      .meta({
        description: 'Additional details about the derived item, in addition to the description.',
      })
      .exactOptional(),
    itemHash: z
      .uint32()
      .meta({
        description:
          "The hash for the DestinyInventoryItemDefinition of this derived item, if there is one. Sometimes we are given this information as a manual override, in which case there won't be an actual DestinyInventoryItemDefinition for what we display, but you can still show the strings from this object itself.",
      })
      .exactOptional(),
    itemName: z.string().meta({ description: 'The name of the derived item.' }).exactOptional(),
    vendorItemIndex: z
      .int32()
      .meta({
        description:
          'If the item was derived from a "Preview Vendor", this will be an index into the DestinyVendorDefinition\'s itemList property. Otherwise, -1.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This is a reference to, and summary data for, a specific item that you can get as a result of Using or Acquiring some other Item (For example, this could be summary information for an Emote that you can get by opening an an Eververse Box) See DestinyDerivedItemCategoryDefinition for more information.',
  })

export type DestinyDefinitionsItemsDestinyDerivedItemDefinitionSchema = z.infer<
  typeof DestinyDefinitionsItemsDestinyDerivedItemDefinitionSchema
>

export const DestinyDefinitionsItemsDestinyDerivedItemCategoryDefinitionSchema = z
  .object({
    categoryDescription: z
      .string()
      .meta({
        description:
          "The localized string for the category title. This will be something describing the items you can get as a group, or your likelihood/the quantity you'll get.",
      })
      .exactOptional(),
    items: z
      .array(DestinyDefinitionsItemsDestinyDerivedItemDefinitionSchema)
      .meta({
        description:
          "This is the list of all of the items for this category and the basic properties we'll know about them.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A shortcut for the fact that some items have a "Preview Vendor" - See DestinyInventoryItemDefinition.preview.previewVendorHash - that is intended to be used to show what items you can get as a result of acquiring or using this item.\r\nA common example of this in Destiny 1 was Eververse "Boxes," which could have many possible items. This "Preview Vendor" is not a vendor you can actually see in the game, but it defines categories and sale items for all of the possible items you could get from the Box so that the game can show them to you. We summarize that info here so that you don\'t have to do that Vendor lookup and aggregation manually.',
  })

export type DestinyDefinitionsItemsDestinyDerivedItemCategoryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsItemsDestinyDerivedItemCategoryDefinitionSchema
>

export const InterpolationInterpolationPointFloatSchema = z.object({
  value: z.float32().exactOptional(),
  weight: z.float32().exactOptional(),
})

export type InterpolationInterpolationPointFloatSchema = z.infer<
  typeof InterpolationInterpolationPointFloatSchema
>

export const DestinyDefinitionsPowerCapsDestinyPowerCapDefinitionSchema = z
  .object({
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    powerCap: z.int32().meta({ description: 'The raw value for a power cap.' }).exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Defines a 'power cap' (limit) for gear items, based on the rarity tier and season of release.",
  })

export type DestinyDefinitionsPowerCapsDestinyPowerCapDefinitionSchema = z.infer<
  typeof DestinyDefinitionsPowerCapsDestinyPowerCapDefinitionSchema
>

export const DestinyDefinitionsDestinyItemVersionDefinitionSchema = z
  .object({
    powerCapHash: z
      .uint32()
      .meta({ description: 'A reference to the power cap for this item version.' })
      .exactOptional(),
  })
  .meta({
    description: 'The version definition currently just holds a reference to the power cap.',
  })

export type DestinyDefinitionsDestinyItemVersionDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemVersionDefinitionSchema
>

export const DestinyDefinitionsDestinyItemSackBlockDefinitionSchema = z
  .object({
    detailAction: z
      .string()
      .meta({
        description:
          'A description of what will happen when you open the sack. As far as I can tell, this is blank currently. Unknown whether it will eventually be populated with useful info.',
      })
      .exactOptional(),
    openAction: z
      .string()
      .meta({
        description: 'The localized name of the action being performed when you open the sack.',
      })
      .exactOptional(),
    openOnAcquire: z.boolean().exactOptional(),
    selectItemCount: z.int32().exactOptional(),
    vendorSackType: z.string().exactOptional(),
  })
  .meta({
    description:
      'Some items are "sacks" - they can be "opened" to produce other items. This is information related to its sack status, mostly UI strings. Engrams are an example of items that are considered to be "Sacks".',
  })

export type DestinyDefinitionsDestinyItemSackBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemSackBlockDefinitionSchema
>

export const DestinyDefinitionsSeasonsDestinySeasonPreviewImageDefinitionSchema = z
  .object({
    highResImage: z
      .string()
      .meta({ description: 'An optional path to a high-resolution image, probably 1920x1080.' })
      .exactOptional(),
    thumbnailImage: z
      .string()
      .meta({ description: 'A thumbnail icon path to preview seasonal content, probably 480x270.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines the thumbnail icon, high-res image, and video link for promotional images',
  })

export type DestinyDefinitionsSeasonsDestinySeasonPreviewImageDefinitionSchema = z.infer<
  typeof DestinyDefinitionsSeasonsDestinySeasonPreviewImageDefinitionSchema
>

export const DestinyDefinitionsSeasonsDestinySeasonPreviewDefinitionSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'A localized description of the season.' })
      .exactOptional(),
    images: z
      .array(DestinyDefinitionsSeasonsDestinySeasonPreviewImageDefinitionSchema)
      .meta({
        description:
          'A list of images to preview the seasonal content. Should have at least three to show.',
      })
      .exactOptional(),
    linkPath: z
      .string()
      .meta({
        description:
          'A relative path to learn more about the season. Web browsers should be automatically redirected to the user\'s Bungie.net locale. For example: "/SeasonOfTheChosen" will redirect to "/7/en/Seasons/SeasonOfTheChosen" for English users.',
      })
      .exactOptional(),
    videoLink: z
      .string()
      .meta({ description: 'An optional link to a localized video, probably YouTube.' })
      .exactOptional(),
  })
  .meta({ description: 'Defines the promotional text, images, and links to preview this season.' })

export type DestinyDefinitionsSeasonsDestinySeasonPreviewDefinitionSchema = z.infer<
  typeof DestinyDefinitionsSeasonsDestinySeasonPreviewDefinitionSchema
>

export const DestinyDefinitionsDestinyItemSocketCategoryDefinitionSchema = z
  .object({
    socketCategoryHash: z
      .uint32()
      .meta({
        description:
          'The hash for the Socket Category: a quick way to go get the header display information for the category. Use it to look up DestinySocketCategoryDefinition info.',
      })
      .exactOptional(),
    socketIndexes: z
      .array(z.int32())
      .meta({
        description:
          'Use these indexes to look up the sockets in the "sockets.socketEntries" property on the item definition. These are the indexes under the category, in game-rendered order.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Sockets are grouped into categories in the UI. These define which category and which sockets are under that category.',
  })

export type DestinyDefinitionsDestinyItemSocketCategoryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemSocketCategoryDefinitionSchema
>

export const Schema73Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2'), z.literal('4'), z.literal('8')])
  .meta({
    description:
      'Indicates how a socket is populated, and where you should look for valid plug data.\r\n This is a flags enumeration/bitmask field, as you may have to look in multiple sources across multiple components for valid plugs.\r\n For instance, a socket could have plugs that are sourced from its own definition, as well as plugs that are sourced from Character-scoped AND profile-scoped Plug Sets. Only by combining plug data for every indicated source will you be able to know all of the plugs available for a socket.',
  })

export type Schema73Schema = z.infer<typeof Schema73Schema>

export const DestinyDefinitionsDestinyPlugItemCraftingUnlockRequirementSchema = z.object({
  failureDescription: z.string().exactOptional(),
})

export type DestinyDefinitionsDestinyPlugItemCraftingUnlockRequirementSchema = z.infer<
  typeof DestinyDefinitionsDestinyPlugItemCraftingUnlockRequirementSchema
>

export const Schema63Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2'), z.literal('3')])
  .meta({
    description:
      "BNet's custom categorization of reward sources. We took a look at the existing ways that items could be spawned, and tried to make high-level categorizations of them. This needs to be re-evaluated for Destiny 2.",
  })

export type Schema63Schema = z.infer<typeof Schema63Schema>

export const DestinyDefinitionsDestinyRewardSourceDefinitionSchema = z
  .object({
    category: z
      .int32()
      .meta({
        description:
          'Sources are grouped into categories: common ways that items are provided. I hope to see this expand in Destiny 2 once we have time to generate accurate reward source data.',
      })
      .exactOptional(),
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a heuristically-determined "item source" according to Bungie.net. These item sources are non-canonical: we apply a combination of special configuration and often-fragile heuristics to attempt to discern whether an item should be part of a given "source," but we have known cases of false positives and negatives due to our imperfect heuristics.\r\nStill, they provide a decent approximation for people trying to figure out how an item can be obtained. DestinyInventoryItemDefinition refers to sources in the sourceDatas.sourceHashes property for all sources we determined the item could spawn from.\r\nAn example in Destiny 1 of a Source would be "Nightfall". If an item has the "Nightfall" source associated with it, it\'s extremely likely that you can earn that item while playing Nightfall, either during play or as an after-completion reward.',
  })

export type DestinyDefinitionsDestinyRewardSourceDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyRewardSourceDefinitionSchema
>

export const DestinyDefinitionsDestinyInventoryItemStatDefinitionSchema = z
  .object({
    displayMaximum: z
      .int32()
      .meta({
        description:
          "The maximum possible value for the stat as shown in the UI, if it is being shown somewhere that reveals maximum in the UI (such as a bar chart-style view).\r\nThis is pulled directly from the item's DestinyStatGroupDefinition, and placed here for convenience.\r\nIf not returned, there is no maximum to use (and thus the stat should not be shown in a way that assumes there is a limit to the stat)",
      })
      .exactOptional(),
    maximum: z
      .int32()
      .meta({
        description:
          "The maximum possible value for this stat that we think the item can roll.\r\nWARNING: In Destiny 1, this field was calculated using the potential stat rolls on the item's talent grid. In Destiny 2, items no longer have meaningful talent grids and instead have sockets: but the calculation of this field was never altered to adapt to this change. As such, this field should be considered deprecated until we can address this oversight.",
      })
      .exactOptional(),
    minimum: z
      .int32()
      .meta({
        description: 'The minimum possible value for this stat that we think the item can roll.',
      })
      .exactOptional(),
    statHash: z
      .uint32()
      .meta({ description: 'The hash for the DestinyStatDefinition representing this stat.' })
      .exactOptional(),
    value: z
      .int32()
      .meta({
        description:
          'This value represents the stat value assuming the minimum possible roll but accounting for any mandatory bonuses that should be applied to the stat on item creation.\r\nIn Destiny 1, this was different from the "minimum" value because there were certain conditions where an item could be theoretically lower level/value than the initial roll. \r\nIn Destiny 2, this is not possible unless Talent Grids begin to be used again for these purposes or some other system change occurs... thus in practice, value and minimum should be the same in Destiny 2. Good riddance.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Defines a specific stat value on an item, and the minimum/maximum range that we could compute for the item based on our heuristics for how the item might be generated.\r\nNot guaranteed to match real-world instances of the item, but should hopefully at least be close. If it's not close, let us know on the Bungie API forums.",
  })

export type DestinyDefinitionsDestinyInventoryItemStatDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyInventoryItemStatDefinitionSchema
>

export const DestinyDefinitionsSourcesDestinyItemSourceDefinitionSchema = z
  .object({
    computedStats: z
      .record(z.string(), DestinyDefinitionsDestinyInventoryItemStatDefinitionSchema)
      .meta({ description: 'The stats computed for this level/quality range.' })
      .exactOptional(),
    level: z
      .int32()
      .meta({
        description:
          'The level at which the item spawns. Essentially the Primary Key for this source data: there will be multiple of these source entries per item that has source data, grouped by the level at which the item spawns.',
      })
      .exactOptional(),
    maxLevelRequired: z
      .int32()
      .meta({
        description:
          'The maximum Character Level required for equipping the item when the item spawns at the item level defined on this DestinyItemSourceDefinition, as far as we saw in our processing.',
      })
      .exactOptional(),
    maxQuality: z
      .int32()
      .meta({ description: 'The maximum quality at which the item spawns for this level.' })
      .exactOptional(),
    minLevelRequired: z
      .int32()
      .meta({
        description:
          'The minimum Character Level required for equipping the item when the item spawns at the item level defined on this DestinyItemSourceDefinition, as far as we saw in our processing.',
      })
      .exactOptional(),
    minQuality: z
      .int32()
      .meta({
        description:
          "The minimum Quality at which the item spawns for this level. Examine DestinyInventoryItemDefinition for more information about what Quality means. Just don't ask Phaedrus about it, he'll never stop talking and you'll have to write a book about it.",
      })
      .exactOptional(),
    sourceHashes: z
      .array(z.uint32())
      .meta({
        description:
          'The DestinyRewardSourceDefinitions found that can spawn the item at this level.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Properties of a DestinyInventoryItemDefinition that store all of the information we were able to discern about how the item spawns, and where you can find the item.\r\nItems will have many of these sources, one per level at which it spawns, to try and give more granular data about where items spawn for specific level ranges.',
  })

export type DestinyDefinitionsSourcesDestinyItemSourceDefinitionSchema = z.infer<
  typeof DestinyDefinitionsSourcesDestinyItemSourceDefinitionSchema
>

export const Schema25Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('8'),
    z.literal('9'),
    z.literal('23'),
    z.literal('24'),
    z.literal('25'),
    z.literal('27'),
    z.literal('29'),
  ])
  .meta({
    description:
      'As you run into items that need to be classified for Milestone purposes in ways that we cannot infer via direct data, add a new classification here and use a string constant to represent it in the local item config file.\r\nNOTE: This is not all of the item types available, and some of these are holdovers from Destiny 1 that may or may not still exist.',
  })

export type Schema25Schema = z.infer<typeof Schema25Schema>

export const DestinyDefinitionsDestinyStatOverrideDefinitionSchema = z
  .object({
    displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
      description:
        'The display properties to show instead of the base DestinyStatDefinition display properties.',
    }).exactOptional(),
    statHash: z
      .uint32()
      .meta({
        description:
          'The hash identifier of the stat whose display properties are being overridden.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Stat Groups (DestinyStatGroupDefinition) has the ability to override the localized text associated with stats that are to be shown on the items with which they are associated.\r\nThis defines a specific overridden stat. You could theoretically check these before rendering your stat UI, and for each stat that has an override show these displayProperties instead of those on the DestinyStatDefinition.\r\nOr you could be like us, and skip that for now because the game has yet to actually use this feature. But know that it's here, waiting for a resilliant young designer to take up the mantle and make us all look foolish by showing the wrong name for stats.\r\nNote that, if this gets used, the override will apply only to items using the overriding Stat Group. Other items will still show the default stat's name/description.",
  })

export type DestinyDefinitionsDestinyStatOverrideDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyStatOverrideDefinitionSchema
>

export const InterpolationInterpolationPointSchema = z.object({
  value: z.int32().exactOptional(),
  weight: z.int32().exactOptional(),
})

export type InterpolationInterpolationPointSchema = z.infer<
  typeof InterpolationInterpolationPointSchema
>

export const DestinyDefinitionsDestinyStatDisplayDefinitionSchema = z
  .object({
    displayAsNumeric: z
      .boolean()
      .meta({
        description:
          "If this is true, the stat should be displayed as a number. Otherwise, display it as a progress bar. Or, you know, do whatever you want. There's no displayAsNumeric police.",
      })
      .exactOptional(),
    displayInterpolation: z
      .array(InterpolationInterpolationPointSchema)
      .meta({
        description:
          'The interpolation table representing how the Investment Stat is transformed into a Display Stat. \r\nSee DestinyStatDefinition for a description of the stages of stat transformation.',
      })
      .exactOptional(),
    maximumValue: z
      .int32()
      .meta({
        description:
          'Regardless of the output of interpolation, this is the maximum possible value that the stat can be. It should also be used as the upper bound for displaying the stat as a progress bar (the minimum always being 0)',
      })
      .exactOptional(),
    statHash: z
      .uint32()
      .meta({
        description:
          "The hash identifier for the stat being transformed into a Display stat.\r\nUse it to look up the DestinyStatDefinition, or key into a DestinyInventoryItemDefinition's stats property.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the way that an Item Stat (see DestinyStatDefinition) is transformed using the DestinyStatGroupDefinition related to that item. See both of the aforementioned definitions for more information about the stages of stat transformation.\r\nThis represents the transformation of a stat into a "Display" stat (the closest value that BNet can get to the in-game display value of the stat)',
  })

export type DestinyDefinitionsDestinyStatDisplayDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyStatDisplayDefinitionSchema
>

export const DestinyDefinitionsDestinyStatGroupDefinitionSchema = z
  .object({
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    maximumValue: z
      .int32()
      .meta({
        description:
          "The maximum possible value that any stat in this group can be transformed into.\r\nThis is used by stats that *don't* have scaledStats entries below, but that still need to be displayed as a progress bar, in which case this is used as the upper bound for said progress bar. (the lower bound is always 0)",
      })
      .exactOptional(),
    overrides: z
      .record(z.string(), DestinyDefinitionsDestinyStatOverrideDefinitionSchema)
      .meta({
        description:
          "The game has the ability to override, based on the stat group, what the localized text is that is displayed for Stats being shown on the item.\r\nMercifully, no Stat Groups use this feature currently. If they start using them, we'll all need to start using them (and those of you who are more prudent than I am can go ahead and start pre-checking for this.)",
      })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
    scaledStats: z
      .array(DestinyDefinitionsDestinyStatDisplayDefinitionSchema)
      .meta({
        description:
          'Any stat that requires scaling to be transformed from an "Investment" stat to a "Display" stat will have an entry in this list. For more information on what those types of stats mean and the transformation process, see DestinyStatDefinition.\r\nIn retrospect, I wouldn\'t mind if this was a dictionary keyed by the stat hash instead. But I\'m going to leave it be because [[After Apple Picking]].',
      })
      .exactOptional(),
    uiPosition: z
      .int32()
      .meta({
        description:
          "This apparently indicates the position of the stats in the UI? I've returned it in case anyone can use it, but it's not of any use to us on BNet. Something's being lost in translation with this value.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'When an inventory item (DestinyInventoryItemDefinition) has Stats (such as Attack Power), the item will refer to a Stat Group. This definition enumerates the properties used to transform the item\'s "Investment" stats into "Display" stats.\r\nSee DestinyStatDefinition\'s documentation for information about the transformation of Stats, and the meaning of an Investment vs. a Display stat.\r\nIf you don\'t want to do these calculations on your own, fear not: pulling live data from the BNet endpoints will return display stat values pre-computed and ready for you to use. I highly recommend this approach, saves a lot of time and also accounts for certain stat modifiers that can\'t easily be accounted for without live data (such as stat modifiers on Talent Grids and Socket Plugs)',
  })

export type DestinyDefinitionsDestinyStatGroupDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyStatGroupDefinitionSchema
>

export const DestinyDefinitionsDestinyItemStatBlockDefinitionSchema = z
  .object({
    disablePrimaryStatDisplay: z
      .boolean()
      .meta({
        description:
          'If true, the game won\'t show the "primary" stat on this item when you inspect it.\r\nNOTE: This is being manually mapped, because I happen to want it in a block that isn\'t going to directly create this derivative block.',
      })
      .exactOptional(),
    hasDisplayableStats: z
      .boolean()
      .meta({
        description:
          'A quick and lazy way to determine whether any stat other than the "primary" stat is actually visible on the item. Items often have stats that we return in case people find them useful, but they\'re not part of the "Stat Group" and thus we wouldn\'t display them in our UI. If this is False, then we\'re not going to display any of these stats other than the primary one.',
      })
      .exactOptional(),
    primaryBaseStatHash: z
      .uint32()
      .meta({
        description:
          'This stat is determined to be the "primary" stat, and can be looked up in the stats or any other stat collection related to the item.\r\nUse this hash to look up the stat\'s value using DestinyInventoryItemDefinition.stats.stats, and the renderable data for the primary stat in the related DestinyStatDefinition.',
      })
      .exactOptional(),
    statGroupHash: z
      .uint32()
      .meta({
        description:
          "If the item's stats are meant to be modified by a DestinyStatGroupDefinition, this will be the identifier for that definition.\r\nIf you are using live data or precomputed stats data on the DestinyInventoryItemDefinition.stats.stats property, you don't have to worry about statGroupHash and how it alters stats: the already altered stats are provided to you. But if you want to see how the sausage gets made, or perform computations yourself, this is valuable information.",
      })
      .exactOptional(),
    stats: z
      .record(z.string(), DestinyDefinitionsDestinyInventoryItemStatDefinitionSchema)
      .meta({
        description:
          "If you are looking for precomputed values for the stats on a weapon, this is where they are stored. Technically these are the \"Display\" stat values. Please see DestinyStatsDefinition for what Display Stat Values means, it's a very long story... but essentially these are the closest values BNet can get to the item stats that you see in-game.\r\nThese stats are keyed by the DestinyStatDefinition's hash identifier for the stat that's found on the item.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Information about the item's calculated stats, with as much data as we can find for the stats without having an actual instance of the item.\r\nNote that this means the entire concept of providing these stats is fundamentally insufficient: we cannot predict with 100% accuracy the conditions under which an item can spawn, so we use various heuristics to attempt to simulate the conditions as accurately as possible. Actual stats for items in-game can and will vary, but these should at least be useful base points for comparison and display.\r\nIt is also worth noting that some stats, like Magazine size, have further calculations performed on them by scripts in-game and on the game servers that BNet does not have access to. We cannot know how those stats are further transformed, and thus some stats will be inaccurate even on instances of items in BNet vs. how they appear in-game. This is a known limitation of our item statistics, without any planned fix.",
  })

export type DestinyDefinitionsDestinyItemStatBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemStatBlockDefinitionSchema
>

export const DestinyDefinitionsDestinyItemSummaryBlockDefinitionSchema = z
  .object({
    sortPriority: z
      .int32()
      .meta({
        description:
          "Apparently when rendering an item in a reward, this should be used as a sort priority. We're not doing it presently.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "This appears to be information used when rendering rewards. We don't currently use it on BNet.",
  })

export type DestinyDefinitionsDestinyItemSummaryBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemSummaryBlockDefinitionSchema
>

export const DestinyDefinitionsDestinyTalentNodeExclusiveSetDefinitionSchema = z
  .object({
    nodeIndexes: z
      .array(z.int32())
      .meta({
        description:
          "The list of node indexes for the exclusive set. Historically, these were indexes. I would have liked to replace this with nodeHashes for consistency, but it's way too late for that. (9:09 PM, he's right!)",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The list of indexes into the Talent Grid\'s "nodes" property for nodes in this exclusive set. (See DestinyTalentNodeDefinition.nodeIndex)',
  })

export type DestinyDefinitionsDestinyTalentNodeExclusiveSetDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyTalentNodeExclusiveSetDefinitionSchema
>

export const DestinyDefinitionsDestinyTalentExclusiveGroupSchema = z
  .object({
    groupHash: z
      .uint32()
      .meta({
        description:
          'The identifier for this exclusive group. Only guaranteed unique within the talent grid, not globally.',
      })
      .exactOptional(),
    loreHash: z
      .uint32()
      .meta({
        description:
          'If this group has an associated piece of lore to show next to it, this will be the identifier for that DestinyLoreDefinition.',
      })
      .exactOptional(),
    nodeHashes: z
      .array(z.uint32())
      .meta({
        description:
          'A quick reference of the talent nodes that are part of this group, by their Talent Node hashes. (See DestinyTalentNodeDefinition.nodeHash)',
      })
      .exactOptional(),
    opposingGroupHashes: z
      .array(z.uint32())
      .meta({
        description:
          'A quick reference of Groups whose nodes will be deactivated if any node in this group is activated.',
      })
      .exactOptional(),
    opposingNodeHashes: z
      .array(z.uint32())
      .meta({
        description:
          'A quick reference of Nodes that will be deactivated if any node in this group is activated, by their Talent Node hashes. (See DestinyTalentNodeDefinition.nodeHash)',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'As of Destiny 2, nodes can exist as part of "Exclusive Groups". These differ from exclusive sets in that, within the group, many nodes can be activated. But the act of activating any node in the group will cause "opposing" nodes (nodes in groups that are not allowed to be activated at the same time as this group) to deactivate.',
  })

export type DestinyDefinitionsDestinyTalentExclusiveGroupSchema = z.infer<
  typeof DestinyDefinitionsDestinyTalentExclusiveGroupSchema
>

export const DestinyDefinitionsDestinyTalentNodeCategorySchema = z
  .object({
    displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
      description:
        'Will contain at least the "name", which will be the title of the category. We will likely not have description and an icon yet, but I\'m going to keep my options open.',
    }).exactOptional(),
    identifier: z
      .string()
      .meta({
        description:
          "Mostly just for debug purposes, but if you find it useful you can have it. This is BNet's manually created identifier for this category.",
      })
      .exactOptional(),
    isLoreDriven: z
      .boolean()
      .meta({
        description:
          'If true, we found the localized content in a related DestinyLoreDefinition instead of local BNet localization files. This is mostly for ease of my own future investigations.',
      })
      .exactOptional(),
    nodeHashes: z
      .array(z.uint32())
      .meta({
        description:
          'The set of all hash identifiers for Talent Nodes (DestinyTalentNodeDefinition) in this Talent Grid that are part of this Category.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An artificial construct provided by Bungie.Net, where we attempt to group talent nodes by functionality.\r\nThis is a single set of references to Talent Nodes that share a common trait or purpose.',
  })

export type DestinyDefinitionsDestinyTalentNodeCategorySchema = z.infer<
  typeof DestinyDefinitionsDestinyTalentNodeCategorySchema
>

export const DestinyDefinitionsDestinyItemTooltipNotificationSchema = z.object({
  displayString: z.string().exactOptional(),
  displayStyle: z.string().exactOptional(),
})

export type DestinyDefinitionsDestinyItemTooltipNotificationSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemTooltipNotificationSchema
>

export const DestinyDefinitionsDestinyUnlockValueDefinitionSchema = z
  .object({
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Unlock Value is an internal integer value, stored on the server and used in a variety of ways, most frequently for the gating/requirement checks that the game performs across all of its main features. They can also be used as the storage data for mapped Progressions, Objectives, and other features that require storage of variable numeric values.',
  })

export type DestinyDefinitionsDestinyUnlockValueDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyUnlockValueDefinitionSchema
>

export const Schema66Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('3'),
    z.literal('4'),
    z.literal('5'),
    z.literal('6'),
  ])
  .meta({
    description:
      'A hint for how the presentation node should be displayed when shown in a list. How you use this is your UI is up to you.',
  })

export type Schema66Schema = z.infer<typeof Schema66Schema>

export const Schema64Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
  z.literal('5'),
])

export type Schema64Schema = z.infer<typeof Schema64Schema>

export const Schema65Schema = z
  .union([z.literal('0'), z.literal('1')])
  .meta({
    description:
      "There's a lot of places where we need to know scope on more than just a profile or character level. For everything else, there's this more generic sense of scope.",
  })

export type Schema65Schema = z.infer<typeof Schema65Schema>

export const DestinyDefinitionsPresentationDestinyPresentationNodeRequirementsBlockSchema = z
  .object({
    entitlementUnavailableMessage: z
      .string()
      .meta({
        description:
          "If this node is not accessible due to Entitlements (for instance, you don't own the required game expansion), this is the message to show.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Presentation nodes can be restricted by various requirements. This defines the rules of those requirements, and the message(s) to be shown if these requirements aren't met.",
  })

export type DestinyDefinitionsPresentationDestinyPresentationNodeRequirementsBlockSchema = z.infer<
  typeof DestinyDefinitionsPresentationDestinyPresentationNodeRequirementsBlockSchema
>

export const DestinyDefinitionsTraitsDestinyTraitDefinitionSchema = z.object({
  displayHint: z
    .string()
    .meta({
      description:
        "An identifier for how this trait can be displayed. For example: a 'keyword' hint to show an explanation for certain related terms.",
    })
    .exactOptional(),
  displayProperties:
    DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
  hash: z
    .uint32()
    .meta({
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    })
    .exactOptional(),
  index: z
    .int32()
    .meta({ description: 'The index of the entity as it was found in the investment tables.' })
    .exactOptional(),
  redacted: z
    .boolean()
    .meta({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    })
    .exactOptional(),
})

export type DestinyDefinitionsTraitsDestinyTraitDefinitionSchema = z.infer<
  typeof DestinyDefinitionsTraitsDestinyTraitDefinitionSchema
>

export const Schema69Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
  z.literal('5'),
  z.literal('6'),
  z.literal('7'),
  z.literal('8'),
  z.literal('9'),
])

export type Schema69Schema = z.infer<typeof Schema69Schema>

export const DestinyDefinitionsRecordsDestinyRecordCompletionBlockSchema = z.object({
  ScoreValue: z.int32().exactOptional(),
  partialCompletionObjectiveCountThreshold: z
    .int32()
    .meta({
      description:
        'The number of objectives that must be completed before the objective is considered "complete"',
    })
    .exactOptional(),
  shouldFireToast: z.boolean().exactOptional(),
  toastStyle: z.int32().exactOptional(),
})

export type DestinyDefinitionsRecordsDestinyRecordCompletionBlockSchema = z.infer<
  typeof DestinyDefinitionsRecordsDestinyRecordCompletionBlockSchema
>

export const DestinyDefinitionsRecordsDestinyRecordExpirationBlockSchema = z
  .object({
    description: z.string().exactOptional(),
    hasExpiration: z.boolean().exactOptional(),
    icon: z.string().exactOptional(),
  })
  .meta({
    description:
      'If this record has an expiration after which it cannot be earned, this is some information about that expiration.',
  })

export type DestinyDefinitionsRecordsDestinyRecordExpirationBlockSchema = z.infer<
  typeof DestinyDefinitionsRecordsDestinyRecordExpirationBlockSchema
>

export const Schema68Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
])

export type Schema68Schema = z.infer<typeof Schema68Schema>

export const DestinyDefinitionsRecordsSchemaRecordStateBlockSchema = z.object({
  featuredPriority: z.int32().exactOptional(),
  obscuredString: z.string().exactOptional(),
})

export type DestinyDefinitionsRecordsSchemaRecordStateBlockSchema = z.infer<
  typeof DestinyDefinitionsRecordsSchemaRecordStateBlockSchema
>

export const Schema67Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2')])
  .meta({
    description:
      'A hint for what screen should be shown when this presentation node is clicked into. How you use this is your UI is up to you.',
  })

export type Schema67Schema = z.infer<typeof Schema67Schema>

type DestinyDefinitionsPresentationDestinyPresentationNodeDefinitionType = {
  children?: z.infer<
    typeof DestinyDefinitionsPresentationDestinyPresentationNodeChildrenBlockSchema
  >
  completionRecordHash?: number
  disableChildSubscreenNavigation?: boolean
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  displayStyle?: number
  hash?: number
  index?: number
  maxCategoryRecordScore?: number
  nodeType?: number
  objectiveHash?: number
  originalIcon?: string
  parentNodeHashes?: number[]
  presentationNodeType?: number
  redacted?: boolean
  requirements?: z.infer<
    typeof DestinyDefinitionsPresentationDestinyPresentationNodeRequirementsBlockSchema
  >
  rootViewIcon?: string
  scope?: number
  screenStyle?: number
  traitHashes?: number[]
  traitIds?: string[]
}

export const DestinyDefinitionsPresentationDestinyPresentationNodeDefinitionSchema: z.ZodType<DestinyDefinitionsPresentationDestinyPresentationNodeDefinitionType> =
  z
    .object({
      children: z
        .lazy(() => DestinyDefinitionsPresentationDestinyPresentationNodeChildrenBlockSchema)
        .meta({ description: 'The child entities contained by this presentation node.' })
        .exactOptional(),
      completionRecordHash: z
        .uint32()
        .meta({
          description:
            'If this presentation node has an associated "Record" that you can accomplish for completing its children, this is the identifier of that Record.',
        })
        .exactOptional(),
      disableChildSubscreenNavigation: z
        .boolean()
        .meta({
          description:
            "If this presentation node has children, but the game doesn't let you inspect the details of those children, that is indicated here.",
        })
        .exactOptional(),
      displayProperties:
        DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
      displayStyle: z
        .int32()
        .meta({
          description:
            "A hint for how to display this presentation node when it's shown in a list.",
        })
        .exactOptional(),
      hash: z
        .uint32()
        .meta({
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        })
        .exactOptional(),
      index: z
        .int32()
        .meta({ description: 'The index of the entity as it was found in the investment tables.' })
        .exactOptional(),
      maxCategoryRecordScore: z.int32().exactOptional(),
      nodeType: z.int32().exactOptional(),
      objectiveHash: z
        .uint32()
        .meta({
          description:
            'If this presentation node shows a related objective (for instance, if it tracks the progress of its children), the objective being tracked is indicated here.',
        })
        .exactOptional(),
      originalIcon: z
        .string()
        .meta({
          description: 'The original icon for this presentation node, before we futzed with it.',
        })
        .exactOptional(),
      parentNodeHashes: z
        .array(z.uint32())
        .meta({
          description:
            'A quick reference to presentation nodes that have this node as a child. Presentation nodes can be parented under multiple parents.',
        })
        .exactOptional(),
      presentationNodeType: z.int32().exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        })
        .exactOptional(),
      requirements:
        DestinyDefinitionsPresentationDestinyPresentationNodeRequirementsBlockSchema.meta({
          description:
            'The requirements for being able to interact with this presentation node and its children.',
        }).exactOptional(),
      rootViewIcon: z
        .string()
        .meta({
          description:
            'Some presentation nodes are meant to be explicitly shown on the "root" or "entry" screens for the feature to which they are related. You should use this icon when showing them on such a view, if you have a similar "entry point" view in your UI. If you don\'t have a UI, then I guess it doesn\'t matter either way does it?',
        })
        .exactOptional(),
      scope: z
        .int32()
        .meta({
          description:
            "Indicates whether this presentation node's state is determined on a per-character or on an account-wide basis.",
        })
        .exactOptional(),
      screenStyle: z
        .int32()
        .meta({
          description:
            "A hint for how to display this presentation node when it's shown in its own detail screen.",
        })
        .exactOptional(),
      traitHashes: z.array(z.uint32()).exactOptional(),
      traitIds: z.array(z.string()).exactOptional(),
    })
    .meta({
      description:
        'A PresentationNode is an entity that represents a logical grouping of other entities visually/organizationally.\r\nFor now, Presentation Nodes may contain the following... but it may be used for more in the future:\r\n- Collectibles - Records (Or, as the public will call them, "Triumphs." Don\'t ask me why we\'re overloading the term "Triumph", it still hurts me to think about it) - Metrics (aka Stat Trackers) - Other Presentation Nodes, allowing a tree of Presentation Nodes to be created\r\nPart of me wants to break these into conceptual definitions per entity being collected, but the possibility of these different types being mixed in the same UI and the possibility that it could actually be more useful to return the "bare metal" presentation node concept has resulted in me deciding against that for the time being.\r\nWe\'ll see if I come to regret this as well.',
    })

export type DestinyDefinitionsPresentationDestinyPresentationNodeDefinitionSchema = z.infer<
  typeof DestinyDefinitionsPresentationDestinyPresentationNodeDefinitionSchema
>

type DestinyDefinitionsPresentationDestinyPresentationNodeChildrenBlockType = {
  collectibles?: z.infer<
    typeof DestinyDefinitionsPresentationDestinyPresentationNodeCollectibleChildEntrySchema
  >[]
  craftables?: z.infer<
    typeof DestinyDefinitionsPresentationDestinyPresentationNodeCraftableChildEntrySchema
  >[]
  metrics?: z.infer<
    typeof DestinyDefinitionsPresentationDestinyPresentationNodeMetricChildEntrySchema
  >[]
  presentationNodes?: z.infer<
    typeof DestinyDefinitionsPresentationDestinyPresentationNodeChildEntrySchema
  >[]
  records?: z.infer<
    typeof DestinyDefinitionsPresentationDestinyPresentationNodeRecordChildEntrySchema
  >[]
}

export const DestinyDefinitionsPresentationDestinyPresentationNodeChildrenBlockSchema: z.ZodType<DestinyDefinitionsPresentationDestinyPresentationNodeChildrenBlockType> =
  z
    .object({
      collectibles: z
        .array(
          z.lazy(
            () => DestinyDefinitionsPresentationDestinyPresentationNodeCollectibleChildEntrySchema,
          ),
        )
        .exactOptional(),
      craftables: z
        .array(
          z.lazy(
            () => DestinyDefinitionsPresentationDestinyPresentationNodeCraftableChildEntrySchema,
          ),
        )
        .exactOptional(),
      metrics: z
        .array(
          z.lazy(() => DestinyDefinitionsPresentationDestinyPresentationNodeMetricChildEntrySchema),
        )
        .exactOptional(),
      presentationNodes: z
        .array(z.lazy(() => DestinyDefinitionsPresentationDestinyPresentationNodeChildEntrySchema))
        .exactOptional(),
      records: z
        .array(
          z.lazy(() => DestinyDefinitionsPresentationDestinyPresentationNodeRecordChildEntrySchema),
        )
        .exactOptional(),
    })
    .meta({
      description:
        'As/if presentation nodes begin to host more entities as children, these lists will be added to. One list property exists per type of entity that can be treated as a child of this presentation node, and each holds the identifier of the entity and any associated information needed to display the UI for that entity (if anything)',
    })

export type DestinyDefinitionsPresentationDestinyPresentationNodeChildrenBlockSchema = z.infer<
  typeof DestinyDefinitionsPresentationDestinyPresentationNodeChildrenBlockSchema
>

type DestinyDefinitionsPresentationDestinyPresentationNodeCollectibleChildEntryType = {
  collectibleHash?: number
  nodeDisplayPriority?: number
}

export const DestinyDefinitionsPresentationDestinyPresentationNodeCollectibleChildEntrySchema: z.ZodType<DestinyDefinitionsPresentationDestinyPresentationNodeCollectibleChildEntryType> =
  z.object({
    collectibleHash: z.uint32().exactOptional(),
    nodeDisplayPriority: z
      .uint32()
      .meta({
        description: 'Use this value to sort the presentation node children in ascending order.',
      })
      .exactOptional(),
  })

export type DestinyDefinitionsPresentationDestinyPresentationNodeCollectibleChildEntrySchema =
  z.infer<typeof DestinyDefinitionsPresentationDestinyPresentationNodeCollectibleChildEntrySchema>

type DestinyDefinitionsCollectiblesDestinyCollectibleDefinitionType = {
  acquisitionInfo?: z.infer<
    typeof DestinyDefinitionsCollectiblesDestinyCollectibleAcquisitionBlockSchema
  >
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  hash?: number
  index?: number
  itemHash?: number
  parentNodeHashes?: number[]
  presentationInfo?: z.infer<
    typeof DestinyDefinitionsPresentationDestinyPresentationChildBlockSchema
  >
  presentationNodeType?: number
  redacted?: boolean
  scope?: number
  sourceHash?: number
  sourceString?: string
  stateInfo?: z.infer<typeof DestinyDefinitionsCollectiblesDestinyCollectibleStateBlockSchema>
  traitHashes?: number[]
  traitIds?: string[]
}

export const DestinyDefinitionsCollectiblesDestinyCollectibleDefinitionSchema: z.ZodType<DestinyDefinitionsCollectiblesDestinyCollectibleDefinitionType> =
  z
    .object({
      acquisitionInfo: z
        .lazy(() => DestinyDefinitionsCollectiblesDestinyCollectibleAcquisitionBlockSchema)
        .exactOptional(),
      displayProperties:
        DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
      hash: z
        .uint32()
        .meta({
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        })
        .exactOptional(),
      index: z
        .int32()
        .meta({ description: 'The index of the entity as it was found in the investment tables.' })
        .exactOptional(),
      itemHash: z.uint32().exactOptional(),
      parentNodeHashes: z
        .array(z.uint32())
        .meta({
          description:
            'A quick reference to presentation nodes that have this node as a child. Presentation nodes can be parented under multiple parents.',
        })
        .exactOptional(),
      presentationInfo: z
        .lazy(() => DestinyDefinitionsPresentationDestinyPresentationChildBlockSchema)
        .exactOptional(),
      presentationNodeType: z.int32().exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        })
        .exactOptional(),
      scope: z
        .int32()
        .meta({
          description:
            'Indicates whether the state of this Collectible is determined on a per-character or on an account-wide basis.',
        })
        .exactOptional(),
      sourceHash: z
        .uint32()
        .meta({
          description:
            "This is a hash identifier we are building on the BNet side in an attempt to let people group collectibles by similar sources.\r\nI can't promise that it's going to be 100% accurate, but if the designers were consistent in assigning the same source strings to items with the same sources, it *ought to* be. No promises though.\r\nThis hash also doesn't relate to an actual definition, just to note: we've got nothing useful other than the source string for this data.",
        })
        .exactOptional(),
      sourceString: z
        .string()
        .meta({ description: 'A human readable string for a hint about how to acquire the item.' })
        .exactOptional(),
      stateInfo: z
        .lazy(() => DestinyDefinitionsCollectiblesDestinyCollectibleStateBlockSchema)
        .exactOptional(),
      traitHashes: z.array(z.uint32()).exactOptional(),
      traitIds: z.array(z.string()).exactOptional(),
    })
    .meta({ description: 'Defines a' })

export type DestinyDefinitionsCollectiblesDestinyCollectibleDefinitionSchema = z.infer<
  typeof DestinyDefinitionsCollectiblesDestinyCollectibleDefinitionSchema
>

type DestinyDefinitionsCollectiblesDestinyCollectibleAcquisitionBlockType = {
  acquireMaterialRequirementHash?: number
  acquireTimestampUnlockValueHash?: number
}

export const DestinyDefinitionsCollectiblesDestinyCollectibleAcquisitionBlockSchema: z.ZodType<DestinyDefinitionsCollectiblesDestinyCollectibleAcquisitionBlockType> =
  z.object({
    acquireMaterialRequirementHash: z.uint32().exactOptional(),
    acquireTimestampUnlockValueHash: z.uint32().exactOptional(),
  })

export type DestinyDefinitionsCollectiblesDestinyCollectibleAcquisitionBlockSchema = z.infer<
  typeof DestinyDefinitionsCollectiblesDestinyCollectibleAcquisitionBlockSchema
>

type DestinyDefinitionsDestinyMaterialRequirementSetDefinitionType = {
  hash?: number
  index?: number
  materials?: z.infer<typeof DestinyDefinitionsDestinyMaterialRequirementSchema>[]
  redacted?: boolean
}

export const DestinyDefinitionsDestinyMaterialRequirementSetDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyMaterialRequirementSetDefinitionType> =
  z
    .object({
      hash: z
        .uint32()
        .meta({
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        })
        .exactOptional(),
      index: z
        .int32()
        .meta({ description: 'The index of the entity as it was found in the investment tables.' })
        .exactOptional(),
      materials: z
        .array(z.lazy(() => DestinyDefinitionsDestinyMaterialRequirementSchema))
        .meta({ description: 'The list of all materials that are required.' })
        .exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Represent a set of material requirements: Items that either need to be owned or need to be consumed in order to perform an action.\r\nA variety of other entities refer to these as gatekeepers and payments for actions that can be performed in game.',
    })

export type DestinyDefinitionsDestinyMaterialRequirementSetDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyMaterialRequirementSetDefinitionSchema
>

type DestinyDefinitionsDestinyMaterialRequirementType = {
  count?: number
  countIsConstant?: boolean
  deleteOnAction?: boolean
  itemHash?: number
  omitFromRequirements?: boolean
}

export const DestinyDefinitionsDestinyMaterialRequirementSchema: z.ZodType<DestinyDefinitionsDestinyMaterialRequirementType> =
  z
    .object({
      count: z
        .int32()
        .meta({ description: 'The amount of the material required.' })
        .exactOptional(),
      countIsConstant: z
        .boolean()
        .meta({
          description:
            'If true, the material requirement count value is constant. Since The Witch Queen expansion, some material requirement counts can be dynamic and will need to be returned with an API call.',
        })
        .exactOptional(),
      deleteOnAction: z
        .boolean()
        .meta({
          description:
            "If True, the material will be removed from the character's inventory when the action is performed.",
        })
        .exactOptional(),
      itemHash: z
        .uint32()
        .meta({
          description:
            "The hash identifier of the material required. Use it to look up the material's DestinyInventoryItemDefinition.",
        })
        .exactOptional(),
      omitFromRequirements: z
        .boolean()
        .meta({
          description:
            "If True, this requirement is \"silent\": don't bother showing it in a material requirements display. I mean, I'm not your mom: I'm not going to tell you you *can't* show it. But we won't show it in our UI.",
        })
        .exactOptional(),
    })
    .meta({
      description:
        "Many actions relating to items require you to expend materials: - Activating a talent node - Inserting a plug into a socket The items will refer to material requirements by a materialRequirementsHash in these cases, and this is the definition for those requirements in terms of the item required, how much of it is required and other interesting info. This is one of the rare/strange times where a single contract class is used both in definitions *and* in live data response contracts. I'm not sure yet whether I regret that.",
    })

export type DestinyDefinitionsDestinyMaterialRequirementSchema = z.infer<
  typeof DestinyDefinitionsDestinyMaterialRequirementSchema
>

type DestinyDefinitionsDestinyInventoryItemDefinitionType = {
  action?: z.infer<typeof DestinyDefinitionsDestinyItemActionBlockDefinitionSchema>
  allowActions?: boolean
  animations?: z.infer<typeof DestinyDefinitionsAnimationsDestinyAnimationReferenceSchema>[]
  backgroundColor?: z.infer<typeof DestinyMiscDestinyColorSchema>
  breakerType?: number
  breakerTypeHash?: number
  classType?: number
  collectibleHash?: number
  crafting?: z.infer<typeof DestinyDefinitionsDestinyItemCraftingBlockDefinitionSchema>
  damageTypeHashes?: number[]
  damageTypes?: number[]
  defaultDamageType?: number
  defaultDamageTypeHash?: number
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  displaySource?: string
  doesPostmasterPullHaveSideEffects?: boolean
  emblemObjectiveHash?: number
  equippable?: boolean
  equippingBlock?: z.infer<typeof DestinyDefinitionsDestinyEquippingBlockDefinitionSchema>
  flavorText?: string
  gearset?: z.infer<typeof DestinyDefinitionsDestinyItemGearsetBlockDefinitionSchema>
  hash?: number
  iconWatermark?: string
  iconWatermarkShelved?: string
  index?: number
  inventory?: z.infer<typeof DestinyDefinitionsDestinyItemInventoryBlockDefinitionSchema>
  investmentStats?: z.infer<typeof DestinyDefinitionsDestinyItemInvestmentStatDefinitionSchema>[]
  isWrapper?: boolean
  itemCategoryHashes?: number[]
  itemSubType?: number
  itemType?: number
  itemTypeAndTierDisplayName?: string
  itemTypeDisplayName?: string
  links?: z.infer<typeof LinksHyperlinkReferenceSchema>[]
  loreHash?: number
  metrics?: z.infer<typeof DestinyDefinitionsDestinyItemMetricBlockDefinitionSchema>
  nonTransferrable?: boolean
  objectives?: z.infer<typeof DestinyDefinitionsDestinyItemObjectiveBlockDefinitionSchema>
  perks?: z.infer<typeof DestinyDefinitionsDestinyItemPerkEntryDefinitionSchema>[]
  plug?: z.infer<typeof DestinyDefinitionsItemsDestinyItemPlugDefinitionSchema>
  preview?: z.infer<typeof DestinyDefinitionsDestinyItemPreviewBlockDefinitionSchema>
  quality?: z.infer<typeof DestinyDefinitionsDestinyItemQualityBlockDefinitionSchema>
  redacted?: boolean
  sack?: z.infer<typeof DestinyDefinitionsDestinyItemSackBlockDefinitionSchema>
  screenshot?: string
  seasonHash?: number
  secondaryIcon?: string
  secondaryOverlay?: string
  secondarySpecial?: string
  setData?: z.infer<typeof DestinyDefinitionsDestinyItemSetBlockDefinitionSchema>
  sockets?: z.infer<typeof DestinyDefinitionsDestinyItemSocketBlockDefinitionSchema>
  sourceData?: z.infer<typeof DestinyDefinitionsDestinyItemSourceBlockDefinitionSchema>
  specialItemType?: number
  stats?: z.infer<typeof DestinyDefinitionsDestinyItemStatBlockDefinitionSchema>
  summary?: z.infer<typeof DestinyDefinitionsDestinyItemSummaryBlockDefinitionSchema>
  summaryItemHash?: number
  talentGrid?: z.infer<typeof DestinyDefinitionsDestinyItemTalentGridBlockDefinitionSchema>
  tooltipNotifications?: z.infer<typeof DestinyDefinitionsDestinyItemTooltipNotificationSchema>[]
  tooltipStyle?: string
  traitHashes?: number[]
  traitIds?: string[]
  translationBlock?: z.infer<typeof DestinyDefinitionsDestinyItemTranslationBlockDefinitionSchema>
  uiItemDisplayStyle?: string
  value?: z.infer<typeof DestinyDefinitionsDestinyItemValueBlockDefinitionSchema>
}

export const DestinyDefinitionsDestinyInventoryItemDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyInventoryItemDefinitionType> =
  z
    .object({
      action: z
        .lazy(() => DestinyDefinitionsDestinyItemActionBlockDefinitionSchema)
        .meta({
          description:
            'If the item can be "used", this block will be non-null, and will have data related to the action performed when using the item. (Guess what? 99% of the time, this action is "dismantle". Shocker)',
        })
        .exactOptional(),
      allowActions: z
        .boolean()
        .meta({
          description:
            'BNet may forbid the execution of actions on this item via the API. If that is occurring, allowActions will be set to false.',
        })
        .exactOptional(),
      animations: z
        .array(DestinyDefinitionsAnimationsDestinyAnimationReferenceSchema)
        .meta({
          description:
            'If any animations were extracted from game content for this item, these will be the definitions of those animations.',
        })
        .exactOptional(),
      backgroundColor: DestinyMiscDestinyColorSchema.meta({
        description:
          'Sometimes, an item will have a background color. Most notably this occurs with Emblems, who use the Background Color for small character nameplates such as the "friends" view you see in-game. There are almost certainly other items that have background color as well, though I have not bothered to investigate what items have it nor what purposes they serve: use it as you will.',
      }).exactOptional(),
      breakerType: z
        .int32()
        .meta({
          description:
            'Some weapons and plugs can have a "Breaker Type": a special ability that works sort of like damage type vulnerabilities. This is (almost?) always set on items by plugs.',
        })
        .exactOptional(),
      breakerTypeHash: z
        .uint32()
        .meta({
          description:
            "Since we also have a breaker type definition, this is the hash for that breaker type for your convenience. Whether you use the enum or hash and look up the definition depends on what's cleanest for your code.",
        })
        .exactOptional(),
      classType: z
        .int32()
        .meta({
          description:
            "We run a similarly weak-sauce algorithm to try and determine whether an item is restricted to a specific class. If we find it to be restricted in such a way, we set this classType property to match the class' enumeration value so that users can easily identify class restricted items.\r\nIf you see a mis-classed item, please inform the developers in the Bungie API forum.",
        })
        .exactOptional(),
      collectibleHash: z
        .uint32()
        .meta({
          description:
            'If this item has a collectible related to it, this is the hash identifier of that collectible entry.',
        })
        .exactOptional(),
      crafting: z
        .lazy(() => DestinyDefinitionsDestinyItemCraftingBlockDefinitionSchema)
        .meta({
          description: 'Recipe items will have relevant crafting information available here.',
        })
        .exactOptional(),
      damageTypeHashes: z
        .array(z.uint32())
        .meta({
          description:
            'Theoretically, an item can have many possible damage types. In *practice*, this is not true, but just in case weapons start being made that have multiple (for instance, an item where a socket has reusable plugs for every possible damage type that you can choose from freely), this field will return all of the possible damage types that are available to the weapon by default.',
        })
        .exactOptional(),
      damageTypes: z
        .array(z.int32())
        .meta({
          description:
            'This is the list of all damage types that we know ahead of time the item can take on. Unfortunately, this does not preclude the possibility of something funky happening to give the item a damage type that cannot be predicted beforehand: for example, if some designer decides to create arbitrary non-reusable plugs that cause damage type to change.\r\nThis damage type prediction will only use the following to determine potential damage types:\r\n- Intrinsic perks\r\n- Talent Node perks\r\n- Known, reusable plugs for sockets',
        })
        .exactOptional(),
      defaultDamageType: z
        .int32()
        .meta({
          description:
            "If the item has a damage type that could be considered to be default, it will be populated here.\r\nFor various upsetting reasons, it's surprisingly cumbersome to figure this out. I hope you're happy.",
        })
        .exactOptional(),
      defaultDamageTypeHash: z
        .uint32()
        .meta({
          description:
            "Similar to defaultDamageType, but represented as the hash identifier for a DestinyDamageTypeDefinition.\r\nI will likely regret leaving in the enumeration versions of these properties, but for now they're very convenient.",
        })
        .exactOptional(),
      displayProperties:
        DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
      displaySource: z
        .string()
        .meta({
          description:
            "In theory, it is a localized string telling you about how you can find the item. I really wish this was more consistent. Many times, it has nothing. Sometimes, it's instead a more narrative-forward description of the item. Which is cool, and I wish all properties had that data, but it should really be its own property.",
        })
        .exactOptional(),
      doesPostmasterPullHaveSideEffects: z
        .boolean()
        .meta({
          description:
            'The boolean will indicate to us (and you!) whether something *could* happen when you transfer this item from the Postmaster that might be considered a "destructive" action.\r\nIt is not feasible currently to tell you (or ourelves!) in a consistent way whether this *will* actually cause a destructive action, so we are playing it safe: if it has the potential to do so, we will not allow it to be transferred from the Postmaster by default. You will need to check for this flag before transferring an item from the Postmaster, or else you\'ll end up receiving an error.',
        })
        .exactOptional(),
      emblemObjectiveHash: z
        .uint32()
        .meta({
          description:
            'If the item is an emblem that has a special Objective attached to it - for instance, if the emblem tracks PVP Kills, or what-have-you. This is a bit different from, for example, the Vanguard Kill Tracker mod, which pipes data into the "art channel". When I get some time, I would like to standardize these so you can get at the values they expose without having to care about what they\'re being used for and how they are wired up, but for now here\'s the raw data.',
        })
        .exactOptional(),
      equippable: z
        .boolean()
        .meta({
          description:
            'If true, then you will be allowed to equip the item if you pass its other requirements.\r\nThis being false means that you cannot equip the item under any circumstances.',
        })
        .exactOptional(),
      equippingBlock: z
        .lazy(() => DestinyDefinitionsDestinyEquippingBlockDefinitionSchema)
        .meta({
          description:
            'If this item can be equipped, this block will be non-null and will be populated with the conditions under which it can be equipped.',
        })
        .exactOptional(),
      flavorText: z.string().exactOptional(),
      gearset: z
        .lazy(() => DestinyDefinitionsDestinyItemGearsetBlockDefinitionSchema)
        .meta({
          description:
            'If this item has related items in a "Gear Set", this will be non-null and the relationships defined herein.',
        })
        .exactOptional(),
      hash: z
        .uint32()
        .meta({
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        })
        .exactOptional(),
      iconWatermark: z
        .string()
        .meta({
          description:
            "If available, this is the original 'active' release watermark overlay for the icon. If the item has different versions, this can be overridden by the 'display version watermark icon' from the 'quality' block. Alternatively, if there is no watermark for the version, and the item version has a power cap below the current season power cap, this can be overridden by the iconWatermarkShelved property.",
        })
        .exactOptional(),
      iconWatermarkShelved: z
        .string()
        .meta({
          description:
            "If available, this is the 'shelved' release watermark overlay for the icon. If the item version has a power cap below the current season power cap, it can be treated as 'shelved', and should be shown with this 'shelved' watermark overlay.",
        })
        .exactOptional(),
      index: z
        .int32()
        .meta({ description: 'The index of the entity as it was found in the investment tables.' })
        .exactOptional(),
      inventory: z
        .lazy(() => DestinyDefinitionsDestinyItemInventoryBlockDefinitionSchema)
        .meta({
          description:
            'If this item can exist in an inventory, this block will be non-null. In practice, every item that currently exists has one of these blocks. But note that it is not necessarily guaranteed.',
        })
        .exactOptional(),
      investmentStats: z
        .array(DestinyDefinitionsDestinyItemInvestmentStatDefinitionSchema)
        .meta({
          description:
            'If the item has stats, this block will be defined. It has the "raw" investment stats for the item. These investment stats don\'t take into account the ways that the items can spawn, nor do they take into account any Stat Group transformations. I have retained them for debugging purposes, but I do not know how useful people will find them.',
        })
        .exactOptional(),
      isWrapper: z
        .boolean()
        .meta({
          description:
            'If true, this is a dummy vendor-wrapped item template. Items purchased from Eververse will be "wrapped" by one of these items so that we can safely provide refund capabilities before the item is "unwrapped".',
        })
        .exactOptional(),
      itemCategoryHashes: z
        .array(z.uint32())
        .meta({
          description:
            'BNet attempts to make a more formal definition of item "Categories", as defined by DestinyItemCategoryDefinition. This is a list of all Categories that we were able to algorithmically determine that this item is a member of. (for instance, that it\'s a "Weapon", that it\'s an "Auto Rifle", etc...)\r\nThe algorithm for these is, unfortunately, volatile. If you believe you see a miscategorized item, please let us know on the Bungie API forums.',
        })
        .exactOptional(),
      itemSubType: z
        .int32()
        .meta({
          description:
            'A value indicating the "sub-type" of the item. For instance, where an item might have an itemType value "Weapon", this will be something more specific like "Auto Rifle".\r\nitemCategoryHashes are the preferred way of identifying types, we have retained this enum for its convenience.',
        })
        .exactOptional(),
      itemType: z
        .int32()
        .meta({
          description:
            'A value indicating the "base" the of the item. This enum is a useful but dramatic oversimplification of what it means for an item to have a "Type". Still, it\'s handy in many situations.\r\nitemCategoryHashes are the preferred way of identifying types, we have retained this enum for its convenience.',
        })
        .exactOptional(),
      itemTypeAndTierDisplayName: z
        .string()
        .meta({
          description:
            "It became a common enough pattern in our UI to show Item Type and Tier combined into a single localized string that I'm just going to go ahead and start pre-creating these for items.",
        })
        .exactOptional(),
      itemTypeDisplayName: z
        .string()
        .meta({
          description:
            "The localized title/name of the item's type. This can be whatever the designers want, and has no guarantee of consistency between items.",
        })
        .exactOptional(),
      links: z
        .array(LinksHyperlinkReferenceSchema)
        .meta({
          description:
            'If we added any help or informational URLs about this item, these will be those links.',
        })
        .exactOptional(),
      loreHash: z
        .uint32()
        .meta({
          description:
            'If the item has any related Lore (DestinyLoreDefinition), this will be the hash identifier you can use to look up the lore definition.',
        })
        .exactOptional(),
      metrics: z
        .lazy(() => DestinyDefinitionsDestinyItemMetricBlockDefinitionSchema)
        .meta({
          description:
            'If this item has available metrics to be shown, this block will be non-null have the appropriate hashes defined.',
        })
        .exactOptional(),
      nonTransferrable: z
        .boolean()
        .meta({
          description:
            "The intrinsic transferability of an item.\r\nI hate that this boolean is negative - but there's a reason.\r\nJust because an item is intrinsically transferrable doesn't mean that it can be transferred, and we don't want to imply that this is the only source of that transferability.",
        })
        .exactOptional(),
      objectives: z
        .lazy(() => DestinyDefinitionsDestinyItemObjectiveBlockDefinitionSchema)
        .meta({
          description:
            'If this item has Objectives (extra tasks that can be accomplished related to the item... most frequently when the item is a Quest Step and the Objectives need to be completed to move on to the next Quest Step), this block will be non-null and the objectives defined herein.',
        })
        .exactOptional(),
      perks: z
        .array(DestinyDefinitionsDestinyItemPerkEntryDefinitionSchema)
        .meta({
          description:
            'If the item has any *intrinsic* Perks (Perks that it will provide regardless of Sockets, Talent Grid, and other transitory state), they will be defined here.',
        })
        .exactOptional(),
      plug: z
        .lazy(() => DestinyDefinitionsItemsDestinyItemPlugDefinitionSchema)
        .meta({
          description:
            'If this item *is* a Plug, this will be non-null and the info defined herein. See DestinyItemPlugDefinition for more information.',
        })
        .exactOptional(),
      preview: z
        .lazy(() => DestinyDefinitionsDestinyItemPreviewBlockDefinitionSchema)
        .meta({
          description:
            'If this item can be Used or Acquired to gain other items (for instance, how Eververse Boxes can be consumed to get items from the box), this block will be non-null and will give summary information for the items that can be acquired.',
        })
        .exactOptional(),
      quality: z
        .lazy(() => DestinyDefinitionsDestinyItemQualityBlockDefinitionSchema)
        .meta({
          description:
            'If this item can have a level or stats, this block will be non-null and will be populated with default quality (item level, "quality", and infusion) data. See the block for more details, there\'s often less upfront information in D2 so you\'ll want to be aware of how you use quality and item level on the definition level now.',
        })
        .exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        })
        .exactOptional(),
      sack: DestinyDefinitionsDestinyItemSackBlockDefinitionSchema.meta({
        description:
          'If this item is a "reward sack" that can be opened to provide other items, this will be non-null and the properties of the sack contained herein.',
      }).exactOptional(),
      screenshot: z
        .string()
        .meta({
          description:
            'If we were able to acquire an in-game screenshot for the item, the path to that screenshot will be returned here. Note that not all items have screenshots: particularly not any non-equippable items.',
        })
        .exactOptional(),
      seasonHash: z
        .uint32()
        .meta({
          description:
            'If this item is related directly to a Season of Destiny, this is the hash identifier for that season.',
        })
        .exactOptional(),
      secondaryIcon: z
        .string()
        .meta({
          description:
            'A secondary icon associated with the item. Currently this is used in very context specific applications, such as Emblem Nameplates.',
        })
        .exactOptional(),
      secondaryOverlay: z
        .string()
        .meta({
          description:
            'Pulled from the secondary icon, this is the "secondary background" of the secondary icon. Confusing? Sure, that\'s why I call it "overlay" here: because as far as it\'s been used thus far, it has been for an optional overlay image. We\'ll see if that holds up, but at least for now it explains what this image is a bit better.',
        })
        .exactOptional(),
      secondarySpecial: z
        .string()
        .meta({
          description:
            'Pulled from the Secondary Icon, this is the "special" background for the item. For Emblems, this is the background image used on the Details view: but it need not be limited to that for other types of items.',
        })
        .exactOptional(),
      setData: z
        .lazy(() => DestinyDefinitionsDestinyItemSetBlockDefinitionSchema)
        .meta({
          description:
            "If this item is a quest, this block will be non-null. In practice, I wish I had called this the Quest block, but at the time it wasn't clear to me whether it would end up being used for purposes other than quests. It will contain data about the steps in the quest, and mechanics we can use for displaying and tracking the quest.",
        })
        .exactOptional(),
      sockets: z
        .lazy(() => DestinyDefinitionsDestinyItemSocketBlockDefinitionSchema)
        .meta({
          description:
            'If this item has any Sockets, this will be non-null and the individual sockets on the item will be defined herein.',
        })
        .exactOptional(),
      sourceData: z
        .lazy(() => DestinyDefinitionsDestinyItemSourceBlockDefinitionSchema)
        .meta({
          description:
            "If this item has a known source, this block will be non-null and populated with source information. Unfortunately, at this time we are not generating sources: that is some aggressively manual work which we didn't have time for, and I'm hoping to get back to at some point in the future.",
        })
        .exactOptional(),
      specialItemType: z
        .int32()
        .meta({
          description:
            "In Destiny 1, we identified some items as having particular categories that we'd like to know about for various internal logic purposes. These are defined in SpecialItemType, and while these days the itemCategoryHashes are the preferred way of identifying types, we have retained this enum for its convenience.",
        })
        .exactOptional(),
      stats: DestinyDefinitionsDestinyItemStatBlockDefinitionSchema.meta({
        description:
          'If this item can have stats (such as a weapon, armor, or vehicle), this block will be non-null and populated with the stats found on the item.',
      }).exactOptional(),
      summary: DestinyDefinitionsDestinyItemSummaryBlockDefinitionSchema.meta({
        description: 'Summary data about the item.',
      }).exactOptional(),
      summaryItemHash: z
        .uint32()
        .meta({
          description:
            'There are times when the game will show you a "summary/vague" version of an item - such as a description of its type represented as a DestinyInventoryItemDefinition - rather than display the item itself.\r\nThis happens sometimes when summarizing possible rewards in a tooltip. This is the item displayed instead, if it exists.',
        })
        .exactOptional(),
      talentGrid: z
        .lazy(() => DestinyDefinitionsDestinyItemTalentGridBlockDefinitionSchema)
        .meta({
          description:
            'If the item has a Talent Grid, this will be non-null and the properties of the grid defined herein. Note that, while many items still have talent grids, the only ones with meaningful Nodes still on them will be Subclass/"Build" items.',
        })
        .exactOptional(),
      tooltipNotifications: z
        .array(DestinyDefinitionsDestinyItemTooltipNotificationSchema)
        .meta({
          description:
            'Tooltips that only come up conditionally for the item. Check the live data DestinyItemComponent.tooltipNotificationIndexes property for which of these should be shown at runtime.',
        })
        .exactOptional(),
      tooltipStyle: z
        .string()
        .meta({
          description:
            "An identifier that the game UI uses to determine what type of tooltip to show for the item. These have no corresponding definitions that BNet can link to: so it'll be up to you to interpret and display your UI differently according to these styles (or ignore it).",
        })
        .exactOptional(),
      traitHashes: z
        .array(z.uint32())
        .meta({
          description:
            'These are the corresponding trait definition hashes for the entries in traitIds.',
        })
        .exactOptional(),
      traitIds: z
        .array(z.string())
        .meta({
          description:
            "Traits are metadata tags applied to this item. For example: armor slot, weapon type, foundry, faction, etc. These IDs come from the game and don't map to any content, but should still be useful.",
        })
        .exactOptional(),
      translationBlock: z
        .lazy(() => DestinyDefinitionsDestinyItemTranslationBlockDefinitionSchema)
        .meta({
          description:
            'If this item can be rendered, this block will be non-null and will be populated with rendering information.',
        })
        .exactOptional(),
      uiItemDisplayStyle: z
        .string()
        .meta({
          description:
            "A string identifier that the game's UI uses to determine how the item should be rendered in inventory screens and the like. This could really be anything - at the moment, we don't have the time to really breakdown and maintain all the possible strings this could be, partly because new ones could be added ad hoc. But if you want to use it to dictate your own UI, or look for items with a certain display style, go for it!",
        })
        .exactOptional(),
      value: z
        .lazy(() => DestinyDefinitionsDestinyItemValueBlockDefinitionSchema)
        .meta({
          description:
            'The conceptual "Value" of an item, if any was defined. See the DestinyItemValueBlockDefinition for more details.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'So much of what you see in Destiny is actually an Item used in a new and creative way. This is the definition for Items in Destiny, which started off as just entities that could exist in your Inventory but ended up being the backing data for so much more: quests, reward previews, slots, and subclasses.\r\nIn practice, you will want to associate this data with "live" item data from a Bungie.Net Platform call: these definitions describe the item in generic, non-instanced terms: but an actual instance of an item can vary widely from these generic definitions.',
    })

export type DestinyDefinitionsDestinyInventoryItemDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyInventoryItemDefinitionSchema
>

type DestinyDefinitionsDestinyItemActionBlockDefinitionType = {
  actionTypeLabel?: string
  consumeEntireStack?: boolean
  deleteOnAction?: boolean
  isPositive?: boolean
  overlayIcon?: string
  overlayScreenName?: string
  progressionRewards?: z.infer<typeof DestinyDefinitionsDestinyProgressionRewardDefinitionSchema>[]
  requiredCooldownHash?: number
  requiredCooldownSeconds?: number
  requiredItems?: z.infer<typeof DestinyDefinitionsDestinyItemActionRequiredItemDefinitionSchema>[]
  requiredLocation?: string
  useOnAcquire?: boolean
  verbDescription?: string
  verbName?: string
}

export const DestinyDefinitionsDestinyItemActionBlockDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemActionBlockDefinitionType> =
  z
    .object({
      actionTypeLabel: z
        .string()
        .meta({ description: 'The internal identifier for the action.' })
        .exactOptional(),
      consumeEntireStack: z
        .boolean()
        .meta({ description: 'If true, the entire stack is deleted when the action completes.' })
        .exactOptional(),
      deleteOnAction: z
        .boolean()
        .meta({ description: 'If true, the item is deleted when the action completes.' })
        .exactOptional(),
      isPositive: z
        .boolean()
        .meta({
          description:
            "The content has this property, however it's not entirely clear how it is used.",
        })
        .exactOptional(),
      overlayIcon: z
        .string()
        .meta({
          description: 'The icon associated with the overlay screen for the action, if any.',
        })
        .exactOptional(),
      overlayScreenName: z
        .string()
        .meta({
          description:
            "If the action has an overlay screen associated with it, this is the name of that screen. Unfortunately, we cannot return the screen's data itself.",
        })
        .exactOptional(),
      progressionRewards: z
        .array(DestinyDefinitionsDestinyProgressionRewardDefinitionSchema)
        .meta({
          description:
            'If performing this action earns you Progression, this is the list of progressions and values granted for those progressions by performing this action.',
        })
        .exactOptional(),
      requiredCooldownHash: z
        .uint32()
        .meta({
          description:
            'The identifier hash for the Cooldown associated with this action. We have not pulled this data yet for you to have more data to use for cooldowns.',
        })
        .exactOptional(),
      requiredCooldownSeconds: z
        .int32()
        .meta({
          description:
            'The number of seconds to delay before allowing this action to be performed again.',
        })
        .exactOptional(),
      requiredItems: z
        .array(z.lazy(() => DestinyDefinitionsDestinyItemActionRequiredItemDefinitionSchema))
        .meta({
          description:
            'If the action requires other items to exist or be destroyed, this is the list of those items and requirements.',
        })
        .exactOptional(),
      requiredLocation: z
        .string()
        .meta({
          description:
            'Theoretically, an item could have a localized string for a hint about the location in which the action should be performed. In practice, no items yet have this property.',
        })
        .exactOptional(),
      useOnAcquire: z
        .boolean()
        .meta({
          description:
            'If true, this action will be performed as soon as you earn this item. Some rewards work this way, providing you a single item to pick up from a reward-granting vendor in-game and then immediately consuming itself to provide you multiple items.',
        })
        .exactOptional(),
      verbDescription: z
        .string()
        .meta({ description: 'Localized text describing the action being performed.' })
        .exactOptional(),
      verbName: z
        .string()
        .meta({ description: 'Localized text for the verb of the action being performed.' })
        .exactOptional(),
    })
    .meta({
      description:
        'If an item can have an action performed on it (like "Dismantle"), it will be defined here if you care.',
    })

export type DestinyDefinitionsDestinyItemActionBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemActionBlockDefinitionSchema
>

type DestinyDefinitionsDestinyItemActionRequiredItemDefinitionType = {
  count?: number
  deleteOnAction?: boolean
  itemHash?: number
}

export const DestinyDefinitionsDestinyItemActionRequiredItemDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemActionRequiredItemDefinitionType> =
  z
    .object({
      count: z
        .int32()
        .meta({ description: 'The minimum quantity of the item you have to have.' })
        .exactOptional(),
      deleteOnAction: z
        .boolean()
        .meta({
          description:
            "If true, the item/quantity will be deleted from your inventory when the action is performed. Otherwise, you'll retain these required items after the action is complete.",
        })
        .exactOptional(),
      itemHash: z
        .uint32()
        .meta({
          description:
            'The hash identifier of the item you need to have. Use it to look up the DestinyInventoryItemDefinition for more info.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "The definition of an item and quantity required in a character's inventory in order to perform an action.",
    })

export type DestinyDefinitionsDestinyItemActionRequiredItemDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemActionRequiredItemDefinitionSchema
>

type DestinyDefinitionsDestinyItemCraftingBlockDefinitionType = {
  baseMaterialRequirements?: number
  bonusPlugs?: z.infer<typeof DestinyDefinitionsDestinyItemCraftingBlockBonusPlugDefinitionSchema>[]
  failedRequirementStrings?: string[]
  outputItemHash?: number
  requiredSocketTypeHashes?: number[]
}

export const DestinyDefinitionsDestinyItemCraftingBlockDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemCraftingBlockDefinitionType> =
  z
    .object({
      baseMaterialRequirements: z
        .uint32()
        .meta({
          description:
            'A reference to the base material requirements for crafting with this recipe.',
        })
        .exactOptional(),
      bonusPlugs: z
        .array(z.lazy(() => DestinyDefinitionsDestinyItemCraftingBlockBonusPlugDefinitionSchema))
        .meta({
          description:
            "A list of 'bonus' socket plugs that may be available if certain requirements are met.",
        })
        .exactOptional(),
      failedRequirementStrings: z.array(z.string()).exactOptional(),
      outputItemHash: z
        .uint32()
        .meta({
          description:
            "A reference to the item definition that is created when crafting with this 'recipe' item.",
        })
        .exactOptional(),
      requiredSocketTypeHashes: z
        .array(z.uint32())
        .meta({
          description:
            'A list of socket type hashes that describes which sockets are required for crafting with this recipe.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'If an item can have an action performed on it (like "Dismantle"), it will be defined here if you care.',
    })

export type DestinyDefinitionsDestinyItemCraftingBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemCraftingBlockDefinitionSchema
>

type DestinyDefinitionsDestinyItemCraftingBlockBonusPlugDefinitionType = {
  plugItemHash?: number
  socketTypeHash?: number
}

export const DestinyDefinitionsDestinyItemCraftingBlockBonusPlugDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemCraftingBlockBonusPlugDefinitionType> =
  z.object({ plugItemHash: z.uint32().exactOptional(), socketTypeHash: z.uint32().exactOptional() })

export type DestinyDefinitionsDestinyItemCraftingBlockBonusPlugDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemCraftingBlockBonusPlugDefinitionSchema
>

type DestinyDefinitionsSocketsDestinySocketTypeDefinitionType = {
  alwaysRandomizeSockets?: boolean
  avoidDuplicatesOnInitialization?: boolean
  currencyScalars?: z.infer<
    typeof DestinyDefinitionsSocketsDestinySocketTypeScalarMaterialRequirementEntrySchema
  >[]
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  hash?: number
  hideDuplicateReusablePlugs?: boolean
  index?: number
  insertAction?: z.infer<typeof DestinyDefinitionsSocketsDestinyInsertPlugActionDefinitionSchema>
  isPreviewEnabled?: boolean
  overridesUiAppearance?: boolean
  plugWhitelist?: z.infer<
    typeof DestinyDefinitionsSocketsDestinyPlugWhitelistEntryDefinitionSchema
  >[]
  redacted?: boolean
  socketCategoryHash?: number
  visibility?: number
}

export const DestinyDefinitionsSocketsDestinySocketTypeDefinitionSchema: z.ZodType<DestinyDefinitionsSocketsDestinySocketTypeDefinitionType> =
  z
    .object({
      alwaysRandomizeSockets: z.boolean().exactOptional(),
      avoidDuplicatesOnInitialization: z.boolean().exactOptional(),
      currencyScalars: z
        .array(
          z.lazy(
            () => DestinyDefinitionsSocketsDestinySocketTypeScalarMaterialRequirementEntrySchema,
          ),
        )
        .exactOptional(),
      displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
        description:
          'There are fields for this display data, but they appear to be unpopulated as of now. I am not sure where in the UI these would show if they even were populated, but I will continue to return this data in case it becomes useful.',
      }).exactOptional(),
      hash: z
        .uint32()
        .meta({
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        })
        .exactOptional(),
      hideDuplicateReusablePlugs: z.boolean().exactOptional(),
      index: z
        .int32()
        .meta({ description: 'The index of the entity as it was found in the investment tables.' })
        .exactOptional(),
      insertAction: DestinyDefinitionsSocketsDestinyInsertPlugActionDefinitionSchema.meta({
        description: 'Defines what happens when a plug is inserted into sockets of this type.',
      }).exactOptional(),
      isPreviewEnabled: z.boolean().exactOptional(),
      overridesUiAppearance: z
        .boolean()
        .meta({
          description:
            "This property indicates if the socket type determines whether Emblem icons and nameplates should be overridden by the inserted plug item's icon and nameplate.",
        })
        .exactOptional(),
      plugWhitelist: z
        .array(DestinyDefinitionsSocketsDestinyPlugWhitelistEntryDefinitionSchema)
        .meta({
          description:
            "A list of Plug \"Categories\" that are allowed to be plugged into sockets of this type.\r\nThese should be compared against a given plug item's DestinyInventoryItemDefinition.plug.plugCategoryHash, which indicates the plug item's category.\r\nIf the plug's category matches any whitelisted plug, or if the whitelist is empty, it is allowed to be inserted.",
        })
        .exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        })
        .exactOptional(),
      socketCategoryHash: z.uint32().exactOptional(),
      visibility: z
        .int32()
        .meta({
          description:
            "Sometimes a socket isn't visible. These are some of the conditions under which sockets of this type are not visible. Unfortunately, the truth of visibility is much, much more complex. Best to rely on the live data for whether the socket is visible and enabled.",
        })
        .exactOptional(),
    })
    .meta({
      description:
        'All Sockets have a "Type": a set of common properties that determine when the socket allows Plugs to be inserted, what Categories of Plugs can be inserted, and whether the socket is even visible at all given the current game/character/account state.\r\nSee DestinyInventoryItemDefinition for more information about Socketed items and Plugs.',
    })

export type DestinyDefinitionsSocketsDestinySocketTypeDefinitionSchema = z.infer<
  typeof DestinyDefinitionsSocketsDestinySocketTypeDefinitionSchema
>

type DestinyDefinitionsSocketsDestinySocketTypeScalarMaterialRequirementEntryType = {
  currencyItemHash?: number
  scalarValue?: number
}

export const DestinyDefinitionsSocketsDestinySocketTypeScalarMaterialRequirementEntrySchema: z.ZodType<DestinyDefinitionsSocketsDestinySocketTypeScalarMaterialRequirementEntryType> =
  z.object({ currencyItemHash: z.uint32().exactOptional(), scalarValue: z.int32().exactOptional() })

export type DestinyDefinitionsSocketsDestinySocketTypeScalarMaterialRequirementEntrySchema =
  z.infer<typeof DestinyDefinitionsSocketsDestinySocketTypeScalarMaterialRequirementEntrySchema>

type DestinyDefinitionsDestinyEquippingBlockDefinitionType = {
  ammoType?: number
  attributes?: number
  displayStrings?: string[]
  equipmentSlotTypeHash?: number
  gearsetItemHash?: number
  uniqueLabel?: string
  uniqueLabelHash?: number
}

export const DestinyDefinitionsDestinyEquippingBlockDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyEquippingBlockDefinitionType> =
  z
    .object({
      ammoType: z
        .int32()
        .meta({
          description:
            'Ammo type used by a weapon is no longer determined by the bucket in which it is contained. If the item has an ammo type - i.e. if it is a weapon - this will be the type of ammunition expected.',
        })
        .exactOptional(),
      attributes: z
        .int32()
        .meta({
          description:
            'These are custom attributes on the equippability of the item.\r\nFor now, this can only be "equip on acquire", which would mean that the item will be automatically equipped as soon as you pick it up.',
        })
        .exactOptional(),
      displayStrings: z
        .array(z.string())
        .meta({
          description:
            'These are strings that represent the possible Game/Account/Character state failure conditions that can occur when trying to equip the item. They match up one-to-one with requiredUnlockExpressions.',
        })
        .exactOptional(),
      equipmentSlotTypeHash: z
        .uint32()
        .meta({
          description:
            'An equipped item *must* be equipped in an Equipment Slot. This is the hash identifier of the DestinyEquipmentSlotDefinition into which it must be equipped.',
        })
        .exactOptional(),
      gearsetItemHash: z
        .uint32()
        .meta({
          description:
            'If the item is part of a gearset, this is a reference to that gearset item.',
        })
        .exactOptional(),
      uniqueLabel: z
        .string()
        .meta({
          description:
            "If defined, this is the label used to check if the item has other items of matching types already equipped. \r\nFor instance, when you aren't allowed to equip more than one Exotic Weapon, that's because all exotic weapons have identical uniqueLabels and the game checks the to-be-equipped item's uniqueLabel vs. all other already equipped items (other than the item in the slot that's about to be occupied).",
        })
        .exactOptional(),
      uniqueLabelHash: z
        .uint32()
        .meta({
          description: 'The hash of that unique label. Does not point to a specific definition.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Items that can be equipped define this block. It contains information we need to understand how and when the item can be equipped.',
    })

export type DestinyDefinitionsDestinyEquippingBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyEquippingBlockDefinitionSchema
>

type DestinyDefinitionsDestinyItemGearsetBlockDefinitionType = {
  itemList?: number[]
  trackingValueMax?: number
}

export const DestinyDefinitionsDestinyItemGearsetBlockDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemGearsetBlockDefinitionType> =
  z
    .object({
      itemList: z
        .array(z.uint32())
        .meta({
          description:
            'The list of hashes for items in the gearset. Use them to look up DestinyInventoryItemDefinition entries for the items in the set.',
        })
        .exactOptional(),
      trackingValueMax: z
        .int32()
        .meta({ description: 'The maximum possible number of items that can be collected.' })
        .exactOptional(),
    })
    .meta({
      description:
        'If an item has a related gearset, this is the list of items in that set, and an unlock expression that evaluates to a number representing the progress toward gearset completion (a very rare use for unlock expressions!)',
    })

export type DestinyDefinitionsDestinyItemGearsetBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemGearsetBlockDefinitionSchema
>

type DestinyDefinitionsDestinyItemInventoryBlockDefinitionType = {
  bucketTypeHash?: number
  expirationTooltip?: string
  expiredInActivityMessage?: string
  expiredInOrbitMessage?: string
  isInstanceItem?: boolean
  maxStackSize?: number
  recipeItemHash?: number
  recoveryBucketTypeHash?: number
  stackUniqueLabel?: string
  suppressExpirationWhenObjectivesComplete?: boolean
  tierType?: number
  tierTypeHash?: number
  tierTypeName?: string
}

export const DestinyDefinitionsDestinyItemInventoryBlockDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemInventoryBlockDefinitionType> =
  z
    .object({
      bucketTypeHash: z
        .uint32()
        .meta({
          description:
            'The hash identifier for the DestinyInventoryBucketDefinition to which this item belongs. I should have named this "bucketHash", but too many things refer to it now. Sigh.',
        })
        .exactOptional(),
      expirationTooltip: z
        .string()
        .meta({ description: 'The tooltip message to show, if any, when the item expires.' })
        .exactOptional(),
      expiredInActivityMessage: z
        .string()
        .meta({
          description:
            'If the item expires while playing in an activity, we show a different message.',
        })
        .exactOptional(),
      expiredInOrbitMessage: z
        .string()
        .meta({
          description:
            'If the item expires in orbit, we show a... more different message. ("Consummate V\'s, consummate!")',
        })
        .exactOptional(),
      isInstanceItem: z
        .boolean()
        .meta({
          description:
            'If TRUE, this item is instanced. Otherwise, it is a generic item that merely has a quantity in a stack (like Glimmer).',
        })
        .exactOptional(),
      maxStackSize: z
        .int32()
        .meta({ description: 'The maximum quantity of this item that can exist in a stack.' })
        .exactOptional(),
      recipeItemHash: z
        .uint32()
        .meta({
          description:
            "A reference to the associated crafting 'recipe' item definition, if this item can be crafted.",
        })
        .exactOptional(),
      recoveryBucketTypeHash: z
        .uint32()
        .meta({
          description:
            'If the item is picked up by the lost loot queue, this is the hash identifier for the DestinyInventoryBucketDefinition into which it will be placed. Again, I should have named this recoveryBucketHash instead.',
        })
        .exactOptional(),
      stackUniqueLabel: z
        .string()
        .meta({
          description:
            "If this string is populated, you can't have more than one stack with this label in a given inventory. Note that this is different from the equipping block's unique label, which is used for equipping uniqueness.",
        })
        .exactOptional(),
      suppressExpirationWhenObjectivesComplete: z.boolean().exactOptional(),
      tierType: z
        .int32()
        .meta({
          description:
            'The enumeration matching the tier type of the item to known values, again for convenience sake.',
        })
        .exactOptional(),
      tierTypeHash: z
        .uint32()
        .meta({
          description:
            "The hash identifier for the Tier Type of the item, use to look up its DestinyItemTierTypeDefinition if you need to show localized data for the item's tier.",
        })
        .exactOptional(),
      tierTypeName: z
        .string()
        .meta({
          description:
            "The localized name of the tier type, which is a useful shortcut so you don't have to look up the definition every time. However, it's mostly a holdover from days before we had a DestinyItemTierTypeDefinition to refer to.",
        })
        .exactOptional(),
    })
    .meta({
      description:
        "If the item can exist in an inventory - the overwhelming majority of them can and do - then this is the basic properties regarding the item's relationship with the inventory.",
    })

export type DestinyDefinitionsDestinyItemInventoryBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemInventoryBlockDefinitionSchema
>

type DestinyDefinitionsDestinyItemMetricBlockDefinitionType = {
  availableMetricCategoryNodeHashes?: number[]
}

export const DestinyDefinitionsDestinyItemMetricBlockDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemMetricBlockDefinitionType> =
  z
    .object({
      availableMetricCategoryNodeHashes: z
        .array(z.uint32())
        .meta({
          description:
            "Hash identifiers for any DestinyPresentationNodeDefinition entry that can be used to list available metrics. Any metric listed directly below these nodes, or in any of these nodes' children will be made available for selection.",
        })
        .exactOptional(),
    })
    .meta({ description: 'The metrics available for display and selection on an item.' })

export type DestinyDefinitionsDestinyItemMetricBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemMetricBlockDefinitionSchema
>

type DestinyDefinitionsDestinyItemObjectiveBlockDefinitionType = {
  displayActivityHashes?: number[]
  displayAsStatTracker?: boolean
  narrative?: string
  objectiveHashes?: number[]
  objectiveVerbName?: string
  perObjectiveDisplayProperties?: z.infer<
    typeof DestinyDefinitionsDestinyObjectiveDisplayPropertiesSchema
  >[]
  questTypeHash?: number
  questTypeIdentifier?: string
  questlineItemHash?: number
  requireFullObjectiveCompletion?: boolean
}

export const DestinyDefinitionsDestinyItemObjectiveBlockDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemObjectiveBlockDefinitionType> =
  z
    .object({
      displayActivityHashes: z
        .array(z.uint32())
        .meta({
          description:
            'For every entry in objectiveHashes, there is a corresponding entry in this array at the same index. If the objective is meant to be associated with a specific DestinyActivityDefinition, there will be a valid hash at that index. Otherwise, it will be invalid (0).\r\nRendered somewhat obsolete by perObjectiveDisplayProperties, which currently has much the same information but may end up with more info in the future.',
        })
        .exactOptional(),
      displayAsStatTracker: z.boolean().exactOptional(),
      narrative: z
        .string()
        .meta({
          description:
            'The localized string for narrative text related to this quest step, if any.',
        })
        .exactOptional(),
      objectiveHashes: z
        .array(z.uint32())
        .meta({
          description:
            'The hashes to Objectives (DestinyObjectiveDefinition) that are part of this Quest Step, in the order that they should be rendered.',
        })
        .exactOptional(),
      objectiveVerbName: z
        .string()
        .meta({
          description:
            'The localized string describing an action to be performed associated with the objectives, if any.',
        })
        .exactOptional(),
      perObjectiveDisplayProperties: z
        .array(z.lazy(() => DestinyDefinitionsDestinyObjectiveDisplayPropertiesSchema))
        .meta({
          description:
            'One entry per Objective on the item, it will have related display information.',
        })
        .exactOptional(),
      questTypeHash: z
        .uint32()
        .meta({
          description:
            'A hashed value for the questTypeIdentifier, because apparently I like to be redundant.',
        })
        .exactOptional(),
      questTypeIdentifier: z
        .string()
        .meta({
          description:
            'The identifier for the type of quest being performed, if any. Not associated with any fixed definition, yet.',
        })
        .exactOptional(),
      questlineItemHash: z
        .uint32()
        .meta({
          description:
            'The hash for the DestinyInventoryItemDefinition representing the Quest to which this Quest Step belongs.',
        })
        .exactOptional(),
      requireFullObjectiveCompletion: z
        .boolean()
        .meta({
          description:
            'If True, all objectives must be completed for the step to be completed. If False, any one objective can be completed for the step to be completed.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'An item can have objectives on it. In practice, these are the exclusive purview of "Quest Step" items: DestinyInventoryItemDefinitions that represent a specific step in a Quest.\r\nQuest steps have 1:M objectives that we end up processing and returning in live data as DestinyQuestStatus data, and other useful information.',
    })

export type DestinyDefinitionsDestinyItemObjectiveBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemObjectiveBlockDefinitionSchema
>

type DestinyDefinitionsDestinyActivityDefinitionType = {
  activityGraphList?: z.infer<
    typeof DestinyDefinitionsDestinyActivityGraphListEntryDefinitionSchema
  >[]
  activityLightLevel?: number
  activityLocationMappings?: z.infer<
    typeof DestinyConstantsDestinyEnvironmentLocationMappingSchema
  >[]
  activityModeHashes?: number[]
  activityModeTypes?: number[]
  activityTypeHash?: number
  challenges?: z.infer<typeof DestinyDefinitionsDestinyActivityChallengeDefinitionSchema>[]
  destinationHash?: number
  directActivityModeHash?: number
  directActivityModeType?:
    | '0'
    | '2'
    | '3'
    | '4'
    | '5'
    | '6'
    | '7'
    | '9'
    | '10'
    | '11'
    | '12'
    | '13'
    | '15'
    | '16'
    | '17'
    | '18'
    | '19'
    | '20'
    | '21'
    | '22'
    | '24'
    | '25'
    | '26'
    | '27'
    | '28'
    | '29'
    | '30'
    | '31'
    | '32'
    | '37'
    | '38'
    | '39'
    | '40'
    | '41'
    | '42'
    | '43'
    | '44'
    | '45'
    | '46'
    | '47'
    | '48'
    | '49'
    | '50'
    | '51'
    | '52'
    | '53'
    | '54'
    | '55'
    | '56'
    | '57'
    | '58'
    | '59'
    | '60'
    | '61'
    | '62'
    | '63'
    | '64'
    | '65'
    | '66'
    | '67'
    | '68'
    | '69'
    | '70'
    | '71'
    | '72'
    | '73'
    | '74'
    | '75'
    | '76'
    | '77'
    | '78'
    | '79'
    | '80'
    | '81'
    | '82'
    | '83'
    | '84'
    | '85'
    | '86'
    | '87'
    | '88'
    | '89'
    | '90'
    | '91'
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  guidedGame?: z.infer<typeof DestinyDefinitionsDestinyActivityGuidedBlockDefinitionSchema>
  hash?: number
  index?: number
  insertionPoints?: z.infer<
    typeof DestinyDefinitionsDestinyActivityInsertionPointDefinitionSchema
  >[]
  isPlaylist?: boolean
  isPvP?: boolean
  loadouts?: z.infer<typeof DestinyDefinitionsDestinyActivityLoadoutRequirementSetSchema>[]
  matchmaking?: z.infer<typeof DestinyDefinitionsDestinyActivityMatchmakingBlockDefinitionSchema>
  modifiers?: z.infer<typeof DestinyDefinitionsDestinyActivityModifierReferenceDefinitionSchema>[]
  optionalUnlockStrings?: z.infer<
    typeof DestinyDefinitionsDestinyActivityUnlockStringDefinitionSchema
  >[]
  originalDisplayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  pgcrImage?: string
  placeHash?: number
  playlistItems?: z.infer<typeof DestinyDefinitionsDestinyActivityPlaylistItemDefinitionSchema>[]
  redacted?: boolean
  releaseIcon?: string
  releaseTime?: number
  rewards?: z.infer<typeof DestinyDefinitionsDestinyActivityRewardDefinitionSchema>[]
  selectionScreenDisplayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  tier?: number
}

export const DestinyDefinitionsDestinyActivityDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyActivityDefinitionType> =
  z
    .object({
      activityGraphList: z
        .array(z.lazy(() => DestinyDefinitionsDestinyActivityGraphListEntryDefinitionSchema))
        .meta({
          description:
            'Unfortunately, in practice this is almost never populated. In theory, this is supposed to tell which Activity Graph to show if you bring up the director while in this activity.',
        })
        .exactOptional(),
      activityLightLevel: z
        .int32()
        .meta({ description: 'The recommended light level for this activity.' })
        .exactOptional(),
      activityLocationMappings: z
        .array(z.lazy(() => DestinyConstantsDestinyEnvironmentLocationMappingSchema))
        .meta({
          description:
            'A list of location mappings that are affected by this activity. Pulled out of DestinyLocationDefinitions for our/your lookup convenience.',
        })
        .exactOptional(),
      activityModeHashes: z
        .array(z.uint32())
        .meta({
          description:
            'The hash identifiers for Activity Modes relevant to this activity.  Note that if this is a playlist, the specific playlist entry chosen will determine the actual activity modes that end up being relevant.',
        })
        .exactOptional(),
      activityModeTypes: z
        .array(
          z
            .int32()
            .meta({
              description:
                "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
            }),
        )
        .meta({
          description:
            "The activity modes - if any - in enum form. Because we can't seem to escape the enums.",
        })
        .exactOptional(),
      activityTypeHash: z
        .uint32()
        .meta({
          description:
            "The hash identifier for the Activity Type of this Activity. You may use it to look up the DestinyActivityTypeDefinition for human readable info, but be forewarned: Playlists and many PVP Map Activities will map to generic Activity Types. You'll have to use your knowledge of the Activity Mode being played to get more specific information about what the user is playing.",
        })
        .exactOptional(),
      challenges: z
        .array(z.lazy(() => DestinyDefinitionsDestinyActivityChallengeDefinitionSchema))
        .meta({
          description:
            'An activity can have many Challenges, of which any subset of them may be active for play at any given period of time. This gives the information about the challenges and data that we use to understand when they\'re active and what rewards they provide. Sadly, at the moment there\'s no central definition for challenges: much like "Skulls" were in Destiny 1, these are defined on individual activities and there can be many duplicates/near duplicates across the Destiny 2 ecosystem. I have it in mind to centralize these in a future revision of the API, but we are out of time.',
        })
        .exactOptional(),
      destinationHash: z
        .uint32()
        .meta({
          description:
            'The hash identifier for the Destination on which this Activity is played. Use it to look up the DestinyDestinationDefinition for human readable info about the destination. A Destination can be thought of as a more specific location than a "Place". For instance, if the "Place" is Earth, the "Destination" would be a specific city or region on Earth.',
        })
        .exactOptional(),
      directActivityModeHash: z
        .uint32()
        .meta({
          description:
            'If this activity had an activity mode directly defined on it, this will be the hash of that mode.',
        })
        .exactOptional(),
      directActivityModeType: z
        .union([
          z.literal('0'),
          z.literal('2'),
          z.literal('3'),
          z.literal('4'),
          z.literal('5'),
          z.literal('6'),
          z.literal('7'),
          z.literal('9'),
          z.literal('10'),
          z.literal('11'),
          z.literal('12'),
          z.literal('13'),
          z.literal('15'),
          z.literal('16'),
          z.literal('17'),
          z.literal('18'),
          z.literal('19'),
          z.literal('20'),
          z.literal('21'),
          z.literal('22'),
          z.literal('24'),
          z.literal('25'),
          z.literal('26'),
          z.literal('27'),
          z.literal('28'),
          z.literal('29'),
          z.literal('30'),
          z.literal('31'),
          z.literal('32'),
          z.literal('37'),
          z.literal('38'),
          z.literal('39'),
          z.literal('40'),
          z.literal('41'),
          z.literal('42'),
          z.literal('43'),
          z.literal('44'),
          z.literal('45'),
          z.literal('46'),
          z.literal('47'),
          z.literal('48'),
          z.literal('49'),
          z.literal('50'),
          z.literal('51'),
          z.literal('52'),
          z.literal('53'),
          z.literal('54'),
          z.literal('55'),
          z.literal('56'),
          z.literal('57'),
          z.literal('58'),
          z.literal('59'),
          z.literal('60'),
          z.literal('61'),
          z.literal('62'),
          z.literal('63'),
          z.literal('64'),
          z.literal('65'),
          z.literal('66'),
          z.literal('67'),
          z.literal('68'),
          z.literal('69'),
          z.literal('70'),
          z.literal('71'),
          z.literal('72'),
          z.literal('73'),
          z.literal('74'),
          z.literal('75'),
          z.literal('76'),
          z.literal('77'),
          z.literal('78'),
          z.literal('79'),
          z.literal('80'),
          z.literal('81'),
          z.literal('82'),
          z.literal('83'),
          z.literal('84'),
          z.literal('85'),
          z.literal('86'),
          z.literal('87'),
          z.literal('88'),
          z.literal('89'),
          z.literal('90'),
          z.literal('91'),
        ])
        .meta({
          description:
            'If the activity had an activity mode directly defined on it, this will be the enum value of that mode.',
        })
        .exactOptional(),
      displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
        description:
          'The title, subtitle, and icon for the activity. We do a little post-processing on this to try and account for Activities where the designers have left this data too minimal to determine what activity is actually being played.',
      }).exactOptional(),
      guidedGame: DestinyDefinitionsDestinyActivityGuidedBlockDefinitionSchema.meta({
        description:
          "This block of data, if it exists, provides information about the guided game experience and restrictions for this activity. If it doesn't exist, the game is not able to be played as a guided game.",
      }).exactOptional(),
      hash: z
        .uint32()
        .meta({
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        })
        .exactOptional(),
      index: z
        .int32()
        .meta({ description: 'The index of the entity as it was found in the investment tables.' })
        .exactOptional(),
      insertionPoints: z
        .array(DestinyDefinitionsDestinyActivityInsertionPointDefinitionSchema)
        .meta({
          description:
            'The list of phases or points of entry into an activity, along with information we can use to determine their gating and availability.',
        })
        .exactOptional(),
      isPlaylist: z
        .boolean()
        .meta({
          description:
            'If True, this Activity is actually a Playlist that refers to multiple possible specific Activities and Activity Modes. For instance, a Crucible Playlist may have references to multiple Activities (Maps) with multiple Activity Modes (specific PvP gameplay modes). If this is true, refer to the playlistItems property for the specific entries in the playlist.',
        })
        .exactOptional(),
      isPvP: z
        .boolean()
        .meta({ description: 'If true, this activity is a PVP activity or playlist.' })
        .exactOptional(),
      loadouts: z
        .array(z.lazy(() => DestinyDefinitionsDestinyActivityLoadoutRequirementSetSchema))
        .meta({
          description:
            'The set of all possible loadout requirements that could be active for this activity. Only one will be active at any given time, and you can discover which one through activity-associated data such as Milestones that have activity info on them.',
        })
        .exactOptional(),
      matchmaking: DestinyDefinitionsDestinyActivityMatchmakingBlockDefinitionSchema.meta({
        description:
          "This block of data provides information about the Activity's matchmaking attributes: how many people can join and such.",
      }).exactOptional(),
      modifiers: z
        .array(DestinyDefinitionsDestinyActivityModifierReferenceDefinitionSchema)
        .meta({
          description:
            'Activities can have Modifiers, as defined in DestinyActivityModifierDefinition. These are references to the modifiers that *can* be applied to that activity, along with data that we use to determine if that modifier is actually active at any given point in time.',
        })
        .exactOptional(),
      optionalUnlockStrings: z
        .array(DestinyDefinitionsDestinyActivityUnlockStringDefinitionSchema)
        .meta({
          description:
            'If there are status strings related to the activity and based on internal state of the game, account, or character, then this will be the definition of those strings and the states needed in order for the strings to be shown.',
        })
        .exactOptional(),
      originalDisplayProperties:
        DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
          description:
            'The unadulterated form of the display properties, as they ought to be shown in the Director (if the activity appears in the director).',
        }).exactOptional(),
      pgcrImage: z
        .string()
        .meta({
          description:
            'When Activities are completed, we generate a "Post-Game Carnage Report", or PGCR, with details about what happened in that activity (how many kills someone got, which team won, etc...) We use this image as the background when displaying PGCR information, and often use it when we refer to the Activity in general.',
        })
        .exactOptional(),
      placeHash: z
        .uint32()
        .meta({
          description:
            'The hash identifier for the "Place" on which this Activity is played. Use it to look up the DestinyPlaceDefinition for human readable info about the Place. A Place is the largest-scoped concept for location information. For instance, if the "Place" is Earth, the "Destination" would be a specific city or region on Earth.',
        })
        .exactOptional(),
      playlistItems: z
        .array(z.lazy(() => DestinyDefinitionsDestinyActivityPlaylistItemDefinitionSchema))
        .meta({
          description:
            'Represents all of the possible activities that could be played in the Playlist, along with information that we can use to determine if they are active at the present time.',
        })
        .exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        })
        .exactOptional(),
      releaseIcon: z
        .string()
        .meta({
          description:
            "If the activity has an icon associated with a specific release (such as a DLC), this is the path to that release's icon.",
        })
        .exactOptional(),
      releaseTime: z
        .int32()
        .meta({
          description:
            'If the activity will not be visible until a specific and known time, this will be the seconds since the Epoch when it will become visible.',
        })
        .exactOptional(),
      rewards: z
        .array(z.lazy(() => DestinyDefinitionsDestinyActivityRewardDefinitionSchema))
        .meta({
          description:
            "The expected possible rewards for the activity. These rewards may or may not be accessible for an individual player based on their character state, the account state, and even the game's state overall. But it is a useful reference for possible rewards you can earn in the activity. These match up to rewards displayed when you hover over the Activity in the in-game Director, and often refer to Placeholder or \"Dummy\" items: items that tell you what you can earn in vague terms rather than what you'll specifically be earning (partly because the game doesn't even know what you'll earn specifically until you roll for it at the end)",
        })
        .exactOptional(),
      selectionScreenDisplayProperties:
        DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
          description:
            "The title, subtitle, and icon for the activity as determined by Selection Screen data, if there is any for this activity. There won't be data in this field if the activity is never shown in a selection/options screen.",
        }).exactOptional(),
      tier: z.int32().meta({ description: 'The difficulty tier of the activity.' }).exactOptional(),
    })
    .meta({
      description:
        "The static data about Activities in Destiny 2.\r\nNote that an Activity must be combined with an ActivityMode to know - from a Gameplay perspective - what the user is \"Playing\".\r\nIn most PvE activities, this is fairly straightforward. A Story Activity can only be played in the Story Activity Mode.\r\nHowever, in PvP activities, the Activity alone only tells you the map being played, or the Playlist that the user chose to enter. You'll need to know the Activity Mode they're playing to know that they're playing Mode X on Map Y.\r\nActivity Definitions tell a great deal of information about what *could* be relevant to a user: what rewards they can earn, what challenges could be performed, what modifiers could be applied. To figure out which of these properties is actually live, you'll need to combine the definition with \"Live\" data from one of the Destiny endpoints.\r\nActivities also have Activity Types, but unfortunately in Destiny 2 these are even less reliable of a source of information than they were in Destiny 1. I will be looking into ways to provide more reliable sources for type information as time goes on, but for now we're going to have to deal with the limitations. See DestinyActivityTypeDefinition for more information.",
    })

export type DestinyDefinitionsDestinyActivityDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyActivityDefinitionSchema
>

type DestinyDefinitionsDestinyActivityGraphListEntryDefinitionType = { activityGraphHash?: number }

export const DestinyDefinitionsDestinyActivityGraphListEntryDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyActivityGraphListEntryDefinitionType> =
  z
    .object({
      activityGraphHash: z
        .uint32()
        .meta({
          description:
            'The hash identifier of the DestinyActivityGraphDefinition that should be shown when opening the director.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Destinations and Activities may have default Activity Graphs that should be shown when you bring up the Director and are playing in either.\r\nThis contract defines the graph referred to and the gating for when it is relevant.',
    })

export type DestinyDefinitionsDestinyActivityGraphListEntryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyActivityGraphListEntryDefinitionSchema
>

type DestinyDefinitionsDirectorDestinyActivityGraphDefinitionType = {
  artElements?: z.infer<
    typeof DestinyDefinitionsDirectorDestinyActivityGraphArtElementDefinitionSchema
  >[]
  connections?: z.infer<
    typeof DestinyDefinitionsDirectorDestinyActivityGraphConnectionDefinitionSchema
  >[]
  displayObjectives?: z.infer<
    typeof DestinyDefinitionsDirectorDestinyActivityGraphDisplayObjectiveDefinitionSchema
  >[]
  displayProgressions?: z.infer<
    typeof DestinyDefinitionsDirectorDestinyActivityGraphDisplayProgressionDefinitionSchema
  >[]
  hash?: number
  index?: number
  linkedGraphs?: z.infer<typeof DestinyDefinitionsDirectorDestinyLinkedGraphDefinitionSchema>[]
  nodes?: z.infer<typeof DestinyDefinitionsDirectorDestinyActivityGraphNodeDefinitionSchema>[]
  redacted?: boolean
}

export const DestinyDefinitionsDirectorDestinyActivityGraphDefinitionSchema: z.ZodType<DestinyDefinitionsDirectorDestinyActivityGraphDefinitionType> =
  z
    .object({
      artElements: z
        .array(DestinyDefinitionsDirectorDestinyActivityGraphArtElementDefinitionSchema)
        .meta({ description: 'Represents one-off/special UI elements that appear on the map.' })
        .exactOptional(),
      connections: z
        .array(DestinyDefinitionsDirectorDestinyActivityGraphConnectionDefinitionSchema)
        .meta({
          description:
            "Represents connections between graph nodes. However, it lacks context that we'd need to make good use of it.",
        })
        .exactOptional(),
      displayObjectives: z
        .array(
          z.lazy(
            () => DestinyDefinitionsDirectorDestinyActivityGraphDisplayObjectiveDefinitionSchema,
          ),
        )
        .meta({
          description:
            'Objectives can display on maps, and this is supposedly metadata for that. I have not had the time to analyze the details of what is useful within however: we could be missing important data to make this work. Expect this property to be expanded on later if possible.',
        })
        .exactOptional(),
      displayProgressions: z
        .array(DestinyDefinitionsDirectorDestinyActivityGraphDisplayProgressionDefinitionSchema)
        .meta({
          description:
            'Progressions can also display on maps, but similarly to displayObjectives we appear to lack some required information and context right now. We will have to look into it later and add more data if possible.',
        })
        .exactOptional(),
      hash: z
        .uint32()
        .meta({
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        })
        .exactOptional(),
      index: z
        .int32()
        .meta({ description: 'The index of the entity as it was found in the investment tables.' })
        .exactOptional(),
      linkedGraphs: z
        .array(DestinyDefinitionsDirectorDestinyLinkedGraphDefinitionSchema)
        .meta({ description: 'Represents links between this Activity Graph and other ones.' })
        .exactOptional(),
      nodes: z
        .array(z.lazy(() => DestinyDefinitionsDirectorDestinyActivityGraphNodeDefinitionSchema))
        .meta({
          description:
            'These represent the visual "nodes" on the map\'s view. These are the activities you can click on in the map.',
        })
        .exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "Represents a Map View in the director: be them overview views, destination views, or other.\r\nThey have nodes which map to activities, and other various visual elements that we (or others) may or may not be able to use.\r\nActivity graphs, most importantly, have nodes which can have activities in various states of playability.\r\nUnfortunately, activity graphs are combined at runtime with Game UI-only assets such as fragments of map images, various in-game special effects, decals etc... that we don't get in these definitions.\r\nIf we end up having time, we may end up trying to manually populate those here: but the last time we tried that, before the lead-up to D1, it proved to be unmaintainable as the game's content changed. So don't bet the farm on us providing that content in this definition.",
    })

export type DestinyDefinitionsDirectorDestinyActivityGraphDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDirectorDestinyActivityGraphDefinitionSchema
>

type DestinyDefinitionsDirectorDestinyActivityGraphDisplayObjectiveDefinitionType = {
  id?: number
  objectiveHash?: number
}

export const DestinyDefinitionsDirectorDestinyActivityGraphDisplayObjectiveDefinitionSchema: z.ZodType<DestinyDefinitionsDirectorDestinyActivityGraphDisplayObjectiveDefinitionType> =
  z
    .object({
      id: z
        .uint32()
        .meta({
          description:
            '$NOTE $amola 2017-01-19 This field is apparently something that CUI uses to manually wire up objectives to display info. I am unsure how it works.',
        })
        .exactOptional(),
      objectiveHash: z
        .uint32()
        .meta({ description: 'The objective being shown on the map.' })
        .exactOptional(),
    })
    .meta({
      description:
        'When a Graph needs to show active Objectives, this defines those objectives as well as an identifier.',
    })

export type DestinyDefinitionsDirectorDestinyActivityGraphDisplayObjectiveDefinitionSchema =
  z.infer<typeof DestinyDefinitionsDirectorDestinyActivityGraphDisplayObjectiveDefinitionSchema>

type DestinyDefinitionsDestinyObjectiveDefinitionType = {
  allowNegativeValue?: boolean
  allowOvercompletion?: boolean
  allowValueChangeWhenCompleted?: boolean
  completedValueStyle?: number
  completionValue?: number
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  hash?: number
  inProgressValueStyle?: number
  index?: number
  isCountingDownward?: boolean
  locationHash?: number
  minimumVisibilityThreshold?: number
  perks?: z.infer<typeof DestinyDefinitionsDestinyObjectivePerkEntryDefinitionSchema>
  progressDescription?: string
  redacted?: boolean
  scope?: number
  showValueOnComplete?: boolean
  stats?: z.infer<typeof DestinyDefinitionsDestinyObjectiveStatEntryDefinitionSchema>
  uiLabel?: string
  uiStyle?: number
  valueStyle?: number
}

export const DestinyDefinitionsDestinyObjectiveDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyObjectiveDefinitionType> =
  z
    .object({
      allowNegativeValue: z
        .boolean()
        .meta({ description: 'If true, the value is allowed to go negative.' })
        .exactOptional(),
      allowOvercompletion: z
        .boolean()
        .meta({
          description:
            'If True, the progress will continue even beyond the point where the objective met its minimum completion requirements. Your UI will have to accommodate it.',
        })
        .exactOptional(),
      allowValueChangeWhenCompleted: z
        .boolean()
        .meta({
          description:
            'If true, you can effectively "un-complete" this objective if you lose progress after crossing the completion threshold. \r\nIf False, once you complete the task it will remain completed forever by locking the value.',
        })
        .exactOptional(),
      completedValueStyle: z
        .int32()
        .meta({ description: 'The style to use when the objective is completed.' })
        .exactOptional(),
      completionValue: z
        .int32()
        .meta({
          description:
            'The value that the unlock value defined in unlockValueHash must reach in order for the objective to be considered Completed. Used in calculating progress and completion status.',
        })
        .exactOptional(),
      displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
        description:
          "Ideally, this should tell you what your task is. I'm not going to lie to you though. Sometimes this doesn't have useful information at all. Which sucks, but there's nothing either of us can do about it.",
      }).exactOptional(),
      hash: z
        .uint32()
        .meta({
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        })
        .exactOptional(),
      inProgressValueStyle: z
        .int32()
        .meta({ description: 'The style to use when the objective is still in progress.' })
        .exactOptional(),
      index: z
        .int32()
        .meta({ description: 'The index of the entity as it was found in the investment tables.' })
        .exactOptional(),
      isCountingDownward: z
        .boolean()
        .meta({
          description:
            'If true, completion means having an unlock value less than or equal to the completionValue.\r\nIf False, completion means having an unlock value greater than or equal to the completionValue.',
        })
        .exactOptional(),
      locationHash: z
        .uint32()
        .meta({
          description:
            'OPTIONAL: a hash identifier for the location at which this objective must be accomplished, if there is a location defined. Look up the DestinyLocationDefinition for this hash for that additional location info.',
        })
        .exactOptional(),
      minimumVisibilityThreshold: z
        .int32()
        .meta({
          description:
            "If nonzero, this is the minimum value at which the objective's progression should be shown. Otherwise, don't show it yet.",
        })
        .exactOptional(),
      perks: DestinyDefinitionsDestinyObjectivePerkEntryDefinitionSchema.meta({
        description:
          'If this objective enables Perks intrinsically, the conditions for that enabling are defined here.',
      }).exactOptional(),
      progressDescription: z
        .string()
        .meta({ description: 'Text to describe the progress bar.' })
        .exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        })
        .exactOptional(),
      scope: z
        .int32()
        .meta({
          description:
            "A shortcut for determining the most restrictive gating that this Objective is set to use. This includes both the dynamic determination of progress and of completion values. See the DestinyGatingScope enum's documentation for more details.",
        })
        .exactOptional(),
      showValueOnComplete: z
        .boolean()
        .meta({
          description:
            "If True, you should continue showing the progression value in the UI after it's complete. I mean, we already do that in BNet anyways, but if you want to be better behaved than us you could honor this flag.",
        })
        .exactOptional(),
      stats: DestinyDefinitionsDestinyObjectiveStatEntryDefinitionSchema.meta({
        description:
          "If this objective enables modifications on a player's stats intrinsically, the conditions are defined here.",
      }).exactOptional(),
      uiLabel: z
        .string()
        .meta({
          description:
            'Objectives can have arbitrary UI-defined identifiers that define the style applied to objectives. For convenience, known UI labels will be defined in the uiStyle enum value.',
        })
        .exactOptional(),
      uiStyle: z
        .int32()
        .meta({
          description:
            'If the objective has a known UI label value, this property will represent it.',
        })
        .exactOptional(),
      valueStyle: z
        .int32()
        .meta({
          description:
            "The UI style applied to the objective. It's an enum, take a look at DestinyUnlockValueUIStyle for details of the possible styles. Use this info as you wish to customize your UI.\r\nDEPRECATED: This is no longer populated by Destiny 2 game content. Please use inProgressValueStyle and completedValueStyle instead.",
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Defines an "Objective".\r\nAn objective is a specific task you should accomplish in the game. These are referred to by:\r\n- Quest Steps (which are DestinyInventoryItemDefinition entities with Objectives)\r\n- Challenges (which are Objectives defined on an DestinyActivityDefintion)\r\n- Milestones (which refer to Objectives that are defined on both Quest Steps and Activities)\r\n- Anything else that the designers decide to do later.\r\nObjectives have progress, a notion of having been Completed, human readable data describing the task to be accomplished, and a lot of optional tack-on data that can enhance the information provided about the task.',
    })

export type DestinyDefinitionsDestinyObjectiveDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyObjectiveDefinitionSchema
>

type DestinyDefinitionsDestinyLocationDefinitionType = {
  hash?: number
  index?: number
  locationReleases?: z.infer<typeof DestinyDefinitionsDestinyLocationReleaseDefinitionSchema>[]
  redacted?: boolean
  vendorHash?: number
}

export const DestinyDefinitionsDestinyLocationDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyLocationDefinitionType> =
  z
    .object({
      hash: z
        .uint32()
        .meta({
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        })
        .exactOptional(),
      index: z
        .int32()
        .meta({ description: 'The index of the entity as it was found in the investment tables.' })
        .exactOptional(),
      locationReleases: z
        .array(z.lazy(() => DestinyDefinitionsDestinyLocationReleaseDefinitionSchema))
        .meta({
          description:
            "A Location may refer to different specific spots in the world based on the world's current state. This is a list of those potential spots, and the data we can use at runtime to determine which one of the spots is the currently valid one.",
        })
        .exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        })
        .exactOptional(),
      vendorHash: z
        .uint32()
        .meta({
          description:
            'If the location has a Vendor on it, this is the hash identifier for that Vendor. Look them up with DestinyVendorDefinition.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'A "Location" is a sort of shortcut for referring to a specific combination of Activity, Destination, Place, and even Bubble or NavPoint within a space.\r\nMost of this data isn\'t intrinsically useful to us, but Objectives refer to locations, and through that we can at least infer the Activity, Destination, and Place being referred to by the Objective.',
    })

export type DestinyDefinitionsDestinyLocationDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyLocationDefinitionSchema
>

type DestinyDefinitionsDestinyLocationReleaseDefinitionType = {
  activityBubbleName?: number
  activityGraphHash?: number
  activityGraphNodeHash?: number
  activityHash?: number
  activityPathBundle?: number
  activityPathDestination?: number
  destinationHash?: number
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  largeTransparentIcon?: string
  mapIcon?: string
  navPointType?: number
  smallTransparentIcon?: string
  spawnPoint?: number
  worldPosition?: number[]
}

export const DestinyDefinitionsDestinyLocationReleaseDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyLocationReleaseDefinitionType> =
  z
    .object({
      activityBubbleName: z
        .uint32()
        .meta({
          description:
            "The Activity Bubble within the Destination. Look this up in the DestinyDestinationDefinition's bubbles and bubbleSettings properties.",
        })
        .exactOptional(),
      activityGraphHash: z
        .uint32()
        .meta({ description: 'The Activity Graph being pointed to by this location.' })
        .exactOptional(),
      activityGraphNodeHash: z
        .uint32()
        .meta({
          description:
            'The Activity Graph Node being pointed to by this location. (Remember that Activity Graph Node hashes are only unique within an Activity Graph: so use the combination to find the node being spoken of)',
        })
        .exactOptional(),
      activityHash: z
        .uint32()
        .meta({ description: 'The Activity being pointed to by this location.' })
        .exactOptional(),
      activityPathBundle: z
        .uint32()
        .meta({
          description:
            'If we had map information, this would tell us something cool about the path this location wants you to take. I wish we had map information.',
        })
        .exactOptional(),
      activityPathDestination: z
        .uint32()
        .meta({
          description:
            'If we had map information, this would tell us about path information related to destination on the map. Sad. Maybe you can do something cool with it. Go to town man.',
        })
        .exactOptional(),
      destinationHash: z
        .uint32()
        .meta({ description: 'The Destination being pointed to by this location.' })
        .exactOptional(),
      displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
        description: "Sadly, these don't appear to be populated anymore (ever?)",
      }).exactOptional(),
      largeTransparentIcon: z.string().exactOptional(),
      mapIcon: z.string().exactOptional(),
      navPointType: z
        .int32()
        .meta({
          description:
            'The type of Nav Point that this represents. See the enumeration for more info.',
        })
        .exactOptional(),
      smallTransparentIcon: z.string().exactOptional(),
      spawnPoint: z
        .uint32()
        .meta({
          description:
            "If we had map information, this spawnPoint would be interesting. But sadly, we don't have that info.",
        })
        .exactOptional(),
      worldPosition: z
        .array(z.int32())
        .meta({
          description:
            'Looks like it should be the position on the map, but sadly it does not look populated... yet?',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'A specific "spot" referred to by a location. Only one of these can be active at a time for a given Location.',
    })

export type DestinyDefinitionsDestinyLocationReleaseDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyLocationReleaseDefinitionSchema
>

type DestinyDefinitionsDestinyDestinationDefinitionType = {
  activityGraphEntries?: z.infer<
    typeof DestinyDefinitionsDestinyActivityGraphListEntryDefinitionSchema
  >[]
  bubbleSettings?: z.infer<
    typeof DestinyDefinitionsDestinyDestinationBubbleSettingDefinitionSchema
  >[]
  bubbles?: z.infer<typeof DestinyDefinitionsDestinyBubbleDefinitionSchema>[]
  defaultFreeroamActivityHash?: number
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  hash?: number
  index?: number
  placeHash?: number
  redacted?: boolean
}

export const DestinyDefinitionsDestinyDestinationDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyDestinationDefinitionType> =
  z
    .object({
      activityGraphEntries: z
        .array(z.lazy(() => DestinyDefinitionsDestinyActivityGraphListEntryDefinitionSchema))
        .meta({
          description:
            'If the Destination has default Activity Graphs (i.e. "Map") that should be shown in the director, this is the list of those Graphs. At most, only one should be active at any given time for a Destination: these would represent, for example, different variants on a Map if the Destination is changing on a macro level based on game state.',
        })
        .exactOptional(),
      bubbleSettings: z
        .array(DestinyDefinitionsDestinyDestinationBubbleSettingDefinitionSchema)
        .meta({
          description:
            "A Destination may have many \"Bubbles\" zones with human readable properties.\r\nWe don't get as much info as I'd like about them - I'd love to return info like where on the map they are located - but at least this gives you the name of those bubbles. bubbleSettings and bubbles both have the identical number of entries, and you should match up their indexes to provide matching bubble and bubbleSettings data.\r\nDEPRECATED - Just use bubbles, it now has this data.",
        })
        .exactOptional(),
      bubbles: z
        .array(DestinyDefinitionsDestinyBubbleDefinitionSchema)
        .meta({
          description:
            'This provides the unique identifiers for every bubble in the destination (only guaranteed unique within the destination), and any intrinsic properties of the bubble.\r\nbubbleSettings and bubbles both have the identical number of entries, and you should match up their indexes to provide matching bubble and bubbleSettings data.',
        })
        .exactOptional(),
      defaultFreeroamActivityHash: z
        .uint32()
        .meta({
          description:
            'If this Destination has a default Free-Roam activity, this is the hash for that Activity. Use it to look up the DestinyActivityDefintion.',
        })
        .exactOptional(),
      displayProperties:
        DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
      hash: z
        .uint32()
        .meta({
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        })
        .exactOptional(),
      index: z
        .int32()
        .meta({ description: 'The index of the entity as it was found in the investment tables.' })
        .exactOptional(),
      placeHash: z
        .uint32()
        .meta({
          description:
            'The place that "owns" this Destination. Use this hash to look up the DestinyPlaceDefinition.',
        })
        .exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'On to one of the more confusing subjects of the API. What is a Destination, and what is the relationship between it, Activities, Locations, and Places?\r\nA "Destination" is a specific region/city/area of a larger "Place". For instance, a Place might be Earth where a Destination might be Bellevue, Washington. (Please, pick a more interesting destination if you come to visit Earth).',
    })

export type DestinyDefinitionsDestinyDestinationDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyDestinationDefinitionSchema
>

type DestinyDefinitionsDestinyVendorDefinitionType = {
  acceptedItems?: z.infer<typeof DestinyDefinitionsDestinyVendorAcceptedItemDefinitionSchema>[]
  actions?: z.infer<typeof DestinyDefinitionsDestinyVendorActionDefinitionSchema>[]
  buyString?: string
  categories?: z.infer<typeof DestinyDefinitionsDestinyVendorCategoryEntryDefinitionSchema>[]
  consolidateCategories?: boolean
  displayCategories?: z.infer<typeof DestinyDefinitionsDestinyDisplayCategoryDefinitionSchema>[]
  displayItemHash?: number
  displayProperties?: z.infer<
    typeof DestinyDefinitionsDestinyVendorDisplayPropertiesDefinitionSchema
  >
  enabled?: boolean
  factionHash?: number
  failureStrings?: string[]
  groups?: z.infer<typeof DestinyDefinitionsDestinyVendorGroupReferenceSchema>[]
  hash?: number
  ignoreSaleItemHashes?: number[]
  index?: number
  inhibitBuying?: boolean
  inhibitSelling?: boolean
  interactions?: z.infer<typeof DestinyDefinitionsDestinyVendorInteractionDefinitionSchema>[]
  inventoryFlyouts?: z.infer<
    typeof DestinyDefinitionsDestinyVendorInventoryFlyoutDefinitionSchema
  >[]
  itemList?: z.infer<typeof DestinyDefinitionsDestinyVendorItemDefinitionSchema>[]
  locations?: z.infer<typeof DestinyDefinitionsVendorsDestinyVendorLocationDefinitionSchema>[]
  originalCategories?: z.infer<
    typeof DestinyDefinitionsDestinyVendorCategoryEntryDefinitionSchema
  >[]
  redacted?: boolean
  resetIntervalMinutes?: number
  resetOffsetMinutes?: number
  returnWithVendorRequest?: boolean
  sellString?: string
  services?: z.infer<typeof DestinyDefinitionsDestinyVendorServiceDefinitionSchema>[]
  unlockRanges?: z.infer<typeof DatesDateRangeSchema>[]
  vendorBanner?: string
  vendorIdentifier?: string
  vendorPortrait?: string
  vendorProgressionType?: number
  vendorSubcategoryIdentifier?: string
  visible?: boolean
}

export const DestinyDefinitionsDestinyVendorDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyVendorDefinitionType> =
  z
    .object({
      acceptedItems: z
        .array(DestinyDefinitionsDestinyVendorAcceptedItemDefinitionSchema)
        .meta({
          description:
            'If the Vendor is actually a vehicle for the transferring of items (like the Vault and Postmaster vendors), this defines the list of source->destination buckets for transferring.',
        })
        .exactOptional(),
      actions: z
        .array(DestinyDefinitionsDestinyVendorActionDefinitionSchema)
        .meta({
          description:
            'Describes "actions" that can be performed on a vendor. Currently, none of these exist. But theoretically a Vendor could let you interact with it by performing actions. We\'ll see what these end up looking like if they ever get used.',
        })
        .exactOptional(),
      buyString: z
        .string()
        .meta({
          description:
            'If the vendor has a custom localized string describing the "buy" action, that is returned here.',
        })
        .exactOptional(),
      categories: z
        .array(z.lazy(() => DestinyDefinitionsDestinyVendorCategoryEntryDefinitionSchema))
        .meta({
          description:
            'These are the headers for sections of items that the vendor is selling. When you see items organized by category in the header, it is these categories that it is showing.\r\nWell, technically not *exactly* these. On BNet, it doesn\'t make sense to have categories be "paged" as we do in Destiny, so we run some heuristics to attempt to aggregate pages of categories together. \r\nThese are the categories post-concatenation, if the vendor had concatenation applied. If you want the pre-aggregated category data, use originalCategories.',
        })
        .exactOptional(),
      consolidateCategories: z
        .boolean()
        .meta({
          description:
            'If TRUE, consolidate categories that only differ by trivial properties (such as having minor differences in name)',
        })
        .exactOptional(),
      displayCategories: z
        .array(z.lazy(() => DestinyDefinitionsDestinyDisplayCategoryDefinitionSchema))
        .meta({
          description:
            'Display Categories are different from "categories" in that these are specifically for visual grouping and display of categories in Vendor UI. \r\nThe "categories" structure is for validation of the contained items, and can be categorized entirely separately from "Display Categories", there need be and often will be no meaningful relationship between the two.',
        })
        .exactOptional(),
      displayItemHash: z
        .uint32()
        .meta({
          description:
            'If the vendor has an item that should be displayed as the "featured" item, this is the hash identifier for that DestinyVendorItemDefinition.\r\nApparently this is usually a related currency, like a reputation token. But it need not be restricted to that.',
        })
        .exactOptional(),
      displayProperties:
        DestinyDefinitionsDestinyVendorDisplayPropertiesDefinitionSchema.exactOptional(),
      enabled: z
        .boolean()
        .meta({
          description:
            "If a vendor is not enabled, we won't even save the vendor's definition, and we won't return any items or info about them. It's as if they don't exist.",
        })
        .exactOptional(),
      factionHash: z
        .uint32()
        .meta({
          description:
            'If the Vendor has a faction, this hash will be valid and point to a DestinyFactionDefinition.\r\nThe game UI and BNet often mine the faction definition for additional elements and details to place on the screen, such as the faction\'s Progression status (aka "Reputation").',
        })
        .exactOptional(),
      failureStrings: z
        .array(z.string())
        .meta({
          description:
            "If an item can't be purchased from the vendor, there may be many \"custom\"/game state specific reasons why not.\r\nThis is a list of localized strings with messages for those custom failures. The live BNet data will return a failureIndexes property for items that can't be purchased: using those values to index into this array, you can show the user the appropriate failure message for the item that can't be bought.",
        })
        .exactOptional(),
      groups: z
        .array(DestinyDefinitionsDestinyVendorGroupReferenceSchema)
        .meta({
          description:
            'A vendor can be a part of 0 or 1 "groups" at a time: a group being a collection of Vendors related by either location or function/purpose. It\'s used for our our Companion Vendor UI. Only one of these can be active for a Vendor at a time.',
        })
        .exactOptional(),
      hash: z
        .uint32()
        .meta({
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        })
        .exactOptional(),
      ignoreSaleItemHashes: z
        .array(z.uint32())
        .meta({
          description:
            "Some items don't make sense to return in the API, for example because they represent an action to be performed rather than an item being sold. I'd rather we not do this, but at least in the short term this is a workable workaround.",
        })
        .exactOptional(),
      index: z
        .int32()
        .meta({ description: 'The index of the entity as it was found in the investment tables.' })
        .exactOptional(),
      inhibitBuying: z
        .boolean()
        .meta({
          description: "If this is true, you aren't allowed to buy whatever the vendor is selling.",
        })
        .exactOptional(),
      inhibitSelling: z
        .boolean()
        .meta({
          description: "If this is true, you're not allowed to sell whatever the vendor is buying.",
        })
        .exactOptional(),
      interactions: z
        .array(z.lazy(() => DestinyDefinitionsDestinyVendorInteractionDefinitionSchema))
        .meta({
          description:
            'In addition to selling items, vendors can have "interactions": UI where you "talk" with the vendor and they offer you a reward, some item, or merely acknowledge via dialog that you did something cool.',
        })
        .exactOptional(),
      inventoryFlyouts: z
        .array(DestinyDefinitionsDestinyVendorInventoryFlyoutDefinitionSchema)
        .meta({
          description:
            'If the vendor shows you items from your own inventory - such as the Vault vendor does - this data describes the UI around showing those inventory buckets and which ones get shown.',
        })
        .exactOptional(),
      itemList: z
        .array(z.lazy(() => DestinyDefinitionsDestinyVendorItemDefinitionSchema))
        .meta({
          description:
            'If the vendor sells items (or merely has a list of items to show like the "Sack" vendors do), this is the list of those items that the vendor can sell. From this list, only a subset will be available from the vendor at any given time, selected randomly and reset on the vendor\'s refresh interval.\r\nNote that a vendor can sell the same item multiple ways: for instance, nothing stops a vendor from selling you some specific weapon but using two different currencies, or the same weapon at multiple "item levels".',
        })
        .exactOptional(),
      locations: z
        .array(z.lazy(() => DestinyDefinitionsVendorsDestinyVendorLocationDefinitionSchema))
        .meta({
          description:
            'A vendor can be at different places in the world depending on the game/character/account state. This is the list of possible locations for the vendor, along with conditions we use to determine which one is currently active.',
        })
        .exactOptional(),
      originalCategories: z
        .array(z.lazy(() => DestinyDefinitionsDestinyVendorCategoryEntryDefinitionSchema))
        .meta({
          description:
            'See the categories property for a description of categories and why originalCategories exists.',
        })
        .exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        })
        .exactOptional(),
      resetIntervalMinutes: z
        .int32()
        .meta({
          description:
            "A number used for calculating the frequency of a vendor's inventory resetting/refreshing.\r\nDon't worry about calculating this - we do it on the server side and send you the next refresh date with the live data.",
        })
        .exactOptional(),
      resetOffsetMinutes: z
        .int32()
        .meta({
          description:
            "Again, used for reset/refreshing of inventory. Don't worry too much about it. Unless you want to.",
        })
        .exactOptional(),
      returnWithVendorRequest: z
        .boolean()
        .meta({
          description:
            'As many of you know, Vendor data has historically been pretty brutal on the BNet servers. In an effort to reduce this workload, only Vendors with this flag set will be returned on Vendor requests. This allows us to filter out Vendors that don\'t dynamic data that\'s particularly useful: things like "Preview/Sack" vendors, for example, that you can usually suss out the details for using just the definitions themselves.',
        })
        .exactOptional(),
      sellString: z
        .string()
        .meta({
          description:
            "Ditto for selling. Not that you can sell items to a vendor anymore. Will it come back? Who knows. The string's still there.",
        })
        .exactOptional(),
      services: z
        .array(DestinyDefinitionsDestinyVendorServiceDefinitionSchema)
        .meta({
          description:
            "BNet doesn't use this data yet, but it appears to be an optional list of flavor text about services that the Vendor can provide.",
        })
        .exactOptional(),
      unlockRanges: z
        .array(DatesDateRangeSchema)
        .meta({
          description:
            "If we were able to predict the dates when this Vendor will be visible/available, this will be the list of those date ranges. Sadly, we're not able to predict this very frequently, so this will often be useless data.",
        })
        .exactOptional(),
      vendorBanner: z
        .string()
        .meta({ description: 'If the vendor has a custom banner image, that can be found here.' })
        .exactOptional(),
      vendorIdentifier: z
        .string()
        .meta({
          description:
            "The internal identifier for the Vendor. A holdover from the old days of Vendors, but we don't have time to refactor it away.",
        })
        .exactOptional(),
      vendorPortrait: z
        .string()
        .meta({ description: "A portrait of the Vendor's smiling mug. Or frothing tentacles." })
        .exactOptional(),
      vendorProgressionType: z
        .int32()
        .meta({
          description:
            'The type of reward progression that this vendor has. Default - The original rank progression from token redemption. Ritual - Progression from ranks in ritual content. For example: Crucible (Shaxx), Gambit (Drifter), and Battlegrounds (War Table).',
        })
        .exactOptional(),
      vendorSubcategoryIdentifier: z
        .string()
        .meta({
          description:
            "The identifier of the VendorCategoryDefinition for this vendor's subcategory.",
        })
        .exactOptional(),
      visible: z
        .boolean()
        .meta({
          description:
            "If a vendor is not visible, we still have and will give vendor definition info, but we won't use them for things like Advisors or UI.",
        })
        .exactOptional(),
    })
    .meta({
      description:
        "These are the definitions for Vendors.\r\nIn Destiny, a Vendor can be a lot of things - some things that you wouldn't expect, and some things that you don't even see directly in the game. Vendors are the Dolly Levi of the Destiny universe.\r\n- Traditional Vendors as you see in game: people who you come up to and who give you quests, rewards, or who you can buy things from.\r\n- Kiosks/Collections, which are really just Vendors that don't charge currency (or charge some pittance of a currency) and whose gating for purchases revolves more around your character's state.\r\n- Previews for rewards or the contents of sacks. These are implemented as Vendors, where you can't actually purchase from them but the items that they have for sale and the categories of sale items reflect the rewards or contents of the sack. This is so that the game could reuse the existing Vendor display UI for rewards and save a bunch of wheel reinvention.\r\n- Item Transfer capabilities, like the Vault and Postmaster. Vendors can have \"acceptedItem\" buckets that determine the source and destination buckets for transfers. When you interact with such a vendor, these buckets are what gets shown in the UI instead of any items that the Vendor would have for sale. Yep, the Vault is a vendor.\r\nIt is pretty much guaranteed that they'll be used for even more features in the future. They have come to be seen more as generic categorized containers for items than \"vendors\" in a traditional sense, for better or worse.\r\nWhere possible and time allows, we'll attempt to split those out into their own more digestible derived \"Definitions\": but often time does not allow that, as you can see from the above ways that vendors are used which we never split off from Vendor Definitions externally.\r\nSince Vendors are so many things to so many parts of the game, the definition is understandably complex. You will want to combine this data with live Vendor information from the API when it is available.",
    })

export type DestinyDefinitionsDestinyVendorDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyVendorDefinitionSchema
>

type DestinyDefinitionsDestinyVendorCategoryEntryDefinitionType = {
  buyStringOverride?: string
  categoryHash?: number
  categoryIndex?: number
  disabledDescription?: string
  displayTitle?: string
  hideFromRegularPurchase?: boolean
  hideIfNoCurrency?: boolean
  isDisplayOnly?: boolean
  isPreview?: boolean
  overlay?: z.infer<typeof DestinyDefinitionsDestinyVendorCategoryOverlayDefinitionSchema>
  quantityAvailable?: number
  resetIntervalMinutesOverride?: number
  resetOffsetMinutesOverride?: number
  showUnavailableItems?: boolean
  sortValue?: number
  vendorItemIndexes?: number[]
}

export const DestinyDefinitionsDestinyVendorCategoryEntryDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyVendorCategoryEntryDefinitionType> =
  z
    .object({
      buyStringOverride: z
        .string()
        .meta({
          description:
            "The localized string for making purchases from this category, if it is different from the vendor's string for purchasing.",
        })
        .exactOptional(),
      categoryHash: z
        .uint32()
        .meta({ description: 'The hashed identifier for the category.' })
        .exactOptional(),
      categoryIndex: z
        .int32()
        .meta({
          description:
            'The index of the category in the original category definitions for the vendor.',
        })
        .exactOptional(),
      disabledDescription: z
        .string()
        .meta({
          description: 'If the category is disabled, this is the localized description to show.',
        })
        .exactOptional(),
      displayTitle: z
        .string()
        .meta({ description: 'The localized title of the category.' })
        .exactOptional(),
      hideFromRegularPurchase: z
        .boolean()
        .meta({ description: "True if this category doesn't allow purchases." })
        .exactOptional(),
      hideIfNoCurrency: z
        .boolean()
        .meta({
          description:
            "If you don't have the currency required to buy items from this category, should the items be hidden?",
        })
        .exactOptional(),
      isDisplayOnly: z
        .boolean()
        .meta({
          description:
            "If true, this category only displays items: you can't purchase anything in them.",
        })
        .exactOptional(),
      isPreview: z
        .boolean()
        .meta({
          description:
            "Sometimes a category isn't actually used to sell items, but rather to preview them. This implies different UI (and manual placement of the category in the UI) in the game, and special treatment.",
        })
        .exactOptional(),
      overlay: z
        .lazy(() => DestinyDefinitionsDestinyVendorCategoryOverlayDefinitionSchema)
        .meta({
          description:
            'If this category has an overlay prompt that should appear, this contains the details of that prompt.',
        })
        .exactOptional(),
      quantityAvailable: z
        .int32()
        .meta({
          description: 'The amount of items that will be available when this category is shown.',
        })
        .exactOptional(),
      resetIntervalMinutesOverride: z.int32().exactOptional(),
      resetOffsetMinutesOverride: z.int32().exactOptional(),
      showUnavailableItems: z
        .boolean()
        .meta({
          description:
            "If items aren't up for sale in this category, should we still show them (greyed out)?",
        })
        .exactOptional(),
      sortValue: z
        .int32()
        .meta({
          description:
            "Used in sorting items in vendors... but there's a lot more to it. Just go with the order provided in the itemIndexes property on the DestinyVendorCategoryComponent instead, it should be more reliable than trying to recalculate it yourself.",
        })
        .exactOptional(),
      vendorItemIndexes: z
        .array(z.int32())
        .meta({
          description:
            'A shortcut for the vendor item indexes sold under this category. Saves us from some expensive reorganization at runtime.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'This is the definition for a single Vendor Category, into which Sale Items are grouped.',
    })

export type DestinyDefinitionsDestinyVendorCategoryEntryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyVendorCategoryEntryDefinitionSchema
>

type DestinyDefinitionsDestinyVendorCategoryOverlayDefinitionType = {
  choiceDescription?: string
  currencyItemHash?: number
  description?: string
  icon?: string
  title?: string
}

export const DestinyDefinitionsDestinyVendorCategoryOverlayDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyVendorCategoryOverlayDefinitionType> =
  z
    .object({
      choiceDescription: z.string().exactOptional(),
      currencyItemHash: z
        .uint32()
        .meta({
          description:
            'If this overlay has a currency item that it features, this is said featured item.',
        })
        .exactOptional(),
      description: z.string().exactOptional(),
      icon: z.string().exactOptional(),
      title: z.string().exactOptional(),
    })
    .meta({
      description:
        'The details of an overlay prompt to show to a user. They are all fairly self-explanatory localized strings that can be shown.',
    })

export type DestinyDefinitionsDestinyVendorCategoryOverlayDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyVendorCategoryOverlayDefinitionSchema
>

type DestinyDefinitionsDestinyDisplayCategoryDefinitionType = {
  displayCategoryHash?: number
  displayInBanner?: boolean
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  displayStyleHash?: number
  displayStyleIdentifier?: string
  identifier?: string
  index?: number
  progressionHash?: number
  sortOrder?: number
}

export const DestinyDefinitionsDestinyDisplayCategoryDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyDisplayCategoryDefinitionType> =
  z
    .object({
      displayCategoryHash: z.uint32().exactOptional(),
      displayInBanner: z
        .boolean()
        .meta({
          description:
            'If true, this category should be displayed in the "Banner" section of the vendor\'s UI.',
        })
        .exactOptional(),
      displayProperties:
        DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
      displayStyleHash: z
        .uint32()
        .meta({
          description:
            "An indicator of how the category will be displayed in the UI. It's up to you to do something cool or interesting in response to this, or just to treat it as a normal category.",
        })
        .exactOptional(),
      displayStyleIdentifier: z
        .string()
        .meta({
          description:
            "An indicator of how the category will be displayed in the UI. It's up to you to do something cool or interesting in response to this, or just to treat it as a normal category.",
        })
        .exactOptional(),
      identifier: z
        .string()
        .meta({ description: 'A string identifier for the display category.' })
        .exactOptional(),
      index: z.int32().exactOptional(),
      progressionHash: z
        .uint32()
        .meta({
          description:
            "If it exists, this is the hash identifier of a DestinyProgressionDefinition that represents the progression to show on this display category.\r\nSpecific categories can now have thier own distinct progression, apparently. So that's cool.",
        })
        .exactOptional(),
      sortOrder: z
        .int32()
        .meta({
          description:
            'If this category sorts items in a nonstandard way, this will be the way we sort.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Display Categories are different from "categories" in that these are specifically for visual grouping and display of categories in Vendor UI. The "categories" structure is for validation of the contained items, and can be categorized entirely separately from "Display Categories", there need be and often will be no meaningful relationship between the two.',
    })

export type DestinyDefinitionsDestinyDisplayCategoryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyDisplayCategoryDefinitionSchema
>

type DestinyDefinitionsDestinyProgressionDefinitionType = {
  color?: z.infer<typeof DestinyMiscDestinyColorSchema>
  displayProperties?: z.infer<
    typeof DestinyDefinitionsDestinyProgressionDisplayPropertiesDefinitionSchema
  >
  factionHash?: number
  hash?: number
  index?: number
  rankIcon?: string
  redacted?: boolean
  repeatLastStep?: boolean
  rewardItems?: z.infer<typeof DestinyDefinitionsDestinyProgressionRewardItemQuantitySchema>[]
  scope?: number
  source?: string
  steps?: z.infer<typeof DestinyDefinitionsDestinyProgressionStepDefinitionSchema>[]
  visible?: boolean
}

export const DestinyDefinitionsDestinyProgressionDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyProgressionDefinitionType> =
  z
    .object({
      color: DestinyMiscDestinyColorSchema.meta({
        description:
          'The #RGB string value for the color related to this progression, if there is one.',
      }).exactOptional(),
      displayProperties:
        DestinyDefinitionsDestinyProgressionDisplayPropertiesDefinitionSchema.exactOptional(),
      factionHash: z
        .uint32()
        .meta({
          description:
            "If the value exists, this is the hash identifier for the Faction that owns this Progression.\r\nThis is purely for convenience, if you're looking at a progression and want to know if and who it's related to in terms of Faction Reputation.",
        })
        .exactOptional(),
      hash: z
        .uint32()
        .meta({
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        })
        .exactOptional(),
      index: z
        .int32()
        .meta({ description: 'The index of the entity as it was found in the investment tables.' })
        .exactOptional(),
      rankIcon: z
        .string()
        .meta({
          description:
            "For progressions that have it, this is the rank icon we use in the Companion, displayed above the progressions' rank value.",
        })
        .exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        })
        .exactOptional(),
      repeatLastStep: z
        .boolean()
        .meta({
          description: "If this is True, then the progression doesn't have a maximum level.",
        })
        .exactOptional(),
      rewardItems: z
        .array(z.lazy(() => DestinyDefinitionsDestinyProgressionRewardItemQuantitySchema))
        .exactOptional(),
      scope: z
        .int32()
        .meta({
          description:
            'The "Scope" of the progression indicates the source of the progression\'s live data.\r\nSee the DestinyProgressionScope enum for more info: but essentially, a Progression can either be backed by a stored value, or it can be a calculated derivative of other values.',
        })
        .exactOptional(),
      source: z
        .string()
        .meta({
          description:
            "If there's a description of how to earn this progression in the local config, this will be that localized description.",
        })
        .exactOptional(),
      steps: z
        .array(z.lazy(() => DestinyDefinitionsDestinyProgressionStepDefinitionSchema))
        .meta({
          description:
            'Progressions are divided into Steps, which roughly equate to "Levels" in the traditional sense of a Progression. Notably, the last step can be repeated indefinitely if repeatLastStep is true, meaning that the calculation for your level is not as simple as comparing your current progress to the max progress of the steps. \r\nThese and more calculations are done for you if you grab live character progression data, such as in the DestinyCharacterProgressionComponent.',
        })
        .exactOptional(),
      visible: z
        .boolean()
        .meta({
          description:
            "If true, the Progression is something worth showing to users.\r\nIf false, BNet isn't going to show it. But that doesn't mean you can't. We're all friends here.",
        })
        .exactOptional(),
    })
    .meta({
      description:
        'A "Progression" in Destiny is best explained by an example.\r\nA Character\'s "Level" is a progression: it has Experience that can be earned, levels that can be gained, and is evaluated and displayed at various points in the game. A Character\'s "Faction Reputation" is also a progression for much the same reason.\r\nProgression is used by a variety of systems, and the definition of a Progression will generally only be useful if combining with live data (such as a character\'s DestinyCharacterProgressionComponent.progressions property, which holds that character\'s live Progression states).\r\nFundamentally, a Progression measures your "Level" by evaluating the thresholds in its Steps (one step per level, except for the last step which can be repeated indefinitely for "Levels" that have no ceiling) against the total earned "progression points"/experience. (for simplicity purposes, we will henceforth refer to earned progression points as experience, though it need not be a mechanic that in any way resembles Experience in a traditional sense).\r\nEarned experience is calculated in a variety of ways, determined by the Progression\'s scope. These go from looking up a stored value to performing exceedingly obtuse calculations. This is why we provide live data in DestinyCharacterProgressionComponent.progressions, so you don\'t have to worry about those.',
    })

export type DestinyDefinitionsDestinyProgressionDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyProgressionDefinitionSchema
>

type DestinyDefinitionsDestinyFactionDefinitionType = {
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  hash?: number
  index?: number
  progressionHash?: number
  redacted?: boolean
  rewardItemHash?: number
  rewardVendorHash?: number
  tokenValues?: { [key: string]: number }
  vendors?: z.infer<typeof DestinyDefinitionsDestinyFactionVendorDefinitionSchema>[]
}

export const DestinyDefinitionsDestinyFactionDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyFactionDefinitionType> =
  z
    .object({
      displayProperties:
        DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
      hash: z
        .uint32()
        .meta({
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        })
        .exactOptional(),
      index: z
        .int32()
        .meta({ description: 'The index of the entity as it was found in the investment tables.' })
        .exactOptional(),
      progressionHash: z
        .uint32()
        .meta({
          description:
            "The hash identifier for the DestinyProgressionDefinition that indicates the character's relationship with this faction in terms of experience and levels.",
        })
        .exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        })
        .exactOptional(),
      rewardItemHash: z
        .uint32()
        .meta({ description: 'The faction reward item hash, usually an engram.' })
        .exactOptional(),
      rewardVendorHash: z
        .uint32()
        .meta({ description: 'The faction reward vendor hash, used for faction engram previews.' })
        .exactOptional(),
      tokenValues: z
        .record(z.string(), z.uint32())
        .meta({
          description: 'The faction token item hashes, and their respective progression values.',
        })
        .exactOptional(),
      vendors: z
        .array(z.lazy(() => DestinyDefinitionsDestinyFactionVendorDefinitionSchema))
        .meta({
          description:
            'List of vendors that are associated with this faction. The last vendor that passes the unlock flag checks is the one that should be shown.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'These definitions represent Factions in the game. Factions have ended up unilaterally being related to Vendors that represent them, but that need not necessarily be the case.\r\nA Faction is really just an entity that has a related progression for which a character can gain experience. In Destiny 1, Dead Orbit was an example of a Faction: there happens to be a Vendor that represents Dead Orbit (and indeed, DestinyVendorDefinition.factionHash defines to this relationship), but Dead Orbit could theoretically exist without the Vendor that provides rewards.',
    })

export type DestinyDefinitionsDestinyFactionDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyFactionDefinitionSchema
>

type DestinyDefinitionsDestinyFactionVendorDefinitionType = {
  backgroundImagePath?: string
  destinationHash?: number
  vendorHash?: number
}

export const DestinyDefinitionsDestinyFactionVendorDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyFactionVendorDefinitionType> =
  z
    .object({
      backgroundImagePath: z
        .string()
        .meta({
          description:
            'The relative path to the background image representing this Vendor at this location, for use in a banner.',
        })
        .exactOptional(),
      destinationHash: z
        .uint32()
        .meta({
          description:
            'The hash identifier for a Destination at which this vendor may be located. Each destination where a Vendor may exist will only ever have a single entry.',
        })
        .exactOptional(),
      vendorHash: z.uint32().meta({ description: 'The faction vendor hash.' }).exactOptional(),
    })
    .meta({
      description:
        'These definitions represent faction vendors at different points in the game.\r\nA single faction may contain multiple vendors, or the same vendor available at two different locations.',
    })

export type DestinyDefinitionsDestinyFactionVendorDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyFactionVendorDefinitionSchema
>

type DestinyDefinitionsDestinyProgressionRewardItemQuantityType = {
  acquisitionBehavior?: number
  claimUnlockDisplayStrings?: string[]
  hasConditionalVisibility?: boolean
  itemHash?: number
  itemInstanceId?: number
  quantity?: number
  rewardedAtProgressionLevel?: number
  uiDisplayStyle?: string
}

export const DestinyDefinitionsDestinyProgressionRewardItemQuantitySchema: z.ZodType<DestinyDefinitionsDestinyProgressionRewardItemQuantityType> =
  z.object({
    acquisitionBehavior: z.int32().exactOptional(),
    claimUnlockDisplayStrings: z.array(z.string()).exactOptional(),
    hasConditionalVisibility: z
      .boolean()
      .meta({
        description:
          'Indicates that this item quantity may be conditionally shown or hidden, based on various sources of state. For example: server flags, account state, or character progress.',
      })
      .exactOptional(),
    itemHash: z
      .uint32()
      .meta({
        description:
          "The hash identifier for the item in question. Use it to look up the item's DestinyInventoryItemDefinition.",
      })
      .exactOptional(),
    itemInstanceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "If this quantity is referring to a specific instance of an item, this will have the item's instance ID. Normally, this will be null.",
      })
      .exactOptional(),
    quantity: z
      .int32()
      .meta({
        description:
          'The amount of the item needed/available depending on the context of where DestinyItemQuantity is being used.',
      })
      .exactOptional(),
    rewardedAtProgressionLevel: z.int32().exactOptional(),
    uiDisplayStyle: z.string().exactOptional(),
  })

export type DestinyDefinitionsDestinyProgressionRewardItemQuantitySchema = z.infer<
  typeof DestinyDefinitionsDestinyProgressionRewardItemQuantitySchema
>

type DestinyDefinitionsDestinyProgressionStepDefinitionType = {
  displayEffectType?: number
  icon?: string
  progressTotal?: number
  rewardItems?: z.infer<typeof DestinyDestinyItemQuantitySchema>[]
  stepName?: string
}

export const DestinyDefinitionsDestinyProgressionStepDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyProgressionStepDefinitionType> =
  z
    .object({
      displayEffectType: z
        .int32()
        .meta({
          description:
            'This appears to be, when you "level up", whether a visual effect will display and on what entity. See DestinyProgressionStepDisplayEffect for slightly more info.',
        })
        .exactOptional(),
      icon: z
        .string()
        .meta({
          description:
            'If this progression step has a specific icon related to it, this is the icon to show.',
        })
        .exactOptional(),
      progressTotal: z
        .int32()
        .meta({
          description:
            'The total amount of progression points/"experience" you will need to initially reach this step. If this is the last step and the progression is repeating indefinitely (DestinyProgressionDefinition.repeatLastStep), this will also be the progress needed to level it up further by repeating this step again.',
        })
        .exactOptional(),
      rewardItems: z
        .array(z.lazy(() => DestinyDestinyItemQuantitySchema))
        .meta({ description: 'A listing of items rewarded as a result of reaching this level.' })
        .exactOptional(),
      stepName: z
        .string()
        .meta({
          description:
            'Very rarely, Progressions will have localized text describing the Level of the progression. This will be that localized text, if it exists. Otherwise, the standard appears to be to simply show the level numerically.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'This defines a single Step in a progression (which roughly equates to a level. See DestinyProgressionDefinition for caveats).',
    })

export type DestinyDefinitionsDestinyProgressionStepDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyProgressionStepDefinitionSchema
>

type DestinyDestinyItemQuantityType = {
  hasConditionalVisibility?: boolean
  itemHash?: number
  itemInstanceId?: number
  quantity?: number
}

export const DestinyDestinyItemQuantitySchema: z.ZodType<DestinyDestinyItemQuantityType> = z
  .object({
    hasConditionalVisibility: z
      .boolean()
      .meta({
        description:
          'Indicates that this item quantity may be conditionally shown or hidden, based on various sources of state. For example: server flags, account state, or character progress.',
      })
      .exactOptional(),
    itemHash: z
      .uint32()
      .meta({
        description:
          "The hash identifier for the item in question. Use it to look up the item's DestinyInventoryItemDefinition.",
      })
      .exactOptional(),
    itemInstanceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "If this quantity is referring to a specific instance of an item, this will have the item's instance ID. Normally, this will be null.",
      })
      .exactOptional(),
    quantity: z
      .int32()
      .meta({
        description:
          'The amount of the item needed/available depending on the context of where DestinyItemQuantity is being used.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Used in a number of Destiny contracts to return data about an item stack and its quantity. Can optionally return an itemInstanceId if the item is instanced - in which case, the quantity returned will be 1. If it's not... uh, let me know okay? Thanks.",
  })

export type DestinyDestinyItemQuantitySchema = z.infer<typeof DestinyDestinyItemQuantitySchema>

type DestinyDefinitionsDestinyVendorInteractionDefinitionType = {
  flavorLineOne?: string
  flavorLineTwo?: string
  headerDisplayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  instructions?: string
  interactionIndex?: number
  interactionType?: number
  questlineItemHash?: number
  replies?: z.infer<typeof DestinyDefinitionsDestinyVendorInteractionReplyDefinitionSchema>[]
  rewardBlockLabel?: string
  rewardVendorCategoryIndex?: number
  sackInteractionList?: z.infer<
    typeof DestinyDefinitionsDestinyVendorInteractionSackEntryDefinitionSchema
  >[]
  uiInteractionType?: number
  vendorCategoryIndex?: number
}

export const DestinyDefinitionsDestinyVendorInteractionDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyVendorInteractionDefinitionType> =
  z
    .object({
      flavorLineOne: z
        .string()
        .meta({ description: 'If the vendor interaction has flavor text, this is some of it.' })
        .exactOptional(),
      flavorLineTwo: z
        .string()
        .meta({ description: 'If the vendor interaction has flavor text, this is the rest of it.' })
        .exactOptional(),
      headerDisplayProperties:
        DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
          description: 'The header for the interaction dialog.',
        }).exactOptional(),
      instructions: z
        .string()
        .meta({
          description:
            'The localized text telling the player what to do when they see this dialog.',
        })
        .exactOptional(),
      interactionIndex: z
        .int32()
        .meta({
          description:
            'The position of this interaction in its parent array. Note that this is NOT content agnostic, and should not be used as such.',
        })
        .exactOptional(),
      interactionType: z
        .int32()
        .meta({
          description:
            'The enumerated version of the possible UI hints for vendor interactions, which is a little easier to grok than the hash found in uiInteractionType.',
        })
        .exactOptional(),
      questlineItemHash: z
        .uint32()
        .meta({
          description:
            "If this interaction dialog is about a quest, this is the questline related to the interaction. You can use this to show the quest overview, or even the character's status with the quest if you use it to find the character's current Quest Step by checking their inventory against this questlineItemHash's DestinyInventoryItemDefinition.setData.",
        })
        .exactOptional(),
      replies: z
        .array(DestinyDefinitionsDestinyVendorInteractionReplyDefinitionSchema)
        .meta({ description: 'The potential replies that the user can make to the interaction.' })
        .exactOptional(),
      rewardBlockLabel: z
        .string()
        .meta({
          description:
            'If this interaction is displaying rewards, this is the text to use for the header of the reward-displaying section of the interaction.',
        })
        .exactOptional(),
      rewardVendorCategoryIndex: z
        .int32()
        .meta({
          description:
            "If the vendor's reward list is sourced from one of his categories, this is the index into the category array of items to show.",
        })
        .exactOptional(),
      sackInteractionList: z
        .array(DestinyDefinitionsDestinyVendorInteractionSackEntryDefinitionSchema)
        .meta({
          description:
            'If this interaction is meant to show you sacks, this is the list of types of sacks to be shown. If empty, the interaction is not meant to show sacks.',
        })
        .exactOptional(),
      uiInteractionType: z
        .uint32()
        .meta({
          description:
            "A UI hint for the behavior of the interaction screen. This is useful to determine what type of interaction is occurring, such as a prompt to receive a rank up reward or a prompt to choose a reward for completing a quest. The hash isn't as useful as the Enum in retrospect, well what can you do. Try using interactionType instead.",
        })
        .exactOptional(),
      vendorCategoryIndex: z
        .int32()
        .meta({
          description:
            'If >= 0, this is the category of sale items to show along with this interaction dialog.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'A Vendor Interaction is a dialog shown by the vendor other than sale items or transfer screens. The vendor is showing you something, and asking you to reply to it by choosing an option or reward.',
    })

export type DestinyDefinitionsDestinyVendorInteractionDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyVendorInteractionDefinitionSchema
>

type DestinyDefinitionsDestinyVendorItemDefinitionType = {
  action?: z.infer<typeof DestinyDefinitionsDestinyVendorSaleItemActionBlockDefinitionSchema>
  categoryIndex?: number
  creationLevels?: z.infer<typeof DestinyDefinitionsDestinyItemCreationEntryLevelDefinitionSchema>[]
  currencies?: z.infer<typeof DestinyDefinitionsDestinyVendorItemQuantitySchema>[]
  displayCategory?: string
  displayCategoryIndex?: number
  exclusivity?: number
  expirationTooltip?: string
  failureIndexes?: number[]
  inventoryBucketHash?: number
  isCrm?: boolean
  isOffer?: boolean
  itemHash?: number
  maximumLevel?: number
  minimumLevel?: number
  originalCategoryIndex?: number
  purchasableScope?: number
  quantity?: number
  redirectToSaleIndexes?: number[]
  refundPolicy?: number
  refundTimeLimit?: number
  socketOverrides?: z.infer<typeof DestinyDefinitionsDestinyVendorItemSocketOverrideSchema>[]
  sortValue?: number
  unpurchasable?: boolean
  vendorItemIndex?: number
  visibilityScope?: number
}

export const DestinyDefinitionsDestinyVendorItemDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyVendorItemDefinitionType> =
  z
    .object({
      action: DestinyDefinitionsDestinyVendorSaleItemActionBlockDefinitionSchema.meta({
        description:
          'The action to be performed when purchasing the item, if it\'s not just "buy".',
      }).exactOptional(),
      categoryIndex: z
        .int32()
        .meta({
          description:
            'The index into the DestinyVendorDefinition.categories array, so you can find the category associated with this item.',
        })
        .exactOptional(),
      creationLevels: z
        .array(DestinyDefinitionsDestinyItemCreationEntryLevelDefinitionSchema)
        .meta({
          description:
            "The Default level at which the item will spawn. Almost always driven by an adjusto these days. Ideally should be singular. It's a long story how this ended up as a list, but there is always either going to be 0:1 of these entities.",
        })
        .exactOptional(),
      currencies: z
        .array(z.lazy(() => DestinyDefinitionsDestinyVendorItemQuantitySchema))
        .meta({
          description:
            'This is a pre-compiled aggregation of item value and priceOverrideList, so that we have one place to check for what the purchaser must pay for the item. Use this instead of trying to piece together the price separately.\r\nThe somewhat crappy part about this is that, now that item quantity overrides have dynamic modifiers, this will not necessarily be statically true. If you were using this instead of live data, switch to using live data.',
        })
        .exactOptional(),
      displayCategory: z
        .string()
        .meta({ description: 'The string identifier for the category selling this item.' })
        .exactOptional(),
      displayCategoryIndex: z
        .int32()
        .meta({
          description:
            'This is an index specifically into the display category, as opposed to the server-side Categories (which do not need to match or pair with each other in any way: server side categories are really just structures for common validation. Display Category will let us more easily categorize items visually)',
        })
        .exactOptional(),
      exclusivity: z
        .int32()
        .meta({
          description:
            'If this item can only be purchased by a given platform, this indicates the platform to which it is restricted.',
        })
        .exactOptional(),
      expirationTooltip: z
        .string()
        .meta({
          description:
            'If this item can expire, this is the tooltip message to show with its expiration info.',
        })
        .exactOptional(),
      failureIndexes: z
        .array(z.int32())
        .meta({
          description:
            'An list of indexes into the DestinyVendorDefinition.failureStrings array, indicating the possible failure strings that can be relevant for this item.',
        })
        .exactOptional(),
      inventoryBucketHash: z
        .uint32()
        .meta({
          description: 'The inventory bucket into which this item will be placed upon purchase.',
        })
        .exactOptional(),
      isCrm: z
        .boolean()
        .meta({
          description:
            'If this sale can only be performed as the result of receiving a CRM offer, this is true.',
        })
        .exactOptional(),
      isOffer: z
        .boolean()
        .meta({
          description:
            'If this sale can only be performed as the result of an offer check, this is true.',
        })
        .exactOptional(),
      itemHash: z
        .uint32()
        .meta({
          description:
            "The hash identifier of the item being sold (DestinyInventoryItemDefinition).\r\nNote that a vendor can sell the same item in multiple ways, so don't assume that itemHash is a unique identifier for this entity.",
        })
        .exactOptional(),
      maximumLevel: z
        .int32()
        .meta({
          description: 'The maximum character level at which this item is available for sale.',
        })
        .exactOptional(),
      minimumLevel: z
        .int32()
        .meta({
          description: 'The minimum character level at which this item is available for sale.',
        })
        .exactOptional(),
      originalCategoryIndex: z
        .int32()
        .meta({ description: 'Same as above, but for the original category indexes.' })
        .exactOptional(),
      purchasableScope: z
        .int32()
        .meta({
          description:
            "Similar to visibilityScope, it represents the most restrictive scope that determines whether the item can be purchased. It will at least be as restrictive as visibilityScope, but could be more restrictive if the item has additional purchase requirements beyond whether it is merely visible or not.\r\nSee DestinyGatingScope's documentation for more information.",
        })
        .exactOptional(),
      quantity: z
        .int32()
        .meta({
          description:
            'The amount you will recieve of the item described in itemHash if you make the purchase.',
        })
        .exactOptional(),
      redirectToSaleIndexes: z
        .array(z.int32())
        .meta({
          description:
            'If this is populated, the purchase of this item should redirect to purchasing these other items instead.',
        })
        .exactOptional(),
      refundPolicy: z
        .int32()
        .meta({
          description:
            'If this item can be refunded, this is the policy for what will be refundd, how, and in what time period.',
        })
        .exactOptional(),
      refundTimeLimit: z
        .int32()
        .meta({
          description:
            'The amount of time before refundability of the newly purchased item will expire.',
        })
        .exactOptional(),
      socketOverrides: z
        .array(z.lazy(() => DestinyDefinitionsDestinyVendorItemSocketOverrideSchema))
        .exactOptional(),
      sortValue: z
        .int32()
        .meta({
          description:
            '*if* the category this item is in supports non-default sorting, this value should represent the sorting value to use, pre-processed and ready to go.',
        })
        .exactOptional(),
      unpurchasable: z
        .boolean()
        .meta({
          description:
            "If true, this item is some sort of dummy sale item that cannot actually be purchased. It may be a display only item, or some fluff left by a content designer for testing purposes, or something that got disabled because it was a terrible idea. You get the picture. We won't know *why* it can't be purchased, only that it can't be. Sorry.\r\nThis is also only whether it's unpurchasable as a static property according to game content. There are other reasons why an item may or may not be purchasable at runtime, so even if this isn't set to True you should trust the runtime value for this sale item over the static definition if this is unset.",
        })
        .exactOptional(),
      vendorItemIndex: z
        .int32()
        .meta({
          description:
            'The index into the DestinyVendorDefinition.saleList. This is what we use to refer to items being sold throughout live and definition data.',
        })
        .exactOptional(),
      visibilityScope: z
        .int32()
        .meta({
          description:
            "The most restrictive scope that determines whether the item is available in the Vendor's inventory. See DestinyGatingScope's documentation for more information.\r\nThis can be determined by Unlock gating, or by whether or not the item has purchase level requirements (minimumLevel and maximumLevel properties).",
        })
        .exactOptional(),
    })
    .meta({ description: 'This represents an item being sold by the vendor.' })

export type DestinyDefinitionsDestinyVendorItemDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyVendorItemDefinitionSchema
>

type DestinyDefinitionsDestinyVendorItemQuantityType = {
  hasConditionalVisibility?: boolean
  itemHash?: number
  itemInstanceId?: number
  quantity?: number
}

export const DestinyDefinitionsDestinyVendorItemQuantitySchema: z.ZodType<DestinyDefinitionsDestinyVendorItemQuantityType> =
  z
    .object({
      hasConditionalVisibility: z
        .boolean()
        .meta({
          description:
            'Indicates that this item quantity may be conditionally shown or hidden, based on various sources of state. For example: server flags, account state, or character progress.',
        })
        .exactOptional(),
      itemHash: z
        .uint32()
        .meta({
          description:
            "The hash identifier for the item in question. Use it to look up the item's DestinyInventoryItemDefinition.",
        })
        .exactOptional(),
      itemInstanceId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            "If this quantity is referring to a specific instance of an item, this will have the item's instance ID. Normally, this will be null.",
        })
        .exactOptional(),
      quantity: z
        .int32()
        .meta({
          description:
            'The amount of the item needed/available depending on the context of where DestinyItemQuantity is being used.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "In addition to item quantity information for vendor prices, this also has any optional information that may exist about how the item's quantity can be modified. (unfortunately not information that is able to be read outside of the BNet servers, but it's there)",
    })

export type DestinyDefinitionsDestinyVendorItemQuantitySchema = z.infer<
  typeof DestinyDefinitionsDestinyVendorItemQuantitySchema
>

type DestinyDefinitionsDestinyVendorItemSocketOverrideType = {
  randomizedOptionsCount?: number
  singleItemHash?: number
  socketTypeHash?: number
}

export const DestinyDefinitionsDestinyVendorItemSocketOverrideSchema: z.ZodType<DestinyDefinitionsDestinyVendorItemSocketOverrideType> =
  z
    .object({
      randomizedOptionsCount: z
        .int32()
        .meta({
          description:
            "If this is greater than -1, the number of randomized plugs on this socket will be set to this quantity instead of whatever it's set to by default.",
        })
        .exactOptional(),
      singleItemHash: z
        .uint32()
        .meta({
          description:
            "If this is populated, the socket will be overridden with a specific plug.\r\nIf this isn't populated, it's being overridden by something more complicated that is only known by the Game Server and God, which means we can't tell you in advance what it'll be.",
        })
        .exactOptional(),
      socketTypeHash: z
        .uint32()
        .meta({
          description:
            'This appears to be used to select which socket ultimately gets the override defined here.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The information for how the vendor purchase should override a given socket with custom plug data.',
    })

export type DestinyDefinitionsDestinyVendorItemSocketOverrideSchema = z.infer<
  typeof DestinyDefinitionsDestinyVendorItemSocketOverrideSchema
>

type DestinyDefinitionsVendorsDestinyVendorLocationDefinitionType = {
  backgroundImagePath?: string
  destinationHash?: number
}

export const DestinyDefinitionsVendorsDestinyVendorLocationDefinitionSchema: z.ZodType<DestinyDefinitionsVendorsDestinyVendorLocationDefinitionType> =
  z
    .object({
      backgroundImagePath: z
        .string()
        .meta({
          description:
            'The relative path to the background image representing this Vendor at this location, for use in a banner.',
        })
        .exactOptional(),
      destinationHash: z
        .uint32()
        .meta({
          description:
            'The hash identifier for a Destination at which this vendor may be located. Each destination where a Vendor may exist will only ever have a single entry.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "These definitions represent vendors' locations and relevant display information at different times in the game.",
    })

export type DestinyDefinitionsVendorsDestinyVendorLocationDefinitionSchema = z.infer<
  typeof DestinyDefinitionsVendorsDestinyVendorLocationDefinitionSchema
>

type DestinyDefinitionsDirectorDestinyActivityGraphNodeDefinitionType = {
  activities?: z.infer<
    typeof DestinyDefinitionsDirectorDestinyActivityGraphNodeActivityDefinitionSchema
  >[]
  featuringStates?: z.infer<
    typeof DestinyDefinitionsDirectorDestinyActivityGraphNodeFeaturingStateDefinitionSchema
  >[]
  nodeId?: number
  overrideDisplay?: z.infer<typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema>
  position?: z.infer<typeof DestinyDefinitionsCommonDestinyPositionDefinitionSchema>
  states?: z.infer<typeof DestinyDefinitionsDirectorDestinyActivityGraphNodeStateEntrySchema>[]
}

export const DestinyDefinitionsDirectorDestinyActivityGraphNodeDefinitionSchema: z.ZodType<DestinyDefinitionsDirectorDestinyActivityGraphNodeDefinitionType> =
  z
    .object({
      activities: z
        .array(
          z.lazy(() => DestinyDefinitionsDirectorDestinyActivityGraphNodeActivityDefinitionSchema),
        )
        .meta({
          description:
            'The node may have various possible activities that could be active for it, however only one may be active at a time. See the DestinyActivityGraphNodeActivityDefinition for details.',
        })
        .exactOptional(),
      featuringStates: z
        .array(DestinyDefinitionsDirectorDestinyActivityGraphNodeFeaturingStateDefinitionSchema)
        .meta({
          description:
            'The node may have various visual accents placed on it, or styles applied. These are the list of possible styles that the Node can have. The game iterates through each, looking for the first one that passes a check of the required game/character/account state in order to show that style, and then renders the node in that style.',
        })
        .exactOptional(),
      nodeId: z
        .uint32()
        .meta({
          description:
            'An identifier for the Activity Graph Node, only guaranteed to be unique within its parent Activity Graph.',
        })
        .exactOptional(),
      overrideDisplay: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
        description:
          "The node *may* have display properties that override the active Activity's display properties.",
      }).exactOptional(),
      position: DestinyDefinitionsCommonDestinyPositionDefinitionSchema.meta({
        description: 'The position on the map for this node.',
      }).exactOptional(),
      states: z
        .array(DestinyDefinitionsDirectorDestinyActivityGraphNodeStateEntrySchema)
        .meta({
          description:
            'Represents possible states that the graph node can be in. These are combined with some checking that happens in the game client and server to determine which state is actually active at any given time.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'This is the position and other data related to nodes in the activity graph that you can click to launch activities. An Activity Graph node will only have one active Activity at a time, which will determine the activity to be launched (and, unless overrideDisplay information is provided, will also determine the tooltip and other UI related to the node)',
    })

export type DestinyDefinitionsDirectorDestinyActivityGraphNodeDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDirectorDestinyActivityGraphNodeDefinitionSchema
>

type DestinyDefinitionsDirectorDestinyActivityGraphNodeActivityDefinitionType = {
  activityHash?: number
  nodeActivityId?: number
}

export const DestinyDefinitionsDirectorDestinyActivityGraphNodeActivityDefinitionSchema: z.ZodType<DestinyDefinitionsDirectorDestinyActivityGraphNodeActivityDefinitionType> =
  z
    .object({
      activityHash: z
        .uint32()
        .meta({
          description:
            'The activity that will be activated if the user clicks on this node. Controls all activity-related information displayed on the node if it is active (the text shown in the tooltip etc)',
        })
        .exactOptional(),
      nodeActivityId: z
        .uint32()
        .meta({
          description:
            'An identifier for this node activity. It is only guaranteed to be unique within the Activity Graph.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The actual activity to be redirected to when you click on the node. Note that a node can have many Activities attached to it: but only one will be active at any given time. The list of Node Activities will be traversed, and the first one found to be active will be displayed. This way, a node can layer multiple variants of an activity on top of each other. For instance, one node can control the weekly Crucible Playlist. There are multiple possible playlists, but only one is active for the week.',
    })

export type DestinyDefinitionsDirectorDestinyActivityGraphNodeActivityDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDirectorDestinyActivityGraphNodeActivityDefinitionSchema
>

type DestinyConstantsDestinyEnvironmentLocationMappingType = {
  activationSource?: string
  activityHash?: number
  itemHash?: number
  locationHash?: number
  objectiveHash?: number
}

export const DestinyConstantsDestinyEnvironmentLocationMappingSchema: z.ZodType<DestinyConstantsDestinyEnvironmentLocationMappingType> =
  z.object({
    activationSource: z
      .string()
      .meta({
        description:
          'A hint that the UI uses to figure out how this location is activated by the player.',
      })
      .exactOptional(),
    activityHash: z
      .uint32()
      .meta({
        description:
          "If this is populated, this is the activity you have to be playing in order to see this location appear because of this mapping. (theoretically, a location can have multiple mappings, and some might require you to be in a specific activity when others don't)",
      })
      .exactOptional(),
    itemHash: z
      .uint32()
      .meta({
        description:
          "If this is populated, it is the item that you must possess for this location to be active because of this mapping. (theoretically, a location can have multiple mappings, and some might require an item while others don't)",
      })
      .exactOptional(),
    locationHash: z
      .uint32()
      .meta({ description: 'The location that is revealed on the director by this mapping.' })
      .exactOptional(),
    objectiveHash: z
      .uint32()
      .meta({ description: 'If this is populated, this is an objective related to the location.' })
      .exactOptional(),
  })

export type DestinyConstantsDestinyEnvironmentLocationMappingSchema = z.infer<
  typeof DestinyConstantsDestinyEnvironmentLocationMappingSchema
>

type DestinyDefinitionsDestinyActivityChallengeDefinitionType = {
  dummyRewards?: z.infer<typeof DestinyDestinyItemQuantitySchema>[]
  objectiveHash?: number
}

export const DestinyDefinitionsDestinyActivityChallengeDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyActivityChallengeDefinitionType> =
  z
    .object({
      dummyRewards: z
        .array(z.lazy(() => DestinyDestinyItemQuantitySchema))
        .meta({
          description:
            'The rewards as they\'re represented in the UI. Note that they generally link to "dummy" items that give a summary of rewards rather than direct, real items themselves.\r\nIf the quantity is 0, don\'t show the quantity.',
        })
        .exactOptional(),
      objectiveHash: z
        .uint32()
        .meta({
          description:
            'The hash for the Objective that matches this challenge. Use it to look up the DestinyObjectiveDefinition.',
        })
        .exactOptional(),
    })
    .meta({
      description: 'Represents a reference to a Challenge, which for now is just an Objective.',
    })

export type DestinyDefinitionsDestinyActivityChallengeDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyActivityChallengeDefinitionSchema
>

type DestinyDefinitionsDestinyActivityLoadoutRequirementSetType = {
  requirements?: z.infer<typeof DestinyDefinitionsDestinyActivityLoadoutRequirementSchema>[]
}

export const DestinyDefinitionsDestinyActivityLoadoutRequirementSetSchema: z.ZodType<DestinyDefinitionsDestinyActivityLoadoutRequirementSetType> =
  z.object({
    requirements: z
      .array(z.lazy(() => DestinyDefinitionsDestinyActivityLoadoutRequirementSchema))
      .meta({
        description:
          'The set of requirements that will be applied on the activity if this requirement set is active.',
      })
      .exactOptional(),
  })

export type DestinyDefinitionsDestinyActivityLoadoutRequirementSetSchema = z.infer<
  typeof DestinyDefinitionsDestinyActivityLoadoutRequirementSetSchema
>

type DestinyDefinitionsDestinyActivityLoadoutRequirementType = {
  allowedEquippedItemHashes?: number[]
  allowedWeaponSubTypes?: number[]
  equipmentSlotHash?: number
}

export const DestinyDefinitionsDestinyActivityLoadoutRequirementSchema: z.ZodType<DestinyDefinitionsDestinyActivityLoadoutRequirementType> =
  z.object({
    allowedEquippedItemHashes: z.array(z.uint32()).exactOptional(),
    allowedWeaponSubTypes: z
      .array(
        z
          .int32()
          .meta({
            description:
              'This Enumeration further classifies items by more specific categorizations than DestinyItemType. The "Sub-Type" is where we classify and categorize items one step further in specificity: "Auto Rifle" instead of just "Weapon" for example, or "Vanguard Bounty" instead of merely "Bounty".\r\nThese sub-types are provided for historical compatibility with Destiny 1, but an ideal alternative is to use DestinyItemCategoryDefinitions and the DestinyItemDefinition.itemCategories property instead. Item Categories allow for arbitrary hierarchies of specificity, and for items to belong to multiple categories across multiple hierarchies simultaneously. For this enum, we pick a single type as a "best guess" fit.\r\nNOTE: This is not all of the item types available, and some of these are holdovers from Destiny 1 that may or may not still exist.',
          }),
      )
      .exactOptional(),
    equipmentSlotHash: z.uint32().exactOptional(),
  })

export type DestinyDefinitionsDestinyActivityLoadoutRequirementSchema = z.infer<
  typeof DestinyDefinitionsDestinyActivityLoadoutRequirementSchema
>

type DestinyDefinitionsDestinyActivityPlaylistItemDefinitionType = {
  activityHash?: number
  activityModeHashes?: number[]
  activityModeTypes?: number[]
  directActivityModeHash?: number
  directActivityModeType?:
    | '0'
    | '2'
    | '3'
    | '4'
    | '5'
    | '6'
    | '7'
    | '9'
    | '10'
    | '11'
    | '12'
    | '13'
    | '15'
    | '16'
    | '17'
    | '18'
    | '19'
    | '20'
    | '21'
    | '22'
    | '24'
    | '25'
    | '26'
    | '27'
    | '28'
    | '29'
    | '30'
    | '31'
    | '32'
    | '37'
    | '38'
    | '39'
    | '40'
    | '41'
    | '42'
    | '43'
    | '44'
    | '45'
    | '46'
    | '47'
    | '48'
    | '49'
    | '50'
    | '51'
    | '52'
    | '53'
    | '54'
    | '55'
    | '56'
    | '57'
    | '58'
    | '59'
    | '60'
    | '61'
    | '62'
    | '63'
    | '64'
    | '65'
    | '66'
    | '67'
    | '68'
    | '69'
    | '70'
    | '71'
    | '72'
    | '73'
    | '74'
    | '75'
    | '76'
    | '77'
    | '78'
    | '79'
    | '80'
    | '81'
    | '82'
    | '83'
    | '84'
    | '85'
    | '86'
    | '87'
    | '88'
    | '89'
    | '90'
    | '91'
}

export const DestinyDefinitionsDestinyActivityPlaylistItemDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyActivityPlaylistItemDefinitionType> =
  z
    .object({
      activityHash: z
        .uint32()
        .meta({
          description:
            'The hash identifier of the Activity that can be played. Use it to look up the DestinyActivityDefinition.',
        })
        .exactOptional(),
      activityModeHashes: z
        .array(z.uint32())
        .meta({ description: 'The hash identifiers for Activity Modes relevant to this entry.' })
        .exactOptional(),
      activityModeTypes: z
        .array(
          z
            .int32()
            .meta({
              description:
                "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
            }),
        )
        .meta({
          description:
            "The activity modes - if any - in enum form. Because we can't seem to escape the enums.",
        })
        .exactOptional(),
      directActivityModeHash: z
        .uint32()
        .meta({
          description:
            'If this playlist entry had an activity mode directly defined on it, this will be the hash of that mode.',
        })
        .exactOptional(),
      directActivityModeType: z
        .union([
          z.literal('0'),
          z.literal('2'),
          z.literal('3'),
          z.literal('4'),
          z.literal('5'),
          z.literal('6'),
          z.literal('7'),
          z.literal('9'),
          z.literal('10'),
          z.literal('11'),
          z.literal('12'),
          z.literal('13'),
          z.literal('15'),
          z.literal('16'),
          z.literal('17'),
          z.literal('18'),
          z.literal('19'),
          z.literal('20'),
          z.literal('21'),
          z.literal('22'),
          z.literal('24'),
          z.literal('25'),
          z.literal('26'),
          z.literal('27'),
          z.literal('28'),
          z.literal('29'),
          z.literal('30'),
          z.literal('31'),
          z.literal('32'),
          z.literal('37'),
          z.literal('38'),
          z.literal('39'),
          z.literal('40'),
          z.literal('41'),
          z.literal('42'),
          z.literal('43'),
          z.literal('44'),
          z.literal('45'),
          z.literal('46'),
          z.literal('47'),
          z.literal('48'),
          z.literal('49'),
          z.literal('50'),
          z.literal('51'),
          z.literal('52'),
          z.literal('53'),
          z.literal('54'),
          z.literal('55'),
          z.literal('56'),
          z.literal('57'),
          z.literal('58'),
          z.literal('59'),
          z.literal('60'),
          z.literal('61'),
          z.literal('62'),
          z.literal('63'),
          z.literal('64'),
          z.literal('65'),
          z.literal('66'),
          z.literal('67'),
          z.literal('68'),
          z.literal('69'),
          z.literal('70'),
          z.literal('71'),
          z.literal('72'),
          z.literal('73'),
          z.literal('74'),
          z.literal('75'),
          z.literal('76'),
          z.literal('77'),
          z.literal('78'),
          z.literal('79'),
          z.literal('80'),
          z.literal('81'),
          z.literal('82'),
          z.literal('83'),
          z.literal('84'),
          z.literal('85'),
          z.literal('86'),
          z.literal('87'),
          z.literal('88'),
          z.literal('89'),
          z.literal('90'),
          z.literal('91'),
        ])
        .meta({
          description:
            'If the playlist entry had an activity mode directly defined on it, this will be the enum value of that mode.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'If the activity is a playlist, this is the definition for a specific entry in the playlist: a single possible combination of Activity and Activity Mode that can be chosen.',
    })

export type DestinyDefinitionsDestinyActivityPlaylistItemDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyActivityPlaylistItemDefinitionSchema
>

type DestinyDefinitionsDestinyActivityRewardDefinitionType = {
  rewardItems?: z.infer<typeof DestinyDestinyItemQuantitySchema>[]
  rewardText?: string
}

export const DestinyDefinitionsDestinyActivityRewardDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyActivityRewardDefinitionType> =
  z
    .object({
      rewardItems: z
        .array(z.lazy(() => DestinyDestinyItemQuantitySchema))
        .meta({
          description:
            'The "Items provided" in the reward. This is almost always a pointer to a DestinyInventoryItemDefintion for an item that you can\'t actually earn in-game, but that has name/description/icon information for the vague concept of the rewards you will receive. This is because the actual reward generation is non-deterministic and extremely complicated, so the best the game can do is tell you what you\'ll get in vague terms. And so too shall we.\r\nInteresting trivia: you actually *do* earn these items when you complete the activity. They go into a single-slot bucket on your profile, which is how you see the pop-ups of these rewards when you complete an activity that match these "dummy" items. You can even see them if you look at the last one you earned in your profile-level inventory through the BNet API! Who said reading documentation is a waste of time?',
        })
        .exactOptional(),
      rewardText: z
        .string()
        .meta({ description: 'The header for the reward set, if any.' })
        .exactOptional(),
    })
    .meta({
      description:
        'Activities can refer to one or more sets of tooltip-friendly reward data. These are the definitions for those tooltip friendly rewards.',
    })

export type DestinyDefinitionsDestinyActivityRewardDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyActivityRewardDefinitionSchema
>

type DestinyDefinitionsDestinyObjectiveDisplayPropertiesType = {
  activityHash?: number
  displayOnItemPreviewScreen?: boolean
}

export const DestinyDefinitionsDestinyObjectiveDisplayPropertiesSchema: z.ZodType<DestinyDefinitionsDestinyObjectiveDisplayPropertiesType> =
  z.object({
    activityHash: z
      .uint32()
      .meta({
        description:
          'The activity associated with this objective in the context of this item, if any.',
      })
      .exactOptional(),
    displayOnItemPreviewScreen: z
      .boolean()
      .meta({ description: 'If true, the game shows this objective on item preview screens.' })
      .exactOptional(),
  })

export type DestinyDefinitionsDestinyObjectiveDisplayPropertiesSchema = z.infer<
  typeof DestinyDefinitionsDestinyObjectiveDisplayPropertiesSchema
>

type DestinyDefinitionsItemsDestinyItemPlugDefinitionType = {
  alternatePlugStyle?: number
  alternateUiPlugLabel?: string
  enabledMaterialRequirementHash?: number
  enabledRules?: z.infer<typeof DestinyDefinitionsItemsDestinyPlugRuleDefinitionSchema>[]
  energyCapacity?: z.infer<typeof DestinyDefinitionsItemsDestinyEnergyCapacityEntrySchema>
  energyCost?: z.infer<typeof DestinyDefinitionsItemsDestinyEnergyCostEntrySchema>
  insertionMaterialRequirementHash?: number
  insertionRules?: z.infer<typeof DestinyDefinitionsItemsDestinyPlugRuleDefinitionSchema>[]
  isDummyPlug?: boolean
  onActionRecreateSelf?: boolean
  parentItemOverride?: z.infer<typeof DestinyDefinitionsItemsDestinyParentItemOverrideSchema>
  plugAvailability?: number
  plugCategoryHash?: number
  plugCategoryIdentifier?: string
  plugStyle?: number
  previewItemOverrideHash?: number
  uiPlugLabel?: string
}

export const DestinyDefinitionsItemsDestinyItemPlugDefinitionSchema: z.ZodType<DestinyDefinitionsItemsDestinyItemPlugDefinitionType> =
  z
    .object({
      alternatePlugStyle: z
        .int32()
        .meta({
          description:
            'The alternate plug of the plug: only applies when the item is in states that only the server can know about and control, unfortunately. See AlternateUiPlugLabel for the related label info.',
        })
        .exactOptional(),
      alternateUiPlugLabel: z
        .string()
        .meta({
          description:
            'If the plug meets certain state requirements, it may have an alternative label applied to it. This is the alternative label that will be applied in such a situation.',
        })
        .exactOptional(),
      enabledMaterialRequirementHash: z
        .uint32()
        .meta({
          description:
            "It's not enough for the plug to be inserted. It has to be enabled as well. For it to be enabled, it may require materials. This is the hash identifier for the DestinyMaterialRequirementSetDefinition for those requirements, if there is one.",
        })
        .exactOptional(),
      enabledRules: z
        .array(DestinyDefinitionsItemsDestinyPlugRuleDefinitionSchema)
        .meta({
          description:
            'The rules around whether the plug, once inserted, is enabled and providing its benefits.\r\nThe live data DestinyItemPlugComponent.enableFailIndexes will be an index into this array, so you can pull out the failure strings appropriate for the user.',
        })
        .exactOptional(),
      energyCapacity: DestinyDefinitionsItemsDestinyEnergyCapacityEntrySchema.meta({
        description:
          'IF not null, this plug provides Energy capacity to the item in which it is socketed. In Armor 2.0 for example, is implemented in a similar way to Masterworks, where visually it\'s a single area of the UI being clicked on to "Upgrade" to higher energy levels, but it\'s actually socketing new plugs.',
      }).exactOptional(),
      energyCost: DestinyDefinitionsItemsDestinyEnergyCostEntrySchema.meta({
        description:
          'IF not null, this plug has an energy cost. This contains the details of that cost.',
      }).exactOptional(),
      insertionMaterialRequirementHash: z
        .uint32()
        .meta({
          description:
            'If inserting this plug requires materials, this is the hash identifier for looking up the DestinyMaterialRequirementSetDefinition for those requirements.',
        })
        .exactOptional(),
      insertionRules: z
        .array(DestinyDefinitionsItemsDestinyPlugRuleDefinitionSchema)
        .meta({
          description:
            "The rules around when this plug can be inserted into a socket, aside from the socket's individual restrictions.\r\nThe live data DestinyItemPlugComponent.insertFailIndexes will be an index into this array, so you can pull out the failure strings appropriate for the user.",
        })
        .exactOptional(),
      isDummyPlug: z
        .boolean()
        .meta({
          description:
            "If TRUE, this plug is used for UI display purposes only, and doesn't have any interesting effects of its own.",
        })
        .exactOptional(),
      onActionRecreateSelf: z
        .boolean()
        .meta({
          description:
            'If you successfully socket the item, this will determine whether or not you get "refunded" on the plug.',
        })
        .exactOptional(),
      parentItemOverride: DestinyDefinitionsItemsDestinyParentItemOverrideSchema.meta({
        description:
          'Do you ever get the feeling that a system has become so overburdened by edge cases that it probably should have become some other system entirely? So do I!\r\nIn totally unrelated news, Plugs can now override properties of their parent items. This is some of the relevant definition data for those overrides.\r\nIf this is populated, it will have the override data to be applied when this plug is applied to an item.',
      }).exactOptional(),
      plugAvailability: z
        .int32()
        .meta({
          description:
            'Indicates the rules about when this plug can be used. See the PlugAvailabilityMode enumeration for more information!',
        })
        .exactOptional(),
      plugCategoryHash: z
        .uint32()
        .meta({
          description:
            'The hash for the plugCategoryIdentifier. You can use this instead if you wish: I put both in the definition for debugging purposes.',
        })
        .exactOptional(),
      plugCategoryIdentifier: z
        .string()
        .meta({
          description:
            "The string identifier for the plug's category. Use the socket's DestinySocketTypeDefinition.plugWhitelist to determine whether this plug can be inserted into the socket.",
        })
        .exactOptional(),
      plugStyle: z.int32().exactOptional(),
      previewItemOverrideHash: z
        .uint32()
        .meta({
          description:
            "In the game, if you're inspecting a plug item directly, this will be the item shown with the plug attached. Look up the DestinyInventoryItemDefinition for this hash for the item.",
        })
        .exactOptional(),
      uiPlugLabel: z
        .string()
        .meta({
          description:
            "Plugs can have arbitrary, UI-defined identifiers that the UI designers use to determine the style applied to plugs. Unfortunately, we have neither a definitive list of these labels nor advance warning of when new labels might be applied or how that relates to how they get rendered. If you want to, you can refer to known labels to change your own styles: but know that new ones can be created arbitrarily, and we have no way of associating the labels with any specific UI style guidance... you'll have to piece that together on your end. Or do what we do, and just show plugs more generically, without specialized styles.",
        })
        .exactOptional(),
    })
    .meta({
      description:
        "If an item is a Plug, its DestinyInventoryItemDefinition.plug property will be populated with an instance of one of these bad boys.\r\nThis gives information about when it can be inserted, what the plug's category is (and thus whether it is compatible with a socket... see DestinySocketTypeDefinition for information about Plug Categories and socket compatibility), whether it is enabled and other Plug info.",
    })

export type DestinyDefinitionsItemsDestinyItemPlugDefinitionSchema = z.infer<
  typeof DestinyDefinitionsItemsDestinyItemPlugDefinitionSchema
>

type DestinyDefinitionsDestinyItemPreviewBlockDefinitionType = {
  artifactHash?: number
  derivedItemCategories?: z.infer<
    typeof DestinyDefinitionsItemsDestinyDerivedItemCategoryDefinitionSchema
  >[]
  previewActionString?: string
  previewVendorHash?: number
  screenStyle?: string
}

export const DestinyDefinitionsDestinyItemPreviewBlockDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemPreviewBlockDefinitionType> =
  z
    .object({
      artifactHash: z
        .uint32()
        .meta({
          description:
            'If this item should show you Artifact information when you preview it, this is the hash identifier of the DestinyArtifactDefinition for the artifact whose data should be shown.',
        })
        .exactOptional(),
      derivedItemCategories: z
        .array(DestinyDefinitionsItemsDestinyDerivedItemCategoryDefinitionSchema)
        .meta({
          description:
            'This is a list of the items being previewed, categorized in the same way as they are in the preview UI.',
        })
        .exactOptional(),
      previewActionString: z
        .string()
        .meta({
          description:
            'If the preview has an associated action (like "Open"), this will be the localized string for that action.',
        })
        .exactOptional(),
      previewVendorHash: z
        .uint32()
        .meta({
          description:
            'If the preview data is derived from a fake "Preview" Vendor, this will be the hash identifier for the DestinyVendorDefinition of that fake vendor.',
        })
        .exactOptional(),
      screenStyle: z
        .string()
        .meta({
          description:
            "A string that the game UI uses as a hint for which detail screen to show for the item. You, too, can leverage this for your own custom screen detail views. Note, however, that these are arbitrarily defined by designers: there's no guarantees of a fixed, known number of these - so fall back to something reasonable if you don't recognize it.",
        })
        .exactOptional(),
    })
    .meta({
      description:
        "Items like Sacks or Boxes can have items that it shows in-game when you view details that represent the items you can obtain if you use or acquire the item.\r\nThis defines those categories, and gives some insights into that data's source.",
    })

export type DestinyDefinitionsDestinyItemPreviewBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemPreviewBlockDefinitionSchema
>

type DestinyDefinitionsArtifactsDestinyArtifactDefinitionType = {
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  hash?: number
  index?: number
  redacted?: boolean
  tiers?: z.infer<typeof DestinyDefinitionsArtifactsDestinyArtifactTierDefinitionSchema>[]
  translationBlock?: z.infer<typeof DestinyDefinitionsDestinyItemTranslationBlockDefinitionSchema>
}

export const DestinyDefinitionsArtifactsDestinyArtifactDefinitionSchema: z.ZodType<DestinyDefinitionsArtifactsDestinyArtifactDefinitionType> =
  z
    .object({
      displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
        description:
          'Any basic display info we know about the Artifact. Currently sourced from a related inventory item, but the source of this data is subject to change.',
      }).exactOptional(),
      hash: z
        .uint32()
        .meta({
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        })
        .exactOptional(),
      index: z
        .int32()
        .meta({ description: 'The index of the entity as it was found in the investment tables.' })
        .exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        })
        .exactOptional(),
      tiers: z
        .array(z.lazy(() => DestinyDefinitionsArtifactsDestinyArtifactTierDefinitionSchema))
        .meta({
          description:
            'Any Tier/Rank data related to this artifact, listed in display order.  Currently sourced from a Vendor, but this source is subject to change.',
        })
        .exactOptional(),
      translationBlock: z
        .lazy(() => DestinyDefinitionsDestinyItemTranslationBlockDefinitionSchema)
        .meta({
          description:
            "Any Geometry/3D info we know about the Artifact. Currently sourced from a related inventory item's gearset information, but the source of this data is subject to change.",
        })
        .exactOptional(),
    })
    .meta({
      description:
        "Represents known info about a Destiny Artifact.\r\nWe cannot guarantee that artifact definitions will be immutable between seasons - in fact, we've been told that they will be replaced between seasons. But this definition is built both to minimize the amount of lookups for related data that have to occur, and is built in hope that, if this plan changes, we will be able to accommodate it more easily.",
    })

export type DestinyDefinitionsArtifactsDestinyArtifactDefinitionSchema = z.infer<
  typeof DestinyDefinitionsArtifactsDestinyArtifactDefinitionSchema
>

type DestinyDefinitionsArtifactsDestinyArtifactTierDefinitionType = {
  displayTitle?: string
  items?: z.infer<typeof DestinyDefinitionsArtifactsDestinyArtifactTierItemDefinitionSchema>[]
  minimumUnlockPointsUsedRequirement?: number
  progressRequirementMessage?: string
  tierHash?: number
}

export const DestinyDefinitionsArtifactsDestinyArtifactTierDefinitionSchema: z.ZodType<DestinyDefinitionsArtifactsDestinyArtifactTierDefinitionType> =
  z.object({
    displayTitle: z
      .string()
      .meta({ description: 'The human readable title of this tier, if any.' })
      .exactOptional(),
    items: z
      .array(z.lazy(() => DestinyDefinitionsArtifactsDestinyArtifactTierItemDefinitionSchema))
      .meta({ description: 'The items that can be earned within this tier.' })
      .exactOptional(),
    minimumUnlockPointsUsedRequirement: z
      .int32()
      .meta({
        description:
          'The minimum number of "unlock points" that you must have used before you can unlock items from this tier.',
      })
      .exactOptional(),
    progressRequirementMessage: z
      .string()
      .meta({
        description:
          'A string representing the localized minimum requirement text for this Tier, if any.',
      })
      .exactOptional(),
    tierHash: z
      .uint32()
      .meta({ description: 'An identifier, unique within the Artifact, for this specific tier.' })
      .exactOptional(),
  })

export type DestinyDefinitionsArtifactsDestinyArtifactTierDefinitionSchema = z.infer<
  typeof DestinyDefinitionsArtifactsDestinyArtifactTierDefinitionSchema
>

type DestinyDefinitionsArtifactsDestinyArtifactTierItemDefinitionType = { itemHash?: number }

export const DestinyDefinitionsArtifactsDestinyArtifactTierItemDefinitionSchema: z.ZodType<DestinyDefinitionsArtifactsDestinyArtifactTierItemDefinitionType> =
  z.object({
    itemHash: z
      .uint32()
      .meta({
        description:
          'The identifier of the Plug Item unlocked by activating this item in the Artifact.',
      })
      .exactOptional(),
  })

export type DestinyDefinitionsArtifactsDestinyArtifactTierItemDefinitionSchema = z.infer<
  typeof DestinyDefinitionsArtifactsDestinyArtifactTierItemDefinitionSchema
>

type DestinyDefinitionsDestinyItemTranslationBlockDefinitionType = {
  arrangements?: z.infer<typeof DestinyDefinitionsDestinyGearArtArrangementReferenceSchema>[]
  customDyes?: z.infer<typeof DestinyDyeReferenceSchema>[]
  defaultDyes?: z.infer<typeof DestinyDyeReferenceSchema>[]
  hasGeometry?: boolean
  lockedDyes?: z.infer<typeof DestinyDyeReferenceSchema>[]
  weaponPatternHash?: number
  weaponPatternIdentifier?: string
}

export const DestinyDefinitionsDestinyItemTranslationBlockDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemTranslationBlockDefinitionType> =
  z
    .object({
      arrangements: z
        .array(z.lazy(() => DestinyDefinitionsDestinyGearArtArrangementReferenceSchema))
        .exactOptional(),
      customDyes: z.array(DestinyDyeReferenceSchema).exactOptional(),
      defaultDyes: z.array(DestinyDyeReferenceSchema).exactOptional(),
      hasGeometry: z.boolean().exactOptional(),
      lockedDyes: z.array(DestinyDyeReferenceSchema).exactOptional(),
      weaponPatternHash: z.uint32().exactOptional(),
      weaponPatternIdentifier: z.string().exactOptional(),
    })
    .meta({
      description: 'This Block defines the rendering data associated with the item, if any.',
    })

export type DestinyDefinitionsDestinyItemTranslationBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemTranslationBlockDefinitionSchema
>

type DestinyDefinitionsDestinyGearArtArrangementReferenceType = {
  artArrangementHash?: number
  classHash?: number
}

export const DestinyDefinitionsDestinyGearArtArrangementReferenceSchema: z.ZodType<DestinyDefinitionsDestinyGearArtArrangementReferenceType> =
  z.object({
    artArrangementHash: z.uint32().exactOptional(),
    classHash: z.uint32().exactOptional(),
  })

export type DestinyDefinitionsDestinyGearArtArrangementReferenceSchema = z.infer<
  typeof DestinyDefinitionsDestinyGearArtArrangementReferenceSchema
>

type DestinyDefinitionsDestinyClassDefinitionType = {
  classType?: number
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  genderedClassNames?: { [key: string]: string }
  genderedClassNamesByGenderHash?: { [key: string]: string }
  hash?: number
  index?: number
  mentorVendorHash?: number
  redacted?: boolean
}

export const DestinyDefinitionsDestinyClassDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyClassDefinitionType> =
  z
    .object({
      classType: z
        .int32()
        .meta({
          description:
            "In Destiny 1, we added a convenience Enumeration for referring to classes. We've kept it, though mostly for posterity. This is the enum value for this definition's class.",
        })
        .exactOptional(),
      displayProperties:
        DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
      genderedClassNames: z
        .record(z.string(), z.string())
        .meta({
          description:
            "A localized string referring to the singular form of the Class's name when referred to in gendered form. Keyed by the DestinyGender.",
        })
        .exactOptional(),
      genderedClassNamesByGenderHash: z.record(z.string(), z.string()).exactOptional(),
      hash: z
        .uint32()
        .meta({
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        })
        .exactOptional(),
      index: z
        .int32()
        .meta({ description: 'The index of the entity as it was found in the investment tables.' })
        .exactOptional(),
      mentorVendorHash: z
        .uint32()
        .meta({
          description:
            "Mentors don't really mean anything anymore. Don't expect this to be populated.",
        })
        .exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Defines a Character Class in Destiny 2. These are types of characters you can play, like Titan, Warlock, and Hunter.',
    })

export type DestinyDefinitionsDestinyClassDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyClassDefinitionSchema
>

type DestinyDefinitionsDestinyItemQualityBlockDefinitionType = {
  currentVersion?: number
  displayVersionWatermarkIcons?: string[]
  infusionCategoryHash?: number
  infusionCategoryHashes?: number[]
  infusionCategoryName?: string
  itemLevels?: number[]
  progressionLevelRequirementHash?: number
  qualityLevel?: number
  versions?: z.infer<typeof DestinyDefinitionsDestinyItemVersionDefinitionSchema>[]
}

export const DestinyDefinitionsDestinyItemQualityBlockDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemQualityBlockDefinitionType> =
  z
    .object({
      currentVersion: z
        .uint32()
        .meta({ description: 'The latest version available for this item.' })
        .exactOptional(),
      displayVersionWatermarkIcons: z
        .array(z.string())
        .meta({ description: 'Icon overlays to denote the item version and power cap status.' })
        .exactOptional(),
      infusionCategoryHash: z
        .uint32()
        .meta({
          description:
            'The hash identifier for the infusion. It does not map to a Definition entity.\r\nDEPRECATED: Items can now have multiple infusion categories. Please use infusionCategoryHashes instead.',
        })
        .exactOptional(),
      infusionCategoryHashes: z
        .array(z.uint32())
        .meta({
          description:
            "If any one of these hashes matches any value in another item's infusionCategoryHashes, the two can infuse with each other.",
        })
        .exactOptional(),
      infusionCategoryName: z
        .string()
        .meta({
          description:
            'The string identifier for this item\'s "infusability", if any. \r\nItems that match the same infusionCategoryName are allowed to infuse with each other.\r\nDEPRECATED: Items can now have multiple infusion categories. Please use infusionCategoryHashes instead.',
        })
        .exactOptional(),
      itemLevels: z
        .array(z.int32())
        .meta({
          description:
            'The "base" defined level of an item. This is a list because, in theory, each Expansion could define its own base level for an item.\r\nIn practice, not only was that never done in Destiny 1, but now this isn\'t even populated at all. When it\'s not populated, the level at which it spawns has to be inferred by Reward information, of which BNet receives an imperfect view and will only be reliable on instanced data as a result.',
        })
        .exactOptional(),
      progressionLevelRequirementHash: z
        .uint32()
        .meta({
          description:
            'An item can refer to pre-set level requirements. They are defined in DestinyProgressionLevelRequirementDefinition, and you can use this hash to find the appropriate definition.',
        })
        .exactOptional(),
      qualityLevel: z
        .int32()
        .meta({
          description:
            "qualityLevel is used in combination with the item's level to calculate stats like Attack and Defense. It plays a role in that calculation, but not nearly as large as itemLevel does.",
        })
        .exactOptional(),
      versions: z
        .array(DestinyDefinitionsDestinyItemVersionDefinitionSchema)
        .meta({ description: 'The list of versions available for this item.' })
        .exactOptional(),
    })
    .meta({
      description:
        'An item\'s "Quality" determines its calculated stats. The Level at which the item spawns is combined with its "qualityLevel" along with some additional calculations to determine the value of those stats.\r\nIn Destiny 2, most items don\'t have default item levels and quality, making this property less useful: these apparently are almost always determined by the complex mechanisms of the Reward system rather than statically. They are still provided here in case they are still useful for people. This also contains some information about Infusion.',
    })

export type DestinyDefinitionsDestinyItemQualityBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemQualityBlockDefinitionSchema
>

type DestinyDefinitionsProgressionDestinyProgressionLevelRequirementDefinitionType = {
  hash?: number
  index?: number
  progressionHash?: number
  redacted?: boolean
  requirementCurve?: z.infer<typeof InterpolationInterpolationPointFloatSchema>[]
}

export const DestinyDefinitionsProgressionDestinyProgressionLevelRequirementDefinitionSchema: z.ZodType<DestinyDefinitionsProgressionDestinyProgressionLevelRequirementDefinitionType> =
  z
    .object({
      hash: z
        .uint32()
        .meta({
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        })
        .exactOptional(),
      index: z
        .int32()
        .meta({ description: 'The index of the entity as it was found in the investment tables.' })
        .exactOptional(),
      progressionHash: z
        .uint32()
        .meta({
          description:
            'The progression whose level should be used to determine the level requirement.\r\nLook up the DestinyProgressionDefinition with this hash for more information about the progression in question.',
        })
        .exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        })
        .exactOptional(),
      requirementCurve: z
        .array(InterpolationInterpolationPointFloatSchema)
        .meta({
          description:
            "A curve of level requirements, weighted by the related progressions' level.\r\nInterpolate against this curve with the character's progression level to determine what the level requirement of the generated item that is using this data will be.",
        })
        .exactOptional(),
    })
    .meta({
      description:
        "These are pre-constructed collections of data that can be used to determine the Level Requirement for an item given a Progression to be tested (such as the Character's level).\r\nFor instance, say a character receives a new Auto Rifle, and that Auto Rifle's DestinyInventoryItemDefinition.quality.progressionLevelRequirementHash property is pointing at one of these DestinyProgressionLevelRequirementDefinitions. Let's pretend also that the progressionHash it is pointing at is the Character Level progression. In that situation, the character's level will be used to interpolate a value in the requirementCurve property. The value picked up from that interpolation will be the required level for the item.",
    })

export type DestinyDefinitionsProgressionDestinyProgressionLevelRequirementDefinitionSchema =
  z.infer<typeof DestinyDefinitionsProgressionDestinyProgressionLevelRequirementDefinitionSchema>

type DestinyDefinitionsSeasonsDestinySeasonDefinitionType = {
  artifactItemHash?: number
  backgroundImagePath?: string
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  endDate?: string
  hash?: number
  index?: number
  preview?: z.infer<typeof DestinyDefinitionsSeasonsDestinySeasonPreviewDefinitionSchema>
  redacted?: boolean
  sealPresentationNodeHash?: number
  seasonNumber?: number
  seasonPassHash?: number
  seasonPassProgressionHash?: number
  seasonalChallengesPresentationNodeHash?: number
  startDate?: string
}

export const DestinyDefinitionsSeasonsDestinySeasonDefinitionSchema: z.ZodType<DestinyDefinitionsSeasonsDestinySeasonDefinitionType> =
  z
    .object({
      artifactItemHash: z.uint32().exactOptional(),
      backgroundImagePath: z.string().exactOptional(),
      displayProperties:
        DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
      endDate: z.iso.datetime({ offset: true }).exactOptional(),
      hash: z
        .uint32()
        .meta({
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        })
        .exactOptional(),
      index: z
        .int32()
        .meta({ description: 'The index of the entity as it was found in the investment tables.' })
        .exactOptional(),
      preview: DestinyDefinitionsSeasonsDestinySeasonPreviewDefinitionSchema.meta({
        description:
          'Optional - Defines the promotional text, images, and links to preview this season.',
      }).exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        })
        .exactOptional(),
      sealPresentationNodeHash: z.uint32().exactOptional(),
      seasonNumber: z.int32().exactOptional(),
      seasonPassHash: z.uint32().exactOptional(),
      seasonPassProgressionHash: z.uint32().exactOptional(),
      seasonalChallengesPresentationNodeHash: z.uint32().exactOptional(),
      startDate: z.iso.datetime({ offset: true }).exactOptional(),
    })
    .meta({
      description:
        'Defines a canonical "Season" of Destiny: a range of a few months where the game highlights certain challenges, provides new loot, has new Clan-related rewards and celebrates various seasonal events.',
    })

export type DestinyDefinitionsSeasonsDestinySeasonDefinitionSchema = z.infer<
  typeof DestinyDefinitionsSeasonsDestinySeasonDefinitionSchema
>

type DestinyDefinitionsSeasonsDestinySeasonPassDefinitionType = {
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  hash?: number
  index?: number
  prestigeProgressionHash?: number
  redacted?: boolean
  rewardProgressionHash?: number
}

export const DestinyDefinitionsSeasonsDestinySeasonPassDefinitionSchema: z.ZodType<DestinyDefinitionsSeasonsDestinySeasonPassDefinitionType> =
  z.object({
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    prestigeProgressionHash: z
      .uint32()
      .meta({
        description:
          "I know what you're thinking, but I promise we're not going to duplicate and drown you. Instead, we're giving you sweet, sweet power bonuses.\r\n Prestige progression is further progression that you can make on the Season pass after you gain max ranks, that will ultimately increase your power/light level over the theoretical limit.",
      })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
    rewardProgressionHash: z
      .uint32()
      .meta({
        description:
          'This is the progression definition related to the progression for the initial levels 1-100 that provide item rewards for the Season pass. Further experience after you reach the limit is provided in the "Prestige" progression referred to by prestigeProgressionHash.',
      })
      .exactOptional(),
  })

export type DestinyDefinitionsSeasonsDestinySeasonPassDefinitionSchema = z.infer<
  typeof DestinyDefinitionsSeasonsDestinySeasonPassDefinitionSchema
>

type DestinyDefinitionsDestinyItemSetBlockDefinitionType = {
  itemList?: z.infer<typeof DestinyDefinitionsDestinyItemSetBlockEntryDefinitionSchema>[]
  questLineDescription?: string
  questLineName?: string
  questStepSummary?: string
  requireOrderedSetItemAdd?: boolean
  setIsFeatured?: boolean
  setType?: string
}

export const DestinyDefinitionsDestinyItemSetBlockDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemSetBlockDefinitionType> =
  z
    .object({
      itemList: z
        .array(z.lazy(() => DestinyDefinitionsDestinyItemSetBlockEntryDefinitionSchema))
        .meta({
          description:
            'A collection of hashes of set items, for items such as Quest Metadata items that possess this data.',
        })
        .exactOptional(),
      questLineDescription: z
        .string()
        .meta({
          description: 'The description of the quest line that this quest step is a part of.',
        })
        .exactOptional(),
      questLineName: z
        .string()
        .meta({ description: 'The name of the quest line that this quest step is a part of.' })
        .exactOptional(),
      questStepSummary: z
        .string()
        .meta({ description: 'An additional summary of this step in the quest line.' })
        .exactOptional(),
      requireOrderedSetItemAdd: z
        .boolean()
        .meta({
          description:
            'If true, items in the set can only be added in increasing order, and adding an item will remove any previous item. For Quests, this is by necessity true. Only one quest step is present at a time, and previous steps are removed as you advance in the quest.',
        })
        .exactOptional(),
      setIsFeatured: z
        .boolean()
        .meta({ description: 'If true, the UI should treat this quest as "featured"' })
        .exactOptional(),
      setType: z
        .string()
        .meta({
          description:
            'A string identifier we can use to attempt to identify the category of the Quest.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Primarily for Quests, this is the definition of properties related to the item if it is a quest and its various quest steps.',
    })

export type DestinyDefinitionsDestinyItemSetBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemSetBlockDefinitionSchema
>

type DestinyDefinitionsDestinyItemSetBlockEntryDefinitionType = {
  itemHash?: number
  trackingValue?: number
}

export const DestinyDefinitionsDestinyItemSetBlockEntryDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemSetBlockEntryDefinitionType> =
  z
    .object({
      itemHash: z
        .uint32()
        .meta({
          description:
            'This is the hash identifier for a DestinyInventoryItemDefinition representing this quest step.',
        })
        .exactOptional(),
      trackingValue: z
        .int32()
        .meta({
          description:
            "Used for tracking which step a user reached. These values will be populated in the user's internal state, which we expose externally as a more usable DestinyQuestStatus object. If this item has been obtained, this value will be set in trackingUnlockValueHash.",
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Defines a particular entry in an ItemSet (AKA a particular Quest Step in a Quest)',
    })

export type DestinyDefinitionsDestinyItemSetBlockEntryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemSetBlockEntryDefinitionSchema
>

type DestinyDefinitionsDestinyItemSocketBlockDefinitionType = {
  detail?: string
  intrinsicSockets?: z.infer<
    typeof DestinyDefinitionsDestinyItemIntrinsicSocketEntryDefinitionSchema
  >[]
  socketCategories?: z.infer<typeof DestinyDefinitionsDestinyItemSocketCategoryDefinitionSchema>[]
  socketEntries?: z.infer<typeof DestinyDefinitionsDestinyItemSocketEntryDefinitionSchema>[]
}

export const DestinyDefinitionsDestinyItemSocketBlockDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemSocketBlockDefinitionType> =
  z
    .object({
      detail: z
        .string()
        .meta({
          description:
            'This was supposed to be a string that would give per-item details about sockets. In practice, it turns out that all this ever has is the localized word "details". ... that\'s lame, but perhaps it will become something cool in the future.',
        })
        .exactOptional(),
      intrinsicSockets: z
        .array(z.lazy(() => DestinyDefinitionsDestinyItemIntrinsicSocketEntryDefinitionSchema))
        .meta({
          description:
            'Each intrinsic (or immutable/permanent) socket on an item is defined here, along with the plug that is permanently affixed to the socket.',
        })
        .exactOptional(),
      socketCategories: z
        .array(DestinyDefinitionsDestinyItemSocketCategoryDefinitionSchema)
        .meta({
          description:
            'A convenience property, that refers to the sockets in the "sockets" property, pre-grouped by category and ordered in the manner that they should be grouped in the UI. You could form this yourself with the existing data, but why would you want to? Enjoy life man.',
        })
        .exactOptional(),
      socketEntries: z
        .array(z.lazy(() => DestinyDefinitionsDestinyItemSocketEntryDefinitionSchema))
        .meta({
          description:
            'Each non-intrinsic (or mutable) socket on an item is defined here. Check inside for more info.',
        })
        .exactOptional(),
    })
    .meta({ description: 'If defined, the item has at least one socket.' })

export type DestinyDefinitionsDestinyItemSocketBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemSocketBlockDefinitionSchema
>

type DestinyDefinitionsDestinyItemIntrinsicSocketEntryDefinitionType = {
  defaultVisible?: boolean
  plugItemHash?: number
  socketTypeHash?: number
}

export const DestinyDefinitionsDestinyItemIntrinsicSocketEntryDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemIntrinsicSocketEntryDefinitionType> =
  z
    .object({
      defaultVisible: z
        .boolean()
        .meta({
          description:
            'If true, then this socket is visible in the item\'s "default" state. If you have an instance, you should always check the runtime state, as that can override this visibility setting: but if you\'re looking at the item on a conceptual level, this property can be useful for hiding data such as legacy sockets - which remain defined on items for infrastructure purposes, but can be confusing for users to see.',
        })
        .exactOptional(),
      plugItemHash: z
        .uint32()
        .meta({
          description: 'Indicates the plug that is intrinsically inserted into this socket.',
        })
        .exactOptional(),
      socketTypeHash: z
        .uint32()
        .meta({ description: 'Indicates the type of this intrinsic socket.' })
        .exactOptional(),
    })
    .meta({
      description:
        'Represents a socket that has a plug associated with it intrinsically. This is useful for situations where the weapon needs to have a visual plug/Mod on it, but that plug/Mod should never change.',
    })

export type DestinyDefinitionsDestinyItemIntrinsicSocketEntryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemIntrinsicSocketEntryDefinitionSchema
>

type DestinyDefinitionsDestinyItemSocketEntryDefinitionType = {
  defaultVisible?: boolean
  hidePerksInItemTooltip?: boolean
  plugSources?: number
  preventInitializationOnVendorPurchase?: boolean
  randomizedPlugSetHash?: number
  reusablePlugItems?: z.infer<
    typeof DestinyDefinitionsDestinyItemSocketEntryPlugItemDefinitionSchema
  >[]
  reusablePlugSetHash?: number
  singleInitialItemHash?: number
  socketTypeHash?: number
}

export const DestinyDefinitionsDestinyItemSocketEntryDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemSocketEntryDefinitionType> =
  z
    .object({
      defaultVisible: z
        .boolean()
        .meta({
          description:
            'If true, then this socket is visible in the item\'s "default" state. If you have an instance, you should always check the runtime state, as that can override this visibility setting: but if you\'re looking at the item on a conceptual level, this property can be useful for hiding data such as legacy sockets - which remain defined on items for infrastructure purposes, but can be confusing for users to see.',
        })
        .exactOptional(),
      hidePerksInItemTooltip: z
        .boolean()
        .meta({
          description:
            "If this is true, the perks provided by this socket shouldn't be shown in the item's tooltip. This might be useful if it's providing a hidden bonus, or if the bonus is less important than other benefits on the item.",
        })
        .exactOptional(),
      plugSources: z
        .int32()
        .meta({
          description:
            "Indicates where you should go to get plugs for this socket. This will affect how you populate your UI, as well as what plugs are valid for this socket. It's an alternative to having to check for the existence of certain properties (reusablePlugItems for example) to infer where plugs should come from.",
        })
        .exactOptional(),
      preventInitializationOnVendorPurchase: z
        .boolean()
        .meta({
          description:
            'If this is true, then the socket will not be initialized with a plug if the item is purchased from a Vendor.\r\nRemember that Vendors are much more than conceptual vendors: they include "Collection Kiosks" and other entities. See DestinyVendorDefinition for more information.',
        })
        .exactOptional(),
      randomizedPlugSetHash: z
        .uint32()
        .meta({
          description:
            'This field replaces "randomizedPlugItems" as of Shadowkeep launch. If a socket has randomized plugs, this is a pointer to the set of plugs that could be used, as defined in DestinyPlugSetDefinition.\r\n If null, the item has no randomized plugs.',
        })
        .exactOptional(),
      reusablePlugItems: z
        .array(z.lazy(() => DestinyDefinitionsDestinyItemSocketEntryPlugItemDefinitionSchema))
        .meta({
          description:
            'This is a list of pre-determined plugs that can *always* be plugged into this socket, without the character having the plug in their inventory.\r\nIf this list is populated, you will not be allowed to plug an arbitrary item in the socket: you will only be able to choose from one of these reusable plugs.',
        })
        .exactOptional(),
      reusablePlugSetHash: z
        .uint32()
        .meta({
          description:
            "If this socket's plugs come from a reusable DestinyPlugSetDefinition, this is the identifier for that set. We added this concept to reduce some major duplication that's going to come from sockets as replacements for what was once implemented as large sets of items and kiosks (like Emotes).\r\n As of Shadowkeep, these will come up much more frequently and be driven by game content rather than custom curation.",
        })
        .exactOptional(),
      singleInitialItemHash: z
        .uint32()
        .meta({
          description:
            'If a valid hash, this is the hash identifier for the DestinyInventoryItemDefinition representing the Plug that will be initially inserted into the item on item creation. Otherwise, this Socket will either start without a plug inserted, or will have one randomly inserted.',
        })
        .exactOptional(),
      socketTypeHash: z
        .uint32()
        .meta({
          description:
            'All sockets have a type, and this is the hash identifier for this particular type. Use it to look up the DestinySocketTypeDefinition: read there for more information on how socket types affect the behavior of the socket.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The definition information for a specific socket on an item. This will determine how the socket behaves in-game.',
    })

export type DestinyDefinitionsDestinyItemSocketEntryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemSocketEntryDefinitionSchema
>

type DestinyDefinitionsSocketsDestinyPlugSetDefinitionType = {
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  hash?: number
  index?: number
  isFakePlugSet?: boolean
  redacted?: boolean
  reusablePlugItems?: z.infer<
    typeof DestinyDefinitionsDestinyItemSocketEntryPlugItemRandomizedDefinitionSchema
  >[]
}

export const DestinyDefinitionsSocketsDestinyPlugSetDefinitionSchema: z.ZodType<DestinyDefinitionsSocketsDestinyPlugSetDefinitionType> =
  z
    .object({
      displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
        description:
          'If you want to show these plugs in isolation, these are the display properties for them.',
      }).exactOptional(),
      hash: z
        .uint32()
        .meta({
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        })
        .exactOptional(),
      index: z
        .int32()
        .meta({ description: 'The index of the entity as it was found in the investment tables.' })
        .exactOptional(),
      isFakePlugSet: z
        .boolean()
        .meta({
          description:
            'Mostly for our debugging or reporting bugs, BNet is making "fake" plug sets in a desperate effort to reduce socket sizes.\r\n If this is true, the plug set was generated by BNet: if it looks wrong, that\'s a good indicator that it\'s bungie.net that fucked this up.',
        })
        .exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        })
        .exactOptional(),
      reusablePlugItems: z
        .array(
          z.lazy(() => DestinyDefinitionsDestinyItemSocketEntryPlugItemRandomizedDefinitionSchema),
        )
        .meta({
          description:
            'This is a list of pre-determined plugs that can be plugged into this socket, without the character having the plug in their inventory.\r\nIf this list is populated, you will not be allowed to plug an arbitrary item in the socket: you will only be able to choose from one of these reusable plugs.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Sometimes, we have large sets of reusable plugs that are defined identically and thus can (and in some cases, are so large that they *must*) be shared across the places where they are used. These are the definitions for those reusable sets of plugs. \r\n See DestinyItemSocketEntryDefinition.plugSource and reusablePlugSetHash for the relationship between these reusable plug sets and the sockets that leverage them (for starters, Emotes).\r\n As of the release of Shadowkeep (Late 2019), these will begin to be sourced from game content directly - which means there will be many more of them, but it also means we may not get all data that we used to get for them.\r\n DisplayProperties, in particular, will no longer be guaranteed to contain valid information. We will make a best effort to guess what ought to be populated there where possible, but it will be invalid for many/most plug sets.',
    })

export type DestinyDefinitionsSocketsDestinyPlugSetDefinitionSchema = z.infer<
  typeof DestinyDefinitionsSocketsDestinyPlugSetDefinitionSchema
>

type DestinyDefinitionsDestinyItemSocketEntryPlugItemRandomizedDefinitionType = {
  craftingRequirements?: z.infer<typeof DestinyDefinitionsDestinyPlugItemCraftingRequirementsSchema>
  currentlyCanRoll?: boolean
  plugItemHash?: number
}

export const DestinyDefinitionsDestinyItemSocketEntryPlugItemRandomizedDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemSocketEntryPlugItemRandomizedDefinitionType> =
  z.object({
    craftingRequirements: z
      .lazy(() => DestinyDefinitionsDestinyPlugItemCraftingRequirementsSchema)
      .exactOptional(),
    currentlyCanRoll: z
      .boolean()
      .meta({
        description:
          'Indicates if the plug can be rolled on the current version of the item. For example, older versions of weapons may have plug rolls that are no longer possible on the current versions.',
      })
      .exactOptional(),
    plugItemHash: z
      .uint32()
      .meta({
        description:
          'The hash identifier of a DestinyInventoryItemDefinition representing the plug that can be inserted.',
      })
      .exactOptional(),
  })

export type DestinyDefinitionsDestinyItemSocketEntryPlugItemRandomizedDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemSocketEntryPlugItemRandomizedDefinitionSchema
>

type DestinyDefinitionsDestinyPlugItemCraftingRequirementsType = {
  materialRequirementHashes?: number[]
  requiredLevel?: number
  unlockRequirements?: z.infer<
    typeof DestinyDefinitionsDestinyPlugItemCraftingUnlockRequirementSchema
  >[]
}

export const DestinyDefinitionsDestinyPlugItemCraftingRequirementsSchema: z.ZodType<DestinyDefinitionsDestinyPlugItemCraftingRequirementsType> =
  z.object({
    materialRequirementHashes: z.array(z.uint32()).exactOptional(),
    requiredLevel: z
      .int32()
      .meta({ description: "If the plug has a known level requirement, it'll be available here." })
      .exactOptional(),
    unlockRequirements: z
      .array(DestinyDefinitionsDestinyPlugItemCraftingUnlockRequirementSchema)
      .exactOptional(),
  })

export type DestinyDefinitionsDestinyPlugItemCraftingRequirementsSchema = z.infer<
  typeof DestinyDefinitionsDestinyPlugItemCraftingRequirementsSchema
>

type DestinyDefinitionsDestinyItemSocketEntryPlugItemDefinitionType = { plugItemHash?: number }

export const DestinyDefinitionsDestinyItemSocketEntryPlugItemDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemSocketEntryPlugItemDefinitionType> =
  z
    .object({
      plugItemHash: z
        .uint32()
        .meta({
          description:
            'The hash identifier of a DestinyInventoryItemDefinition representing the plug that can be inserted.',
        })
        .exactOptional(),
    })
    .meta({
      description: 'The definition of a known, reusable plug that can be applied to a socket.',
    })

export type DestinyDefinitionsDestinyItemSocketEntryPlugItemDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemSocketEntryPlugItemDefinitionSchema
>

type DestinyDefinitionsDestinyItemSourceBlockDefinitionType = {
  exclusive?: number
  sourceHashes?: number[]
  sources?: z.infer<typeof DestinyDefinitionsSourcesDestinyItemSourceDefinitionSchema>[]
  vendorSources?: z.infer<typeof DestinyDefinitionsDestinyItemVendorSourceReferenceSchema>[]
}

export const DestinyDefinitionsDestinyItemSourceBlockDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemSourceBlockDefinitionType> =
  z
    .object({
      exclusive: z
        .int32()
        .meta({
          description:
            'If we found that this item is exclusive to a specific platform, this will be set to the BungieMembershipType enumeration that matches that platform.',
        })
        .exactOptional(),
      sourceHashes: z
        .array(z.uint32())
        .meta({
          description:
            'The list of hash identifiers for Reward Sources that hint where the item can be found (DestinyRewardSourceDefinition).',
        })
        .exactOptional(),
      sources: z
        .array(DestinyDefinitionsSourcesDestinyItemSourceDefinitionSchema)
        .meta({
          description:
            'A collection of details about the stats that were computed for the ways we found that the item could be spawned.',
        })
        .exactOptional(),
      vendorSources: z
        .array(z.lazy(() => DestinyDefinitionsDestinyItemVendorSourceReferenceSchema))
        .meta({
          description: 'A denormalized reference back to vendors that potentially sell this item.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Data about an item\'s "sources": ways that the item can be obtained.' })

export type DestinyDefinitionsDestinyItemSourceBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemSourceBlockDefinitionSchema
>

type DestinyDefinitionsDestinyItemVendorSourceReferenceType = {
  vendorHash?: number
  vendorItemIndexes?: number[]
}

export const DestinyDefinitionsDestinyItemVendorSourceReferenceSchema: z.ZodType<DestinyDefinitionsDestinyItemVendorSourceReferenceType> =
  z
    .object({
      vendorHash: z
        .uint32()
        .meta({ description: 'The identifier for the vendor that may sell this item.' })
        .exactOptional(),
      vendorItemIndexes: z
        .array(z.int32())
        .meta({
          description:
            'The Vendor sale item indexes that represent the sale information for this item. The same vendor may sell an item in multiple "ways", hence why this is a list. (for instance, a weapon may be "sold" as a reward in a quest, for Glimmer, and for Masterwork Cores: each of those ways would be represented by a different vendor sale item with a different index)',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Represents that a vendor could sell this item, and provides a quick link to that vendor and sale item.\r\n Note that we do not and cannot make a guarantee that the vendor will ever *actually* sell this item, only that the Vendor has a definition that indicates it *could* be sold.\r\n Note also that a vendor may sell the same item in multiple "ways", which means there may be multiple vendorItemIndexes for a single Vendor hash.',
    })

export type DestinyDefinitionsDestinyItemVendorSourceReferenceSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemVendorSourceReferenceSchema
>

type DestinyDefinitionsDestinyItemTalentGridBlockDefinitionType = {
  buildName?: string
  hudDamageType?: number
  hudIcon?: string
  itemDetailString?: string
  talentGridHash?: number
}

export const DestinyDefinitionsDestinyItemTalentGridBlockDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemTalentGridBlockDefinitionType> =
  z
    .object({
      buildName: z
        .string()
        .meta({
          description:
            'A shortcut string identifier for the "build" in question, if this talent grid has an associated build. Doesn\'t map to anything we can expose at the moment.',
        })
        .exactOptional(),
      hudDamageType: z
        .int32()
        .meta({
          description:
            'If the talent grid implies a damage type, this is the enum value for that damage type.',
        })
        .exactOptional(),
      hudIcon: z
        .string()
        .meta({
          description:
            "If the talent grid has a special icon that's shown in the game UI (like builds, funny that), this is the identifier for that icon. Sadly, we don't actually get that icon right now. I'll be looking to replace this with a path to the actual icon itself.",
        })
        .exactOptional(),
      itemDetailString: z
        .string()
        .meta({
          description:
            'This is meant to be a subtitle for looking at the talent grid. In practice, somewhat frustratingly, this always merely says the localized word for "Details". Great. Maybe it\'ll have more if talent grids ever get used for more than builds and subclasses again.',
        })
        .exactOptional(),
      talentGridHash: z
        .uint32()
        .meta({
          description:
            'The hash identifier of the DestinyTalentGridDefinition attached to this item.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'This defines information that can only come from a talent grid on an item. Items mostly have negligible talent grid data these days, but instanced items still retain grids as a source for some of this common information.\r\nBuilds/Subclasses are the only items left that still have talent grids with meaningful Nodes.',
    })

export type DestinyDefinitionsDestinyItemTalentGridBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemTalentGridBlockDefinitionSchema
>

type DestinyDefinitionsDestinyTalentGridDefinitionType = {
  exclusiveSets?: z.infer<typeof DestinyDefinitionsDestinyTalentNodeExclusiveSetDefinitionSchema>[]
  gridLevelPerColumn?: number
  groups?: { [key: string]: z.infer<typeof DestinyDefinitionsDestinyTalentExclusiveGroupSchema> }
  hash?: number
  independentNodeIndexes?: number[]
  index?: number
  maxGridLevel?: number
  nodeCategories?: z.infer<typeof DestinyDefinitionsDestinyTalentNodeCategorySchema>[]
  nodes?: z.infer<typeof DestinyDefinitionsDestinyTalentNodeDefinitionSchema>[]
  progressionHash?: number
  redacted?: boolean
}

export const DestinyDefinitionsDestinyTalentGridDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyTalentGridDefinitionType> =
  z
    .object({
      exclusiveSets: z
        .array(DestinyDefinitionsDestinyTalentNodeExclusiveSetDefinitionSchema)
        .meta({
          description:
            'Talent Nodes can exist in "exclusive sets": these are sets of nodes in which only a single node in the set can be activated at any given time. Activating a node in this set will automatically deactivate the other nodes in the set (referred to as a "Swap").\r\nIf a node in the exclusive set has already been activated, the game will not charge you materials to activate another node in the set, even if you have never activated it before, because you already paid the cost to activate one node in the set.\r\nNot to be confused with Exclusive Groups. (how the heck do we NOT get confused by that? Jeez) See the groups property for information about that only-tangentially-related concept.',
        })
        .exactOptional(),
      gridLevelPerColumn: z
        .int32()
        .meta({
          description:
            'The meaning of this has been lost in the sands of time: it still exists as a property, but appears to be unused in the modern UI of talent grids. It used to imply that each visual "column" of talent nodes required identical progression levels in order to be activated. Returning this value in case it is still useful to someone? Perhaps it\'s just a bit of interesting history.',
        })
        .exactOptional(),
      groups: z
        .record(z.string(), DestinyDefinitionsDestinyTalentExclusiveGroupSchema)
        .meta({
          description:
            'Talent Nodes can have "Exclusive Groups". These are not to be confused with Exclusive Sets (see exclusiveSets property).\r\nLook at the definition of DestinyTalentExclusiveGroup for more information and how they work. These groups are keyed by the "groupHash" from DestinyTalentExclusiveGroup.',
        })
        .exactOptional(),
      hash: z
        .uint32()
        .meta({
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        })
        .exactOptional(),
      independentNodeIndexes: z
        .array(z.int32())
        .meta({
          description:
            'This is a quick reference to the indexes of nodes that are not part of exclusive sets. Handy for knowing which talent nodes can only be activated directly, rather than via swapping.',
        })
        .exactOptional(),
      index: z
        .int32()
        .meta({ description: 'The index of the entity as it was found in the investment tables.' })
        .exactOptional(),
      maxGridLevel: z
        .int32()
        .meta({
          description:
            'The maximum possible level of the Talent Grid: at this level, any nodes are allowed to be activated.',
        })
        .exactOptional(),
      nodeCategories: z
        .array(DestinyDefinitionsDestinyTalentNodeCategorySchema)
        .meta({
          description:
            'BNet wants to show talent nodes grouped by similar purpose with localized titles. This is the ordered list of those categories: if you want to show nodes by category, you can iterate over this list, render the displayProperties for the category as the title, and then iterate over the talent nodes referenced by the category to show the related nodes.\r\nNote that this is different from Exclusive Groups or Sets, because these categories also incorporate "Independent" nodes that belong to neither sets nor groups. These are purely for visual grouping of nodes rather than functional grouping.',
        })
        .exactOptional(),
      nodes: z
        .array(z.lazy(() => DestinyDefinitionsDestinyTalentNodeDefinitionSchema))
        .meta({
          description:
            'The list of Talent Nodes on the Grid (recall that Nodes themselves are really just locations in the UI to show whatever their current Step is. You will only know the current step for a node by retrieving instanced data through platform calls to the API that return DestinyItemTalentGridComponent).',
        })
        .exactOptional(),
      progressionHash: z
        .uint32()
        .meta({
          description:
            "The hash identifier of the Progression (DestinyProgressionDefinition) that drives whether and when Talent Nodes can be activated on the Grid. Items will have instances of this Progression, and will gain experience that will eventually cause the grid to increase in level. As the grid's level increases, it will cross the threshold where nodes can be activated. See DestinyTalentGridStepDefinition's activation requirements for more information.",
        })
        .exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The time has unfortunately come to talk about Talent Grids.\r\nTalent Grids are the most complex and unintuitive part of the Destiny Definition data. Grab a cup of coffee before we begin, I can wait.\r\nTalent Grids were the primary way that items could be customized in Destiny 1. In Destiny 2, for now, talent grids have become exclusively used by Subclass/Build items: but the system is still in place for it to be used by items should the direction change back toward talent grids.\r\nTalent Grids have Nodes: the visual circles on the talent grid detail screen that have icons and can be activated if you meet certain requirements and pay costs. The actual visual data and effects, however, are driven by the "Steps" on Talent Nodes. Any given node will have 1:M of these steps, and the specific step that will be considered the "current" step (and thus the dictator of all benefits, visual state, and activation requirements on the Node) will almost always not be determined until an instance of the item is created. This is how, in Destiny 1, items were able to have such a wide variety of what users saw as "Perks": they were actually Talent Grids with nodes that had a wide variety of Steps, randomly chosen at the time of item creation.\r\nNow that Talent Grids are used exclusively by subclasses and builds, all of the properties within still apply: but there are additional visual elements on the Subclass/Build screens that are superimposed on top of the talent nodes. Unfortunately, BNet doesn\'t have this data: if you want to build a subclass screen, you will have to provide your own "decorative" assets, such as the visual connectors between nodes and the fancy colored-fire-bathed character standing behind the nodes.\r\nDestinyInventoryItem.talentGrid.talentGridHash defines an item\'s linked Talent Grid, which brings you to this definition that contains enough satic data about talent grids to make your head spin. These *must* be combined with instanced data - found when live data returns DestinyItemTalentGridComponent - in order to derive meaning. The instanced data will reference nodes and steps within these definitions, which you will then have to look up in the definition and combine with the instanced data to give the user the visual representation of their item\'s talent grid.',
    })

export type DestinyDefinitionsDestinyTalentGridDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyTalentGridDefinitionSchema
>

type DestinyDefinitionsDestinyTalentNodeDefinitionType = {
  autoUnlocks?: boolean
  binaryPairNodeIndex?: number
  column?: number
  exclusiveWithNodeHashes?: number[]
  groupHash?: number
  ignoreForCompletion?: boolean
  isRandom?: boolean
  isRandomRepurchasable?: boolean
  lastStepRepeats?: boolean
  layoutIdentifier?: string
  loreHash?: number
  nodeHash?: number
  nodeIndex?: number
  nodeStyleIdentifier?: string
  prerequisiteNodeIndexes?: number[]
  randomActivationRequirement?: z.infer<
    typeof DestinyDefinitionsDestinyNodeActivationRequirementSchema
  >
  randomStartProgressionBarAtProgression?: number
  row?: number
  steps?: z.infer<typeof DestinyDefinitionsDestinyNodeStepDefinitionSchema>[]
}

export const DestinyDefinitionsDestinyTalentNodeDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyTalentNodeDefinitionType> =
  z
    .object({
      autoUnlocks: z
        .boolean()
        .meta({
          description:
            "If true, this node will automatically unlock when the Talent Grid's level reaches the required level of the current step of this node.",
        })
        .exactOptional(),
      binaryPairNodeIndex: z
        .int32()
        .meta({
          description:
            'At one point, Talent Nodes supported the idea of "Binary Pairs": nodes that overlapped each other visually, and where activating one deactivated the other. They ended up not being used, mostly because Exclusive Sets are *almost* a superset of this concept, but the potential for it to be used still exists in theory.\r\nIf this is ever used, this will be the index into the DestinyTalentGridDefinition.nodes property for the node that is the binary pair match to this node. Activating one deactivates the other.',
        })
        .exactOptional(),
      column: z
        .int32()
        .meta({
          description:
            'The visual "column" where the node should be shown in the UI. If negative, the node is hidden.',
        })
        .exactOptional(),
      exclusiveWithNodeHashes: z
        .array(z.uint32())
        .meta({
          description:
            'The nodeHash values for nodes that are in an Exclusive Set with this node.\r\nSee DestinyTalentGridDefinition.exclusiveSets for more info about exclusive sets.\r\nAgain, note that these are nodeHashes and *not* nodeIndexes.',
        })
        .exactOptional(),
      groupHash: z
        .uint32()
        .meta({
          description:
            'As of Destiny 2, nodes can exist as part of "Exclusive Groups". These differ from exclusive sets in that, within the group, many nodes can be activated. But the act of activating any node in the group will cause "opposing" nodes (nodes in groups that are not allowed to be activated at the same time as this group) to deactivate.\r\nSee DestinyTalentExclusiveGroup for more information on the details. This is an identifier for this node\'s group, if it is part of one.',
        })
        .exactOptional(),
      ignoreForCompletion: z
        .boolean()
        .meta({
          description:
            'Comes from the talent grid node style: if true, then this node should be ignored for determining whether the grid is complete.',
        })
        .exactOptional(),
      isRandom: z
        .boolean()
        .meta({
          description:
            "If this is true, the node's step is determined randomly rather than the first step being chosen.",
        })
        .exactOptional(),
      isRandomRepurchasable: z
        .boolean()
        .meta({
          description:
            'If this is true, the node can be "re-rolled" to acquire a different random current step. This is not used, but still exists for a theoretical future of talent grids.',
        })
        .exactOptional(),
      lastStepRepeats: z
        .boolean()
        .meta({
          description:
            "At one point, Nodes were going to be able to be activated multiple times, changing the current step and potentially piling on multiple effects from the previously activated steps. This property would indicate if the last step could be activated multiple times. \r\nThis is not currently used, but it isn't out of the question that this could end up being used again in a theoretical future.",
        })
        .exactOptional(),
      layoutIdentifier: z
        .string()
        .meta({
          description:
            'A string identifier for a custom visual layout to apply to this talent node. Unfortunately, we do not have any data for rendering these custom layouts. It will be up to you to interpret these strings and change your UI if you want to have custom UI matching these layouts.',
        })
        .exactOptional(),
      loreHash: z
        .uint32()
        .meta({
          description:
            'Talent nodes can be associated with a piece of Lore, generally rendered in a tooltip. This is the hash identifier of the lore element to show, if there is one to be show.',
        })
        .exactOptional(),
      nodeHash: z
        .uint32()
        .meta({
          description:
            'The hash identifier for the node, which unfortunately is also content version dependent but can be (and ideally, should be) used instead of the nodeIndex to uniquely identify the node.\r\nThe two exist side-by-side for backcompat reasons due to the Great Talent Node Restructuring of Destiny 1, and I ran out of time to remove one of them and standardize on the other. Sorry!',
        })
        .exactOptional(),
      nodeIndex: z
        .int32()
        .meta({
          description:
            'The index into the DestinyTalentGridDefinition\'s "nodes" property where this node is located. Used to uniquely identify the node within the Talent Grid. Note that this is content version dependent: make sure you have the latest version of content before trying to use these properties.',
        })
        .exactOptional(),
      nodeStyleIdentifier: z
        .string()
        .meta({
          description:
            'Comes from the talent grid node style: this identifier should be used to determine how to render the node in the UI.',
        })
        .exactOptional(),
      prerequisiteNodeIndexes: z
        .array(z.int32())
        .meta({
          description:
            'Indexes into the DestinyTalentGridDefinition.nodes property for any nodes that must be activated before this one is allowed to be activated.\r\nI would have liked to change this to hashes for Destiny 2, but we have run out of time.',
        })
        .exactOptional(),
      randomActivationRequirement: z
        .lazy(() => DestinyDefinitionsDestinyNodeActivationRequirementSchema)
        .meta({
          description:
            'At one point, you were going to be able to repurchase talent nodes that had random steps, to "re-roll" the current step of the node (and thus change the properties of your item). This was to be the activation requirement for performing that re-roll.\r\nThe system still exists to do this, as far as I know, so it may yet come back around!',
        })
        .exactOptional(),
      randomStartProgressionBarAtProgression: z
        .int32()
        .meta({
          description:
            "If the node's step is randomly selected, this is the amount of the Talent Grid's progression experience at which the progression bar for the node should be shown.",
        })
        .exactOptional(),
      row: z
        .int32()
        .meta({
          description:
            'The visual "row" where the node should be shown in the UI. If negative, then the node is hidden.',
        })
        .exactOptional(),
      steps: z
        .array(z.lazy(() => DestinyDefinitionsDestinyNodeStepDefinitionSchema))
        .meta({
          description:
            'At this point, "steps" have been obfuscated into conceptual entities, aggregating the underlying notions of "properties" and "true steps".\r\nIf you need to know a step as it truly exists - such as when recreating Node logic when processing Vendor data - you\'ll have to use the "realSteps" property below.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Talent Grids on items have Nodes. These nodes have positions in the talent grid\'s UI, and contain "Steps" (DestinyTalentNodeStepDefinition), one of whom will be the "Current" step.\r\nThe Current Step determines the visual properties of the node, as well as what the node grants when it is activated.\r\nSee DestinyTalentGridDefinition for a more complete overview of how Talent Grids work, and how they are used in Destiny 2 (and how they were used in Destiny 1).',
    })

export type DestinyDefinitionsDestinyTalentNodeDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyTalentNodeDefinitionSchema
>

type DestinyDefinitionsDestinyNodeActivationRequirementType = {
  gridLevel?: number
  materialRequirementHashes?: number[]
}

export const DestinyDefinitionsDestinyNodeActivationRequirementSchema: z.ZodType<DestinyDefinitionsDestinyNodeActivationRequirementType> =
  z
    .object({
      gridLevel: z
        .int32()
        .meta({
          description:
            "The Progression level on the Talent Grid required to activate this node.\r\nSee DestinyTalentGridDefinition.progressionHash for the related Progression, and read DestinyProgressionDefinition's documentation to learn more about Progressions.",
        })
        .exactOptional(),
      materialRequirementHashes: z
        .array(z.uint32())
        .meta({
          description:
            "The list of hash identifiers for material requirement sets: materials that are required for the node to be activated. See DestinyMaterialRequirementSetDefinition for more information about material requirements.\r\nIn this case, only a single DestinyMaterialRequirementSetDefinition will be chosen from this list, and we won't know which one will be chosen until an instance of the item is created.",
        })
        .exactOptional(),
    })
    .meta({
      description:
        "Talent nodes have requirements that must be met before they can be activated.\r\nThis describes the material costs, the Level of the Talent Grid's progression required, and other conditional information that limits whether a talent node can be activated.",
    })

export type DestinyDefinitionsDestinyNodeActivationRequirementSchema = z.infer<
  typeof DestinyDefinitionsDestinyNodeActivationRequirementSchema
>

type DestinyDefinitionsDestinyNodeStepDefinitionType = {
  activationRequirement?: z.infer<typeof DestinyDefinitionsDestinyNodeActivationRequirementSchema>
  affectsLevel?: boolean
  affectsQuality?: boolean
  canActivateNextStep?: boolean
  damageType?: number
  damageTypeHash?: number
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  interactionDescription?: string
  isNextStepRandom?: boolean
  nextStepIndex?: number
  nodeStepHash?: number
  perkHashes?: number[]
  socketReplacements?: z.infer<typeof DestinyDefinitionsDestinyNodeSocketReplaceResponseSchema>[]
  startProgressionBarAtProgress?: number
  statHashes?: number[]
  stepGroups?: z.infer<typeof DestinyDefinitionsDestinyTalentNodeStepGroupsSchema>
  stepIndex?: number
}

export const DestinyDefinitionsDestinyNodeStepDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyNodeStepDefinitionType> =
  z
    .object({
      activationRequirement: z
        .lazy(() => DestinyDefinitionsDestinyNodeActivationRequirementSchema)
        .meta({
          description:
            "If the step has requirements for activation (they almost always do, if nothing else than for the Talent Grid's Progression to have reached a certain level), they will be defined here.",
        })
        .exactOptional(),
      affectsLevel: z
        .boolean()
        .meta({
          description:
            'If true, this step can affect the level of the item. See DestinyInventoryItemDefintion for more information about item levels and their effect on stats.',
        })
        .exactOptional(),
      affectsQuality: z
        .boolean()
        .meta({
          description:
            "If this is true, the step affects the item's Quality in some way. See DestinyInventoryItemDefinition for more information about the meaning of Quality. I already made a joke about Zen and the Art of Motorcycle Maintenance elsewhere in the documentation, so I will avoid doing it again. Oops too late",
        })
        .exactOptional(),
      canActivateNextStep: z
        .boolean()
        .meta({
          description:
            'There was a time when talent nodes could be activated multiple times, and the effects of subsequent Steps would be compounded on each other, essentially "upgrading" the node. We have moved away from this, but theoretically the capability still exists.\r\nI continue to return this in case it is used in the future: if true and this step is the current step in the node, you are allowed to activate the node a second time to receive the benefits of the next step in the node, which will then become the active step.',
        })
        .exactOptional(),
      damageType: z
        .int32()
        .meta({
          description:
            'An enum representing a damage type granted by activating this step, if any.',
        })
        .exactOptional(),
      damageTypeHash: z
        .uint32()
        .meta({
          description:
            "If the step provides a damage type, this will be the hash identifier used to look up the damage type's DestinyDamageTypeDefinition.",
        })
        .exactOptional(),
      displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
        description:
          "These are the display properties actually used to render the Talent Node. The currently active step's displayProperties are shown.",
      }).exactOptional(),
      interactionDescription: z
        .string()
        .meta({
          description:
            'If you can interact with this node in some way, this is the localized description of that interaction.',
        })
        .exactOptional(),
      isNextStepRandom: z
        .boolean()
        .meta({
          description:
            "If true, the next step to be chosen is random, and if you're allowed to activate the next step. (if canActivateNextStep = true)",
        })
        .exactOptional(),
      nextStepIndex: z
        .int32()
        .meta({
          description:
            "The stepIndex of the next step in the talent node, or -1 if this is the last step or if the next step to be chosen is random.\r\nThis doesn't really matter anymore unless canActivateNextStep begins to be used again.",
        })
        .exactOptional(),
      nodeStepHash: z
        .uint32()
        .meta({
          description:
            'The hash of this node step. Unfortunately, while it can be used to uniquely identify the step within a node, it is also content version dependent and should not be relied on without ensuring you have the latest vesion of content.',
        })
        .exactOptional(),
      perkHashes: z
        .array(z.uint32())
        .meta({
          description:
            'The list of hash identifiers for Perks (DestinySandboxPerkDefinition) that are applied when this step is active. Perks provide a variety of benefits and modifications - examine DestinySandboxPerkDefinition to learn more.',
        })
        .exactOptional(),
      socketReplacements: z
        .array(z.lazy(() => DestinyDefinitionsDestinyNodeSocketReplaceResponseSchema))
        .meta({
          description:
            'If this step is activated, this will be a list of information used to replace socket items with new Plugs. See DestinyInventoryItemDefinition for more information about sockets and plugs.',
        })
        .exactOptional(),
      startProgressionBarAtProgress: z
        .int32()
        .meta({
          description:
            'When the Talent Grid\'s progression reaches this value, the circular "progress bar" that surrounds the talent node should be shown.\r\nThis also indicates the lower bound of said progress bar, with the upper bound being the progress required to reach activationRequirement.gridLevel. (at some point I should precalculate the upper bound and put it in the definition to save people time)',
        })
        .exactOptional(),
      statHashes: z
        .array(z.uint32())
        .meta({
          description:
            'When the step provides stat benefits on the item or character, this is the list of hash identifiers for stats (DestinyStatDefinition) that are provided.',
        })
        .exactOptional(),
      stepGroups: DestinyDefinitionsDestinyTalentNodeStepGroupsSchema.meta({
        description:
          "In Destiny 1, the Armory's Perk Filtering was driven by a concept of TalentNodeStepGroups: categorizations of talent nodes based on their functionality. While the Armory isn't a BNet-facing thing for now, and the new Armory will need to account for Sockets rather than Talent Nodes, this categorization capability feels useful enough to still keep around.",
      }).exactOptional(),
      stepIndex: z
        .int32()
        .meta({
          description:
            'The index of this step in the list of Steps on the Talent Node.\r\nUnfortunately, this is the closest thing we have to an identifier for the Step: steps are not provided a content version agnostic identifier. This means that, when you are dealing with talent nodes, you will need to first ensure that you have the latest version of content.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'This defines the properties of a "Talent Node Step". When you see a talent node in game, the actual visible properties that you see (its icon, description, the perks and stats it provides) are not provided by the Node itself, but rather by the currently active Step on the node.\r\nWhen a Talent Node is activated, the currently active step\'s benefits are conferred upon the item and character.\r\nThe currently active step on talent nodes are determined when an item is first instantiated. Sometimes it is random, sometimes it is more deterministic (particularly when a node has only a single step).\r\nNote that, when dealing with Talent Node Steps, you must ensure that you have the latest version of content. stepIndex and nodeStepHash - two ways of identifying the step within a node - are both content version dependent, and thus are subject to change between content updates.',
    })

export type DestinyDefinitionsDestinyNodeStepDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyNodeStepDefinitionSchema
>

type DestinyDefinitionsDestinyNodeSocketReplaceResponseType = {
  plugItemHash?: number
  socketTypeHash?: number
}

export const DestinyDefinitionsDestinyNodeSocketReplaceResponseSchema: z.ZodType<DestinyDefinitionsDestinyNodeSocketReplaceResponseType> =
  z
    .object({
      plugItemHash: z
        .uint32()
        .meta({
          description:
            'The hash identifier of the plug item that will be inserted into the socket found.',
        })
        .exactOptional(),
      socketTypeHash: z
        .uint32()
        .meta({
          description:
            "The hash identifier of the socket type to find amidst the item's sockets (the item to which this talent grid is attached). See DestinyInventoryItemDefinition.sockets.socketEntries to find the socket type of sockets on the item in question.",
        })
        .exactOptional(),
    })
    .meta({
      description:
        'This is a bit of an odd duck. Apparently, if talent nodes steps have this data, the game will go through on step activation and alter the first Socket it finds on the item that has a type matching the given socket type, inserting the indicated plug item.',
    })

export type DestinyDefinitionsDestinyNodeSocketReplaceResponseSchema = z.infer<
  typeof DestinyDefinitionsDestinyNodeSocketReplaceResponseSchema
>

type DestinyDefinitionsDestinyItemValueBlockDefinitionType = {
  itemValue?: z.infer<typeof DestinyDestinyItemQuantitySchema>[]
  valueDescription?: string
}

export const DestinyDefinitionsDestinyItemValueBlockDefinitionSchema: z.ZodType<DestinyDefinitionsDestinyItemValueBlockDefinitionType> =
  z
    .object({
      itemValue: z
        .array(z.lazy(() => DestinyDestinyItemQuantitySchema))
        .meta({
          description:
            'References to the items that make up this item\'s "value", and the quantity.',
        })
        .exactOptional(),
      valueDescription: z
        .string()
        .meta({
          description:
            "If there's a localized text description of the value provided, this will be said description.",
        })
        .exactOptional(),
    })
    .meta({
      description:
        'This defines an item\'s "Value". Unfortunately, this appears to be used in different ways depending on the way that the item itself is used.\r\nFor items being sold at a Vendor, this is the default "sale price" of the item. These days, the vendor itself almost always sets the price, but it still possible for the price to fall back to this value. For quests, it is a preview of rewards you can gain by completing the quest. For dummy items, if the itemValue refers to an Emblem, it is the emblem that should be shown as the reward. (jeez louise)\r\nIt will likely be used in a number of other ways in the future, it appears to be a bucket where they put arbitrary items and quantities into the item.',
    })

export type DestinyDefinitionsDestinyItemValueBlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyItemValueBlockDefinitionSchema
>

type DestinyDefinitionsPresentationDestinyPresentationChildBlockType = {
  displayStyle?: number
  parentPresentationNodeHashes?: number[]
  presentationNodeType?: number
}

export const DestinyDefinitionsPresentationDestinyPresentationChildBlockSchema: z.ZodType<DestinyDefinitionsPresentationDestinyPresentationChildBlockType> =
  z.object({
    displayStyle: z.int32().exactOptional(),
    parentPresentationNodeHashes: z.array(z.uint32()).exactOptional(),
    presentationNodeType: z.int32().exactOptional(),
  })

export type DestinyDefinitionsPresentationDestinyPresentationChildBlockSchema = z.infer<
  typeof DestinyDefinitionsPresentationDestinyPresentationChildBlockSchema
>

type DestinyDefinitionsCollectiblesDestinyCollectibleStateBlockType = {
  obscuredOverrideItemHash?: number
  requirements?: z.infer<
    typeof DestinyDefinitionsPresentationDestinyPresentationNodeRequirementsBlockSchema
  >
}

export const DestinyDefinitionsCollectiblesDestinyCollectibleStateBlockSchema: z.ZodType<DestinyDefinitionsCollectiblesDestinyCollectibleStateBlockType> =
  z.object({
    obscuredOverrideItemHash: z.uint32().exactOptional(),
    requirements:
      DestinyDefinitionsPresentationDestinyPresentationNodeRequirementsBlockSchema.exactOptional(),
  })

export type DestinyDefinitionsCollectiblesDestinyCollectibleStateBlockSchema = z.infer<
  typeof DestinyDefinitionsCollectiblesDestinyCollectibleStateBlockSchema
>

type DestinyDefinitionsPresentationDestinyPresentationNodeCraftableChildEntryType = {
  craftableItemHash?: number
  nodeDisplayPriority?: number
}

export const DestinyDefinitionsPresentationDestinyPresentationNodeCraftableChildEntrySchema: z.ZodType<DestinyDefinitionsPresentationDestinyPresentationNodeCraftableChildEntryType> =
  z.object({
    craftableItemHash: z.uint32().exactOptional(),
    nodeDisplayPriority: z
      .uint32()
      .meta({
        description: 'Use this value to sort the presentation node children in ascending order.',
      })
      .exactOptional(),
  })

export type DestinyDefinitionsPresentationDestinyPresentationNodeCraftableChildEntrySchema =
  z.infer<typeof DestinyDefinitionsPresentationDestinyPresentationNodeCraftableChildEntrySchema>

type DestinyDefinitionsPresentationDestinyPresentationNodeMetricChildEntryType = {
  metricHash?: number
  nodeDisplayPriority?: number
}

export const DestinyDefinitionsPresentationDestinyPresentationNodeMetricChildEntrySchema: z.ZodType<DestinyDefinitionsPresentationDestinyPresentationNodeMetricChildEntryType> =
  z.object({
    metricHash: z.uint32().exactOptional(),
    nodeDisplayPriority: z
      .uint32()
      .meta({
        description: 'Use this value to sort the presentation node children in ascending order.',
      })
      .exactOptional(),
  })

export type DestinyDefinitionsPresentationDestinyPresentationNodeMetricChildEntrySchema = z.infer<
  typeof DestinyDefinitionsPresentationDestinyPresentationNodeMetricChildEntrySchema
>

type DestinyDefinitionsMetricsDestinyMetricDefinitionType = {
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  hash?: number
  index?: number
  lowerValueIsBetter?: boolean
  parentNodeHashes?: number[]
  presentationNodeType?: number
  redacted?: boolean
  trackingObjectiveHash?: number
  traitHashes?: number[]
  traitIds?: string[]
}

export const DestinyDefinitionsMetricsDestinyMetricDefinitionSchema: z.ZodType<DestinyDefinitionsMetricsDestinyMetricDefinitionType> =
  z.object({
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    lowerValueIsBetter: z.boolean().exactOptional(),
    parentNodeHashes: z
      .array(z.uint32())
      .meta({
        description:
          'A quick reference to presentation nodes that have this node as a child. Presentation nodes can be parented under multiple parents.',
      })
      .exactOptional(),
    presentationNodeType: z.int32().exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
    trackingObjectiveHash: z.uint32().exactOptional(),
    traitHashes: z.array(z.uint32()).exactOptional(),
    traitIds: z.array(z.string()).exactOptional(),
  })

export type DestinyDefinitionsMetricsDestinyMetricDefinitionSchema = z.infer<
  typeof DestinyDefinitionsMetricsDestinyMetricDefinitionSchema
>

type DestinyDefinitionsPresentationDestinyPresentationNodeChildEntryType = {
  nodeDisplayPriority?: number
  presentationNodeHash?: number
}

export const DestinyDefinitionsPresentationDestinyPresentationNodeChildEntrySchema: z.ZodType<DestinyDefinitionsPresentationDestinyPresentationNodeChildEntryType> =
  z.object({
    nodeDisplayPriority: z
      .uint32()
      .meta({
        description: 'Use this value to sort the presentation node children in ascending order.',
      })
      .exactOptional(),
    presentationNodeHash: z.uint32().exactOptional(),
  })

export type DestinyDefinitionsPresentationDestinyPresentationNodeChildEntrySchema = z.infer<
  typeof DestinyDefinitionsPresentationDestinyPresentationNodeChildEntrySchema
>

type DestinyDefinitionsPresentationDestinyPresentationNodeRecordChildEntryType = {
  nodeDisplayPriority?: number
  recordHash?: number
}

export const DestinyDefinitionsPresentationDestinyPresentationNodeRecordChildEntrySchema: z.ZodType<DestinyDefinitionsPresentationDestinyPresentationNodeRecordChildEntryType> =
  z.object({
    nodeDisplayPriority: z
      .uint32()
      .meta({
        description: 'Use this value to sort the presentation node children in ascending order.',
      })
      .exactOptional(),
    recordHash: z.uint32().exactOptional(),
  })

export type DestinyDefinitionsPresentationDestinyPresentationNodeRecordChildEntrySchema = z.infer<
  typeof DestinyDefinitionsPresentationDestinyPresentationNodeRecordChildEntrySchema
>

type DestinyDefinitionsRecordsDestinyRecordDefinitionType = {
  completionInfo?: z.infer<typeof DestinyDefinitionsRecordsDestinyRecordCompletionBlockSchema>
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  expirationInfo?: z.infer<typeof DestinyDefinitionsRecordsDestinyRecordExpirationBlockSchema>
  forTitleGilding?: boolean
  hash?: number
  index?: number
  intervalInfo?: z.infer<typeof DestinyDefinitionsRecordsDestinyRecordIntervalBlockSchema>
  loreHash?: number
  objectiveHashes?: number[]
  parentNodeHashes?: number[]
  presentationInfo?: z.infer<
    typeof DestinyDefinitionsPresentationDestinyPresentationChildBlockSchema
  >
  presentationNodeType?: number
  recordValueStyle?: number
  redacted?: boolean
  requirements?: z.infer<
    typeof DestinyDefinitionsPresentationDestinyPresentationNodeRequirementsBlockSchema
  >
  rewardItems?: z.infer<typeof DestinyDestinyItemQuantitySchema>[]
  scope?: number
  shouldShowLargeIcons?: boolean
  stateInfo?: z.infer<typeof DestinyDefinitionsRecordsSchemaRecordStateBlockSchema>
  titleInfo?: z.infer<typeof DestinyDefinitionsRecordsDestinyRecordTitleBlockSchema>
  traitHashes?: number[]
  traitIds?: string[]
}

export const DestinyDefinitionsRecordsDestinyRecordDefinitionSchema: z.ZodType<DestinyDefinitionsRecordsDestinyRecordDefinitionType> =
  z.object({
    completionInfo: DestinyDefinitionsRecordsDestinyRecordCompletionBlockSchema.exactOptional(),
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    expirationInfo: DestinyDefinitionsRecordsDestinyRecordExpirationBlockSchema.exactOptional(),
    forTitleGilding: z.boolean().exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    intervalInfo: z
      .lazy(() => DestinyDefinitionsRecordsDestinyRecordIntervalBlockSchema)
      .meta({
        description:
          "Some records have multiple 'interval' objectives, and the record may be claimed at each completed interval",
      })
      .exactOptional(),
    loreHash: z.uint32().exactOptional(),
    objectiveHashes: z.array(z.uint32()).exactOptional(),
    parentNodeHashes: z
      .array(z.uint32())
      .meta({
        description:
          'A quick reference to presentation nodes that have this node as a child. Presentation nodes can be parented under multiple parents.',
      })
      .exactOptional(),
    presentationInfo: z
      .lazy(() => DestinyDefinitionsPresentationDestinyPresentationChildBlockSchema)
      .exactOptional(),
    presentationNodeType: z.int32().exactOptional(),
    recordValueStyle: z.int32().exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
    requirements:
      DestinyDefinitionsPresentationDestinyPresentationNodeRequirementsBlockSchema.exactOptional(),
    rewardItems: z
      .array(z.lazy(() => DestinyDestinyItemQuantitySchema))
      .meta({
        description:
          'If there is any publicly available information about rewards earned for achieving this record, this is the list of those items.\r\n However, note that some records intentionally have "hidden" rewards. These will not be returned in this list.',
      })
      .exactOptional(),
    scope: z
      .int32()
      .meta({
        description:
          "Indicates whether this Record's state is determined on a per-character or on an account-wide basis.",
      })
      .exactOptional(),
    shouldShowLargeIcons: z
      .boolean()
      .meta({ description: 'A hint to show a large icon for a reward' })
      .exactOptional(),
    stateInfo: DestinyDefinitionsRecordsSchemaRecordStateBlockSchema.exactOptional(),
    titleInfo: z.lazy(() => DestinyDefinitionsRecordsDestinyRecordTitleBlockSchema).exactOptional(),
    traitHashes: z.array(z.uint32()).exactOptional(),
    traitIds: z.array(z.string()).exactOptional(),
  })

export type DestinyDefinitionsRecordsDestinyRecordDefinitionSchema = z.infer<
  typeof DestinyDefinitionsRecordsDestinyRecordDefinitionSchema
>

type DestinyDefinitionsRecordsDestinyRecordIntervalBlockType = {
  intervalObjectives?: z.infer<
    typeof DestinyDefinitionsRecordsDestinyRecordIntervalObjectiveSchema
  >[]
  intervalRewards?: z.infer<typeof DestinyDefinitionsRecordsDestinyRecordIntervalRewardsSchema>[]
  originalObjectiveArrayInsertionIndex?: number
}

export const DestinyDefinitionsRecordsDestinyRecordIntervalBlockSchema: z.ZodType<DestinyDefinitionsRecordsDestinyRecordIntervalBlockType> =
  z.object({
    intervalObjectives: z
      .array(z.lazy(() => DestinyDefinitionsRecordsDestinyRecordIntervalObjectiveSchema))
      .exactOptional(),
    intervalRewards: z
      .array(z.lazy(() => DestinyDefinitionsRecordsDestinyRecordIntervalRewardsSchema))
      .exactOptional(),
    originalObjectiveArrayInsertionIndex: z.int32().exactOptional(),
  })

export type DestinyDefinitionsRecordsDestinyRecordIntervalBlockSchema = z.infer<
  typeof DestinyDefinitionsRecordsDestinyRecordIntervalBlockSchema
>

type DestinyDefinitionsRecordsDestinyRecordIntervalObjectiveType = {
  intervalObjectiveHash?: number
  intervalScoreValue?: number
}

export const DestinyDefinitionsRecordsDestinyRecordIntervalObjectiveSchema: z.ZodType<DestinyDefinitionsRecordsDestinyRecordIntervalObjectiveType> =
  z.object({
    intervalObjectiveHash: z.uint32().exactOptional(),
    intervalScoreValue: z.int32().exactOptional(),
  })

export type DestinyDefinitionsRecordsDestinyRecordIntervalObjectiveSchema = z.infer<
  typeof DestinyDefinitionsRecordsDestinyRecordIntervalObjectiveSchema
>

type DestinyDefinitionsRecordsDestinyRecordIntervalRewardsType = {
  intervalRewardItems?: z.infer<typeof DestinyDestinyItemQuantitySchema>[]
}

export const DestinyDefinitionsRecordsDestinyRecordIntervalRewardsSchema: z.ZodType<DestinyDefinitionsRecordsDestinyRecordIntervalRewardsType> =
  z.object({
    intervalRewardItems: z.array(z.lazy(() => DestinyDestinyItemQuantitySchema)).exactOptional(),
  })

export type DestinyDefinitionsRecordsDestinyRecordIntervalRewardsSchema = z.infer<
  typeof DestinyDefinitionsRecordsDestinyRecordIntervalRewardsSchema
>

type DestinyDefinitionsRecordsDestinyRecordTitleBlockType = {
  gildingTrackingRecordHash?: number
  hasTitle?: boolean
  titlesByGender?: { [key: string]: string }
  titlesByGenderHash?: { [key: string]: string }
}

export const DestinyDefinitionsRecordsDestinyRecordTitleBlockSchema: z.ZodType<DestinyDefinitionsRecordsDestinyRecordTitleBlockType> =
  z.object({
    gildingTrackingRecordHash: z.uint32().exactOptional(),
    hasTitle: z.boolean().exactOptional(),
    titlesByGender: z.record(z.string(), z.string()).exactOptional(),
    titlesByGenderHash: z
      .record(z.string(), z.string())
      .meta({ description: 'For those who prefer to use the definitions.' })
      .exactOptional(),
  })

export type DestinyDefinitionsRecordsDestinyRecordTitleBlockSchema = z.infer<
  typeof DestinyDefinitionsRecordsDestinyRecordTitleBlockSchema
>

export const DestinyDefinitionsGuardianRanksDestinyGuardianRankIconBackgroundsDefinitionSchema =
  z.object({
    backgroundEmptyBlueGradientBorderedImagePath: z.string().exactOptional(),
    backgroundEmptyBorderedImagePath: z.string().exactOptional(),
    backgroundFilledBlueBorderedImagePath: z.string().exactOptional(),
    backgroundFilledBlueGradientBorderedImagePath: z.string().exactOptional(),
    backgroundFilledBlueLowAlphaImagePath: z.string().exactOptional(),
    backgroundFilledBlueMediumAlphaImagePath: z.string().exactOptional(),
    backgroundFilledGrayHeavyAlphaBorderedImagePath: z.string().exactOptional(),
    backgroundFilledGrayMediumAlphaBorderedImagePath: z.string().exactOptional(),
    backgroundFilledWhiteImagePath: z.string().exactOptional(),
    backgroundFilledWhiteMediumAlphaImagePath: z.string().exactOptional(),
    backgroundPlateBlackAlphaImagePath: z.string().exactOptional(),
    backgroundPlateBlackImagePath: z.string().exactOptional(),
    backgroundPlateWhiteImagePath: z.string().exactOptional(),
  })

export type DestinyDefinitionsGuardianRanksDestinyGuardianRankIconBackgroundsDefinitionSchema =
  z.infer<typeof DestinyDefinitionsGuardianRanksDestinyGuardianRankIconBackgroundsDefinitionSchema>

export const DestinyDefinitionsGuardianRanksDestinyGuardianRankConstantsDefinitionSchema = z.object(
  {
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    iconBackgrounds:
      DestinyDefinitionsGuardianRanksDestinyGuardianRankIconBackgroundsDefinitionSchema.exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    rankCount: z.int32().exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
    rootNodeHash: z.uint32().exactOptional(),
  },
)

export type DestinyDefinitionsGuardianRanksDestinyGuardianRankConstantsDefinitionSchema = z.infer<
  typeof DestinyDefinitionsGuardianRanksDestinyGuardianRankConstantsDefinitionSchema
>

export const DestinyDefinitionsLoadoutsDestinyLoadoutColorDefinitionSchema = z.object({
  colorImagePath: z.string().exactOptional(),
  hash: z
    .uint32()
    .meta({
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    })
    .exactOptional(),
  index: z
    .int32()
    .meta({ description: 'The index of the entity as it was found in the investment tables.' })
    .exactOptional(),
  redacted: z
    .boolean()
    .meta({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    })
    .exactOptional(),
})

export type DestinyDefinitionsLoadoutsDestinyLoadoutColorDefinitionSchema = z.infer<
  typeof DestinyDefinitionsLoadoutsDestinyLoadoutColorDefinitionSchema
>

export const DestinyDefinitionsLoadoutsDestinyLoadoutIconDefinitionSchema = z.object({
  hash: z
    .uint32()
    .meta({
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    })
    .exactOptional(),
  iconImagePath: z.string().exactOptional(),
  index: z
    .int32()
    .meta({ description: 'The index of the entity as it was found in the investment tables.' })
    .exactOptional(),
  redacted: z
    .boolean()
    .meta({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    })
    .exactOptional(),
})

export type DestinyDefinitionsLoadoutsDestinyLoadoutIconDefinitionSchema = z.infer<
  typeof DestinyDefinitionsLoadoutsDestinyLoadoutIconDefinitionSchema
>

export const DestinyDefinitionsLoadoutsDestinyLoadoutNameDefinitionSchema = z.object({
  hash: z
    .uint32()
    .meta({
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    })
    .exactOptional(),
  index: z
    .int32()
    .meta({ description: 'The index of the entity as it was found in the investment tables.' })
    .exactOptional(),
  name: z.string().exactOptional(),
  redacted: z
    .boolean()
    .meta({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    })
    .exactOptional(),
})

export type DestinyDefinitionsLoadoutsDestinyLoadoutNameDefinitionSchema = z.infer<
  typeof DestinyDefinitionsLoadoutsDestinyLoadoutNameDefinitionSchema
>

export const DestinyDefinitionsLoadoutsDestinyLoadoutConstantsDefinitionSchema = z.object({
  blackIconImagePath: z
    .string()
    .meta({ description: 'This is a color-inverted version of the whiteIconImagePath.' })
    .exactOptional(),
  displayProperties:
    DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
  hash: z
    .uint32()
    .meta({
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    })
    .exactOptional(),
  index: z
    .int32()
    .meta({ description: 'The index of the entity as it was found in the investment tables.' })
    .exactOptional(),
  loadoutColorHashes: z
    .array(z.uint32())
    .meta({ description: 'A list of the loadout color hashes in index order, for convenience.' })
    .exactOptional(),
  loadoutCountPerCharacter: z
    .int32()
    .meta({
      description:
        'The maximum number of loadouts available to each character. The loadouts component API response can return fewer loadouts than this, as more loadouts are unlocked by reaching higher Guardian Ranks.',
    })
    .exactOptional(),
  loadoutIconHashes: z
    .array(z.uint32())
    .meta({ description: 'A list of the loadout icon hashes in index order, for convenience.' })
    .exactOptional(),
  loadoutNameHashes: z
    .array(z.uint32())
    .meta({ description: 'A list of the loadout name hashes in index order, for convenience.' })
    .exactOptional(),
  loadoutPreviewFilterOutSocketCategoryHashes: z
    .array(z.uint32())
    .meta({
      description:
        'A list of the socket category hashes to be filtered out of loadout item preview displays.',
    })
    .exactOptional(),
  loadoutPreviewFilterOutSocketTypeHashes: z
    .array(z.uint32())
    .meta({
      description:
        'A list of the socket type hashes to be filtered out of loadout item preview displays.',
    })
    .exactOptional(),
  redacted: z
    .boolean()
    .meta({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    })
    .exactOptional(),
  whiteIconImagePath: z
    .string()
    .meta({
      description:
        'This is the same icon as the one in the display properties, offered here as well with a more descriptive name.',
    })
    .exactOptional(),
})

export type DestinyDefinitionsLoadoutsDestinyLoadoutConstantsDefinitionSchema = z.infer<
  typeof DestinyDefinitionsLoadoutsDestinyLoadoutConstantsDefinitionSchema
>

export const CommonModelsDestiny2CoreSettingsSchema = z.object({
  activeSealsRootNodeHash: z.uint32().exactOptional(),
  activeTriumphsRootNodeHash: z.uint32().exactOptional(),
  ammoTypeHeavyIcon: z.string().exactOptional(),
  ammoTypePrimaryIcon: z.string().exactOptional(),
  ammoTypeSpecialIcon: z.string().exactOptional(),
  badgesRootNode: z.uint32().exactOptional(),
  collectionRootNode: z.uint32().exactOptional(),
  craftingRootNodeHash: z.uint32().exactOptional(),
  currentRankProgressionHashes: z.array(z.uint32()).exactOptional(),
  currentSeasonHash: z.uint32().exactOptional(),
  currentSeasonalArtifactHash: z.uint32().exactOptional(),
  exoticCatalystsRootNodeHash: z.uint32().exactOptional(),
  futureSeasonHashes: z.array(z.uint32()).exactOptional(),
  guardianRankConstantsHash: z.uint32().exactOptional(),
  guardianRanksRootNodeHash: z.uint32().exactOptional(),
  insertPlugFreeBlockedSocketTypeHashes: z.array(z.uint32()).exactOptional(),
  insertPlugFreeProtectedPlugItemHashes: z.array(z.uint32()).exactOptional(),
  legacySealsRootNodeHash: z.uint32().exactOptional(),
  legacyTriumphsRootNodeHash: z.uint32().exactOptional(),
  loadoutConstantsHash: z.uint32().exactOptional(),
  loreRootNodeHash: z.uint32().exactOptional(),
  medalsRootNode: z.uint32().exactOptional(),
  medalsRootNodeHash: z.uint32().exactOptional(),
  metricsRootNode: z.uint32().exactOptional(),
  pastSeasonHashes: z.array(z.uint32()).exactOptional(),
  recordsRootNode: z.uint32().exactOptional(),
  seasonalChallengesPresentationNodeHash: z.uint32().exactOptional(),
  undiscoveredCollectibleImage: z.string().exactOptional(),
})

export type CommonModelsDestiny2CoreSettingsSchema = z.infer<
  typeof CommonModelsDestiny2CoreSettingsSchema
>

export const UserEMailSettingSubscriptionLocalizationSchema = z
  .object({
    description: z.string().exactOptional(),
    knownUserActionText: z.string().exactOptional(),
    registeredUserDescription: z.string().exactOptional(),
    title: z.string().exactOptional(),
    unknownUserActionText: z.string().exactOptional(),
    unknownUserDescription: z.string().exactOptional(),
    unregisteredUserDescription: z.string().exactOptional(),
  })
  .meta({
    description:
      'Localized text relevant to a given EMail setting in a given localization. Extra settings specifically for subscriptions.',
  })

export type UserEMailSettingSubscriptionLocalizationSchema = z.infer<
  typeof UserEMailSettingSubscriptionLocalizationSchema
>

export const UserEmailSubscriptionDefinitionSchema = z
  .object({
    localization: z
      .record(z.string(), UserEMailSettingSubscriptionLocalizationSchema)
      .meta({
        description:
          'A dictionary of localized text for the EMail Opt-in setting, keyed by the locale.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The unique identifier for this subscription.' })
      .exactOptional(),
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The bitflag value for this subscription. Should be a unique power of two value.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a single subscription: permission to send emails for a specific, focused subject (generally timeboxed, such as for a specific release of a product or feature).',
  })

export type UserEmailSubscriptionDefinitionSchema = z.infer<
  typeof UserEmailSubscriptionDefinitionSchema
>

export const Schema116Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('4'),
  z.literal('8'),
  z.literal('16'),
  z.literal('32'),
  z.literal('64'),
  z.literal('128'),
  z.literal('256'),
])

export type Schema116Schema = z.infer<typeof Schema116Schema>

export const UserEmailOptInDefinitionSchema = z
  .object({
    dependentSubscriptions: z
      .array(UserEmailSubscriptionDefinitionSchema)
      .meta({ description: 'Information about the dependent subscriptions for this opt-in.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The unique identifier for this opt-in category.' })
      .exactOptional(),
    setByDefault: z
      .boolean()
      .meta({
        description:
          "If true, this opt-in setting should be set by default in situations where accounts are created without explicit choices about what they're opting into.",
      })
      .exactOptional(),
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The flag value for this opt-in category. For historical reasons, this is defined as a flags enum.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a single opt-in category: a wide-scoped permission to send emails for the subject related to the opt-in.',
  })

export type UserEmailOptInDefinitionSchema = z.infer<typeof UserEmailOptInDefinitionSchema>

export const UserEMailSettingLocalizationSchema = z
  .object({ description: z.string().exactOptional(), title: z.string().exactOptional() })
  .meta({
    description: 'Localized text relevant to a given EMail setting in a given localization.',
  })

export type UserEMailSettingLocalizationSchema = z.infer<typeof UserEMailSettingLocalizationSchema>

export const UserEmailViewDefinitionSettingSchema = z.object({
  localization: z
    .record(z.string(), UserEMailSettingLocalizationSchema)
    .meta({
      description: 'A dictionary of localized text for the EMail setting, keyed by the locale.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'The identifier for this UI Setting, which can be used to relate it to custom strings or other data as desired.',
    })
    .exactOptional(),
  optInAggregateValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The OptInFlags value to set or clear if this setting is set or cleared in the UI. It is the aggregate of all underlying opt-in flags related to this setting.',
    })
    .exactOptional(),
  setByDefault: z
    .boolean()
    .meta({
      description:
        "If true, this setting should be set by default if the user hasn't chosen whether it's set or cleared yet.",
    })
    .exactOptional(),
  subscriptions: z
    .array(UserEmailSubscriptionDefinitionSchema)
    .meta({ description: 'The subscriptions to show as children of this setting, if any.' })
    .exactOptional(),
})

export type UserEmailViewDefinitionSettingSchema = z.infer<
  typeof UserEmailViewDefinitionSettingSchema
>

export const UserEmailViewDefinitionSchema = z
  .object({
    name: z.string().meta({ description: 'The identifier for this view.' }).exactOptional(),
    viewSettings: z
      .array(UserEmailViewDefinitionSettingSchema)
      .meta({ description: 'The ordered list of settings to show in this view.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a data-driven view for Email settings. Web/Mobile UI can use this data to show new EMail settings consistently without further manual work.',
  })

export type UserEmailViewDefinitionSchema = z.infer<typeof UserEmailViewDefinitionSchema>

export const UserEmailSettingsSchema = z
  .object({
    optInDefinitions: z
      .record(z.string(), UserEmailOptInDefinitionSchema)
      .meta({ description: 'Keyed by the name identifier of the opt-in definition.' })
      .exactOptional(),
    subscriptionDefinitions: z
      .record(z.string(), UserEmailSubscriptionDefinitionSchema)
      .meta({ description: 'Keyed by the name identifier of the Subscription definition.' })
      .exactOptional(),
    views: z
      .record(z.string(), UserEmailViewDefinitionSchema)
      .meta({ description: 'Keyed by the name identifier of the View definition.' })
      .exactOptional(),
  })
  .meta({ description: 'The set of all email subscription/opt-in settings and definitions.' })

export type UserEmailSettingsSchema = z.infer<typeof UserEmailSettingsSchema>

export const CommonModelsCoreSystemSchema = z.object({
  enabled: z.boolean().exactOptional(),
  parameters: z.record(z.string(), z.string()).exactOptional(),
})

export type CommonModelsCoreSystemSchema = z.infer<typeof CommonModelsCoreSystemSchema>

export const CommonModelsCoreSettingsConfigurationSchema = z.object({
  clanBannerDecalColors: z.array(CommonModelsCoreSettingSchema).exactOptional(),
  clanBannerDecals: z.array(CommonModelsCoreSettingSchema).exactOptional(),
  clanBannerGonfalonColors: z.array(CommonModelsCoreSettingSchema).exactOptional(),
  clanBannerGonfalonDetailColors: z.array(CommonModelsCoreSettingSchema).exactOptional(),
  clanBannerGonfalonDetails: z.array(CommonModelsCoreSettingSchema).exactOptional(),
  clanBannerGonfalons: z.array(CommonModelsCoreSettingSchema).exactOptional(),
  clanBannerStandards: z.array(CommonModelsCoreSettingSchema).exactOptional(),
  defaultGroupTheme: CommonModelsCoreSettingSchema.exactOptional(),
  destiny2CoreSettings: CommonModelsDestiny2CoreSettingsSchema.exactOptional(),
  destinyMembershipTypes: z.array(CommonModelsCoreSettingSchema).exactOptional(),
  emailSettings: UserEmailSettingsSchema.exactOptional(),
  environment: z.string().exactOptional(),
  fireteamActivities: z.array(CommonModelsCoreSettingSchema).exactOptional(),
  forumCategories: z.array(CommonModelsCoreSettingSchema).exactOptional(),
  groupAvatars: z.array(CommonModelsCoreSettingSchema).exactOptional(),
  ignoreReasons: z.array(CommonModelsCoreSettingSchema).exactOptional(),
  recruitmentActivities: z.array(CommonModelsCoreSettingSchema).exactOptional(),
  recruitmentMiscTags: z.array(CommonModelsCoreSettingSchema).exactOptional(),
  recruitmentPlatformTags: z.array(CommonModelsCoreSettingSchema).exactOptional(),
  systemContentLocales: z.array(CommonModelsCoreSettingSchema).exactOptional(),
  systems: z.record(z.string(), CommonModelsCoreSystemSchema).exactOptional(),
  userContentLocales: z.array(CommonModelsCoreSettingSchema).exactOptional(),
})

export type CommonModelsCoreSettingsConfigurationSchema = z.infer<
  typeof CommonModelsCoreSettingsConfigurationSchema
>

export const Schema86Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2')])
  .meta({
    description:
      'A set of flags for reason(s) why the component populated in the way that it did. Inspect the individual flags for the reasons.',
  })

export type Schema86Schema = z.infer<typeof Schema86Schema>

export const ComponentsComponentPrivacySettingSchema = Schema86Schema

export type ComponentsComponentPrivacySettingSchema = z.infer<
  typeof ComponentsComponentPrivacySettingSchema
>

export const ComponentsComponentResponseSchema = z
  .object({
    disabled: z
      .boolean()
      .meta({ description: 'If true, this component is disabled.' })
      .exactOptional(),
    privacy: z.int32().exactOptional(),
  })
  .meta({
    description:
      'The base class for any component-returning object that may need to indicate information about the state of the component being returned.',
  })

export type ComponentsComponentResponseSchema = z.infer<typeof ComponentsComponentResponseSchema>

export const ConfigClanBannerClanBannerDecalSchema = z.object({
  backgroundPath: z.string().exactOptional(),
  foregroundPath: z.string().exactOptional(),
  identifier: z.string().exactOptional(),
})

export type ConfigClanBannerClanBannerDecalSchema = z.infer<
  typeof ConfigClanBannerClanBannerDecalSchema
>

export const ConfigClanBannerClanBannerSourceSchema = z.object({})

export type ConfigClanBannerClanBannerSourceSchema = z.infer<
  typeof ConfigClanBannerClanBannerSourceSchema
>

export const ConfigGroupThemeSchema = z.object({
  description: z.string().exactOptional(),
  folder: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type ConfigGroupThemeSchema = z.infer<typeof ConfigGroupThemeSchema>

export const ConfigUserThemeSchema = z.object({
  userThemeDescription: z.string().exactOptional(),
  userThemeId: z.int32().exactOptional(),
  userThemeName: z.string().exactOptional(),
})

export type ConfigUserThemeSchema = z.infer<typeof ConfigUserThemeSchema>

export const ContentCommentSummarySchema = z.object({
  commentCount: z.int32().exactOptional(),
  topicId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ContentCommentSummarySchema = z.infer<typeof ContentCommentSummarySchema>

export const Schema8Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('4'),
  z.literal('8'),
  z.literal('16'),
  z.literal('32'),
])

export type Schema8Schema = z.infer<typeof Schema8Schema>

export const IgnoresIgnoreResponseSchema = z.object({
  ignoreFlags: z.int32().exactOptional(),
  isIgnored: z.boolean().exactOptional(),
})

export type IgnoresIgnoreResponseSchema = z.infer<typeof IgnoresIgnoreResponseSchema>

export const UserUserToUserContextSchema = z.object({
  globalIgnoreEndDate: z.iso.datetime({ offset: true }).exactOptional(),
  ignoreStatus: IgnoresIgnoreResponseSchema.exactOptional(),
  isFollowing: z.boolean().exactOptional(),
})

export type UserUserToUserContextSchema = z.infer<typeof UserUserToUserContextSchema>

export const UserGeneralUserSchema = z.object({
  about: z.string().exactOptional(),
  blizzardDisplayName: z.string().exactOptional(),
  cachedBungieGlobalDisplayName: z.string().exactOptional(),
  cachedBungieGlobalDisplayNameCode: z.int().exactOptional(),
  context: UserUserToUserContextSchema.exactOptional(),
  displayName: z.string().exactOptional(),
  egsDisplayName: z.string().exactOptional(),
  fbDisplayName: z.string().exactOptional(),
  firstAccess: z.iso.datetime({ offset: true }).exactOptional(),
  isDeleted: z.boolean().exactOptional(),
  lastBanReportId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
  legacyPortalUID: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  locale: z.string().exactOptional(),
  localeInheritDefault: z.boolean().exactOptional(),
  membershipId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  normalizedName: z.string().exactOptional(),
  profileBanExpire: z.iso.datetime({ offset: true }).exactOptional(),
  profilePicture: z.int32().exactOptional(),
  profilePicturePath: z.string().exactOptional(),
  profilePictureWidePath: z.string().exactOptional(),
  profileTheme: z.int32().exactOptional(),
  profileThemeName: z.string().exactOptional(),
  psnDisplayName: z.string().exactOptional(),
  showActivity: z.boolean().exactOptional(),
  showGroupMessaging: z.boolean().exactOptional(),
  stadiaDisplayName: z.string().exactOptional(),
  statusDate: z.iso.datetime({ offset: true }).exactOptional(),
  statusText: z.string().exactOptional(),
  steamDisplayName: z.string().exactOptional(),
  successMessageFlags: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  twitchDisplayName: z.string().exactOptional(),
  uniqueName: z.string().exactOptional(),
  userTitle: z.int32().exactOptional(),
  userTitleDisplay: z.string().exactOptional(),
  xboxDisplayName: z.string().exactOptional(),
})

export type UserGeneralUserSchema = z.infer<typeof UserGeneralUserSchema>

export const ContentContentRepresentationSchema = z.object({
  name: z.string().exactOptional(),
  path: z.string().exactOptional(),
  validationString: z.string().exactOptional(),
})

export type ContentContentRepresentationSchema = z.infer<typeof ContentContentRepresentationSchema>

export const ContentContentItemPublicContractSchema = z.object({
  allowComments: z.boolean().exactOptional(),
  author: UserGeneralUserSchema.exactOptional(),
  autoEnglishPropertyFallback: z.boolean().exactOptional(),
  cType: z.string().exactOptional(),
  cmsPath: z.string().exactOptional(),
  commentSummary: ContentCommentSummarySchema.exactOptional(),
  contentId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  creationDate: z.iso.datetime({ offset: true }).exactOptional(),
  hasAgeGate: z.boolean().exactOptional(),
  minimumAge: z.int32().exactOptional(),
  modifyDate: z.iso.datetime({ offset: true }).exactOptional(),
  properties: z
    .record(z.string(), z.object({}))
    .meta({
      description:
        'Firehose content is really a collection of metadata and "properties", which are the potentially-but-not-strictly localizable data that comprises the meat of whatever content is being shown.\r\nAs Cole Porter would have crooned, "Anything Goes" with Firehose properties. They are most often strings, but they can theoretically be anything. They are JSON encoded, and could be JSON structures, simple strings, numbers etc... The Content Type of the item (cType) will describe the properties, and thus how they ought to be deserialized.',
    })
    .exactOptional(),
  ratingImagePath: z.string().exactOptional(),
  representations: z.array(ContentContentRepresentationSchema).exactOptional(),
  tags: z
    .array(z.string())
    .meta({ description: 'NOTE: Tags will always be lower case.' })
    .exactOptional(),
})

export type ContentContentItemPublicContractSchema = z.infer<
  typeof ContentContentItemPublicContractSchema
>

export const ContentModelsContentPreviewSchema = z.object({
  itemInSet: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  path: z.string().exactOptional(),
  setNesting: z.int32().exactOptional(),
  setTag: z.string().exactOptional(),
  useSetId: z.int32().exactOptional(),
})

export type ContentModelsContentPreviewSchema = z.infer<typeof ContentModelsContentPreviewSchema>

export const Schema10Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
  z.literal('5'),
  z.literal('6'),
  z.literal('7'),
  z.literal('8'),
  z.literal('9'),
  z.literal('10'),
  z.literal('11'),
  z.literal('12'),
  z.literal('13'),
  z.literal('14'),
])

export type Schema10Schema = z.infer<typeof Schema10Schema>

export const ContentModelsContentPropertyDataTypeEnumSchema = Schema10Schema

export type ContentModelsContentPropertyDataTypeEnumSchema = z.infer<
  typeof ContentModelsContentPropertyDataTypeEnumSchema
>

export const ContentModelsContentTypeDefaultValueSchema = z.object({
  defaultValue: z.string().exactOptional(),
  whenClause: z.string().exactOptional(),
  whenValue: z.string().exactOptional(),
})

export type ContentModelsContentTypeDefaultValueSchema = z.infer<
  typeof ContentModelsContentTypeDefaultValueSchema
>

type ContentModelsContentTypePropertyType = {
  attributes?: { [key: string]: string }
  bindToProperty?: string
  boundRegex?: string
  childProperties?: ContentModelsContentTypePropertyType[]
  contentTypeAllowed?: string
  datatype?: number
  defaultValues?: z.infer<typeof ContentModelsContentTypeDefaultValueSchema>[]
  enabled?: boolean
  entitytype?: string
  fallback?: boolean
  isCombo?: boolean
  isExternalAllowed?: boolean
  isImage?: boolean
  isTitle?: boolean
  isVideo?: boolean
  legalContentTypes?: string[]
  localizable?: boolean
  maxByteLength?: number
  maxFileSize?: number
  maxHeight?: number
  maxLength?: number
  maxWidth?: number
  minHeight?: number
  minWidth?: number
  name?: string
  order?: number
  propertyDescription?: string
  propertySection?: string
  readableName?: string
  regexp?: string
  representationSelection?: { [key: string]: string }
  representationValidationString?: string
  required?: boolean
  rootPropertyName?: string
  rssAttribute?: string
  suppressProperty?: boolean
  validateAs?: string
  value?: string
  visible?: boolean
  visibleDependency?: string
  visibleOn?: string
  weight?: number
}

export const ContentModelsContentTypePropertySchema: z.ZodType<ContentModelsContentTypePropertyType> =
  z.object({
    attributes: z.record(z.string(), z.string()).exactOptional(),
    bindToProperty: z.string().exactOptional(),
    boundRegex: z.string().exactOptional(),
    childProperties: z.array(z.lazy(() => ContentModelsContentTypePropertySchema)).exactOptional(),
    contentTypeAllowed: z.string().exactOptional(),
    datatype: z.int32().exactOptional(),
    defaultValues: z.array(ContentModelsContentTypeDefaultValueSchema).exactOptional(),
    enabled: z.boolean().exactOptional(),
    entitytype: z.string().exactOptional(),
    fallback: z.boolean().exactOptional(),
    isCombo: z.boolean().exactOptional(),
    isExternalAllowed: z.boolean().exactOptional(),
    isImage: z.boolean().exactOptional(),
    isTitle: z.boolean().exactOptional(),
    isVideo: z.boolean().exactOptional(),
    legalContentTypes: z.array(z.string()).exactOptional(),
    localizable: z.boolean().exactOptional(),
    maxByteLength: z.int32().exactOptional(),
    maxFileSize: z.int32().exactOptional(),
    maxHeight: z.int32().exactOptional(),
    maxLength: z.int32().exactOptional(),
    maxWidth: z.int32().exactOptional(),
    minHeight: z.int32().exactOptional(),
    minWidth: z.int32().exactOptional(),
    name: z.string().exactOptional(),
    order: z.int32().exactOptional(),
    propertyDescription: z.string().exactOptional(),
    propertySection: z.string().exactOptional(),
    readableName: z.string().exactOptional(),
    regexp: z.string().exactOptional(),
    representationSelection: z.record(z.string(), z.string()).exactOptional(),
    representationValidationString: z.string().exactOptional(),
    required: z.boolean().exactOptional(),
    rootPropertyName: z.string().exactOptional(),
    rssAttribute: z.string().exactOptional(),
    suppressProperty: z.boolean().exactOptional(),
    validateAs: z.string().exactOptional(),
    value: z.string().exactOptional(),
    visible: z.boolean().exactOptional(),
    visibleDependency: z.string().exactOptional(),
    visibleOn: z.string().exactOptional(),
    weight: z.int32().exactOptional(),
  })

export type ContentModelsContentTypePropertySchema = z.infer<
  typeof ContentModelsContentTypePropertySchema
>

export const ContentModelsContentTypePropertySectionSchema = z.object({
  collapsed: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  readableName: z.string().exactOptional(),
})

export type ContentModelsContentTypePropertySectionSchema = z.infer<
  typeof ContentModelsContentTypePropertySectionSchema
>

export const ContentModelsTagMetadataItemSchema = z.object({
  description: z.string().exactOptional(),
  groups: z.array(z.string()).exactOptional(),
  isDefault: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  tagText: z.string().exactOptional(),
})

export type ContentModelsTagMetadataItemSchema = z.infer<typeof ContentModelsTagMetadataItemSchema>

export const ContentModelsTagMetadataDefinitionSchema = z.object({
  datatype: z.string().exactOptional(),
  description: z.string().exactOptional(),
  isRequired: z.boolean().exactOptional(),
  items: z.array(ContentModelsTagMetadataItemSchema).exactOptional(),
  name: z.string().exactOptional(),
  order: z.int32().exactOptional(),
})

export type ContentModelsTagMetadataDefinitionSchema = z.infer<
  typeof ContentModelsTagMetadataDefinitionSchema
>

export const ContentModelsContentTypeDescriptionSchema = z.object({
  allowComments: z.boolean().exactOptional(),
  autoEnglishPropertyFallback: z.boolean().exactOptional(),
  bindIdentifierToProperty: z.string().exactOptional(),
  boundRegex: z.string().exactOptional(),
  bulkUploadable: z.boolean().exactOptional(),
  cType: z.string().exactOptional(),
  contentDescription: z.string().exactOptional(),
  forceIdentifierBinding: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  previewImage: z.string().exactOptional(),
  previews: z.array(ContentModelsContentPreviewSchema).exactOptional(),
  priority: z.int32().exactOptional(),
  properties: z.array(ContentModelsContentTypePropertySchema).exactOptional(),
  propertySections: z.array(ContentModelsContentTypePropertySectionSchema).exactOptional(),
  reminder: z.string().exactOptional(),
  showInContentEditor: z.boolean().exactOptional(),
  suppressCmsPath: z.boolean().exactOptional(),
  tagMetadata: z.array(ContentModelsTagMetadataDefinitionSchema).exactOptional(),
  tagMetadataItems: z.record(z.string(), ContentModelsTagMetadataItemSchema).exactOptional(),
  typeOf: z.string().exactOptional(),
  usageExamples: z.array(z.string()).exactOptional(),
})

export type ContentModelsContentTypeDescriptionSchema = z.infer<
  typeof ContentModelsContentTypeDescriptionSchema
>

export const ContentNewsArticleRssItemSchema = z.object({
  Description: z.string().exactOptional(),
  HtmlContent: z.string().exactOptional(),
  ImagePath: z.string().exactOptional(),
  Link: z.string().exactOptional(),
  OptionalMobileImagePath: z.string().exactOptional(),
  PubDate: z.iso.datetime({ offset: true }).exactOptional(),
  Title: z.string().exactOptional(),
  UniqueIdentifier: z.string().exactOptional(),
})

export type ContentNewsArticleRssItemSchema = z.infer<typeof ContentNewsArticleRssItemSchema>

export const ContentNewsArticleRssResponseSchema = z.object({
  CategoryFilter: z.string().exactOptional(),
  CurrentPaginationToken: z.int32().exactOptional(),
  NewsArticles: z.array(ContentNewsArticleRssItemSchema).exactOptional(),
  NextPaginationToken: z.int32().exactOptional(),
  ResultCountThisPage: z.int32().exactOptional(),
})

export type ContentNewsArticleRssResponseSchema = z.infer<
  typeof ContentNewsArticleRssResponseSchema
>

export const DestinyActivitiesDestinyPublicActivityStatusSchema = z
  .object({
    challengeObjectiveHashes: z
      .array(z.uint32())
      .meta({
        description:
          'Active Challenges for the activity, if any - represented as hashes for DestinyObjectiveDefinitions.',
      })
      .exactOptional(),
    modifierHashes: z
      .array(z.uint32())
      .meta({
        description:
          'The active modifiers on this activity, if any - represented as hashes for DestinyActivityModifierDefinitions.',
      })
      .exactOptional(),
    rewardTooltipItems: z
      .array(DestinyDestinyItemQuantitySchema)
      .meta({
        description:
          'If the activity itself provides any specific "mock" rewards, this will be the items and their quantity.\r\nWhy "mock", you ask? Because these are the rewards as they are represented in the tooltip of the Activity.\r\nThese are often pointers to fake items that look good in a tooltip, but represent an abstract concept of what you will get for a reward rather than the specific items you may obtain.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents the public-facing status of an activity: any data about what is currently active in the Activity, regardless of an individual character's progress in it.",
  })

export type DestinyActivitiesDestinyPublicActivityStatusSchema = z.infer<
  typeof DestinyActivitiesDestinyPublicActivityStatusSchema
>

export const DestinyActivityGraphNodeHighlightTypeSchema = Schema51Schema

export type DestinyActivityGraphNodeHighlightTypeSchema = z.infer<
  typeof DestinyActivityGraphNodeHighlightTypeSchema
>

export const Schema108Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
])

export type Schema108Schema = z.infer<typeof Schema108Schema>

export const Schema106Schema = z.union([z.literal('0'), z.literal('1')])

export type Schema106Schema = z.infer<typeof Schema106Schema>

export const Schema107Schema = z.union([z.literal('0'), z.literal('1'), z.literal('2')])

export type Schema107Schema = z.infer<typeof Schema107Schema>

export const DestinyAdvancedAwaAuthorizationResultSchema = z.object({
  actionToken: z
    .string()
    .meta({ description: 'Credential used to prove the user authorized an advanced write action.' })
    .exactOptional(),
  developerNote: z
    .string()
    .meta({ description: 'Message to the app developer to help understand the response.' })
    .exactOptional(),
  maximumNumberOfUses: z
    .int32()
    .meta({
      description:
        'This token may be used to perform the requested action this number of times, at a maximum. If this value is 0, then there is no limit.',
    })
    .exactOptional(),
  membershipType: z
    .int32()
    .meta({ description: 'MembershipType from the permission request.' })
    .exactOptional(),
  responseReason: z.int32().exactOptional(),
  type: z
    .int32()
    .meta({ description: 'Advanced Write Action Type from the permission request.' })
    .exactOptional(),
  userSelection: z
    .int32()
    .meta({
      description:
        'Indication of how the user responded to the request. If the value is "Approved" the actionToken will contain the token that can be presented when performing the advanced write action.',
    })
    .exactOptional(),
  validUntil: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time, UTC, when token expires.' })
    .exactOptional(),
})

export type DestinyAdvancedAwaAuthorizationResultSchema = z.infer<
  typeof DestinyAdvancedAwaAuthorizationResultSchema
>

export const DestinyAdvancedAwaInitializeResponseSchema = z.object({
  correlationId: z
    .string()
    .meta({
      description:
        'ID used to get the token. Present this ID to the user as it will identify this specific request on their device.',
    })
    .exactOptional(),
  sentToSelf: z
    .boolean()
    .meta({
      description:
        'True if the PUSH message will only be sent to the device that made this request.',
    })
    .exactOptional(),
})

export type DestinyAdvancedAwaInitializeResponseSchema = z.infer<
  typeof DestinyAdvancedAwaInitializeResponseSchema
>

export const DestinyAdvancedAwaPermissionRequestedSchema = z.object({
  affectedItemId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Item instance ID the action shall be applied to. This is optional for all but a new AwaType values. Rule of thumb is to provide the item instance ID if one is available.',
    })
    .exactOptional(),
  characterId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Destiny character ID, if applicable, that will be affected by the action.',
    })
    .exactOptional(),
  membershipType: z
    .int32()
    .meta({ description: 'Destiny membership type of the account to modify.' })
    .exactOptional(),
  type: z.int32().meta({ description: 'Type of advanced write action.' }).exactOptional(),
})

export type DestinyAdvancedAwaPermissionRequestedSchema = z.infer<
  typeof DestinyAdvancedAwaPermissionRequestedSchema
>

export const DestinyAdvancedAwaResponseReasonSchema = Schema108Schema

export type DestinyAdvancedAwaResponseReasonSchema = z.infer<
  typeof DestinyAdvancedAwaResponseReasonSchema
>

export const DestinyAdvancedAwaTypeSchema = Schema106Schema

export type DestinyAdvancedAwaTypeSchema = z.infer<typeof DestinyAdvancedAwaTypeSchema>

export const DestinyAdvancedAwaUserResponseSchema = z.object({
  correlationId: z.string().meta({ description: 'Correlation ID of the request' }).exactOptional(),
  nonce: z
    .array(z.string())
    .meta({ description: 'Secret nonce received via the PUSH notification.' })
    .exactOptional(),
  selection: z
    .int32()
    .meta({
      description:
        'Indication of the selection the user has made (Approving or rejecting the action)',
    })
    .exactOptional(),
})

export type DestinyAdvancedAwaUserResponseSchema = z.infer<
  typeof DestinyAdvancedAwaUserResponseSchema
>

export const DestinyAdvancedAwaUserSelectionSchema = Schema107Schema

export type DestinyAdvancedAwaUserSelectionSchema = z.infer<
  typeof DestinyAdvancedAwaUserSelectionSchema
>

export const DestinyArtifactsDestinyArtifactTierItemSchema = z.object({
  isActive: z.boolean().exactOptional(),
  itemHash: z.uint32().exactOptional(),
})

export type DestinyArtifactsDestinyArtifactTierItemSchema = z.infer<
  typeof DestinyArtifactsDestinyArtifactTierItemSchema
>

export const DestinyArtifactsDestinyArtifactTierSchema = z.object({
  isUnlocked: z.boolean().exactOptional(),
  items: z.array(DestinyArtifactsDestinyArtifactTierItemSchema).exactOptional(),
  pointsToUnlock: z.int32().exactOptional(),
  tierHash: z.uint32().exactOptional(),
})

export type DestinyArtifactsDestinyArtifactTierSchema = z.infer<
  typeof DestinyArtifactsDestinyArtifactTierSchema
>

export const DestinyArtifactsDestinyArtifactCharacterScopedSchema = z.object({
  artifactHash: z.uint32().exactOptional(),
  pointsUsed: z.int32().exactOptional(),
  resetCount: z.int32().exactOptional(),
  tiers: z.array(DestinyArtifactsDestinyArtifactTierSchema).exactOptional(),
})

export type DestinyArtifactsDestinyArtifactCharacterScopedSchema = z.infer<
  typeof DestinyArtifactsDestinyArtifactCharacterScopedSchema
>

export const Schema22Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2'), z.literal('4'), z.literal('8')])
  .meta({ description: 'Represents the different states a progression reward item can be in.' })

export type Schema22Schema = z.infer<typeof Schema22Schema>

export const DestinyDestinyProgressionResetEntrySchema = z
  .object({ resets: z.int32().exactOptional(), season: z.int32().exactOptional() })
  .meta({
    description:
      'Represents a season and the number of resets you had in that season.\r\n We do not necessarily - even for progressions with resets - track it over all seasons. So be careful and check the season numbers being returned.',
  })

export type DestinyDestinyProgressionResetEntrySchema = z.infer<
  typeof DestinyDestinyProgressionResetEntrySchema
>

export const DestinyDestinyProgressionSchema = z
  .object({
    currentProgress: z
      .int32()
      .meta({
        description:
          'This is the total amount of progress obtained overall for this progression (for instance, the total amount of Character Level experience earned)',
      })
      .exactOptional(),
    currentResetCount: z
      .int32()
      .meta({
        description:
          "The number of resets of this progression you've executed this season, if applicable to this progression.",
      })
      .exactOptional(),
    dailyLimit: z
      .int32()
      .meta({ description: 'If this progression has a daily limit, this is that limit.' })
      .exactOptional(),
    dailyProgress: z
      .int32()
      .meta({ description: 'The amount of progress earned today for this progression.' })
      .exactOptional(),
    level: z
      .int32()
      .meta({
        description: 'This is the level of the progression (for instance, the Character Level).',
      })
      .exactOptional(),
    levelCap: z
      .int32()
      .meta({
        description:
          'This is the maximum possible level you can achieve for this progression (for example, the maximum character level obtainable)',
      })
      .exactOptional(),
    nextLevelAt: z
      .int32()
      .meta({
        description:
          'The total amount of progression (i.e. "Experience") needed in order to reach the next level.',
      })
      .exactOptional(),
    progressToNextLevel: z
      .int32()
      .meta({
        description:
          'The amount of progression (i.e. "Experience") needed to reach the next level of this Progression. Jeez, progression is such an overloaded word.',
      })
      .exactOptional(),
    progressionHash: z
      .uint32()
      .meta({
        description:
          'The hash identifier of the Progression in question. Use it to look up the DestinyProgressionDefinition in static data.',
      })
      .exactOptional(),
    rewardItemStates: z
      .array(
        z
          .int32()
          .meta({
            description: 'Represents the different states a progression reward item can be in.',
          }),
      )
      .meta({
        description:
          'Information about historical rewards for this progression, if there is any data for it.',
      })
      .exactOptional(),
    seasonResets: z
      .array(DestinyDestinyProgressionResetEntrySchema)
      .meta({
        description:
          'Information about historical resets of this progression, if there is any data for it.',
      })
      .exactOptional(),
    stepIndex: z
      .int32()
      .meta({
        description:
          'Progressions define their levels in "steps". Since the last step may be repeatable, the user may be at a higher level than the actual Step achieved in the progression. Not necessarily useful, but potentially interesting for those cruising the API. Relate this to the "steps" property of the DestinyProgression to see which step the user is on, if you care about that. (Note that this is Content Version dependent since it refers to indexes.)',
      })
      .exactOptional(),
    weeklyLimit: z
      .int32()
      .meta({ description: 'If this progression has a weekly limit, this is that limit.' })
      .exactOptional(),
    weeklyProgress: z
      .int32()
      .meta({
        description: 'The amount of progress earned toward this progression in the current week.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a current character\'s status with a Progression. A progression is a value that can increase with activity and has levels. Think Character Level and Reputation Levels. Combine this "live" data with the related DestinyProgressionDefinition for a full picture of the Progression.',
  })

export type DestinyDestinyProgressionSchema = z.infer<typeof DestinyDestinyProgressionSchema>

export const DestinyArtifactsDestinyArtifactProfileScopedSchema = z
  .object({
    artifactHash: z.uint32().exactOptional(),
    pointProgression: DestinyDestinyProgressionSchema.exactOptional(),
    pointsAcquired: z.int32().exactOptional(),
    powerBonus: z.int32().exactOptional(),
    powerBonusProgression: DestinyDestinyProgressionSchema.exactOptional(),
  })
  .meta({
    description:
      'Represents a Seasonal Artifact and all data related to it for the requested Account.\r\nIt can be combined with Character-scoped data for a full picture of what a character has available/has chosen, or just these settings can be used for overview information.',
  })

export type DestinyArtifactsDestinyArtifactProfileScopedSchema = z.infer<
  typeof DestinyArtifactsDestinyArtifactProfileScopedSchema
>

export const DestinyBucketCategorySchema = Schema36Schema

export type DestinyBucketCategorySchema = z.infer<typeof DestinyBucketCategorySchema>

export const DestinyBucketScopeSchema = Schema35Schema

export type DestinyBucketScopeSchema = z.infer<typeof DestinyBucketScopeSchema>

export const DestinyQuestsDestinyObjectiveProgressSchema = z
  .object({
    activityHash: z
      .uint32()
      .meta({
        description:
          'If the Objective has an Activity associated with it, this is the unique identifier of the Activity being referred to. Use to look up the DestinyActivityDefinition in static data. This will give localized data about *what* you should be playing for the objective to be achieved.',
      })
      .exactOptional(),
    complete: z
      .boolean()
      .meta({ description: 'Whether or not the Objective is completed.' })
      .exactOptional(),
    completionValue: z
      .int32()
      .meta({
        description:
          'As of Forsaken, objectives\' completion value is determined dynamically at runtime.\r\nThis value represents the threshold of progress you need to surpass in order for this objective to be considered "complete".\r\nIf you were using objective data, switch from using the DestinyObjectiveDefinition\'s "completionValue" to this value.',
      })
      .exactOptional(),
    destinationHash: z
      .uint32()
      .meta({
        description:
          'If the Objective has a Destination associated with it, this is the unique identifier of the Destination being referred to. Use to look up the DestinyDestinationDefinition in static data. This will give localized data about *where* in the universe the objective should be achieved.',
      })
      .exactOptional(),
    objectiveHash: z
      .uint32()
      .meta({
        description:
          'The unique identifier of the Objective being referred to. Use to look up the DestinyObjectiveDefinition in static data.',
      })
      .exactOptional(),
    progress: z
      .int32()
      .meta({
        description:
          'If progress has been made, and the progress can be measured numerically, this will be the value of that progress. You can compare it to the DestinyObjectiveDefinition.completionValue property for current vs. upper bounds, and use DestinyObjectiveDefinition.inProgressValueStyle or completedValueStyle to determine how this should be rendered. Note that progress, in Destiny 2, need not be a literal numeric progression. It could be one of a number of possible values, even a Timestamp. Always examine DestinyObjectiveDefinition.inProgressValueStyle or completedValueStyle before rendering progress.',
      })
      .exactOptional(),
    visible: z
      .boolean()
      .meta({
        description:
          "If this is true, the objective is visible in-game. Otherwise, it's not yet visible to the player. Up to you if you want to honor this property.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Returns data about a character's status with a given Objective. Combine with DestinyObjectiveDefinition static data for display purposes.",
  })

export type DestinyQuestsDestinyObjectiveProgressSchema = z.infer<
  typeof DestinyQuestsDestinyObjectiveProgressSchema
>

export const DestinyChallengesDestinyChallengeStatusSchema = z
  .object({
    objective: DestinyQuestsDestinyObjectiveProgressSchema.meta({
      description: 'The progress - including completion status - of the active challenge.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents the status and other related information for a challenge that is - or was - available to a player. \r\nA challenge is a bonus objective, generally tacked onto Quests or Activities, that provide additional variations on play.',
  })

export type DestinyChallengesDestinyChallengeStatusSchema = z.infer<
  typeof DestinyChallengesDestinyChallengeStatusSchema
>

export const DestinyCharacterDestinyCharacterCustomizationSchema = z
  .object({
    decalColor: z.uint32().exactOptional(),
    decalIndex: z.int32().exactOptional(),
    eyeColor: z.uint32().exactOptional(),
    face: z.uint32().exactOptional(),
    featureColors: z.array(z.uint32()).exactOptional(),
    featureIndex: z.int32().exactOptional(),
    hairColors: z.array(z.uint32()).exactOptional(),
    hairIndex: z.int32().exactOptional(),
    lipColor: z.uint32().exactOptional(),
    personality: z.uint32().exactOptional(),
    skinColor: z.uint32().exactOptional(),
    wearHelmet: z.boolean().exactOptional(),
  })
  .meta({
    description:
      "Raw data about the customization options chosen for a character's face and appearance.\r\nYou can look up the relevant class/race/gender combo in DestinyCharacterCustomizationOptionDefinition for the character, and then look up these values within the CustomizationOptions found to pull some data about their choices. Warning: not all of that data is meaningful. Some data has useful icons. Others have nothing, and are only meant for 3D rendering purposes (which we sadly do not expose yet)",
  })

export type DestinyCharacterDestinyCharacterCustomizationSchema = z.infer<
  typeof DestinyCharacterDestinyCharacterCustomizationSchema
>

export const DestinyCharacterDestinyItemPeerViewSchema = z
  .object({
    dyes: z
      .array(DestinyDyeReferenceSchema)
      .meta({ description: 'The list of dyes that have been applied to this item.' })
      .exactOptional(),
    itemHash: z
      .uint32()
      .meta({
        description:
          'The hash identifier of the item in question. Use it to look up the DestinyInventoryItemDefinition of the item for static rendering data.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Bare minimum summary information for an item, for the sake of 3D rendering the item.',
  })

export type DestinyCharacterDestinyItemPeerViewSchema = z.infer<
  typeof DestinyCharacterDestinyItemPeerViewSchema
>

export const DestinyCharacterDestinyCharacterPeerViewSchema = z
  .object({ equipment: z.array(DestinyCharacterDestinyItemPeerViewSchema).exactOptional() })
  .meta({
    description:
      "A minimal view of a character's equipped items, for the purpose of rendering a summary screen or showing the character in 3D.",
  })

export type DestinyCharacterDestinyCharacterPeerViewSchema = z.infer<
  typeof DestinyCharacterDestinyCharacterPeerViewSchema
>

export const Schema90Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('4'),
    z.literal('8'),
    z.literal('16'),
    z.literal('32'),
    z.literal('64'),
  ])
  .meta({
    description:
      'A Flags Enumeration/bitmask where each bit represents a different state that the Collectible can be in. A collectible can be in any number of these states, and you can choose to use or ignore any or all of them when making your own UI that shows Collectible info. Our displays are going to honor them, but we\'re also the kind of people who only pretend to inhale before quickly passing it to the left. So, you know, do what you got to do.\r\n(All joking aside, please note the caveat I mention around the Invisible flag: there are cases where it is in the best interest of your users to honor these flags even if you\'re a "show all the data" person. Collector-oriented compulsion is a very unfortunate and real thing, and I would hate to instill that compulsion in others through showing them items that they cannot earn. Please consider this when you are making your own apps/sites.)',
  })

export type Schema90Schema = z.infer<typeof Schema90Schema>

export const DestinyComponentsCollectiblesDestinyCollectibleComponentSchema = z.object({
  state: z.int32().exactOptional(),
})

export type DestinyComponentsCollectiblesDestinyCollectibleComponentSchema = z.infer<
  typeof DestinyComponentsCollectiblesDestinyCollectibleComponentSchema
>

export const DestinyComponentsCollectiblesDestinyCollectiblesComponentSchema = z.object({
  collectibles: z
    .record(z.string(), DestinyComponentsCollectiblesDestinyCollectibleComponentSchema)
    .exactOptional(),
  collectionBadgesRootNodeHash: z
    .uint32()
    .meta({
      description: 'The hash for the root presentation node definition of Collection Badges.',
    })
    .exactOptional(),
  collectionCategoriesRootNodeHash: z
    .uint32()
    .meta({
      description: 'The hash for the root presentation node definition of Collection categories.',
    })
    .exactOptional(),
})

export type DestinyComponentsCollectiblesDestinyCollectiblesComponentSchema = z.infer<
  typeof DestinyComponentsCollectiblesDestinyCollectiblesComponentSchema
>

export const DestinyComponentsCollectiblesDestinyProfileCollectiblesComponentSchema = z.object({
  collectibles: z
    .record(z.string(), DestinyComponentsCollectiblesDestinyCollectibleComponentSchema)
    .exactOptional(),
  collectionBadgesRootNodeHash: z
    .uint32()
    .meta({
      description: 'The hash for the root presentation node definition of Collection Badges.',
    })
    .exactOptional(),
  collectionCategoriesRootNodeHash: z
    .uint32()
    .meta({
      description: 'The hash for the root presentation node definition of Collection categories.',
    })
    .exactOptional(),
  newnessFlaggedCollectibleHashes: z
    .array(z.uint32())
    .meta({
      description:
        'The list of collectibles determined by the game as having been "recently" acquired.\r\nThe game client itself actually controls this data, so I personally question whether anyone will get much use out of this: because we can\'t edit this value through the API. But in case anyone finds it useful, here it is.',
    })
    .exactOptional(),
  recentCollectibleHashes: z
    .array(z.uint32())
    .meta({
      description:
        'The list of collectibles determined by the game as having been "recently" acquired.',
    })
    .exactOptional(),
})

export type DestinyComponentsCollectiblesDestinyProfileCollectiblesComponentSchema = z.infer<
  typeof DestinyComponentsCollectiblesDestinyProfileCollectiblesComponentSchema
>

export const DestinyComponentsCraftablesDestinyCraftableSocketPlugComponentSchema = z.object({
  failedRequirementIndexes: z
    .array(z.int32())
    .meta({ description: 'Index into the unlock requirements to display failure descriptions' })
    .exactOptional(),
  plugItemHash: z.uint32().exactOptional(),
})

export type DestinyComponentsCraftablesDestinyCraftableSocketPlugComponentSchema = z.infer<
  typeof DestinyComponentsCraftablesDestinyCraftableSocketPlugComponentSchema
>

export const DestinyComponentsCraftablesDestinyCraftableSocketComponentSchema = z.object({
  plugSetHash: z.uint32().exactOptional(),
  plugs: z
    .array(DestinyComponentsCraftablesDestinyCraftableSocketPlugComponentSchema)
    .meta({ description: 'Unlock state for plugs in the socket plug set definition' })
    .exactOptional(),
})

export type DestinyComponentsCraftablesDestinyCraftableSocketComponentSchema = z.infer<
  typeof DestinyComponentsCraftablesDestinyCraftableSocketComponentSchema
>

export const DestinyComponentsCraftablesDestinyCraftableComponentSchema = z.object({
  failedRequirementIndexes: z
    .array(z.int32())
    .meta({
      description:
        'If the requirements are not met for crafting this item, these will index into the list of failure strings.',
    })
    .exactOptional(),
  sockets: z
    .array(DestinyComponentsCraftablesDestinyCraftableSocketComponentSchema)
    .meta({ description: 'Plug item state for the crafting sockets.' })
    .exactOptional(),
  visible: z.boolean().exactOptional(),
})

export type DestinyComponentsCraftablesDestinyCraftableComponentSchema = z.infer<
  typeof DestinyComponentsCraftablesDestinyCraftableComponentSchema
>

export const DestinyComponentsCraftablesDestinyCraftablesComponentSchema = z.object({
  craftables: z
    .record(z.string(), DestinyComponentsCraftablesDestinyCraftableComponentSchema)
    .meta({ description: 'A map of craftable item hashes to craftable item state components.' })
    .exactOptional(),
  craftingRootNodeHash: z
    .uint32()
    .meta({
      description:
        'The hash for the root presentation node definition of craftable item categories.',
    })
    .exactOptional(),
})

export type DestinyComponentsCraftablesDestinyCraftablesComponentSchema = z.infer<
  typeof DestinyComponentsCraftablesDestinyCraftablesComponentSchema
>

export const DestinyComponentsInventoryDestinyCurrenciesComponentSchema = z
  .object({
    itemQuantities: z
      .record(z.string(), z.int32())
      .meta({
        description:
          "A dictionary - keyed by the item's hash identifier (DestinyInventoryItemDefinition), and whose value is the amount of that item you have across all available inventory buckets for purchasing.\r\nThis allows you to see whether the requesting character can afford any given purchase/action without having to re-create this list itself.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "This component provides a quick lookup of every item the requested character has and how much of that item they have.\r\nRequesting this component will allow you to circumvent manually putting together the list of which currencies you have for the purpose of testing currency requirements on an item being purchased, or operations that have costs.\r\nYou *could* figure this out yourself by doing a GetCharacter or GetProfile request and forming your own lookup table, but that is inconvenient enough that this feels like a worthwhile (and optional) redundency. Don't bother requesting it if you have already created your own lookup from prior GetCharacter/GetProfile calls.",
  })

export type DestinyComponentsInventoryDestinyCurrenciesComponentSchema = z.infer<
  typeof DestinyComponentsInventoryDestinyCurrenciesComponentSchema
>

export const Schema83Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
])

export type Schema83Schema = z.infer<typeof Schema83Schema>

export const Schema85Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('4'),
    z.literal('8'),
    z.literal('16'),
  ])
  .meta({
    description:
      'A flags enumeration/bitmask where each bit represents a different possible state that the item can be in that may effect how the item is displayed to the user and what actions can be performed against it.',
  })

export type Schema85Schema = z.infer<typeof Schema85Schema>

export const Schema84Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2'), z.literal('4')])
  .meta({ description: "Whether you can transfer an item, and why not if you can't." })

export type Schema84Schema = z.infer<typeof Schema84Schema>

export const DestinyEntitiesItemsDestinyItemComponentSchema = z
  .object({
    bindStatus: z
      .int32()
      .meta({
        description: 'If the item is bound to a location, it will be specified in this enum.',
      })
      .exactOptional(),
    bucketHash: z
      .uint32()
      .meta({
        description:
          'The hash identifier for the specific inventory bucket in which the item is located.',
      })
      .exactOptional(),
    expirationDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'If the item can expire, this is the date at which it will/did expire.',
      })
      .exactOptional(),
    isWrapper: z
      .boolean()
      .meta({
        description:
          'If this is true, the object is actually a "wrapper" of the object it\'s representing. This means that it\'s not the actual item itself, but rather an item that must be "opened" in game before you have and can use the item.\r\n Wrappers are an evolution of "bundles", which give an easy way to let you preview the contents of what you purchased while still letting you get a refund before you "open" it.',
      })
      .exactOptional(),
    itemHash: z
      .uint32()
      .meta({
        description:
          "The identifier for the item's definition, which is where most of the useful static information for the item can be found.",
      })
      .exactOptional(),
    itemInstanceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'If the item is instanced, it will have an instance ID. Lack of an instance ID implies that the item has no distinct local qualities aside from stack size.',
      })
      .exactOptional(),
    itemValueVisibility: z
      .array(z.boolean())
      .meta({
        description:
          'If available, a list that describes which item values (rewards) should be shown (true) or hidden (false).',
      })
      .exactOptional(),
    location: z
      .int32()
      .meta({
        description:
          'An easy reference for where the item is located. Redundant if you got the item from an Inventory, but useful when making detail calls on specific items.',
      })
      .exactOptional(),
    lockable: z
      .boolean()
      .meta({ description: 'If the item can be locked, this will indicate that state.' })
      .exactOptional(),
    metricHash: z
      .uint32()
      .meta({
        description:
          'The identifier for the currently-selected metric definition, to be displayed on the emblem nameplate.',
      })
      .exactOptional(),
    metricObjective: DestinyQuestsDestinyObjectiveProgressSchema.meta({
      description:
        'The objective progress for the currently-selected metric definition, to be displayed on the emblem nameplate.',
    }).exactOptional(),
    overrideStyleItemHash: z
      .uint32()
      .meta({
        description:
          'If populated, this is the hash of the item whose icon (and other secondary styles, but *not* the human readable strings) should override whatever icons/styles are on the item being sold.\r\nIf you don\'t do this, certain items whose styles are being overridden by socketed items - such as the "Recycle Shader" item - would show whatever their default icon/style is, and it wouldn\'t be pretty or look accurate.',
      })
      .exactOptional(),
    quantity: z
      .int32()
      .meta({
        description:
          'The quantity of the item in this stack. Note that Instanced items cannot stack. If an instanced item, this value will always be 1 (as the stack has exactly one item in it)',
      })
      .exactOptional(),
    state: z
      .int32()
      .meta({
        description:
          "A flags enumeration indicating the transient/custom states of the item that affect how it is rendered: whether it's tracked or locked for example, or whether it has a masterwork plug inserted.",
      })
      .exactOptional(),
    tooltipNotificationIndexes: z
      .array(z.int32())
      .meta({
        description:
          'If this is populated, it is a list of indexes into DestinyInventoryItemDefinition.tooltipNotifications for any special tooltip messages that need to be shown for this item.',
      })
      .exactOptional(),
    transferStatus: z
      .int32()
      .meta({
        description:
          'If there is a known error state that would cause this item to not be transferable, this Flags enum will indicate all of those error states. Otherwise, it will be 0 (CanTransfer).',
      })
      .exactOptional(),
    versionNumber: z
      .int32()
      .meta({
        description:
          'The version of this item, used to index into the versions list in the item definition quality block.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The base item component, filled with properties that are generally useful to know in any item request or that don't feel worthwhile to put in their own component.",
  })

export type DestinyEntitiesItemsDestinyItemComponentSchema = z.infer<
  typeof DestinyEntitiesItemsDestinyItemComponentSchema
>

export const DestinyComponentsInventoryDestinyPlatformSilverComponentSchema = z.object({
  platformSilver: z
    .record(z.string(), DestinyEntitiesItemsDestinyItemComponentSchema)
    .meta({
      description:
        'If a Profile is played on multiple platforms, this is the silver they have for each platform, keyed by Membership Type.',
    })
    .exactOptional(),
})

export type DestinyComponentsInventoryDestinyPlatformSilverComponentSchema = z.infer<
  typeof DestinyComponentsInventoryDestinyPlatformSilverComponentSchema
>

export const DestinyComponentsItemsDestinyItemPlugComponentSchema = z
  .object({
    canInsert: z
      .boolean()
      .meta({
        description: 'If true, this plug has met all of its insertion requirements. Big if true.',
      })
      .exactOptional(),
    enableFailIndexes: z
      .array(z.int32())
      .meta({
        description:
          "If a plug is not enabled, this will be populated with indexes into the plug item definition's plug.enabledRules property, so that you can show the reasons why it is not enabled.\r\nThis list will be empty if the plug is enabled.",
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'If true, this plug will provide its benefits while inserted.' })
      .exactOptional(),
    insertFailIndexes: z
      .array(z.int32())
      .meta({
        description:
          "If the plug cannot be inserted for some reason, this will have the indexes into the plug item definition's plug.insertionRules property, so you can show the reasons why it can't be inserted.\r\nThis list will be empty if the plug can be inserted.",
      })
      .exactOptional(),
    plugItemHash: z
      .uint32()
      .meta({
        description:
          'The hash identifier of the DestinyInventoryItemDefinition that represents this plug.',
      })
      .exactOptional(),
    plugObjectives: z
      .array(DestinyQuestsDestinyObjectiveProgressSchema)
      .meta({
        description:
          "Sometimes, Plugs may have objectives: these are often used for flavor and display purposes, but they can be used for any arbitrary purpose (both fortunately and unfortunately). Recently (with Season 2) they were expanded in use to be used as the \"gating\" for whether the plug can be inserted at all. For instance, a Plug might be tracking the number of PVP kills you have made. It will use the parent item's data about that tracking status to determine what to show, and will generally show it using the DestinyObjectiveDefinition's progressDescription property. Refer to the plug's itemHash and objective property for more information if you would like to display even more data.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Plugs are non-instanced items that can provide Stat and Perk benefits when socketed into an instanced item. Items have Sockets, and Plugs are inserted into Sockets.\r\nThis component finds all items that are considered "Plugs" in your inventory, and return information about the plug aside from any specific Socket into which it could be inserted.',
  })

export type DestinyComponentsItemsDestinyItemPlugComponentSchema = z.infer<
  typeof DestinyComponentsItemsDestinyItemPlugComponentSchema
>

export const DestinyComponentsItemsDestinyItemPlugObjectivesComponentSchema = z.object({
  objectivesPerPlug: z
    .record(z.string(), z.array(DestinyQuestsDestinyObjectiveProgressSchema))
    .meta({
      description:
        "This set of data is keyed by the Item Hash (DestinyInventoryItemDefinition) of the plug whose objectives are being returned, with the value being the list of those objectives.\r\n What if two plugs with the same hash are returned for an item, you ask?\r\n Good question! They share the same item-scoped state, and as such would have identical objective state as a result. How's that for convenient.\r\n Sometimes, Plugs may have objectives: generally, these are used for flavor and display purposes. For instance, a Plug might be tracking the number of PVP kills you have made. It will use the parent item's data about that tracking status to determine what to show, and will generally show it using the DestinyObjectiveDefinition's progressDescription property. Refer to the plug's itemHash and objective property for more information if you would like to display even more data.",
    })
    .exactOptional(),
})

export type DestinyComponentsItemsDestinyItemPlugObjectivesComponentSchema = z.infer<
  typeof DestinyComponentsItemsDestinyItemPlugObjectivesComponentSchema
>

export const DestinySocketsDestinyItemPlugBaseSchema = z.object({
  canInsert: z
    .boolean()
    .meta({
      description: 'If true, this plug has met all of its insertion requirements. Big if true.',
    })
    .exactOptional(),
  enableFailIndexes: z
    .array(z.int32())
    .meta({
      description:
        "If a plug is not enabled, this will be populated with indexes into the plug item definition's plug.enabledRules property, so that you can show the reasons why it is not enabled.\r\nThis list will be empty if the plug is enabled.",
    })
    .exactOptional(),
  enabled: z
    .boolean()
    .meta({ description: 'If true, this plug will provide its benefits while inserted.' })
    .exactOptional(),
  insertFailIndexes: z
    .array(z.int32())
    .meta({
      description:
        "If the plug cannot be inserted for some reason, this will have the indexes into the plug item definition's plug.insertionRules property, so you can show the reasons why it can't be inserted.\r\nThis list will be empty if the plug can be inserted.",
    })
    .exactOptional(),
  plugItemHash: z
    .uint32()
    .meta({
      description:
        'The hash identifier of the DestinyInventoryItemDefinition that represents this plug.',
    })
    .exactOptional(),
})

export type DestinySocketsDestinyItemPlugBaseSchema = z.infer<
  typeof DestinySocketsDestinyItemPlugBaseSchema
>

export const DestinyComponentsItemsDestinyItemReusablePlugsComponentSchema = z.object({
  plugs: z
    .record(z.string(), z.array(DestinySocketsDestinyItemPlugBaseSchema))
    .meta({
      description:
        "If the item supports reusable plugs, this is the list of plugs that are allowed to be used for the socket, and any relevant information about whether they are \"enabled\", whether they are allowed to be inserted, and any other information such as objectives.\r\n A Reusable Plug is a plug that you can always insert into this socket as long as its insertion rules are passed, regardless of whether or not you have the plug in your inventory. An example of it failing an insertion rule would be if it has an Objective that needs to be completed before it can be inserted, and that objective hasn't been completed yet.\r\n In practice, a socket will *either* have reusable plugs *or* it will allow for plugs in your inventory to be inserted. See DestinyInventoryItemDefinition.socket for more info.\r\n KEY = The INDEX into the item's list of sockets. VALUE = The set of plugs for that socket.\r\n If a socket doesn't have any reusable plugs defined at the item scope, there will be no entry for that socket.",
    })
    .exactOptional(),
})

export type DestinyComponentsItemsDestinyItemReusablePlugsComponentSchema = z.infer<
  typeof DestinyComponentsItemsDestinyItemReusablePlugsComponentSchema
>

export const DestinyComponentsKiosksDestinyKioskItemSchema = z.object({
  canAcquire: z
    .boolean()
    .meta({
      description:
        'If true, the user can not only see the item, but they can acquire it. It is possible that a user can see a kiosk item and not be able to acquire it.',
    })
    .exactOptional(),
  failureIndexes: z
    .array(z.int32())
    .meta({
      description:
        'Indexes into failureStrings for the Vendor, indicating the reasons why it failed if any.',
    })
    .exactOptional(),
  flavorObjective: DestinyQuestsDestinyObjectiveProgressSchema.meta({
    description:
      'I may regret naming it this way - but this represents when an item has an objective that doesn\'t serve a beneficial purpose, but rather is used for "flavor" or additional information. For instance, when Emblems track specific stats, those stats are represented as Objectives on the item.',
  }).exactOptional(),
  index: z
    .int32()
    .meta({
      description:
        "The index of the item in the related DestinyVendorDefintion's itemList property, representing the sale.",
    })
    .exactOptional(),
})

export type DestinyComponentsKiosksDestinyKioskItemSchema = z.infer<
  typeof DestinyComponentsKiosksDestinyKioskItemSchema
>

export const DestinyComponentsKiosksDestinyKiosksComponentSchema = z
  .object({
    kioskItems: z
      .record(z.string(), z.array(DestinyComponentsKiosksDestinyKioskItemSchema))
      .meta({
        description:
          'A dictionary keyed by the Kiosk Vendor\'s hash identifier (use it to look up the DestinyVendorDefinition for the relevant kiosk vendor), and whose value is a list of all the items that the user can "see" in the Kiosk, and any other interesting metadata.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A Kiosk is a Vendor (DestinyVendorDefinition) that sells items based on whether you have already acquired that item before.\r\nThis component returns information about what Kiosk items are available to you on a *Profile* level. It is theoretically possible for Kiosks to have items gated by specific Character as well. If you ever have those, you will find them on the individual character's DestinyCharacterKiosksComponent.\r\nNote that, because this component returns vendorItemIndexes (that is to say, indexes into the Kiosk Vendor's itemList property), these results are necessarily content version dependent. Make sure that you have the latest version of the content manifest databases before using this data.",
  })

export type DestinyComponentsKiosksDestinyKiosksComponentSchema = z.infer<
  typeof DestinyComponentsKiosksDestinyKiosksComponentSchema
>

export const DestinyComponentsLoadoutsDestinyLoadoutItemComponentSchema = z.object({
  itemInstanceId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  plugItemHashes: z.array(z.uint32()).exactOptional(),
})

export type DestinyComponentsLoadoutsDestinyLoadoutItemComponentSchema = z.infer<
  typeof DestinyComponentsLoadoutsDestinyLoadoutItemComponentSchema
>

export const DestinyComponentsLoadoutsDestinyLoadoutComponentSchema = z.object({
  colorHash: z.uint32().exactOptional(),
  iconHash: z.uint32().exactOptional(),
  items: z.array(DestinyComponentsLoadoutsDestinyLoadoutItemComponentSchema).exactOptional(),
  nameHash: z.uint32().exactOptional(),
})

export type DestinyComponentsLoadoutsDestinyLoadoutComponentSchema = z.infer<
  typeof DestinyComponentsLoadoutsDestinyLoadoutComponentSchema
>

export const DestinyComponentsLoadoutsDestinyLoadoutsComponentSchema = z.object({
  loadouts: z.array(DestinyComponentsLoadoutsDestinyLoadoutComponentSchema).exactOptional(),
})

export type DestinyComponentsLoadoutsDestinyLoadoutsComponentSchema = z.infer<
  typeof DestinyComponentsLoadoutsDestinyLoadoutsComponentSchema
>

export const DestinyComponentsMetricsDestinyMetricComponentSchema = z.object({
  invisible: z.boolean().exactOptional(),
  objectiveProgress: DestinyQuestsDestinyObjectiveProgressSchema.exactOptional(),
})

export type DestinyComponentsMetricsDestinyMetricComponentSchema = z.infer<
  typeof DestinyComponentsMetricsDestinyMetricComponentSchema
>

export const DestinyComponentsMetricsDestinyMetricsComponentSchema = z.object({
  metrics: z
    .record(z.string(), DestinyComponentsMetricsDestinyMetricComponentSchema)
    .exactOptional(),
  metricsRootNodeHash: z.uint32().exactOptional(),
})

export type DestinyComponentsMetricsDestinyMetricsComponentSchema = z.infer<
  typeof DestinyComponentsMetricsDestinyMetricsComponentSchema
>

export const DestinySocketsDestinyItemPlugSchema = z.object({
  canInsert: z
    .boolean()
    .meta({
      description: 'If true, this plug has met all of its insertion requirements. Big if true.',
    })
    .exactOptional(),
  enableFailIndexes: z
    .array(z.int32())
    .meta({
      description:
        "If a plug is not enabled, this will be populated with indexes into the plug item definition's plug.enabledRules property, so that you can show the reasons why it is not enabled.\r\nThis list will be empty if the plug is enabled.",
    })
    .exactOptional(),
  enabled: z
    .boolean()
    .meta({ description: 'If true, this plug will provide its benefits while inserted.' })
    .exactOptional(),
  insertFailIndexes: z
    .array(z.int32())
    .meta({
      description:
        "If the plug cannot be inserted for some reason, this will have the indexes into the plug item definition's plug.insertionRules property, so you can show the reasons why it can't be inserted.\r\nThis list will be empty if the plug can be inserted.",
    })
    .exactOptional(),
  plugItemHash: z
    .uint32()
    .meta({
      description:
        'The hash identifier of the DestinyInventoryItemDefinition that represents this plug.',
    })
    .exactOptional(),
  plugObjectives: z
    .array(DestinyQuestsDestinyObjectiveProgressSchema)
    .meta({
      description:
        "Sometimes, Plugs may have objectives: these are often used for flavor and display purposes, but they can be used for any arbitrary purpose (both fortunately and unfortunately). Recently (with Season 2) they were expanded in use to be used as the \"gating\" for whether the plug can be inserted at all. For instance, a Plug might be tracking the number of PVP kills you have made. It will use the parent item's data about that tracking status to determine what to show, and will generally show it using the DestinyObjectiveDefinition's progressDescription property. Refer to the plug's itemHash and objective property for more information if you would like to display even more data.",
    })
    .exactOptional(),
})

export type DestinySocketsDestinyItemPlugSchema = z.infer<
  typeof DestinySocketsDestinyItemPlugSchema
>

export const DestinyComponentsPlugSetsDestinyPlugSetsComponentSchema = z
  .object({
    plugs: z
      .record(z.string(), z.array(DestinySocketsDestinyItemPlugSchema))
      .meta({
        description:
          'The shared list of plugs for each relevant PlugSet, keyed by the hash identifier of the PlugSet (DestinyPlugSetDefinition).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Sockets may refer to a "Plug Set": a set of reusable plugs that may be shared across multiple sockets (or even, in theory, multiple sockets over multiple items).\r\nThis is the set of those plugs that we came across in the users\' inventory, along with the values for plugs in the set. Any given set in this component may be represented in Character and Profile-level, as some plugs may be Profile-level restricted, and some character-level restricted. (note that the ones that are even more specific will remain on the actual socket component itself, as they cannot be reused)',
  })

export type DestinyComponentsPlugSetsDestinyPlugSetsComponentSchema = z.infer<
  typeof DestinyComponentsPlugSetsDestinyPlugSetsComponentSchema
>

export const Schema88Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2')])
  .meta({
    description:
      "I know this doesn't look like a Flags Enumeration/bitmask right now, but I assure you it is. This is the possible states that a Presentation Node can be in, and it is almost certain that its potential states will increase in the future. So don't treat it like a straight up enumeration.",
  })

export type Schema88Schema = z.infer<typeof Schema88Schema>

export const DestinyComponentsPresentationDestinyPresentationNodeComponentSchema = z.object({
  completionValue: z
    .int32()
    .meta({
      description: 'The value at which the presentation node is considered to be completed.',
    })
    .exactOptional(),
  objective: DestinyQuestsDestinyObjectiveProgressSchema.meta({
    description:
      'An optional property: presentation nodes MAY have objectives, which can be used to infer more human readable data about the progress. However, progressValue and completionValue ought to be considered the canonical values for progress on Progression Nodes.',
  }).exactOptional(),
  progressValue: z
    .int32()
    .meta({
      description:
        'How much of the presentation node is considered to be completed so far by the given character/profile.',
    })
    .exactOptional(),
  recordCategoryScore: z
    .int32()
    .meta({
      description:
        'If available, this is the current score for the record category that this node represents.',
    })
    .exactOptional(),
  state: z.int32().exactOptional(),
})

export type DestinyComponentsPresentationDestinyPresentationNodeComponentSchema = z.infer<
  typeof DestinyComponentsPresentationDestinyPresentationNodeComponentSchema
>

export const DestinyComponentsPresentationDestinyPresentationNodesComponentSchema = z.object({
  nodes: z
    .record(z.string(), DestinyComponentsPresentationDestinyPresentationNodeComponentSchema)
    .exactOptional(),
})

export type DestinyComponentsPresentationDestinyPresentationNodesComponentSchema = z.infer<
  typeof DestinyComponentsPresentationDestinyPresentationNodesComponentSchema
>

export const DestinyDefinitionsChecklistsDestinyChecklistEntryDefinitionSchema = z
  .object({
    activityHash: z.uint32().exactOptional(),
    bubbleHash: z
      .uint32()
      .meta({
        description:
          "Note that a Bubble's hash doesn't uniquely identify a \"top level\" entity in Destiny. Only the combination of location and bubble can uniquely identify a place in the world of Destiny: so if bubbleHash is populated, locationHash must too be populated for it to have any meaning.\r\nYou can use this property if it is populated to look up the DestinyLocationDefinition's associated .locationReleases[].activityBubbleName property.",
      })
      .exactOptional(),
    destinationHash: z.uint32().exactOptional(),
    displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
      description:
        'Even if no other associations exist, we will give you *something* for display properties. In cases where we have no associated entities, it may be as simple as a numerical identifier.',
    }).exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The identifier for this Checklist entry. Guaranteed unique only within this Checklist Definition, and not globally/for all checklists.',
      })
      .exactOptional(),
    itemHash: z.uint32().exactOptional(),
    locationHash: z.uint32().exactOptional(),
    scope: z
      .int32()
      .meta({ description: 'The scope at which this specific entry can be computed.' })
      .exactOptional(),
    vendorHash: z.uint32().exactOptional(),
    vendorInteractionIndex: z.int32().exactOptional(),
  })
  .meta({
    description:
      "The properties of an individual checklist item. Note that almost everything is optional: it is *highly* variable what kind of data we'll actually be able to return: at times we may have no other relationships to entities at all.\r\nWhatever UI you build, do it with the knowledge that any given entry might not actually be able to be associated with some other Destiny entity.",
  })

export type DestinyDefinitionsChecklistsDestinyChecklistEntryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsChecklistsDestinyChecklistEntryDefinitionSchema
>

export const DestinyDefinitionsChecklistsDestinyChecklistDefinitionSchema = z
  .object({
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    entries: z
      .array(DestinyDefinitionsChecklistsDestinyChecklistEntryDefinitionSchema)
      .meta({ description: "The individual checklist items. Gotta catch 'em all." })
      .exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
    scope: z
      .int32()
      .meta({
        description:
          'Indicates whether you will find this checklist on the Profile or Character components.',
      })
      .exactOptional(),
    viewActionString: z
      .string()
      .meta({ description: 'A localized string prompting you to view the checklist.' })
      .exactOptional(),
  })
  .meta({
    description:
      'By public demand, Checklists are loose sets of "things to do/things you have done" in Destiny that we were actually able to track. They include easter eggs you find in the world, unique chests you unlock, and other such data where the first time you do it is significant enough to be tracked, and you have the potential to "get them all".\r\nThese may be account-wide, or may be per character. The status of these will be returned in related "Checklist" data coming down from API requests such as GetProfile or GetCharacter.\r\nGenerally speaking, the items in a checklist can be completed in any order: we return an ordered list which only implies the way we are showing them in our own UI, and you can feel free to alter it as you wish.\r\nNote that, in the future, there will be something resembling the old D1 Record Books in at least some vague form. When that is created, it may be that it will supercede much or all of this Checklist data. It remains to be seen if that will be the case, so for now assume that the Checklists will still exist even after the release of D2: Forsaken.',
  })

export type DestinyDefinitionsChecklistsDestinyChecklistDefinitionSchema = z.infer<
  typeof DestinyDefinitionsChecklistsDestinyChecklistDefinitionSchema
>

export const DestinyComponentsProfilesDestinyProfileProgressionComponentSchema = z
  .object({
    checklists: z
      .record(z.string(), z.record(z.string(), z.boolean()))
      .meta({
        description:
          "The set of checklists that can be examined on a profile-wide basis, keyed by the hash identifier of the Checklist (DestinyChecklistDefinition)\r\nFor each checklist returned, its value is itself a Dictionary keyed by the checklist's hash identifier with the value being a boolean indicating if it's been discovered yet.",
      })
      .exactOptional(),
    seasonalArtifact: DestinyArtifactsDestinyArtifactProfileScopedSchema.meta({
      description:
        "Data related to your progress on the current season's artifact that is the same across characters.",
    }).exactOptional(),
  })
  .meta({
    description:
      "The set of progression-related information that applies at a Profile-wide level for your Destiny experience. This differs from the Jimi Hendrix Experience because there's less guitars on fire. Yet. #spoileralert?\r\nThis will include information such as Checklist info.",
  })

export type DestinyComponentsProfilesDestinyProfileProgressionComponentSchema = z.infer<
  typeof DestinyComponentsProfilesDestinyProfileProgressionComponentSchema
>

export const DestinyComponentsProfilesDestinyProfileTransitoryCurrentActivitySchema = z
  .object({
    endTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'If you\'re still in it but it "ended" (like when folks are dancing around the loot after they beat a boss), this is when the activity ended.',
      })
      .exactOptional(),
    highestOpposingFactionScore: z
      .float32()
      .meta({
        description: "If you have human opponents, this is the highest opposing team's score.",
      })
      .exactOptional(),
    numberOfOpponents: z
      .int32()
      .meta({ description: 'This is how many human or poorly crafted aimbot opponents you have.' })
      .exactOptional(),
    numberOfPlayers: z
      .int32()
      .meta({ description: 'This is how many human or poorly crafted aimbots are on your team.' })
      .exactOptional(),
    score: z
      .float32()
      .meta({ description: 'This is what our non-authoritative source thought the score was.' })
      .exactOptional(),
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the activity started.' })
      .exactOptional(),
  })
  .meta({
    description:
      'If you are playing in an activity, this is some information about it.\r\nNote that we cannot guarantee any of this resembles what ends up in the PGCR in any way. They are sourced by two entirely separate systems with their own logic, and the one we source this data from should be considered non-authoritative in comparison.',
  })

export type DestinyComponentsProfilesDestinyProfileTransitoryCurrentActivitySchema = z.infer<
  typeof DestinyComponentsProfilesDestinyProfileTransitoryCurrentActivitySchema
>

export const Schema93Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('4'),
    z.literal('8'),
    z.literal('16'),
    z.literal('32768'),
  ])
  .meta({
    description:
      "A Flags enumeration representing the reasons why a person can't join this user's fireteam.",
  })

export type Schema93Schema = z.infer<typeof Schema93Schema>

export const Schema92Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2'), z.literal('3'), z.literal('4')])
  .meta({
    description:
      'A player can choose to restrict requests to join their Fireteam to specific states. These are the possible states a user can choose.',
  })

export type Schema92Schema = z.infer<typeof Schema92Schema>

export const DestinyComponentsProfilesDestinyProfileTransitoryJoinabilitySchema = z
  .object({
    closedReasons: z
      .int32()
      .meta({ description: "Reasons why a person can't join this person's fireteam." })
      .exactOptional(),
    openSlots: z
      .int32()
      .meta({ description: "The number of slots still available on this person's fireteam." })
      .exactOptional(),
    privacySetting: z
      .int32()
      .meta({ description: 'Who the person is currently allowing invites from.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Some basic information about whether you can be joined, how many slots are left etc. Note that this can change quickly, so it may not actually be useful. But perhaps it will be in some use cases?',
  })

export type DestinyComponentsProfilesDestinyProfileTransitoryJoinabilitySchema = z.infer<
  typeof DestinyComponentsProfilesDestinyProfileTransitoryJoinabilitySchema
>

export const Schema91Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2'), z.literal('4'), z.literal('8')])
  .meta({ description: "A flags enumeration that represents a Fireteam Member's status." })

export type Schema91Schema = z.infer<typeof Schema91Schema>

export const DestinyComponentsProfilesDestinyProfileTransitoryPartyMemberSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: "The player's last known display name." })
      .exactOptional(),
    emblemHash: z
      .uint32()
      .meta({
        description:
          "The identifier for the DestinyInventoryItemDefinition of the player's emblem.",
      })
      .exactOptional(),
    membershipId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Membership ID that matches the party member.' })
      .exactOptional(),
    status: z
      .int32()
      .meta({
        description:
          'A Flags Enumeration value indicating the states that the player is in relevant to being on a fireteam.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "This is some bare minimum information about a party member in a Fireteam. Unfortunately, without great computational expense on our side we can only get at the data contained here. I'd like to give you a character ID for example, but we don't have it. But we do have these three pieces of information. May they help you on your quest to show meaningful data about current Fireteams.\r\nNotably, we don't and can't feasibly return info on characters. If you can, try to use just the data below for your UI and purposes. Only hit us with further queries if you absolutely must know the character ID of the currently playing character. Pretty please with sugar on top.",
  })

export type DestinyComponentsProfilesDestinyProfileTransitoryPartyMemberSchema = z.infer<
  typeof DestinyComponentsProfilesDestinyProfileTransitoryPartyMemberSchema
>

export const DestinyComponentsProfilesDestinyProfileTransitoryTrackingEntrySchema = z
  .object({
    activityHash: z
      .uint32()
      .meta({
        description:
          'OPTIONAL - If this is tracking the status of a DestinyActivityDefinition, this is the identifier for that activity.',
      })
      .exactOptional(),
    itemHash: z
      .uint32()
      .meta({
        description:
          'OPTIONAL - If this is tracking the status of a DestinyInventoryItemDefinition, this is the identifier for that item.',
      })
      .exactOptional(),
    locationHash: z
      .uint32()
      .meta({
        description:
          'OPTIONAL - If this is tracking a DestinyLocationDefinition, this is the identifier for that location.',
      })
      .exactOptional(),
    objectiveHash: z
      .uint32()
      .meta({
        description:
          'OPTIONAL - If this is tracking the status of a DestinyObjectiveDefinition, this is the identifier for that objective.',
      })
      .exactOptional(),
    questlineItemHash: z
      .uint32()
      .meta({
        description:
          'OPTIONAL - If this is tracking the status of a quest, this is the identifier for the DestinyInventoryItemDefinition that containst that questline data.',
      })
      .exactOptional(),
    trackedDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "OPTIONAL - I've got to level with you, I don't really know what this is. Is it when you started tracking it? Is it only populated for tracked items that have time limits?\r\nI don't know, but we can get at it - when I get time to actually test what it is, I'll update this. In the meantime, bask in the mysterious data.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This represents a single "thing" being tracked by the player.\r\nThis can point to many types of entities, but only a subset of them will actually have a valid hash identifier for whatever it is being pointed to.\r\nIt\'s up to you to interpret what it means when various combinations of these entries have values being tracked.',
  })

export type DestinyComponentsProfilesDestinyProfileTransitoryTrackingEntrySchema = z.infer<
  typeof DestinyComponentsProfilesDestinyProfileTransitoryTrackingEntrySchema
>

export const DestinyComponentsProfilesDestinyProfileTransitoryComponentSchema = z
  .object({
    currentActivity: DestinyComponentsProfilesDestinyProfileTransitoryCurrentActivitySchema.meta({
      description:
        'If you are in an activity, this is some transitory info about the activity currently being played.',
    }).exactOptional(),
    joinability: DestinyComponentsProfilesDestinyProfileTransitoryJoinabilitySchema.meta({
      description:
        'Information about whether and what might prevent you from joining this person on a fireteam.',
    }).exactOptional(),
    lastOrbitedDestinationHash: z
      .uint32()
      .meta({
        description:
          'The hash identifier for the DestinyDestinationDefinition of the last location you were orbiting when in orbit.',
      })
      .exactOptional(),
    partyMembers: z
      .array(DestinyComponentsProfilesDestinyProfileTransitoryPartyMemberSchema)
      .meta({
        description:
          'If you have any members currently in your party, this is some (very) bare-bones information about those members.',
      })
      .exactOptional(),
    tracking: z
      .array(DestinyComponentsProfilesDestinyProfileTransitoryTrackingEntrySchema)
      .meta({ description: 'Information about tracked entities.' })
      .exactOptional(),
  })
  .meta({
    description:
      'This is an experimental set of data that Bungie considers to be "transitory" - information that may be useful for API users, but that is coming from a non-authoritative data source about information that could potentially change at a more frequent pace than Bungie.net will receive updates about it.\r\nThis information is provided exclusively for convenience should any of it be useful to users: we provide no guarantees to the accuracy or timeliness of data that comes from this source. Know that this data can potentially be out-of-date or even wrong entirely if the user disconnected from the game or suddenly changed their status before we can receive refreshed data.',
  })

export type DestinyComponentsProfilesDestinyProfileTransitoryComponentSchema = z.infer<
  typeof DestinyComponentsProfilesDestinyProfileTransitoryComponentSchema
>

export const Schema89Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('4'),
    z.literal('8'),
    z.literal('16'),
    z.literal('32'),
    z.literal('64'),
  ])
  .meta({
    description:
      'A Flags enumeration/bitmask where each bit represents a possible state that a Record/Triumph can be in.',
  })

export type Schema89Schema = z.infer<typeof Schema89Schema>

export const DestinyComponentsRecordsDestinyRecordComponentSchema = z.object({
  completedCount: z
    .int32()
    .meta({
      description:
        'If available, this is the number of times this record has been completed. For example, the number of times a seal title has been gilded.',
    })
    .exactOptional(),
  intervalObjectives: z.array(DestinyQuestsDestinyObjectiveProgressSchema).exactOptional(),
  intervalsRedeemedCount: z.int32().exactOptional(),
  objectives: z.array(DestinyQuestsDestinyObjectiveProgressSchema).exactOptional(),
  rewardVisibilty: z
    .array(z.boolean())
    .meta({
      description:
        'If available, a list that describes which reward rewards should be shown (true) or hidden (false). This property is for regular record rewards, and not for interval objective rewards.',
    })
    .exactOptional(),
  state: z.int32().exactOptional(),
})

export type DestinyComponentsRecordsDestinyRecordComponentSchema = z.infer<
  typeof DestinyComponentsRecordsDestinyRecordComponentSchema
>

export const DestinyComponentsRecordsDestinyCharacterRecordsComponentSchema = z.object({
  featuredRecordHashes: z.array(z.uint32()).exactOptional(),
  recordCategoriesRootNodeHash: z
    .uint32()
    .meta({
      description: 'The hash for the root presentation node definition of Triumph categories.',
    })
    .exactOptional(),
  recordSealsRootNodeHash: z
    .uint32()
    .meta({ description: 'The hash for the root presentation node definition of Triumph Seals.' })
    .exactOptional(),
  records: z
    .record(z.string(), DestinyComponentsRecordsDestinyRecordComponentSchema)
    .exactOptional(),
})

export type DestinyComponentsRecordsDestinyCharacterRecordsComponentSchema = z.infer<
  typeof DestinyComponentsRecordsDestinyCharacterRecordsComponentSchema
>

export const DestinyComponentsRecordsDestinyProfileRecordsComponentSchema = z.object({
  activeScore: z.int32().meta({ description: "Your 'active' Triumphs score." }).exactOptional(),
  legacyScore: z.int32().meta({ description: "Your 'legacy' Triumphs score." }).exactOptional(),
  lifetimeScore: z.int32().meta({ description: "Your 'lifetime' Triumphs score." }).exactOptional(),
  recordCategoriesRootNodeHash: z
    .uint32()
    .meta({
      description: 'The hash for the root presentation node definition of Triumph categories.',
    })
    .exactOptional(),
  recordSealsRootNodeHash: z
    .uint32()
    .meta({ description: 'The hash for the root presentation node definition of Triumph Seals.' })
    .exactOptional(),
  records: z
    .record(z.string(), DestinyComponentsRecordsDestinyRecordComponentSchema)
    .exactOptional(),
  score: z
    .int32()
    .meta({ description: "Your 'active' Triumphs score, maintained for backwards compatibility." })
    .exactOptional(),
  trackedRecordHash: z
    .uint32()
    .meta({
      description:
        'If this profile is tracking a record, this is the hash identifier of the record it is tracking.',
    })
    .exactOptional(),
})

export type DestinyComponentsRecordsDestinyProfileRecordsComponentSchema = z.infer<
  typeof DestinyComponentsRecordsDestinyProfileRecordsComponentSchema
>

export const DestinyComponentsRecordsDestinyRecordsComponentSchema = z.object({
  recordCategoriesRootNodeHash: z
    .uint32()
    .meta({
      description: 'The hash for the root presentation node definition of Triumph categories.',
    })
    .exactOptional(),
  recordSealsRootNodeHash: z
    .uint32()
    .meta({ description: 'The hash for the root presentation node definition of Triumph Seals.' })
    .exactOptional(),
  records: z
    .record(z.string(), DestinyComponentsRecordsDestinyRecordComponentSchema)
    .exactOptional(),
})

export type DestinyComponentsRecordsDestinyRecordsComponentSchema = z.infer<
  typeof DestinyComponentsRecordsDestinyRecordsComponentSchema
>

type DestinyDefinitionsSocialDestinySocialCommendationNodeDefinitionType = {
  childCommendationHashes?: number[]
  childCommendationNodeHashes?: number[]
  color?: z.infer<typeof DestinyMiscDestinyColorSchema>
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  hash?: number
  index?: number
  parentCommendationNodeHash?: number
  redacted?: boolean
}

export const DestinyDefinitionsSocialDestinySocialCommendationNodeDefinitionSchema: z.ZodType<DestinyDefinitionsSocialDestinySocialCommendationNodeDefinitionType> =
  z.object({
    childCommendationHashes: z
      .array(z.uint32())
      .meta({ description: 'A list of hashes that map to child commendations.' })
      .exactOptional(),
    childCommendationNodeHashes: z
      .array(z.uint32())
      .meta({
        description:
          'A list of hashes that map to child commendation nodes. Only the root commendations node is expected to have child nodes.',
      })
      .exactOptional(),
    color: DestinyMiscDestinyColorSchema.meta({
      description: 'The color associated with this group of commendations.',
    }).exactOptional(),
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    parentCommendationNodeHash: z.uint32().exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
  })

export type DestinyDefinitionsSocialDestinySocialCommendationNodeDefinitionSchema = z.infer<
  typeof DestinyDefinitionsSocialDestinySocialCommendationNodeDefinitionSchema
>

type DestinyDefinitionsSocialDestinySocialCommendationDefinitionType = {
  activityGivingLimit?: number
  cardImagePath?: string
  color?: z.infer<typeof DestinyMiscDestinyColorSchema>
  displayActivities?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >[]
  displayPriority?: number
  displayProperties?: z.infer<
    typeof DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema
  >
  hash?: number
  index?: number
  parentCommendationNodeHash?: number
  redacted?: boolean
}

export const DestinyDefinitionsSocialDestinySocialCommendationDefinitionSchema: z.ZodType<DestinyDefinitionsSocialDestinySocialCommendationDefinitionType> =
  z.object({
    activityGivingLimit: z.int32().exactOptional(),
    cardImagePath: z.string().exactOptional(),
    color: DestinyMiscDestinyColorSchema.exactOptional(),
    displayActivities: z
      .array(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema)
      .meta({
        description:
          'The display properties for the the activities that this commendation is available in.',
      })
      .exactOptional(),
    displayPriority: z.int32().exactOptional(),
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    parentCommendationNodeHash: z.uint32().exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
  })

export type DestinyDefinitionsSocialDestinySocialCommendationDefinitionSchema = z.infer<
  typeof DestinyDefinitionsSocialDestinySocialCommendationDefinitionSchema
>

export const DestinyComponentsSocialDestinySocialCommendationsComponentSchema = z.object({
  commendationNodeScoresByHash: z.record(z.string(), z.int32()).exactOptional(),
  commendationScoresByHash: z.record(z.string(), z.int32()).exactOptional(),
  scoreDetailValues: z.array(z.int32()).exactOptional(),
  totalScore: z.int32().exactOptional(),
})

export type DestinyComponentsSocialDestinySocialCommendationsComponentSchema = z.infer<
  typeof DestinyComponentsSocialDestinySocialCommendationsComponentSchema
>

export const DestinyComponentsStringVariablesDestinyStringVariablesComponentSchema = z.object({
  integerValuesByHash: z.record(z.string(), z.int32()).exactOptional(),
})

export type DestinyComponentsStringVariablesDestinyStringVariablesComponentSchema = z.infer<
  typeof DestinyComponentsStringVariablesDestinyStringVariablesComponentSchema
>

export const DestinyComponentsVendorsDestinyPublicVendorComponentSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description:
          'If True, the Vendor is currently accessible. \r\nIf False, they may not actually be visible in the world at the moment.',
      })
      .exactOptional(),
    nextRefreshDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "The date when this vendor's inventory will next rotate/refresh.\r\nNote that this is distinct from the date ranges that the vendor is visible/available in-game: this field indicates the specific time when the vendor's available items refresh and rotate, regardless of whether the vendor is actually available at that time. Unfortunately, these two values may be (and are, for the case of important vendors like Xur) different.\r\nIssue https://github.com/Bungie-net/api/issues/353 is tracking a fix to start providing visibility date ranges where possible in addition to this refresh date, so that all important dates for vendors are available for use.",
      })
      .exactOptional(),
    vendorHash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for the vendor. Use it to look up their DestinyVendorDefinition.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This component contains essential/summary information about the vendor from the perspective of a character-agnostic view.',
  })

export type DestinyComponentsVendorsDestinyPublicVendorComponentSchema = z.infer<
  typeof DestinyComponentsVendorsDestinyPublicVendorComponentSchema
>

export const DestinyComponentsVendorsDestinyPublicVendorSaleItemComponentSchema = z
  .object({
    apiPurchasable: z
      .boolean()
      .meta({ description: 'If true, this item can be purchased through the Bungie.net API.' })
      .exactOptional(),
    costs: z
      .array(DestinyDestinyItemQuantitySchema)
      .meta({ description: 'A summary of the current costs of the item.' })
      .exactOptional(),
    itemHash: z
      .uint32()
      .meta({
        description:
          'The hash of the item being sold, as a quick shortcut for looking up the DestinyInventoryItemDefinition of the sale item.',
      })
      .exactOptional(),
    overrideNextRefreshDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "If this item has its own custom date where it may be removed from the Vendor's rotation, this is that date.\r\nNote that there's not actually any guarantee that it will go away: it could be chosen again and end up still being in the Vendor's sale items! But this is the next date where that test will occur, and is also the date that the game shows for availability on things like Bounties being sold. So it's the best we can give.",
      })
      .exactOptional(),
    overrideStyleItemHash: z
      .uint32()
      .meta({
        description:
          'If populated, this is the hash of the item whose icon (and other secondary styles, but *not* the human readable strings) should override whatever icons/styles are on the item being sold.\r\nIf you don\'t do this, certain items whose styles are being overridden by socketed items - such as the "Recycle Shader" item - would show whatever their default icon/style is, and it wouldn\'t be pretty or look accurate.',
      })
      .exactOptional(),
    quantity: z
      .int32()
      .meta({ description: "How much of the item you'll be getting." })
      .exactOptional(),
    vendorItemIndex: z
      .int32()
      .meta({
        description:
          'The index into the DestinyVendorDefinition.itemList property. Note that this means Vendor data *is* Content Version dependent: make sure you have the latest content before you use Vendor data, or these indexes may mismatch. \r\nMost systems avoid this problem, but Vendors is one area where we are unable to reasonably avoid content dependency at the moment.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Has character-agnostic information about an item being sold by a vendor.\r\nNote that if you want instance, stats, etc... data for the item, you'll have to request additional components such as ItemInstances, ItemPerks etc... and acquire them from the DestinyVendorResponse's \"items\" property. For most of these, however, you'll have to ask for it in context of a specific character.",
  })

export type DestinyComponentsVendorsDestinyPublicVendorSaleItemComponentSchema = z.infer<
  typeof DestinyComponentsVendorsDestinyPublicVendorSaleItemComponentSchema
>

export const DestinyComponentsVendorsDestinyVendorBaseComponentSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description:
          'If True, the Vendor is currently accessible. \r\nIf False, they may not actually be visible in the world at the moment.',
      })
      .exactOptional(),
    nextRefreshDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "The date when this vendor's inventory will next rotate/refresh.\r\nNote that this is distinct from the date ranges that the vendor is visible/available in-game: this field indicates the specific time when the vendor's available items refresh and rotate, regardless of whether the vendor is actually available at that time. Unfortunately, these two values may be (and are, for the case of important vendors like Xur) different.\r\nIssue https://github.com/Bungie-net/api/issues/353 is tracking a fix to start providing visibility date ranges where possible in addition to this refresh date, so that all important dates for vendors are available for use.",
      })
      .exactOptional(),
    vendorHash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for the vendor. Use it to look up their DestinyVendorDefinition.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This component contains essential/summary information about the vendor.' })

export type DestinyComponentsVendorsDestinyVendorBaseComponentSchema = z.infer<
  typeof DestinyComponentsVendorsDestinyVendorBaseComponentSchema
>

export const DestinyComponentsVendorsDestinyVendorGroupSchema = z
  .object({
    vendorGroupHash: z.uint32().exactOptional(),
    vendorHashes: z
      .array(z.uint32())
      .meta({ description: 'The ordered list of vendors within a particular group.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents a specific group of vendors that can be rendered in the recommended order.\r\nHow do we figure out this order? It's a long story, and will likely get more complicated over time.",
  })

export type DestinyComponentsVendorsDestinyVendorGroupSchema = z.infer<
  typeof DestinyComponentsVendorsDestinyVendorGroupSchema
>

export const DestinyComponentsVendorsDestinyVendorGroupComponentSchema = z
  .object({
    groups: z
      .array(DestinyComponentsVendorsDestinyVendorGroupSchema)
      .meta({ description: 'The ordered list of groups being returned.' })
      .exactOptional(),
  })
  .meta({
    description:
      'This component returns references to all of the Vendors in the response, grouped by categorizations that Bungie has deemed to be interesting, in the order in which both the groups and the vendors within that group should be rendered.',
  })

export type DestinyComponentsVendorsDestinyVendorGroupComponentSchema = z.infer<
  typeof DestinyComponentsVendorsDestinyVendorGroupComponentSchema
>

export const DestinyComponentsVendorsDestinyVendorSaleItemBaseComponentSchema = z
  .object({
    apiPurchasable: z
      .boolean()
      .meta({ description: 'If true, this item can be purchased through the Bungie.net API.' })
      .exactOptional(),
    costs: z
      .array(DestinyDestinyItemQuantitySchema)
      .meta({ description: 'A summary of the current costs of the item.' })
      .exactOptional(),
    itemHash: z
      .uint32()
      .meta({
        description:
          'The hash of the item being sold, as a quick shortcut for looking up the DestinyInventoryItemDefinition of the sale item.',
      })
      .exactOptional(),
    overrideNextRefreshDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "If this item has its own custom date where it may be removed from the Vendor's rotation, this is that date.\r\nNote that there's not actually any guarantee that it will go away: it could be chosen again and end up still being in the Vendor's sale items! But this is the next date where that test will occur, and is also the date that the game shows for availability on things like Bounties being sold. So it's the best we can give.",
      })
      .exactOptional(),
    overrideStyleItemHash: z
      .uint32()
      .meta({
        description:
          'If populated, this is the hash of the item whose icon (and other secondary styles, but *not* the human readable strings) should override whatever icons/styles are on the item being sold.\r\nIf you don\'t do this, certain items whose styles are being overridden by socketed items - such as the "Recycle Shader" item - would show whatever their default icon/style is, and it wouldn\'t be pretty or look accurate.',
      })
      .exactOptional(),
    quantity: z
      .int32()
      .meta({ description: "How much of the item you'll be getting." })
      .exactOptional(),
    vendorItemIndex: z
      .int32()
      .meta({
        description:
          'The index into the DestinyVendorDefinition.itemList property. Note that this means Vendor data *is* Content Version dependent: make sure you have the latest content before you use Vendor data, or these indexes may mismatch. \r\nMost systems avoid this problem, but Vendors is one area where we are unable to reasonably avoid content dependency at the moment.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The base class for Vendor Sale Item data. Has a bunch of character-agnostic state about the item being sold.\r\nNote that if you want instance, stats, etc... data for the item, you\'ll have to request additional components such as ItemInstances, ItemPerks etc... and acquire them from the DestinyVendorResponse\'s "items" property.',
  })

export type DestinyComponentsVendorsDestinyVendorSaleItemBaseComponentSchema = z.infer<
  typeof DestinyComponentsVendorsDestinyVendorSaleItemBaseComponentSchema
>

export const DestinyConfigImagePyramidEntrySchema = z.object({
  factor: z
    .float32()
    .meta({ description: 'The factor by which the original image size has been reduced.' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the subfolder where these images are located.' })
    .exactOptional(),
})

export type DestinyConfigImagePyramidEntrySchema = z.infer<
  typeof DestinyConfigImagePyramidEntrySchema
>

export const DestinyConfigGearAssetDataBaseDefinitionSchema = z.object({
  path: z.string().exactOptional(),
  version: z.int32().exactOptional(),
})

export type DestinyConfigGearAssetDataBaseDefinitionSchema = z.infer<
  typeof DestinyConfigGearAssetDataBaseDefinitionSchema
>

export const DestinyConfigDestinyManifestSchema = z
  .object({
    iconImagePyramidInfo: z
      .array(DestinyConfigImagePyramidEntrySchema)
      .meta({
        description:
          'Information about the "Image Pyramid" for Destiny icons. Where possible, we create smaller versions of Destiny icons. These are found as subfolders under the location of the "original/full size" Destiny images, with the same file name and extension as the original image itself. (this lets us avoid sending largely redundant path info with every entity, at the expense of the smaller versions of the image being less discoverable)',
      })
      .exactOptional(),
    jsonWorldComponentContentPaths: z
      .record(z.string(), z.record(z.string(), z.string()))
      .meta({
        description:
          'This points to the generated JSON that contains all the Definitions. Each key is a locale. The value is a dictionary, where the key is a definition type by name, and the value is the path to the file for that definition. WARNING: This is unsafe and subject to change - do not depend on data in these files staying around long-term.',
      })
      .exactOptional(),
    jsonWorldContentPaths: z
      .record(z.string(), z.string())
      .meta({
        description:
          'This points to the generated JSON that contains all the Definitions. Each key is a locale. The value is a path to the aggregated world definitions (warning: large file!)',
      })
      .exactOptional(),
    mobileAssetContentPath: z.string().exactOptional(),
    mobileClanBannerDatabasePath: z.string().exactOptional(),
    mobileGearAssetDataBases: z
      .array(DestinyConfigGearAssetDataBaseDefinitionSchema)
      .exactOptional(),
    mobileGearCDN: z.record(z.string(), z.string()).exactOptional(),
    mobileWorldContentPaths: z.record(z.string(), z.string()).exactOptional(),
    version: z.string().exactOptional(),
  })
  .meta({
    description:
      'DestinyManifest is the external-facing contract for just the properties needed by those calling the Destiny Platform.',
  })

export type DestinyConfigDestinyManifestSchema = z.infer<typeof DestinyConfigDestinyManifestSchema>

export const DestinyDamageTypeSchema = Schema30Schema

export type DestinyDamageTypeSchema = z.infer<typeof DestinyDamageTypeSchema>

export const DestinyDefinitionsDestinyDefinitionSchema = z
  .object({
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
  })
  .meta({ description: 'Provides common properties for destiny definitions.' })

export type DestinyDefinitionsDestinyDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyDefinitionSchema
>

export const QueriesPagedQuerySchema = z.object({
  currentPage: z.int32().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  requestContinuationToken: z.string().exactOptional(),
})

export type QueriesPagedQuerySchema = z.infer<typeof QueriesPagedQuerySchema>

export const DestinyDefinitionsDestinyEntitySearchResultItemSchema = z
  .object({
    displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
      description:
        "Basic display properties on the entity, so you don't have to look up the definition to show basic results for the item.",
    }).exactOptional(),
    entityType: z
      .string()
      .meta({
        description:
          "The type of entity, returned as a string matching the DestinyDefinition's contract class name. You'll have to have your own mapping from class names to actually looking up those definitions in the manifest databases.",
      })
      .exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The hash identifier of the entity. You will use this to look up the DestinyDefinition relevant for the entity found.',
      })
      .exactOptional(),
    weight: z
      .number()
      .meta({
        description:
          'The ranking value for sorting that we calculated using our relevance formula. This will hopefully get better with time and iteration.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An individual Destiny Entity returned from the entity search.' })

export type DestinyDefinitionsDestinyEntitySearchResultItemSchema = z.infer<
  typeof DestinyDefinitionsDestinyEntitySearchResultItemSchema
>

export const SearchResultOfDestinyEntitySearchResultItemSchema = z.object({
  hasMore: z.boolean().exactOptional(),
  query: QueriesPagedQuerySchema.exactOptional(),
  replacementContinuationToken: z.string().exactOptional(),
  results: z.array(DestinyDefinitionsDestinyEntitySearchResultItemSchema).exactOptional(),
  totalResults: z.int32().exactOptional(),
  useTotalResults: z
    .boolean()
    .meta({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    })
    .exactOptional(),
})

export type SearchResultOfDestinyEntitySearchResultItemSchema = z.infer<
  typeof SearchResultOfDestinyEntitySearchResultItemSchema
>

export const DestinyDefinitionsDestinyEntitySearchResultSchema = z
  .object({
    results: SearchResultOfDestinyEntitySearchResultItemSchema.meta({
      description:
        'The items found that are matches/near matches for the searched-for term, sorted by something vaguely resembling "relevance". Hopefully this will get better in the future.',
    }).exactOptional(),
    suggestedWords: z
      .array(z.string())
      .meta({
        description:
          'A list of suggested words that might make for better search results, based on the text searched for.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The results of a search for Destiny content. This will be improved on over time, I've been doing some experimenting to see what might be useful.",
  })

export type DestinyDefinitionsDestinyEntitySearchResultSchema = z.infer<
  typeof DestinyDefinitionsDestinyEntitySearchResultSchema
>

export const DestinyDefinitionsDestinyMedalTierDefinitionSchema = z
  .object({
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    order: z
      .int32()
      .meta({
        description: "If you're rendering medals by tier, render them in this order (ascending)",
      })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
    tierName: z.string().meta({ description: 'The name of the tier.' }).exactOptional(),
  })
  .meta({
    description:
      "An artificial construct of our own creation, to try and put some order on top of Medals and keep them from being one giant, unmanageable and unsorted blob of stats.\r\nUnfortunately, we haven't had time to do this evaluation yet in Destiny 2, so we're short on Medal Tiers. This will hopefully be updated over time, if Medals continue to exist.",
  })

export type DestinyDefinitionsDestinyMedalTierDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyMedalTierDefinitionSchema
>

export const Schema94Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
])

export type Schema94Schema = z.infer<typeof Schema94Schema>

export const DestinyDefinitionsDestinyRaceDefinitionSchema = z
  .object({
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    genderedRaceNames: z
      .record(z.string(), z.string())
      .meta({
        description:
          "A localized string referring to the singular form of the Race's name when referred to in gendered form. Keyed by the DestinyGender.",
      })
      .exactOptional(),
    genderedRaceNamesByGenderHash: z.record(z.string(), z.string()).exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    raceType: z
      .int32()
      .meta({
        description:
          'An enumeration defining the existing, known Races/Species for player characters. This value will be the enum value matching this definition.',
      })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'In Destiny, "Races" are really more like "Species". Sort of. I mean, are the Awoken a separate species from humans? I\'m not sure. But either way, they\'re defined here. You\'ll see Exo, Awoken, and Human as examples of these Species. Players will choose one for their character.',
  })

export type DestinyDefinitionsDestinyRaceDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyRaceDefinitionSchema
>

export const DestinyDefinitionsDestinyRewardSourceCategorySchema = Schema63Schema

export type DestinyDefinitionsDestinyRewardSourceCategorySchema = z.infer<
  typeof DestinyDefinitionsDestinyRewardSourceCategorySchema
>

export const DestinyDefinitionsDestinyTalentNodeStepDamageTypesSchema = Schema59Schema

export type DestinyDefinitionsDestinyTalentNodeStepDamageTypesSchema = z.infer<
  typeof DestinyDefinitionsDestinyTalentNodeStepDamageTypesSchema
>

export const DestinyDefinitionsDestinyTalentNodeStepGuardianAttributesSchema = Schema57Schema

export type DestinyDefinitionsDestinyTalentNodeStepGuardianAttributesSchema = z.infer<
  typeof DestinyDefinitionsDestinyTalentNodeStepGuardianAttributesSchema
>

export const DestinyDefinitionsDestinyTalentNodeStepImpactEffectsSchema = Schema56Schema

export type DestinyDefinitionsDestinyTalentNodeStepImpactEffectsSchema = z.infer<
  typeof DestinyDefinitionsDestinyTalentNodeStepImpactEffectsSchema
>

export const DestinyDefinitionsDestinyTalentNodeStepLightAbilitiesSchema = Schema58Schema

export type DestinyDefinitionsDestinyTalentNodeStepLightAbilitiesSchema = z.infer<
  typeof DestinyDefinitionsDestinyTalentNodeStepLightAbilitiesSchema
>

export const DestinyDefinitionsDestinyTalentNodeStepWeaponPerformancesSchema = Schema55Schema

export type DestinyDefinitionsDestinyTalentNodeStepWeaponPerformancesSchema = z.infer<
  typeof DestinyDefinitionsDestinyTalentNodeStepWeaponPerformancesSchema
>

export const DestinyDefinitionsDestinyUnlockDefinitionSchema = z
  .object({
    displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
      description:
        'Sometimes, but not frequently, these unlock flags also have human readable information: usually when they are being directly tested for some requirement, in which case the string is a localized description of why the requirement check failed.',
    }).exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Unlock Flags are small bits (literally, a bit, as in a boolean value) that the game server uses for an extremely wide range of state checks, progress storage, and other interesting tidbits of information.',
  })

export type DestinyDefinitionsDestinyUnlockDefinitionSchema = z.infer<
  typeof DestinyDefinitionsDestinyUnlockDefinitionSchema
>

export const DestinyDefinitionsGuardianRanksDestinyGuardianRankDefinitionSchema = z.object({
  displayProperties:
    DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
  foregroundImagePath: z.string().exactOptional(),
  hash: z
    .uint32()
    .meta({
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    })
    .exactOptional(),
  index: z
    .int32()
    .meta({ description: 'The index of the entity as it was found in the investment tables.' })
    .exactOptional(),
  overlayImagePath: z.string().exactOptional(),
  overlayMaskImagePath: z.string().exactOptional(),
  presentationNodeHash: z.uint32().exactOptional(),
  rankNumber: z.int32().exactOptional(),
  redacted: z
    .boolean()
    .meta({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    })
    .exactOptional(),
})

export type DestinyDefinitionsGuardianRanksDestinyGuardianRankDefinitionSchema = z.infer<
  typeof DestinyDefinitionsGuardianRanksDestinyGuardianRankDefinitionSchema
>

export const DestinyDefinitionsMilestonesDestinyMilestoneActivityVariantDefinitionSchema = z
  .object({
    activityHash: z
      .uint32()
      .meta({
        description:
          "The hash to use for looking up the variant Activity's definition (DestinyActivityDefinition), where you can find its distinguishing characteristics such as difficulty level and recommended light level. \r\nFrequently, that will be the only distinguishing characteristics in practice, which is somewhat of a bummer.",
      })
      .exactOptional(),
    order: z
      .int32()
      .meta({
        description:
          "If you care to do so, render the variants in the order prescribed by this value.\r\nWhen you combine live Milestone data with the definition, the order becomes more useful because you'll be cross-referencing between the definition and live data.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a variant on an activity for a Milestone: a specific difficulty tier, or a specific activity variant for example.\r\nThese will often have more specific details, such as an associated Guided Game, progression steps, tier-specific rewards, and custom values.',
  })

export type DestinyDefinitionsMilestonesDestinyMilestoneActivityVariantDefinitionSchema = z.infer<
  typeof DestinyDefinitionsMilestonesDestinyMilestoneActivityVariantDefinitionSchema
>

export const DestinyDefinitionsMilestonesDestinyMilestoneActivityDefinitionSchema = z
  .object({
    conceptualActivityHash: z
      .uint32()
      .meta({
        description:
          'The "Conceptual" activity hash. Basically, we picked the lowest level activity and are treating it as the canonical definition of the activity for rendering purposes.\r\nIf you care about the specific difficulty modes and variations, use the activities under "Variants".',
      })
      .exactOptional(),
    variants: z
      .record(
        z.string(),
        DestinyDefinitionsMilestonesDestinyMilestoneActivityVariantDefinitionSchema,
      )
      .meta({
        description:
          "A milestone-referenced activity can have many variants, such as Tiers or alternative modes of play.\r\nEven if there is only a single variant, the details for these are represented within as a variant definition.\r\nIt is assumed that, if this DestinyMilestoneActivityDefinition is active, then all variants should be active.\r\nIf a Milestone could ever split the variants' active status conditionally, they should all have their own DestinyMilestoneActivityDefinition instead! The potential duplication will be worth it for the obviousness of processing and use.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Milestones can have associated activities which provide additional information about the context, challenges, modifiers, state etc... related to this Milestone. \r\nInformation we need to be able to return that data is defined here, along with Tier data to establish a relationship between a conceptual Activity and its difficulty levels and variants.',
  })

export type DestinyDefinitionsMilestonesDestinyMilestoneActivityDefinitionSchema = z.infer<
  typeof DestinyDefinitionsMilestonesDestinyMilestoneActivityDefinitionSchema
>

export const DestinyDefinitionsMilestonesDestinyMilestoneChallengeActivityGraphNodeEntrySchema =
  z.object({
    activityGraphHash: z.uint32().exactOptional(),
    activityGraphNodeHash: z.uint32().exactOptional(),
  })

export type DestinyDefinitionsMilestonesDestinyMilestoneChallengeActivityGraphNodeEntrySchema =
  z.infer<typeof DestinyDefinitionsMilestonesDestinyMilestoneChallengeActivityGraphNodeEntrySchema>

export const DestinyDefinitionsMilestonesDestinyMilestoneChallengeDefinitionSchema = z.object({
  challengeObjectiveHash: z
    .uint32()
    .meta({ description: 'The challenge related to this milestone.' })
    .exactOptional(),
})

export type DestinyDefinitionsMilestonesDestinyMilestoneChallengeDefinitionSchema = z.infer<
  typeof DestinyDefinitionsMilestonesDestinyMilestoneChallengeDefinitionSchema
>

export const DestinyDefinitionsMilestonesDestinyMilestoneChallengeActivityPhaseSchema = z.object({
  phaseHash: z
    .uint32()
    .meta({ description: "The hash identifier of the activity's phase." })
    .exactOptional(),
})

export type DestinyDefinitionsMilestonesDestinyMilestoneChallengeActivityPhaseSchema = z.infer<
  typeof DestinyDefinitionsMilestonesDestinyMilestoneChallengeActivityPhaseSchema
>

export const DestinyDefinitionsMilestonesDestinyMilestoneChallengeActivityDefinitionSchema =
  z.object({
    activityGraphNodes: z
      .array(DestinyDefinitionsMilestonesDestinyMilestoneChallengeActivityGraphNodeEntrySchema)
      .meta({
        description:
          'If the activity and its challenge is visible on any of these nodes, it will be returned.',
      })
      .exactOptional(),
    activityHash: z
      .uint32()
      .meta({ description: 'The activity for which this challenge is active.' })
      .exactOptional(),
    challenges: z
      .array(DestinyDefinitionsMilestonesDestinyMilestoneChallengeDefinitionSchema)
      .exactOptional(),
    phases: z
      .array(DestinyDefinitionsMilestonesDestinyMilestoneChallengeActivityPhaseSchema)
      .meta({
        description:
          'Phases related to this activity, if there are any.\r\nThese will be listed in the order in which they will appear in the actual activity.',
      })
      .exactOptional(),
  })

export type DestinyDefinitionsMilestonesDestinyMilestoneChallengeActivityDefinitionSchema = z.infer<
  typeof DestinyDefinitionsMilestonesDestinyMilestoneChallengeActivityDefinitionSchema
>

export const Schema95Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2')])
  .meta({
    description:
      "A hint for the UI as to what display information ought to be shown. Defaults to showing the static MilestoneDefinition's display properties.\r\n If for some reason the indicated property is not populated, fall back to the MilestoneDefinition.displayProperties.",
  })

export type Schema95Schema = z.infer<typeof Schema95Schema>

export const Schema96Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('3'),
    z.literal('4'),
    z.literal('5'),
  ])
  .meta({
    description:
      'The type of milestone. Milestones can be Tutorials, one-time/triggered/non-repeating but not necessarily tutorials, or Repeating Milestones.',
  })

export type Schema96Schema = z.infer<typeof Schema96Schema>

export const DestinyDefinitionsMilestonesDestinyMilestoneQuestRewardItemSchema = z
  .object({
    hasConditionalVisibility: z
      .boolean()
      .meta({
        description:
          'Indicates that this item quantity may be conditionally shown or hidden, based on various sources of state. For example: server flags, account state, or character progress.',
      })
      .exactOptional(),
    itemHash: z
      .uint32()
      .meta({
        description:
          "The hash identifier for the item in question. Use it to look up the item's DestinyInventoryItemDefinition.",
      })
      .exactOptional(),
    itemInstanceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "If this quantity is referring to a specific instance of an item, this will have the item's instance ID. Normally, this will be null.",
      })
      .exactOptional(),
    quantity: z
      .int32()
      .meta({
        description:
          'The amount of the item needed/available depending on the context of where DestinyItemQuantity is being used.',
      })
      .exactOptional(),
    vendorHash: z
      .uint32()
      .meta({
        description:
          'The quest reward item *may* be associated with a vendor. If so, this is that vendor. Use this hash to look up the DestinyVendorDefinition.',
      })
      .exactOptional(),
    vendorItemIndex: z
      .int32()
      .meta({
        description:
          'The quest reward item *may* be associated with a vendor. If so, this is the index of the item being sold, which we can use at runtime to find instanced item information for the reward item.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A subclass of DestinyItemQuantity, that provides not just the item and its quantity but also information that BNet can - at some point - use internally to provide more robust runtime information about the item's qualities.\r\nIf you want it, please ask! We're just out of time to wire it up right now. Or a clever person just may do it with our existing endpoints.",
  })

export type DestinyDefinitionsMilestonesDestinyMilestoneQuestRewardItemSchema = z.infer<
  typeof DestinyDefinitionsMilestonesDestinyMilestoneQuestRewardItemSchema
>

export const DestinyDefinitionsMilestonesDestinyMilestoneQuestRewardsDefinitionSchema = z
  .object({
    items: z
      .array(DestinyDefinitionsMilestonesDestinyMilestoneQuestRewardItemSchema)
      .meta({
        description:
          'The items that represent your reward for completing the quest.\r\nBe warned, these could be "dummy" items: items that are only used to render a good-looking in-game tooltip, but aren\'t the actual items themselves.\r\nFor instance, when experience is given there\'s often a dummy item representing "experience", with quantity being the amount of experience you got. We don\'t have a programmatic association between those and whatever Progression is actually getting that experience... yet.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "If rewards are given in a quest - as opposed to overall in the entire Milestone - there's way less to track. We're going to simplify this contract as a result. However, this also gives us the opportunity to potentially put more than just item information into the reward data if we're able to mine it out in the future. Remember this if you come back and ask \"why are quest reward items nested inside of their own class?\"",
  })

export type DestinyDefinitionsMilestonesDestinyMilestoneQuestRewardsDefinitionSchema = z.infer<
  typeof DestinyDefinitionsMilestonesDestinyMilestoneQuestRewardsDefinitionSchema
>

export const DestinyDefinitionsMilestonesDestinyMilestoneQuestDefinitionSchema = z
  .object({
    activities: z
      .record(z.string(), DestinyDefinitionsMilestonesDestinyMilestoneActivityDefinitionSchema)
      .meta({
        description:
          'The full set of all possible "conceptual activities" that are related to this Milestone. Tiers or alternative modes of play within these conceptual activities will be defined as sub-entities. Keyed by the Conceptual Activity Hash. Use the key to look up DestinyActivityDefinition.',
      })
      .exactOptional(),
    destinationHash: z
      .uint32()
      .meta({
        description:
          "Sometimes, a Milestone's quest is related to an entire Destination rather than a specific activity. In that situation, this will be the hash of that Destination. Hotspots are currently the only Milestones that expose this data, but that does not preclude this data from being returned for other Milestones in the future.",
      })
      .exactOptional(),
    displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
      description:
        "The individual quests may have different definitions from the overall milestone: if there's a specific active quest, use these displayProperties instead of that of the overall DestinyMilestoneDefinition.",
    }).exactOptional(),
    overrideImage: z
      .string()
      .meta({
        description:
          "If populated, this image can be shown instead of the generic milestone's image when this quest is live, or it can be used to show a background image for the quest itself that differs from that of the Activity or the Milestone.",
      })
      .exactOptional(),
    questItemHash: z
      .uint32()
      .meta({
        description:
          'The item representing this Milestone quest. Use this hash to look up the DestinyInventoryItemDefinition for the quest to find its steps and human readable data.',
      })
      .exactOptional(),
    questRewards: DestinyDefinitionsMilestonesDestinyMilestoneQuestRewardsDefinitionSchema.meta({
      description:
        "The rewards you will get for completing this quest, as best as we could extract them from our data. Sometimes, it'll be a decent amount of data. Sometimes, it's going to be sucky. Sorry.",
    }).exactOptional(),
  })
  .meta({
    description:
      'Any data we need to figure out whether this Quest Item is the currently active one for the conceptual Milestone. Even just typing this description, I already regret it.',
  })

export type DestinyDefinitionsMilestonesDestinyMilestoneQuestDefinitionSchema = z.infer<
  typeof DestinyDefinitionsMilestonesDestinyMilestoneQuestDefinitionSchema
>

export const DestinyDefinitionsMilestonesDestinyMilestoneRewardEntryDefinitionSchema = z
  .object({
    displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
      description:
        'For us to bother returning this info, we should be able to return some kind of information about why these rewards are grouped together. This is ideally that information. Look at how confident I am that this will always remain true.',
    }).exactOptional(),
    items: z
      .array(DestinyDestinyItemQuantitySchema)
      .meta({ description: "The items you will get as rewards, and how much of it you'll get." })
      .exactOptional(),
    order: z
      .int32()
      .meta({
        description:
          "If you want to follow BNet's ordering of these rewards, use this number within a given category to order the rewards. Yeah, I know. I feel dirty too.",
      })
      .exactOptional(),
    rewardEntryHash: z
      .uint32()
      .meta({
        description:
          'The identifier for this reward entry. Runtime data will refer to reward entries by this hash. Only guaranteed unique within the specific Milestone.',
      })
      .exactOptional(),
    rewardEntryIdentifier: z
      .string()
      .meta({
        description:
          'The string identifier, if you care about it. Only guaranteed unique within the specific Milestone.',
      })
      .exactOptional(),
    vendorHash: z
      .uint32()
      .meta({
        description:
          'If this reward is redeemed at a Vendor, this is the hash of the Vendor to go to in order to redeem the reward. Use this hash to look up the DestinyVendorDefinition.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The definition of a specific reward, which may be contained in a category of rewards and that has optional information about how it is obtained.',
  })

export type DestinyDefinitionsMilestonesDestinyMilestoneRewardEntryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsMilestonesDestinyMilestoneRewardEntryDefinitionSchema
>

export const DestinyDefinitionsMilestonesDestinyMilestoneRewardCategoryDefinitionSchema = z
  .object({
    categoryHash: z
      .uint32()
      .meta({
        description:
          'Identifies the reward category. Only guaranteed unique within this specific component!',
      })
      .exactOptional(),
    categoryIdentifier: z
      .string()
      .meta({
        description:
          'The string identifier for the category, if you want to use it for some end. Guaranteed unique within the specific component.',
      })
      .exactOptional(),
    displayProperties: DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.meta({
      description: 'Hopefully this is obvious by now.',
    }).exactOptional(),
    order: z
      .int32()
      .meta({
        description:
          "If you want to use BNet's recommended order for rendering categories programmatically, use this value and compare it to other categories to determine the order in which they should be rendered. I don't feel great about putting this here, I won't lie.",
      })
      .exactOptional(),
    rewardEntries: z
      .record(z.string(), DestinyDefinitionsMilestonesDestinyMilestoneRewardEntryDefinitionSchema)
      .meta({
        description:
          "If this milestone can provide rewards, this will define the sets of rewards that can be earned, the conditions under which they can be acquired, internal data that we'll use at runtime to determine whether you've already earned or redeemed this set of rewards, and the category that this reward should be placed under.",
      })
      .exactOptional(),
  })
  .meta({
    description: 'The definition of a category of rewards, that contains many individual rewards.',
  })

export type DestinyDefinitionsMilestonesDestinyMilestoneRewardCategoryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsMilestonesDestinyMilestoneRewardCategoryDefinitionSchema
>

export const DestinyDefinitionsMilestonesDestinyMilestoneValueDefinitionSchema = z
  .object({
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    key: z.string().exactOptional(),
  })
  .meta({
    description:
      "The definition for information related to a key/value pair that is relevant for a particular Milestone or component within the Milestone. \r\nThis lets us more flexibly pass up information that's useful to someone, even if it's not necessarily us.",
  })

export type DestinyDefinitionsMilestonesDestinyMilestoneValueDefinitionSchema = z.infer<
  typeof DestinyDefinitionsMilestonesDestinyMilestoneValueDefinitionSchema
>

export const DestinyDefinitionsMilestonesDestinyMilestoneVendorDefinitionSchema = z
  .object({
    vendorHash: z
      .uint32()
      .meta({
        description:
          'The hash of the vendor whose wares should be shown as associated with the Milestone.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "If the Milestone or a component has vendors whose inventories could/should be displayed that are relevant to it, this will return the vendor in question. \r\nIt also contains information we need to determine whether that vendor is actually relevant at the moment, given the user's current state.",
  })

export type DestinyDefinitionsMilestonesDestinyMilestoneVendorDefinitionSchema = z.infer<
  typeof DestinyDefinitionsMilestonesDestinyMilestoneVendorDefinitionSchema
>

export const DestinyDefinitionsMilestonesDestinyMilestoneDefinitionSchema = z
  .object({
    activities: z
      .array(DestinyDefinitionsMilestonesDestinyMilestoneChallengeActivityDefinitionSchema)
      .meta({
        description:
          'A Milestone can now be represented by one or more activities directly (without a backing Quest), and that activity can have many challenges, modifiers, and related to it.',
      })
      .exactOptional(),
    defaultOrder: z.int32().exactOptional(),
    displayPreference: z
      .int32()
      .meta({
        description:
          'A hint to the UI to indicate what to show as the display properties for this Milestone when showing "Live" milestone data. Feel free to show more than this if desired: this hint is meant to simplify our own UI, but it may prove useful to you as well.',
      })
      .exactOptional(),
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    explorePrioritizesActivityImage: z
      .boolean()
      .meta({
        description:
          'If TRUE, "Explore Destiny" (the front page of BNet and the companion app) prioritize using the activity image over any overriding Quest or Milestone image provided. This unfortunate hack is brought to you by Trials of The Nine.',
      })
      .exactOptional(),
    friendlyName: z
      .string()
      .meta({
        description:
          'If the milestone has a friendly identifier for association with other features - such as Recruiting - that identifier can be found here. This is "friendly" in that it looks better in a URL than whatever the identifier for the Milestone actually is.',
      })
      .exactOptional(),
    hasPredictableDates: z
      .boolean()
      .meta({
        description:
          'A shortcut for clients - and the server - to understand whether we can predict the start and end dates for this event. In practice, there are multiple ways that an event could have predictable date ranges, but not all events will be able to be predicted via any mechanism (for instance, events that are manually triggered on and off)',
      })
      .exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    image: z
      .string()
      .meta({
        description: "A custom image someone made just for the milestone. Isn't that special?",
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    isInGameMilestone: z
      .boolean()
      .meta({
        description:
          "Some milestones are explicit objectives that you can see and interact with in the game. Some milestones are more conceptual, built by BNet to help advise you on activities and events that happen in-game but that aren't explicitly shown in game as Milestones. If this is TRUE, you can see this as a milestone in the game. If this is FALSE, it's an event or activity you can participate in, but you won't see it as a Milestone in the game's UI.",
      })
      .exactOptional(),
    milestoneType: z
      .int32()
      .meta({
        description:
          'An enumeration listing one of the possible types of milestones. Check out the DestinyMilestoneType enum for more info!',
      })
      .exactOptional(),
    quests: z
      .record(z.string(), DestinyDefinitionsMilestonesDestinyMilestoneQuestDefinitionSchema)
      .meta({
        description:
          'The full set of possible Quests that give the overview of the Milestone event/activity in question. Only one of these can be active at a time for a given Conceptual Milestone, but many of them may be "available" for the user to choose from. (for instance, with Milestones you can choose from the three available Quests, but only one can be active at a time) Keyed by the quest item.\r\nAs of Forsaken (~September 2018), Quest-style Milestones are being removed for many types of activities. There will likely be further revisions to the Milestone concept in the future.',
      })
      .exactOptional(),
    recruitable: z
      .boolean()
      .meta({
        description:
          "If True, then the Milestone has been integrated with BNet's recruiting feature.",
      })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
    rewards: z
      .record(
        z.string(),
        DestinyDefinitionsMilestonesDestinyMilestoneRewardCategoryDefinitionSchema,
      )
      .meta({
        description:
          "If this milestone can provide rewards, this will define the categories into which the individual reward entries are placed.\r\nThis is keyed by the Category's hash, which is only guaranteed to be unique within a given Milestone.",
      })
      .exactOptional(),
    showInExplorer: z
      .boolean()
      .meta({
        description:
          'If TRUE, this entry should be returned in the list of milestones for the "Explore Destiny" (i.e. new BNet homepage) features of Bungie.net (as long as the underlying event is active) Note that this is a property specifically used by BNet and the companion app for the "Live Events" feature of the front page/welcome view: it\'s not a reflection of what you see in-game.',
      })
      .exactOptional(),
    showInMilestones: z
      .boolean()
      .meta({
        description:
          "Determines whether we'll show this Milestone in the user's personal Milestones list.",
      })
      .exactOptional(),
    values: z
      .record(z.string(), DestinyDefinitionsMilestonesDestinyMilestoneValueDefinitionSchema)
      .meta({
        description:
          "Sometimes, milestones will have arbitrary values associated with them that are of interest to us or to third party developers. This is the collection of those values' definitions, keyed by the identifier of the value and providing useful definition information such as localizable names and descriptions for the value.",
      })
      .exactOptional(),
    vendors: z
      .array(DestinyDefinitionsMilestonesDestinyMilestoneVendorDefinitionSchema)
      .meta({
        description:
          'Sometimes, milestones will have rewards provided by Vendors. This definition gives the information needed to understand which vendors are relevant, the order in which they should be returned if order matters, and the conditions under which the Vendor is relevant to the user.',
      })
      .exactOptional(),
    vendorsDisplayTitle: z
      .string()
      .meta({
        description:
          "If you're going to show Vendors for the Milestone, you can use this as a localized \"header\" for the section where you show that vendor data. It'll provide a more context-relevant clue about what the vendor's role is in the Milestone.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Milestones are an in-game concept where they're attempting to tell you what you can do next in-game.\r\nIf that sounds a lot like Advisors in Destiny 1, it is! So we threw out Advisors in the Destiny 2 API and tacked all of the data we would have put on Advisors onto Milestones instead.\r\nEach Milestone represents something going on in the game right now:\r\n- A \"ritual activity\" you can perform, like nightfall\r\n- A \"special event\" that may have activities related to it, like Taco Tuesday (there's no Taco Tuesday in Destiny 2)\r\n- A checklist you can fulfill, like helping your Clan complete all of its weekly objectives\r\n- A tutorial quest you can play through, like the introduction to the Crucible.\r\nMost of these milestones appear in game as well. Some of them are BNet only, because we're so extra. You're welcome.\r\nThere are some important caveats to understand about how we currently render Milestones and their deficiencies. The game currently doesn't have any content that actually tells you oughtright *what* the Milestone is: that is to say, what you'll be doing. The best we get is either a description of the overall Milestone, or of the Quest that the Milestone is having you partake in: which is usually something that assumes you already know what it's talking about, like \"Complete 5 Challenges\". 5 Challenges for what? What's a challenge? These are not questions that the Milestone data will answer for you unfortunately.\r\nThis isn't great, and in the future I'd like to add some custom text to give you more contextual information to pass on to your users. But for now, you can do what we do to render what little display info we do have:\r\nStart by looking at the currently active quest (ideally, you've fetched DestinyMilestone or DestinyPublicMilestone data from the API, so you know the currently active quest for the Milestone in question). Look up the Quests property in the Milestone Definition, and check if it has display properties. If it does, show that as the description of the Milestone. If it doesn't, fall back on the Milestone's description.\r\nThis approach will let you avoid, whenever possible, the even less useful (and sometimes nonexistant) milestone-level names and descriptions.",
  })

export type DestinyDefinitionsMilestonesDestinyMilestoneDefinitionSchema = z.infer<
  typeof DestinyDefinitionsMilestonesDestinyMilestoneDefinitionSchema
>

export const DestinyDefinitionsMilestonesDestinyMilestoneDisplayPreferenceSchema = Schema95Schema

export type DestinyDefinitionsMilestonesDestinyMilestoneDisplayPreferenceSchema = z.infer<
  typeof DestinyDefinitionsMilestonesDestinyMilestoneDisplayPreferenceSchema
>

export const DestinyDefinitionsMilestonesDestinyMilestoneTypeSchema = Schema96Schema

export type DestinyDefinitionsMilestonesDestinyMilestoneTypeSchema = z.infer<
  typeof DestinyDefinitionsMilestonesDestinyMilestoneTypeSchema
>

export const DestinyDefinitionsPresentationDestinyPresentationNodeBaseDefinitionSchema = z
  .object({
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    parentNodeHashes: z
      .array(z.uint32())
      .meta({
        description:
          'A quick reference to presentation nodes that have this node as a child. Presentation nodes can be parented under multiple parents.',
      })
      .exactOptional(),
    presentationNodeType: z.int32().exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
    traitHashes: z.array(z.uint32()).exactOptional(),
    traitIds: z.array(z.string()).exactOptional(),
  })
  .meta({
    description:
      'This is the base class for all presentation system children. Presentation Nodes, Records, Collectibles, and Metrics.',
  })

export type DestinyDefinitionsPresentationDestinyPresentationNodeBaseDefinitionSchema = z.infer<
  typeof DestinyDefinitionsPresentationDestinyPresentationNodeBaseDefinitionSchema
>

export const DestinyDefinitionsPresentationDestinyPresentationNodeChildEntryBaseSchema = z.object({
  nodeDisplayPriority: z
    .uint32()
    .meta({
      description: 'Use this value to sort the presentation node children in ascending order.',
    })
    .exactOptional(),
})

export type DestinyDefinitionsPresentationDestinyPresentationNodeChildEntryBaseSchema = z.infer<
  typeof DestinyDefinitionsPresentationDestinyPresentationNodeChildEntryBaseSchema
>

export const DestinyDefinitionsPresentationDestinyScoredPresentationNodeBaseDefinitionSchema =
  z.object({
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    maxCategoryRecordScore: z.int32().exactOptional(),
    parentNodeHashes: z
      .array(z.uint32())
      .meta({
        description:
          'A quick reference to presentation nodes that have this node as a child. Presentation nodes can be parented under multiple parents.',
      })
      .exactOptional(),
    presentationNodeType: z.int32().exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
    traitHashes: z.array(z.uint32()).exactOptional(),
    traitIds: z.array(z.string()).exactOptional(),
  })

export type DestinyDefinitionsPresentationDestinyScoredPresentationNodeBaseDefinitionSchema =
  z.infer<typeof DestinyDefinitionsPresentationDestinyScoredPresentationNodeBaseDefinitionSchema>

export const DestinyDefinitionsReportingDestinyReportReasonDefinitionSchema = z
  .object({
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    reasonHash: z
      .uint32()
      .meta({
        description:
          'The identifier for the reason: they are only guaranteed unique under the Category in which they are found.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A specific reason for being banned. Only accessible under the related category (DestinyReportReasonCategoryDefinition) under which it is shown. Note that this means that report reasons\' reasonHash are not globally unique: and indeed, entries like "Other" are defined under most categories for example.',
  })

export type DestinyDefinitionsReportingDestinyReportReasonDefinitionSchema = z.infer<
  typeof DestinyDefinitionsReportingDestinyReportReasonDefinitionSchema
>

export const DestinyDefinitionsReportingDestinyReportReasonCategoryDefinitionSchema = z
  .object({
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    reasons: z
      .record(z.string(), DestinyDefinitionsReportingDestinyReportReasonDefinitionSchema)
      .meta({ description: 'The specific reasons for the report under this category.' })
      .exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "If you're going to report someone for a Terms of Service violation, you need to choose a category and reason for the report. This definition holds both the categories and the reasons within those categories, for simplicity and my own laziness' sake.\r\nNote tha this means that, to refer to a Reason by reasonHash, you need a combination of the reasonHash *and* the associated ReasonCategory's hash: there are some reasons defined under multiple categories.",
  })

export type DestinyDefinitionsReportingDestinyReportReasonCategoryDefinitionSchema = z.infer<
  typeof DestinyDefinitionsReportingDestinyReportReasonCategoryDefinitionSchema
>

export const DestinyDefinitionsSeasonsDestinyEventCardImagesSchema = z.object({
  cardCompleteImagePath: z.string().exactOptional(),
  cardCompleteWrapImagePath: z.string().exactOptional(),
  cardIncompleteImagePath: z.string().exactOptional(),
  progressIconImagePath: z.string().exactOptional(),
  themeBackgroundImagePath: z.string().exactOptional(),
  unownedCardSleeveImagePath: z.string().exactOptional(),
  unownedCardSleeveWrapImagePath: z.string().exactOptional(),
})

export type DestinyDefinitionsSeasonsDestinyEventCardImagesSchema = z.infer<
  typeof DestinyDefinitionsSeasonsDestinyEventCardImagesSchema
>

export const DestinyDefinitionsSeasonsDestinyEventCardDefinitionSchema = z
  .object({
    color: DestinyMiscDestinyColorSchema.exactOptional(),
    displayProperties:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema.exactOptional(),
    endTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    hash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      })
      .exactOptional(),
    images: DestinyDefinitionsSeasonsDestinyEventCardImagesSchema.exactOptional(),
    index: z
      .int32()
      .meta({ description: 'The index of the entity as it was found in the investment tables.' })
      .exactOptional(),
    linkRedirectPath: z.string().exactOptional(),
    redacted: z
      .boolean()
      .meta({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      })
      .exactOptional(),
    sealPresentationNodeHash: z.uint32().exactOptional(),
    ticketCurrencyItemHash: z.uint32().exactOptional(),
    ticketVendorCategoryHash: z.uint32().exactOptional(),
    ticketVendorHash: z.uint32().exactOptional(),
    triumphsPresentationNodeHash: z.uint32().exactOptional(),
  })
  .meta({
    description:
      "Defines the properties of an 'Event Card' in Destiny 2, to coincide with a seasonal event for additional challenges, premium rewards, a new seal, and a special title. For example: Solstice of Heroes 2022.",
  })

export type DestinyDefinitionsSeasonsDestinyEventCardDefinitionSchema = z.infer<
  typeof DestinyDefinitionsSeasonsDestinyEventCardDefinitionSchema
>

export const Schema97Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('3'),
    z.literal('4'),
    z.literal('5'),
    z.literal('6'),
    z.literal('7'),
  ])
  .meta({
    description:
      'An enumeration representing the potential difficulty levels of an activity. Their names are... more qualitative than quantitative.',
  })

export type Schema97Schema = z.infer<typeof Schema97Schema>

export const DestinyDestinyActivitySchema = z
  .object({
    activityHash: z
      .uint32()
      .meta({
        description:
          'The hash identifier of the Activity. Use this to look up the DestinyActivityDefinition of the activity.',
      })
      .exactOptional(),
    booleanActivityOptions: z
      .record(z.string(), z.boolean())
      .meta({
        description:
          "The set of activity options for this activity, keyed by an identifier that's unique for this activity (not guaranteed to be unique between or across all activities, though should be unique for every *variant* of a given *conceptual* activity: for instance, the original D2 Raid has many variant DestinyActivityDefinitions. While other activities could potentially have the same option hashes, for any given D2 base Raid variant the hash will be unique).\r\nAs a concrete example of this data, the hashes you get for Raids will correspond to the currently active \"Challenge Mode\".\r\nWe don't have any human readable information for these, but saavy 3rd party app users could manually associate the key (a hash identifier for the \"option\" that is enabled/disabled) and the value (whether it's enabled or disabled presently)\r\nOn our side, we don't necessarily even know what these are used for (the game designers know, but we don't), and we have no human readable data for them. In order to use them, you will have to do some experimentation.",
      })
      .exactOptional(),
    canJoin: z
      .boolean()
      .meta({
        description: 'If true, the user is allowed to join with another Fireteam in this activity.',
      })
      .exactOptional(),
    canLead: z
      .boolean()
      .meta({ description: 'If true, the user is allowed to lead a Fireteam into this activity.' })
      .exactOptional(),
    challenges: z.array(DestinyChallengesDestinyChallengeStatusSchema).exactOptional(),
    difficultyTier: z
      .int32()
      .meta({
        description:
          'A DestinyActivityDifficultyTier enum value indicating the difficulty of the activity.',
      })
      .exactOptional(),
    displayLevel: z
      .int32()
      .meta({ description: 'The difficulty level of the activity, if applicable.' })
      .exactOptional(),
    isCompleted: z
      .boolean()
      .meta({
        description:
          "If true, we both have the ability to know that the user has completed this activity and they have completed it. Unfortunately, we can't necessarily know this for all activities. As such, this should probably only be used if you already know in advance which specific activities you wish to check.",
      })
      .exactOptional(),
    isNew: z
      .boolean()
      .meta({
        description: 'If true, then the activity should have a "new" indicator in the Director UI.',
      })
      .exactOptional(),
    isVisible: z
      .boolean()
      .meta({ description: 'If true, the user should be able to see this activity.' })
      .exactOptional(),
    loadoutRequirementIndex: z
      .int32()
      .meta({
        description:
          'If returned, this is the index into the DestinyActivityDefinition\'s "loadouts" property, indicating the currently active loadout requirements.',
      })
      .exactOptional(),
    modifierHashes: z
      .array(z.uint32())
      .meta({
        description:
          "If the activity has modifiers, this will be the list of modifiers that all variants have in common. Perform lookups against DestinyActivityModifierDefinition which defines the modifier being applied to get at the modifier data.\r\nNote that, in the DestiyActivityDefinition, you will see many more modifiers than this being referred to: those are all *possible* modifiers for the activity, not the active ones. Use only the active ones to match what's really live.",
      })
      .exactOptional(),
    recommendedLight: z
      .int32()
      .meta({ description: 'The recommended light level for the activity, if applicable.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the "Live" data that we can obtain about a Character\'s status with a specific Activity. This will tell you whether the character can participate in the activity, as well as some other basic mutable information. \r\nMeant to be combined with static DestinyActivityDefinition data for a full picture of the Activity.',
  })

export type DestinyDestinyActivitySchema = z.infer<typeof DestinyDestinyActivitySchema>

export const DestinyDestinyActivityDifficultyTierSchema = Schema97Schema

export type DestinyDestinyActivityDifficultyTierSchema = z.infer<
  typeof DestinyDestinyActivityDifficultyTierSchema
>

export const DestinyDestinyActivityModeCategorySchema = Schema61Schema

export type DestinyDestinyActivityModeCategorySchema = z.infer<
  typeof DestinyDestinyActivityModeCategorySchema
>

export const DestinyDestinyActivityNavPointTypeSchema = Schema60Schema

export type DestinyDestinyActivityNavPointTypeSchema = z.infer<
  typeof DestinyDestinyActivityNavPointTypeSchema
>

export const DestinyDestinyAmmunitionTypeSchema = Schema41Schema

export type DestinyDestinyAmmunitionTypeSchema = z.infer<typeof DestinyDestinyAmmunitionTypeSchema>

export const DestinyDestinyBreakerTypeSchema = Schema29Schema

export type DestinyDestinyBreakerTypeSchema = z.infer<typeof DestinyDestinyBreakerTypeSchema>

export const DestinyDestinyClassSchema = Schema28Schema

export type DestinyDestinyClassSchema = z.infer<typeof DestinyDestinyClassSchema>

export const DestinyDestinyCollectibleStateSchema = Schema90Schema

export type DestinyDestinyCollectibleStateSchema = z.infer<
  typeof DestinyDestinyCollectibleStateSchema
>

export const Schema2Schema = z
  .union([
    z.literal('0'),
    z.literal('100'),
    z.literal('101'),
    z.literal('102'),
    z.literal('103'),
    z.literal('104'),
    z.literal('105'),
    z.literal('200'),
    z.literal('201'),
    z.literal('202'),
    z.literal('203'),
    z.literal('204'),
    z.literal('205'),
    z.literal('206'),
    z.literal('300'),
    z.literal('301'),
    z.literal('302'),
    z.literal('303'),
    z.literal('304'),
    z.literal('305'),
    z.literal('306'),
    z.literal('307'),
    z.literal('308'),
    z.literal('309'),
    z.literal('310'),
    z.literal('400'),
    z.literal('401'),
    z.literal('402'),
    z.literal('500'),
    z.literal('600'),
    z.literal('700'),
    z.literal('800'),
    z.literal('900'),
    z.literal('1000'),
    z.literal('1100'),
    z.literal('1200'),
    z.literal('1300'),
    z.literal('1400'),
  ])
  .meta({
    description:
      'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
  })

export type Schema2Schema = z.infer<typeof Schema2Schema>

export const DestinyDestinyComponentTypeSchema = Schema2Schema

export type DestinyDestinyComponentTypeSchema = z.infer<typeof DestinyDestinyComponentTypeSchema>

export const DestinyDestinyEnergyTypeSchema = Schema72Schema

export type DestinyDestinyEnergyTypeSchema = z.infer<typeof DestinyDestinyEnergyTypeSchema>

export const Schema1Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
  z.literal('5'),
  z.literal('6'),
  z.literal('7'),
  z.literal('8'),
  z.literal('9'),
  z.literal('10'),
  z.literal('11'),
  z.literal('12'),
  z.literal('13'),
  z.literal('14'),
  z.literal('15'),
  z.literal('16'),
  z.literal('17'),
  z.literal('18'),
  z.literal('19'),
  z.literal('20'),
  z.literal('21'),
  z.literal('22'),
  z.literal('23'),
  z.literal('24'),
  z.literal('25'),
  z.literal('26'),
  z.literal('27'),
  z.literal('28'),
  z.literal('29'),
  z.literal('30'),
  z.literal('31'),
  z.literal('32'),
  z.literal('33'),
  z.literal('34'),
  z.literal('35'),
  z.literal('36'),
  z.literal('37'),
  z.literal('38'),
  z.literal('39'),
  z.literal('40'),
  z.literal('41'),
  z.literal('42'),
  z.literal('43'),
  z.literal('44'),
  z.literal('45'),
  z.literal('46'),
  z.literal('47'),
  z.literal('48'),
  z.literal('49'),
  z.literal('50'),
  z.literal('51'),
  z.literal('52'),
  z.literal('53'),
  z.literal('54'),
  z.literal('55'),
  z.literal('56'),
  z.literal('57'),
  z.literal('58'),
  z.literal('59'),
  z.literal('89'),
  z.literal('90'),
  z.literal('91'),
  z.literal('92'),
  z.literal('93'),
  z.literal('94'),
  z.literal('95'),
  z.literal('96'),
  z.literal('97'),
  z.literal('98'),
  z.literal('99'),
  z.literal('100'),
  z.literal('101'),
  z.literal('102'),
  z.literal('103'),
  z.literal('104'),
  z.literal('105'),
  z.literal('106'),
  z.literal('107'),
  z.literal('108'),
  z.literal('109'),
  z.literal('110'),
  z.literal('111'),
  z.literal('112'),
  z.literal('113'),
  z.literal('115'),
  z.literal('116'),
  z.literal('117'),
  z.literal('118'),
  z.literal('119'),
  z.literal('120'),
  z.literal('121'),
  z.literal('122'),
  z.literal('123'),
  z.literal('124'),
  z.literal('125'),
  z.literal('126'),
  z.literal('127'),
  z.literal('128'),
  z.literal('129'),
  z.literal('130'),
  z.literal('131'),
  z.literal('132'),
  z.literal('133'),
  z.literal('134'),
  z.literal('135'),
  z.literal('136'),
  z.literal('137'),
  z.literal('138'),
  z.literal('139'),
  z.literal('140'),
  z.literal('141'),
  z.literal('142'),
  z.literal('143'),
  z.literal('144'),
  z.literal('145'),
  z.literal('146'),
  z.literal('147'),
  z.literal('148'),
  z.literal('149'),
  z.literal('150'),
  z.literal('151'),
  z.literal('152'),
  z.literal('153'),
  z.literal('154'),
  z.literal('155'),
  z.literal('156'),
  z.literal('157'),
  z.literal('158'),
  z.literal('159'),
  z.literal('160'),
  z.literal('161'),
  z.literal('162'),
  z.literal('163'),
  z.literal('164'),
  z.literal('165'),
  z.literal('166'),
  z.literal('167'),
  z.literal('168'),
  z.literal('169'),
  z.literal('170'),
  z.literal('171'),
  z.literal('172'),
  z.literal('173'),
  z.literal('174'),
  z.literal('175'),
  z.literal('176'),
  z.literal('177'),
  z.literal('178'),
  z.literal('179'),
  z.literal('180'),
  z.literal('181'),
  z.literal('200'),
  z.literal('201'),
  z.literal('202'),
  z.literal('203'),
  z.literal('204'),
  z.literal('205'),
  z.literal('206'),
  z.literal('207'),
  z.literal('208'),
  z.literal('209'),
  z.literal('210'),
  z.literal('211'),
  z.literal('212'),
  z.literal('213'),
  z.literal('214'),
  z.literal('215'),
  z.literal('216'),
  z.literal('217'),
  z.literal('218'),
  z.literal('219'),
  z.literal('220'),
  z.literal('221'),
  z.literal('222'),
  z.literal('223'),
  z.literal('224'),
  z.literal('225'),
  z.literal('226'),
  z.literal('227'),
  z.literal('228'),
  z.literal('229'),
  z.literal('230'),
  z.literal('231'),
  z.literal('232'),
  z.literal('233'),
  z.literal('234'),
  z.literal('235'),
  z.literal('236'),
  z.literal('237'),
  z.literal('238'),
  z.literal('239'),
  z.literal('240'),
  z.literal('241'),
  z.literal('242'),
  z.literal('243'),
  z.literal('244'),
  z.literal('300'),
  z.literal('301'),
  z.literal('302'),
  z.literal('303'),
  z.literal('304'),
  z.literal('305'),
  z.literal('306'),
  z.literal('307'),
  z.literal('308'),
  z.literal('309'),
  z.literal('310'),
  z.literal('311'),
  z.literal('312'),
  z.literal('313'),
  z.literal('400'),
  z.literal('500'),
  z.literal('501'),
  z.literal('502'),
  z.literal('503'),
  z.literal('504'),
  z.literal('505'),
  z.literal('506'),
  z.literal('507'),
  z.literal('508'),
  z.literal('509'),
  z.literal('510'),
  z.literal('511'),
  z.literal('512'),
  z.literal('513'),
  z.literal('514'),
  z.literal('515'),
  z.literal('516'),
  z.literal('517'),
  z.literal('518'),
  z.literal('519'),
  z.literal('520'),
  z.literal('521'),
  z.literal('522'),
  z.literal('523'),
  z.literal('524'),
  z.literal('525'),
  z.literal('526'),
  z.literal('527'),
  z.literal('528'),
  z.literal('529'),
  z.literal('530'),
  z.literal('531'),
  z.literal('532'),
  z.literal('533'),
  z.literal('534'),
  z.literal('535'),
  z.literal('536'),
  z.literal('537'),
  z.literal('538'),
  z.literal('539'),
  z.literal('540'),
  z.literal('541'),
  z.literal('542'),
  z.literal('543'),
  z.literal('544'),
  z.literal('555'),
  z.literal('556'),
  z.literal('557'),
  z.literal('558'),
  z.literal('559'),
  z.literal('560'),
  z.literal('561'),
  z.literal('562'),
  z.literal('563'),
  z.literal('564'),
  z.literal('565'),
  z.literal('566'),
  z.literal('567'),
  z.literal('568'),
  z.literal('569'),
  z.literal('570'),
  z.literal('571'),
  z.literal('572'),
  z.literal('573'),
  z.literal('574'),
  z.literal('575'),
  z.literal('576'),
  z.literal('577'),
  z.literal('578'),
  z.literal('579'),
  z.literal('580'),
  z.literal('581'),
  z.literal('582'),
  z.literal('583'),
  z.literal('584'),
  z.literal('585'),
  z.literal('586'),
  z.literal('587'),
  z.literal('588'),
  z.literal('589'),
  z.literal('590'),
  z.literal('591'),
  z.literal('592'),
  z.literal('593'),
  z.literal('594'),
  z.literal('595'),
  z.literal('596'),
  z.literal('601'),
  z.literal('602'),
  z.literal('603'),
  z.literal('604'),
  z.literal('605'),
  z.literal('606'),
  z.literal('607'),
  z.literal('608'),
  z.literal('609'),
  z.literal('610'),
  z.literal('611'),
  z.literal('612'),
  z.literal('613'),
  z.literal('614'),
  z.literal('615'),
  z.literal('616'),
  z.literal('617'),
  z.literal('618'),
  z.literal('619'),
  z.literal('620'),
  z.literal('621'),
  z.literal('622'),
  z.literal('623'),
  z.literal('624'),
  z.literal('625'),
  z.literal('626'),
  z.literal('627'),
  z.literal('628'),
  z.literal('629'),
  z.literal('630'),
  z.literal('631'),
  z.literal('632'),
  z.literal('633'),
  z.literal('634'),
  z.literal('635'),
  z.literal('636'),
  z.literal('637'),
  z.literal('638'),
  z.literal('639'),
  z.literal('641'),
  z.literal('642'),
  z.literal('643'),
  z.literal('644'),
  z.literal('646'),
  z.literal('647'),
  z.literal('648'),
  z.literal('649'),
  z.literal('650'),
  z.literal('651'),
  z.literal('652'),
  z.literal('653'),
  z.literal('654'),
  z.literal('655'),
  z.literal('656'),
  z.literal('657'),
  z.literal('658'),
  z.literal('659'),
  z.literal('660'),
  z.literal('661'),
  z.literal('662'),
  z.literal('663'),
  z.literal('664'),
  z.literal('665'),
  z.literal('666'),
  z.literal('667'),
  z.literal('668'),
  z.literal('669'),
  z.literal('670'),
  z.literal('671'),
  z.literal('672'),
  z.literal('673'),
  z.literal('674'),
  z.literal('675'),
  z.literal('676'),
  z.literal('677'),
  z.literal('678'),
  z.literal('679'),
  z.literal('680'),
  z.literal('681'),
  z.literal('682'),
  z.literal('683'),
  z.literal('684'),
  z.literal('685'),
  z.literal('686'),
  z.literal('687'),
  z.literal('688'),
  z.literal('689'),
  z.literal('690'),
  z.literal('691'),
  z.literal('692'),
  z.literal('693'),
  z.literal('694'),
  z.literal('695'),
  z.literal('696'),
  z.literal('697'),
  z.literal('698'),
  z.literal('699'),
  z.literal('701'),
  z.literal('702'),
  z.literal('703'),
  z.literal('704'),
  z.literal('705'),
  z.literal('706'),
  z.literal('707'),
  z.literal('750'),
  z.literal('751'),
  z.literal('752'),
  z.literal('753'),
  z.literal('754'),
  z.literal('755'),
  z.literal('801'),
  z.literal('802'),
  z.literal('803'),
  z.literal('804'),
  z.literal('805'),
  z.literal('806'),
  z.literal('807'),
  z.literal('900'),
  z.literal('901'),
  z.literal('902'),
  z.literal('903'),
  z.literal('904'),
  z.literal('905'),
  z.literal('906'),
  z.literal('907'),
  z.literal('908'),
  z.literal('909'),
  z.literal('1000'),
  z.literal('1001'),
  z.literal('1002'),
  z.literal('1003'),
  z.literal('1004'),
  z.literal('1005'),
  z.literal('1006'),
  z.literal('1007'),
  z.literal('1008'),
  z.literal('1009'),
  z.literal('1010'),
  z.literal('1100'),
  z.literal('1204'),
  z.literal('1205'),
  z.literal('1218'),
  z.literal('1223'),
  z.literal('1224'),
  z.literal('1225'),
  z.literal('1226'),
  z.literal('1227'),
  z.literal('1229'),
  z.literal('1230'),
  z.literal('1231'),
  z.literal('1232'),
  z.literal('1233'),
  z.literal('1234'),
  z.literal('1235'),
  z.literal('1236'),
  z.literal('1237'),
  z.literal('1238'),
  z.literal('1239'),
  z.literal('1240'),
  z.literal('1241'),
  z.literal('1242'),
  z.literal('1300'),
  z.literal('1301'),
  z.literal('1302'),
  z.literal('1303'),
  z.literal('1304'),
  z.literal('1305'),
  z.literal('1306'),
  z.literal('1307'),
  z.literal('1308'),
  z.literal('1309'),
  z.literal('1310'),
  z.literal('1311'),
  z.literal('1312'),
  z.literal('1313'),
  z.literal('1314'),
  z.literal('1315'),
  z.literal('1316'),
  z.literal('1317'),
  z.literal('1318'),
  z.literal('1400'),
  z.literal('1401'),
  z.literal('1402'),
  z.literal('1403'),
  z.literal('1404'),
  z.literal('1405'),
  z.literal('1500'),
  z.literal('1501'),
  z.literal('1502'),
  z.literal('1600'),
  z.literal('1601'),
  z.literal('1602'),
  z.literal('1603'),
  z.literal('1604'),
  z.literal('1605'),
  z.literal('1606'),
  z.literal('1607'),
  z.literal('1608'),
  z.literal('1609'),
  z.literal('1610'),
  z.literal('1611'),
  z.literal('1612'),
  z.literal('1613'),
  z.literal('1614'),
  z.literal('1615'),
  z.literal('1616'),
  z.literal('1617'),
  z.literal('1618'),
  z.literal('1619'),
  z.literal('1620'),
  z.literal('1621'),
  z.literal('1622'),
  z.literal('1623'),
  z.literal('1624'),
  z.literal('1625'),
  z.literal('1626'),
  z.literal('1627'),
  z.literal('1628'),
  z.literal('1629'),
  z.literal('1630'),
  z.literal('1631'),
  z.literal('1632'),
  z.literal('1633'),
  z.literal('1634'),
  z.literal('1635'),
  z.literal('1636'),
  z.literal('1637'),
  z.literal('1638'),
  z.literal('1639'),
  z.literal('1640'),
  z.literal('1641'),
  z.literal('1642'),
  z.literal('1643'),
  z.literal('1644'),
  z.literal('1645'),
  z.literal('1646'),
  z.literal('1647'),
  z.literal('1648'),
  z.literal('1649'),
  z.literal('1650'),
  z.literal('1651'),
  z.literal('1652'),
  z.literal('1653'),
  z.literal('1654'),
  z.literal('1655'),
  z.literal('1656'),
  z.literal('1657'),
  z.literal('1658'),
  z.literal('1659'),
  z.literal('1660'),
  z.literal('1661'),
  z.literal('1662'),
  z.literal('1663'),
  z.literal('1664'),
  z.literal('1665'),
  z.literal('1666'),
  z.literal('1667'),
  z.literal('1668'),
  z.literal('1669'),
  z.literal('1670'),
  z.literal('1671'),
  z.literal('1672'),
  z.literal('1673'),
  z.literal('1674'),
  z.literal('1675'),
  z.literal('1676'),
  z.literal('1677'),
  z.literal('1678'),
  z.literal('1679'),
  z.literal('1680'),
  z.literal('1681'),
  z.literal('1682'),
  z.literal('1683'),
  z.literal('1684'),
  z.literal('1685'),
  z.literal('1686'),
  z.literal('1687'),
  z.literal('1688'),
  z.literal('1800'),
  z.literal('1801'),
  z.literal('1802'),
  z.literal('1803'),
  z.literal('1804'),
  z.literal('1805'),
  z.literal('1806'),
  z.literal('1900'),
  z.literal('1901'),
  z.literal('1902'),
  z.literal('1903'),
  z.literal('1904'),
  z.literal('1905'),
  z.literal('1906'),
  z.literal('1907'),
  z.literal('1908'),
  z.literal('1910'),
  z.literal('1911'),
  z.literal('1912'),
  z.literal('1913'),
  z.literal('1914'),
  z.literal('2000'),
  z.literal('2001'),
  z.literal('2002'),
  z.literal('2003'),
  z.literal('2004'),
  z.literal('2005'),
  z.literal('2006'),
  z.literal('2007'),
  z.literal('2008'),
  z.literal('2009'),
  z.literal('2010'),
  z.literal('2011'),
  z.literal('2012'),
  z.literal('2013'),
  z.literal('2014'),
  z.literal('2015'),
  z.literal('2016'),
  z.literal('2017'),
  z.literal('2018'),
  z.literal('2019'),
  z.literal('2020'),
  z.literal('2021'),
  z.literal('2022'),
  z.literal('2023'),
  z.literal('2024'),
  z.literal('2025'),
  z.literal('2026'),
  z.literal('2027'),
  z.literal('2028'),
  z.literal('2029'),
  z.literal('2030'),
  z.literal('2031'),
  z.literal('2032'),
  z.literal('2033'),
  z.literal('2034'),
  z.literal('2035'),
  z.literal('2036'),
  z.literal('2037'),
  z.literal('2038'),
  z.literal('2039'),
  z.literal('2040'),
  z.literal('2041'),
  z.literal('2042'),
  z.literal('2043'),
  z.literal('2044'),
  z.literal('2045'),
  z.literal('2046'),
  z.literal('2047'),
  z.literal('2048'),
  z.literal('2049'),
  z.literal('2050'),
  z.literal('2051'),
  z.literal('2052'),
  z.literal('2053'),
  z.literal('2054'),
  z.literal('2055'),
  z.literal('2056'),
  z.literal('2057'),
  z.literal('2058'),
  z.literal('2059'),
  z.literal('2060'),
  z.literal('2061'),
  z.literal('2062'),
  z.literal('2063'),
  z.literal('2064'),
  z.literal('2065'),
  z.literal('2100'),
  z.literal('2101'),
  z.literal('2102'),
  z.literal('2103'),
  z.literal('2104'),
  z.literal('2105'),
  z.literal('2106'),
  z.literal('2107'),
  z.literal('2108'),
  z.literal('2109'),
  z.literal('2110'),
  z.literal('2111'),
  z.literal('2112'),
  z.literal('2113'),
  z.literal('2114'),
  z.literal('2115'),
  z.literal('2116'),
  z.literal('2117'),
  z.literal('2118'),
  z.literal('2119'),
  z.literal('2120'),
  z.literal('2121'),
  z.literal('2122'),
  z.literal('2123'),
  z.literal('2124'),
  z.literal('2125'),
  z.literal('2126'),
  z.literal('2200'),
  z.literal('2201'),
  z.literal('2202'),
  z.literal('2203'),
  z.literal('2204'),
  z.literal('2205'),
  z.literal('2206'),
  z.literal('2207'),
  z.literal('2300'),
  z.literal('2500'),
  z.literal('2501'),
  z.literal('2502'),
  z.literal('2503'),
  z.literal('2504'),
  z.literal('2505'),
  z.literal('2506'),
  z.literal('2507'),
  z.literal('2508'),
  z.literal('2509'),
  z.literal('2510'),
  z.literal('2600'),
  z.literal('2601'),
  z.literal('2700'),
  z.literal('2701'),
  z.literal('2702'),
  z.literal('2703'),
  z.literal('2800'),
  z.literal('2801'),
  z.literal('2802'),
  z.literal('2803'),
  z.literal('2804'),
  z.literal('2805'),
  z.literal('2806'),
  z.literal('2900'),
  z.literal('2901'),
  z.literal('2902'),
  z.literal('2903'),
  z.literal('3000'),
  z.literal('3001'),
  z.literal('3002'),
  z.literal('3003'),
  z.literal('3004'),
  z.literal('3005'),
  z.literal('3006'),
  z.literal('3007'),
  z.literal('3008'),
  z.literal('3009'),
  z.literal('3010'),
  z.literal('3011'),
  z.literal('3012'),
  z.literal('3013'),
  z.literal('3014'),
  z.literal('3015'),
  z.literal('3016'),
  z.literal('3017'),
  z.literal('3018'),
  z.literal('3019'),
  z.literal('3020'),
  z.literal('3021'),
  z.literal('3022'),
  z.literal('3023'),
  z.literal('3024'),
  z.literal('3025'),
  z.literal('3026'),
  z.literal('3027'),
  z.literal('3028'),
  z.literal('3029'),
  z.literal('3030'),
  z.literal('3031'),
  z.literal('3032'),
  z.literal('3033'),
  z.literal('3034'),
  z.literal('3035'),
  z.literal('3036'),
  z.literal('3037'),
  z.literal('3038'),
  z.literal('3200'),
  z.literal('3201'),
  z.literal('3202'),
  z.literal('3203'),
  z.literal('3204'),
  z.literal('3206'),
  z.literal('3207'),
  z.literal('3208'),
  z.literal('3209'),
  z.literal('3210'),
  z.literal('3211'),
  z.literal('3212'),
  z.literal('3213'),
  z.literal('3214'),
  z.literal('3215'),
  z.literal('3216'),
  z.literal('3217'),
  z.literal('3218'),
  z.literal('3219'),
  z.literal('3220'),
  z.literal('3221'),
  z.literal('3222'),
  z.literal('3300'),
  z.literal('3400'),
  z.literal('3401'),
  z.literal('3402'),
  z.literal('3403'),
  z.literal('3404'),
  z.literal('3405'),
  z.literal('3406'),
  z.literal('3407'),
  z.literal('3408'),
  z.literal('3409'),
  z.literal('3410'),
  z.literal('3411'),
  z.literal('3412'),
  z.literal('3413'),
  z.literal('3414'),
  z.literal('3500'),
  z.literal('3600'),
  z.literal('3702'),
  z.literal('3703'),
  z.literal('3705'),
  z.literal('3706'),
  z.literal('3707'),
  z.literal('3708'),
  z.literal('3709'),
  z.literal('3710'),
  z.literal('3800'),
  z.literal('3801'),
  z.literal('3802'),
  z.literal('3803'),
  z.literal('3804'),
  z.literal('3805'),
  z.literal('3806'),
  z.literal('3807'),
  z.literal('3900'),
  z.literal('3901'),
  z.literal('3902'),
  z.literal('3903'),
  z.literal('3904'),
  z.literal('3905'),
  z.literal('3906'),
  z.literal('3907'),
  z.literal('3908'),
  z.literal('3910'),
  z.literal('3911'),
  z.literal('4000'),
  z.literal('4001'),
  z.literal('4002'),
  z.literal('4003'),
  z.literal('4004'),
  z.literal('4005'),
  z.literal('4006'),
  z.literal('4007'),
  z.literal('4008'),
  z.literal('4009'),
])

export type Schema1Schema = z.infer<typeof Schema1Schema>

export const DestinyDestinyEquipItemResultSchema = z
  .object({
    equipStatus: z
      .int32()
      .meta({
        description:
          'A PlatformErrorCodes enum indicating whether it succeeded, and if it failed why.',
      })
      .exactOptional(),
    itemInstanceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The instance ID of the item in question (all items that can be equipped must, but definition, be Instanced and thus have an Instance ID that you can use to refer to them)',
      })
      .exactOptional(),
  })
  .meta({ description: 'The results of an Equipping operation performed through the Destiny API.' })

export type DestinyDestinyEquipItemResultSchema = z.infer<
  typeof DestinyDestinyEquipItemResultSchema
>

export const DestinyDestinyEquipItemResultsSchema = z
  .object({ equipResults: z.array(DestinyDestinyEquipItemResultSchema).exactOptional() })
  .meta({
    description: 'The results of a bulk Equipping operation performed through the Destiny API.',
  })

export type DestinyDestinyEquipItemResultsSchema = z.infer<
  typeof DestinyDestinyEquipItemResultsSchema
>

export const DestinyDestinyGamePrivacySettingSchema = Schema92Schema

export type DestinyDestinyGamePrivacySettingSchema = z.infer<
  typeof DestinyDestinyGamePrivacySettingSchema
>

export const Schema87Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('4'),
    z.literal('8'),
    z.literal('16'),
    z.literal('32'),
    z.literal('64'),
    z.literal('128'),
    z.literal('256'),
    z.literal('512'),
  ])
  .meta({
    description:
      'A flags enumeration/bitmask indicating the versions of the game that a given user has purchased.',
  })

export type Schema87Schema = z.infer<typeof Schema87Schema>

export const DestinyDestinyGameVersionsSchema = Schema87Schema

export type DestinyDestinyGameVersionsSchema = z.infer<typeof DestinyDestinyGameVersionsSchema>

export const DestinyDestinyGatingScopeSchema = Schema50Schema

export type DestinyDestinyGatingScopeSchema = z.infer<typeof DestinyDestinyGatingScopeSchema>

export const DestinyDestinyGenderSchema = Schema42Schema

export type DestinyDestinyGenderSchema = z.infer<typeof DestinyDestinyGenderSchema>

export const DestinyDestinyGraphNodeStateSchema = Schema62Schema

export type DestinyDestinyGraphNodeStateSchema = z.infer<typeof DestinyDestinyGraphNodeStateSchema>

export const DestinyDestinyItemSortTypeSchema = Schema48Schema

export type DestinyDestinyItemSortTypeSchema = z.infer<typeof DestinyDestinyItemSortTypeSchema>

export const DestinyDestinyItemSubTypeSchema = Schema27Schema

export type DestinyDestinyItemSubTypeSchema = z.infer<typeof DestinyDestinyItemSubTypeSchema>

export const DestinyDestinyItemTypeSchema = Schema26Schema

export type DestinyDestinyItemTypeSchema = z.infer<typeof DestinyDestinyItemTypeSchema>

export const DestinyDestinyJoinClosedReasonsSchema = Schema93Schema

export type DestinyDestinyJoinClosedReasonsSchema = z.infer<
  typeof DestinyDestinyJoinClosedReasonsSchema
>

export const DestinyDestinyObjectiveGrantStyleSchema = Schema54Schema

export type DestinyDestinyObjectiveGrantStyleSchema = z.infer<
  typeof DestinyDestinyObjectiveGrantStyleSchema
>

export const DestinyDestinyObjectiveUiStyleSchema = Schema53Schema

export type DestinyDestinyObjectiveUiStyleSchema = z.infer<
  typeof DestinyDestinyObjectiveUiStyleSchema
>

export const DestinyDestinyPartyMemberStatesSchema = Schema91Schema

export type DestinyDestinyPartyMemberStatesSchema = z.infer<
  typeof DestinyDestinyPartyMemberStatesSchema
>

export const DestinyDestinyPresentationDisplayStyleSchema = Schema66Schema

export type DestinyDestinyPresentationDisplayStyleSchema = z.infer<
  typeof DestinyDestinyPresentationDisplayStyleSchema
>

export const DestinyDestinyPresentationNodeStateSchema = Schema88Schema

export type DestinyDestinyPresentationNodeStateSchema = z.infer<
  typeof DestinyDestinyPresentationNodeStateSchema
>

export const DestinyDestinyPresentationNodeTypeSchema = Schema64Schema

export type DestinyDestinyPresentationNodeTypeSchema = z.infer<
  typeof DestinyDestinyPresentationNodeTypeSchema
>

export const DestinyDestinyPresentationScreenStyleSchema = Schema67Schema

export type DestinyDestinyPresentationScreenStyleSchema = z.infer<
  typeof DestinyDestinyPresentationScreenStyleSchema
>

export const DestinyDestinyProgressionRewardItemAcquisitionBehaviorSchema = Schema75Schema

export type DestinyDestinyProgressionRewardItemAcquisitionBehaviorSchema = z.infer<
  typeof DestinyDestinyProgressionRewardItemAcquisitionBehaviorSchema
>

export const DestinyDestinyProgressionRewardItemStateSchema = Schema22Schema

export type DestinyDestinyProgressionRewardItemStateSchema = z.infer<
  typeof DestinyDestinyProgressionRewardItemStateSchema
>

export const DestinyDestinyProgressionScopeSchema = Schema23Schema

export type DestinyDestinyProgressionScopeSchema = z.infer<
  typeof DestinyDestinyProgressionScopeSchema
>

export const DestinyDestinyProgressionStepDisplayEffectSchema = Schema24Schema

export type DestinyDestinyProgressionStepDisplayEffectSchema = z.infer<
  typeof DestinyDestinyProgressionStepDisplayEffectSchema
>

export const DestinyDestinyRaceSchema = Schema94Schema

export type DestinyDestinyRaceSchema = z.infer<typeof DestinyDestinyRaceSchema>

export const DestinyDestinyRecordStateSchema = Schema89Schema

export type DestinyDestinyRecordStateSchema = z.infer<typeof DestinyDestinyRecordStateSchema>

export const DestinyDestinyRecordToastStyleSchema = Schema69Schema

export type DestinyDestinyRecordToastStyleSchema = z.infer<
  typeof DestinyDestinyRecordToastStyleSchema
>

export const DestinyDestinyRecordValueStyleSchema = Schema68Schema

export type DestinyDestinyRecordValueStyleSchema = z.infer<
  typeof DestinyDestinyRecordValueStyleSchema
>

export const DestinyDestinyScopeSchema = Schema65Schema

export type DestinyDestinyScopeSchema = z.infer<typeof DestinyDestinyScopeSchema>

export const DestinyDestinySocketCategoryStyleSchema = Schema33Schema

export type DestinyDestinySocketCategoryStyleSchema = z.infer<
  typeof DestinyDestinySocketCategoryStyleSchema
>

export const DestinyDestinySocketVisibilitySchema = Schema31Schema

export type DestinyDestinySocketVisibilitySchema = z.infer<
  typeof DestinyDestinySocketVisibilitySchema
>

export const DestinyDestinyStatSchema = z
  .object({
    statHash: z
      .uint32()
      .meta({
        description:
          'The hash identifier for the Stat. Use it to look up the DestinyStatDefinition for static data about the stat.',
      })
      .exactOptional(),
    value: z.int32().meta({ description: 'The current value of the Stat.' }).exactOptional(),
  })
  .meta({
    description:
      'Represents a stat on an item *or* Character (NOT a Historical Stat, but a physical attribute stat like Attack, Defense etc...)',
  })

export type DestinyDestinyStatSchema = z.infer<typeof DestinyDestinyStatSchema>

export const DestinyDestinyStatAggregationTypeSchema = Schema38Schema

export type DestinyDestinyStatAggregationTypeSchema = z.infer<
  typeof DestinyDestinyStatAggregationTypeSchema
>

export const DestinyDestinyStatCategorySchema = Schema39Schema

export type DestinyDestinyStatCategorySchema = z.infer<typeof DestinyDestinyStatCategorySchema>

export const DestinyDestinyTalentNodeStatBlockSchema = z
  .object({
    currentStepStats: z
      .array(DestinyDestinyStatSchema)
      .meta({
        description:
          'The stat benefits conferred when this talent node is activated for the current Step that is active on the node.',
      })
      .exactOptional(),
    nextStepStats: z
      .array(DestinyDestinyStatSchema)
      .meta({
        description:
          'This is a holdover from the old days of Destiny 1, when a node could be activated multiple times, conferring multiple steps worth of benefits: you would use this property to show what activating the "next" step on the node would provide vs. what the current step is providing. While Nodes are currently not being used this way, the underlying system for this functionality still exists. I hesitate to remove this property while the ability for designers to make such a talent grid still exists. Whether you want to show it is up to you.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "This property has some history. A talent grid can provide stats on both the item it's related to and the character equipping the item. This returns data about those stat bonuses.",
  })

export type DestinyDestinyTalentNodeStatBlockSchema = z.infer<
  typeof DestinyDestinyTalentNodeStatBlockSchema
>

export const Schema99Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
  z.literal('5'),
  z.literal('6'),
  z.literal('7'),
  z.literal('8'),
  z.literal('9'),
  z.literal('10'),
  z.literal('11'),
  z.literal('12'),
  z.literal('13'),
])

export type Schema99Schema = z.infer<typeof Schema99Schema>

export const DestinyDestinyTalentNodeSchema = z
  .object({
    activationGridLevel: z
      .int32()
      .meta({
        description:
          'The progression level required on the Talent Grid in order to be able to activate this talent node. Talent Grids have their own Progression - similar to Character Level, but in this case it is experience related to the item itself.',
      })
      .exactOptional(),
    hidden: z
      .boolean()
      .meta({
        description:
          "Whether or not the talent node is actually visible in the game's UI. Whether you want to show it in your own UI is up to you! I'm not gonna tell you who to sock it to.",
      })
      .exactOptional(),
    isActivated: z
      .boolean()
      .meta({
        description:
          "If true, the node is activated: it's current step then provides its benefits.",
      })
      .exactOptional(),
    materialsToUpgrade: z
      .array(DestinyDefinitionsDestinyMaterialRequirementSchema)
      .meta({
        description:
          'If the node has material requirements to be activated, this is the list of those requirements.',
      })
      .exactOptional(),
    nodeHash: z
      .uint32()
      .meta({
        description:
          "The hash of the Talent Node being referred to (in DestinyTalentGridDefinition.nodes). Deceptively CONTENT VERSION DEPENDENT. We have no guarantee of the hash's immutability between content versions.",
      })
      .exactOptional(),
    nodeIndex: z
      .int32()
      .meta({
        description:
          'The index of the Talent Node being referred to (an index into DestinyTalentGridDefinition.nodes[]). CONTENT VERSION DEPENDENT.',
      })
      .exactOptional(),
    nodeStatsBlock: DestinyDestinyTalentNodeStatBlockSchema.meta({
      description:
        "This property has some history. A talent grid can provide stats on both the item it's related to and the character equipping the item. This returns data about those stat bonuses.",
    }).exactOptional(),
    progressPercent: z
      .float32()
      .meta({
        description:
          "If you want to show a progress bar or circle for how close this talent node is to being activate-able, this is the percentage to show. It follows the node's underlying rules about when the progress bar should first show up, and when it should be filled.",
      })
      .exactOptional(),
    state: z
      .int32()
      .meta({
        description:
          "An DestinyTalentNodeState enum value indicating the node's state: whether it can be activated or swapped, and why not if neither can be performed.",
      })
      .exactOptional(),
    stepIndex: z
      .int32()
      .meta({
        description:
          "The currently relevant Step for the node. It is this step that has rendering data for the node and the benefits that are provided if the node is activated. (the actual rules for benefits provided are extremely complicated in theory, but with how Talent Grids are being used in Destiny 2 you don't have to worry about a lot of those old Destiny 1 rules.) This is an index into: DestinyTalentGridDefinition.nodes[nodeIndex].steps[stepIndex]",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "I see you've come to find out more about Talent Nodes. I'm so sorry. Talent Nodes are the conceptual, visual nodes that appear on Talent Grids. Talent Grids, in Destiny 1, were found on almost every instanced item: they had Nodes that could be activated to change the properties of the item. In Destiny 2, Talent Grids only exist for Builds/Subclasses, and while the basic concept is the same (Nodes can be activated once you've gained sufficient Experience on the Item, and provide effects), there are some new concepts from Destiny 1. Examine DestinyTalentGridDefinition and its subordinates for more information. This is the \"Live\" information for the current status of a Talent Node on a specific item. Talent Nodes have many Steps, but only one can be active at any one time: and it is the Step that determines both the visual and the game state-changing properties that the Node provides. Examine this and DestinyTalentNodeStepDefinition carefully. *IMPORTANT NOTE* Talent Nodes are, unfortunately, Content Version DEPENDENT. Though they refer to hashes for Nodes and Steps, those hashes are not guaranteed to be immutable across content versions. This is a source of great exasperation for me, but as a result anyone using Talent Grid data must ensure that the content version of their static content matches that of the server responses before showing or making decisions based on talent grid data.",
  })

export type DestinyDestinyTalentNodeSchema = z.infer<typeof DestinyDestinyTalentNodeSchema>

export const DestinyDestinyTalentNodeStateSchema = Schema99Schema

export type DestinyDestinyTalentNodeStateSchema = z.infer<
  typeof DestinyDestinyTalentNodeStateSchema
>

export const DestinyDestinyUnlockStatusSchema = z
  .object({
    isSet: z.boolean().meta({ description: 'Whether the unlock flag is set.' }).exactOptional(),
    unlockHash: z
      .uint32()
      .meta({
        description:
          "The hash identifier for the Unlock Flag. Use to lookup DestinyUnlockDefinition for static data. Not all unlocks have human readable data - in fact, most don't. But when they do, it can be very useful to show. Even if they don't have human readable data, you might be able to infer the meaning of an unlock flag with a bit of experimentation...",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates the status of an "Unlock Flag" on a Character or Profile.\r\nThese are individual bits of state that can be either set or not set, and sometimes provide interesting human-readable information in their related DestinyUnlockDefinition.',
  })

export type DestinyDestinyUnlockStatusSchema = z.infer<typeof DestinyDestinyUnlockStatusSchema>

export const DestinyDestinyUnlockValueUIStyleSchema = Schema52Schema

export type DestinyDestinyUnlockValueUIStyleSchema = z.infer<
  typeof DestinyDestinyUnlockValueUIStyleSchema
>

export const DestinyDestinyVendorFilterSchema = z
  .union([z.literal('0'), z.literal('1')])
  .meta({ description: 'Indicates the type of filter to apply to Vendor results.' })

export type DestinyDestinyVendorFilterSchema = z.infer<typeof DestinyDestinyVendorFilterSchema>

export const DestinyDestinyVendorInteractionRewardSelectionSchema = Schema46Schema

export type DestinyDestinyVendorInteractionRewardSelectionSchema = z.infer<
  typeof DestinyDestinyVendorInteractionRewardSelectionSchema
>

export const DestinyDestinyVendorItemRefundPolicySchema = Schema49Schema

export type DestinyDestinyVendorItemRefundPolicySchema = z.infer<
  typeof DestinyDestinyVendorItemRefundPolicySchema
>

export const Schema101Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('4'),
    z.literal('8'),
    z.literal('16'),
    z.literal('32'),
    z.literal('64'),
    z.literal('128'),
    z.literal('256'),
    z.literal('512'),
    z.literal('1024'),
    z.literal('2048'),
    z.literal('4096'),
    z.literal('8192'),
    z.literal('16384'),
    z.literal('32768'),
    z.literal('65536'),
    z.literal('131072'),
    z.literal('262144'),
    z.literal('524288'),
    z.literal('1048576'),
  ])
  .meta({
    description:
      'The possible states of Destiny Profile Records. IMPORTANT: Any given item can theoretically have many of these states simultaneously: as a result, this was altered to be a flags enumeration/bitmask for v3.2.0.',
  })

export type Schema101Schema = z.infer<typeof Schema101Schema>

export const DestinyDestinyVendorItemStateSchema = Schema101Schema

export type DestinyDestinyVendorItemStateSchema = z.infer<
  typeof DestinyDestinyVendorItemStateSchema
>

export const DestinyDestinyVendorProgressionTypeSchema = Schema43Schema

export type DestinyDestinyVendorProgressionTypeSchema = z.infer<
  typeof DestinyDestinyVendorProgressionTypeSchema
>

export const DestinyDestinyVendorReplyTypeSchema = Schema47Schema

export type DestinyDestinyVendorReplyTypeSchema = z.infer<
  typeof DestinyDestinyVendorReplyTypeSchema
>

export const DestinyEntitiesCharactersDestinyCharacterActivitiesComponentSchema = z
  .object({
    availableActivities: z
      .array(DestinyDestinyActivitySchema)
      .meta({ description: 'The list of activities that the user can play.' })
      .exactOptional(),
    currentActivityHash: z
      .uint32()
      .meta({
        description:
          'If the user is in an activity, this will be the hash of the Activity being played. Note that you must combine this info with currentActivityModeHash to get a real picture of what the user is doing right now. For instance, PVP "Activities" are just maps: it\'s the ActivityMode that determines what type of PVP game they\'re playing.',
      })
      .exactOptional(),
    currentActivityModeHash: z
      .uint32()
      .meta({
        description:
          "If the user is in an activity, this will be the hash of the activity mode being played. Combine with currentActivityHash to give a person a full picture of what they're doing right now.",
      })
      .exactOptional(),
    currentActivityModeHashes: z
      .array(z.uint32())
      .meta({
        description:
          "If the user is in an activity, this will be the hashes of the DestinyActivityModeDefinition being played. Combine with currentActivityHash to give a person a full picture of what they're doing right now.",
      })
      .exactOptional(),
    currentActivityModeType: z
      .union([
        z.literal('0'),
        z.literal('2'),
        z.literal('3'),
        z.literal('4'),
        z.literal('5'),
        z.literal('6'),
        z.literal('7'),
        z.literal('9'),
        z.literal('10'),
        z.literal('11'),
        z.literal('12'),
        z.literal('13'),
        z.literal('15'),
        z.literal('16'),
        z.literal('17'),
        z.literal('18'),
        z.literal('19'),
        z.literal('20'),
        z.literal('21'),
        z.literal('22'),
        z.literal('24'),
        z.literal('25'),
        z.literal('26'),
        z.literal('27'),
        z.literal('28'),
        z.literal('29'),
        z.literal('30'),
        z.literal('31'),
        z.literal('32'),
        z.literal('37'),
        z.literal('38'),
        z.literal('39'),
        z.literal('40'),
        z.literal('41'),
        z.literal('42'),
        z.literal('43'),
        z.literal('44'),
        z.literal('45'),
        z.literal('46'),
        z.literal('47'),
        z.literal('48'),
        z.literal('49'),
        z.literal('50'),
        z.literal('51'),
        z.literal('52'),
        z.literal('53'),
        z.literal('54'),
        z.literal('55'),
        z.literal('56'),
        z.literal('57'),
        z.literal('58'),
        z.literal('59'),
        z.literal('60'),
        z.literal('61'),
        z.literal('62'),
        z.literal('63'),
        z.literal('64'),
        z.literal('65'),
        z.literal('66'),
        z.literal('67'),
        z.literal('68'),
        z.literal('69'),
        z.literal('70'),
        z.literal('71'),
        z.literal('72'),
        z.literal('73'),
        z.literal('74'),
        z.literal('75'),
        z.literal('76'),
        z.literal('77'),
        z.literal('78'),
        z.literal('79'),
        z.literal('80'),
        z.literal('81'),
        z.literal('82'),
        z.literal('83'),
        z.literal('84'),
        z.literal('85'),
        z.literal('86'),
        z.literal('87'),
        z.literal('88'),
        z.literal('89'),
        z.literal('90'),
        z.literal('91'),
      ])
      .meta({
        description: "And the current activity's most specific mode type, if it can be found.",
      })
      .exactOptional(),
    currentActivityModeTypes: z
      .array(
        z
          .int32()
          .meta({
            description:
              "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
          }),
      )
      .meta({
        description:
          'All Activity Modes that apply to the current activity being played, in enum form.',
      })
      .exactOptional(),
    currentPlaylistActivityHash: z
      .uint32()
      .meta({
        description:
          'If the user is in a playlist, this is the hash identifier for the playlist that they chose.',
      })
      .exactOptional(),
    dateActivityStarted: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The last date that the user started playing an activity.' })
      .exactOptional(),
    lastCompletedStoryHash: z
      .uint32()
      .meta({
        description:
          'This will have the activity hash of the last completed story/campaign mission, in case you care about that.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "This component holds activity data for a character. It will tell you about the character's current activity status, as well as activities that are available to the user.",
  })

export type DestinyEntitiesCharactersDestinyCharacterActivitiesComponentSchema = z.infer<
  typeof DestinyEntitiesCharactersDestinyCharacterActivitiesComponentSchema
>

export const DestinyEntitiesCharactersDestinyCharacterComponentSchema = z
  .object({
    baseCharacterLevel: z
      .int32()
      .meta({
        description: 'The "base" level of your character, not accounting for any light level.',
      })
      .exactOptional(),
    characterId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unique identifier for the character.' })
      .exactOptional(),
    classHash: z
      .uint32()
      .meta({ description: "Use this hash to look up the character's DestinyClassDefinition." })
      .exactOptional(),
    classType: z
      .int32()
      .meta({
        description:
          "Mostly for historical purposes at this point, this is an enumeration for the character's class.\r\nIt'll be preferable in the general case to look up the related definition: but for some people this was too convenient to remove.",
      })
      .exactOptional(),
    dateLastPlayed: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The last date that the user played Destiny.' })
      .exactOptional(),
    emblemBackgroundPath: z
      .string()
      .meta({
        description:
          "A shortcut path to the user's currently equipped emblem background image. If you're just showing summary info for a user, this is more convenient than examining their equipped emblem and looking up the definition.",
      })
      .exactOptional(),
    emblemColor: DestinyMiscDestinyColorSchema.meta({
      description:
        "A shortcut for getting the background color of the user's currently equipped emblem without having to do a DestinyInventoryItemDefinition lookup.",
    }).exactOptional(),
    emblemHash: z
      .uint32()
      .meta({
        description:
          'The hash of the currently equipped emblem for the user. Can be used to look up the DestinyInventoryItemDefinition.',
      })
      .exactOptional(),
    emblemPath: z
      .string()
      .meta({
        description:
          "A shortcut path to the user's currently equipped emblem image. If you're just showing summary info for a user, this is more convenient than examining their equipped emblem and looking up the definition.",
      })
      .exactOptional(),
    genderHash: z
      .uint32()
      .meta({ description: "Use this hash to look up the character's DestinyGenderDefinition." })
      .exactOptional(),
    genderType: z
      .int32()
      .meta({
        description:
          "Mostly for historical purposes at this point, this is an enumeration for the character's Gender.\r\nIt'll be preferable in the general case to look up the related definition: but for some people this was too convenient to remove. And yeah, it's an enumeration and not a boolean. Fight me.",
      })
      .exactOptional(),
    levelProgression: DestinyDestinyProgressionSchema.meta({
      description:
        "The progression that indicates your character's level. Not their light level, but their character level: you know, the thing you max out a couple hours in and then ignore for the sake of light level.",
    }).exactOptional(),
    light: z
      .int32()
      .meta({
        description:
          "The user's calculated \"Light Level\". Light level is an indicator of your power that mostly matters in the end game, once you've reached the maximum character level: it's a level that's dependent on the average Attack/Defense power of your items.",
      })
      .exactOptional(),
    membershipId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Every Destiny Profile has a membershipId. This is provided on the character as well for convenience.',
      })
      .exactOptional(),
    membershipType: z
      .int32()
      .meta({
        description:
          'membershipType tells you the platform on which the character plays. Examine the BungieMembershipType enumeration for possible values.',
      })
      .exactOptional(),
    minutesPlayedThisSession: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: "If the user is currently playing, this is how long they've been playing.",
      })
      .exactOptional(),
    minutesPlayedTotal: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "If this value is 525,600, then they played Destiny for a year. Or they're a very dedicated Rent fan. Note that this includes idle time, not just time spent actually in activities shooting things.",
      })
      .exactOptional(),
    percentToNextLevel: z
      .float32()
      .meta({
        description:
          'A number between 0 and 100, indicating the whole and fractional % remaining to get to the next character level.',
      })
      .exactOptional(),
    raceHash: z
      .uint32()
      .meta({ description: "Use this hash to look up the character's DestinyRaceDefinition." })
      .exactOptional(),
    raceType: z
      .int32()
      .meta({
        description:
          "Mostly for historical purposes at this point, this is an enumeration for the character's race.\r\nIt'll be preferable in the general case to look up the related definition: but for some people this was too convenient to remove.",
      })
      .exactOptional(),
    stats: z
      .record(z.string(), z.int32())
      .meta({
        description:
          "Your character's stats, such as Agility, Resilience, etc... *not* historical stats.\r\nYou'll have to call a different endpoint for those.",
      })
      .exactOptional(),
    titleRecordHash: z
      .uint32()
      .meta({
        description:
          'If this Character has a title assigned to it, this is the identifier of the DestinyRecordDefinition that has that title information.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "This component contains base properties of the character. You'll probably want to always request this component, but hey you do you.",
  })

export type DestinyEntitiesCharactersDestinyCharacterComponentSchema = z.infer<
  typeof DestinyEntitiesCharactersDestinyCharacterComponentSchema
>

export const DestinyProgressionDestinyFactionProgressionSchema = z
  .object({
    currentProgress: z
      .int32()
      .meta({
        description:
          'This is the total amount of progress obtained overall for this progression (for instance, the total amount of Character Level experience earned)',
      })
      .exactOptional(),
    currentResetCount: z
      .int32()
      .meta({
        description:
          "The number of resets of this progression you've executed this season, if applicable to this progression.",
      })
      .exactOptional(),
    dailyLimit: z
      .int32()
      .meta({ description: 'If this progression has a daily limit, this is that limit.' })
      .exactOptional(),
    dailyProgress: z
      .int32()
      .meta({ description: 'The amount of progress earned today for this progression.' })
      .exactOptional(),
    factionHash: z
      .uint32()
      .meta({
        description:
          'The hash identifier of the Faction related to this progression. Use it to look up the DestinyFactionDefinition for more rendering info.',
      })
      .exactOptional(),
    factionVendorIndex: z
      .int32()
      .meta({
        description:
          'The index of the Faction vendor that is currently available. Will be set to -1 if no vendors are available.',
      })
      .exactOptional(),
    level: z
      .int32()
      .meta({
        description: 'This is the level of the progression (for instance, the Character Level).',
      })
      .exactOptional(),
    levelCap: z
      .int32()
      .meta({
        description:
          'This is the maximum possible level you can achieve for this progression (for example, the maximum character level obtainable)',
      })
      .exactOptional(),
    nextLevelAt: z
      .int32()
      .meta({
        description:
          'The total amount of progression (i.e. "Experience") needed in order to reach the next level.',
      })
      .exactOptional(),
    progressToNextLevel: z
      .int32()
      .meta({
        description:
          'The amount of progression (i.e. "Experience") needed to reach the next level of this Progression. Jeez, progression is such an overloaded word.',
      })
      .exactOptional(),
    progressionHash: z
      .uint32()
      .meta({
        description:
          'The hash identifier of the Progression in question. Use it to look up the DestinyProgressionDefinition in static data.',
      })
      .exactOptional(),
    rewardItemStates: z
      .array(
        z
          .int32()
          .meta({
            description: 'Represents the different states a progression reward item can be in.',
          }),
      )
      .meta({
        description:
          'Information about historical rewards for this progression, if there is any data for it.',
      })
      .exactOptional(),
    seasonResets: z
      .array(DestinyDestinyProgressionResetEntrySchema)
      .meta({
        description:
          'Information about historical resets of this progression, if there is any data for it.',
      })
      .exactOptional(),
    stepIndex: z
      .int32()
      .meta({
        description:
          'Progressions define their levels in "steps". Since the last step may be repeatable, the user may be at a higher level than the actual Step achieved in the progression. Not necessarily useful, but potentially interesting for those cruising the API. Relate this to the "steps" property of the DestinyProgression to see which step the user is on, if you care about that. (Note that this is Content Version dependent since it refers to indexes.)',
      })
      .exactOptional(),
    weeklyLimit: z
      .int32()
      .meta({ description: 'If this progression has a weekly limit, this is that limit.' })
      .exactOptional(),
    weeklyProgress: z
      .int32()
      .meta({
        description: 'The amount of progress earned toward this progression in the current week.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Mostly for historical purposes, we segregate Faction progressions from other progressions. This is just a DestinyProgression with a shortcut for finding the DestinyFactionDefinition of the faction related to the progression.',
  })

export type DestinyProgressionDestinyFactionProgressionSchema = z.infer<
  typeof DestinyProgressionDestinyFactionProgressionSchema
>

export const DestinyMilestonesDestinyMilestoneActivityPhaseSchema = z
  .object({
    complete: z
      .boolean()
      .meta({ description: 'Indicates if the phase has been completed.' })
      .exactOptional(),
    phaseHash: z
      .uint32()
      .meta({
        description:
          'In DestinyActivityDefinition, if the activity has phases, there will be a set of phases defined in the "insertionPoints" property. This is the hash that maps to that phase.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents whatever information we can return about an explicit phase in an activity. In the future, I hope we'll have more than just \"guh, you done gone and did something,\" but for the forseeable future that's all we've got. I'm making it more than just a list of booleans out of that overly-optimistic hope.",
  })

export type DestinyMilestonesDestinyMilestoneActivityPhaseSchema = z.infer<
  typeof DestinyMilestonesDestinyMilestoneActivityPhaseSchema
>

export const DestinyMilestonesDestinyMilestoneChallengeActivitySchema = z.object({
  activityHash: z.uint32().exactOptional(),
  booleanActivityOptions: z
    .record(z.string(), z.boolean())
    .meta({
      description:
        "The set of activity options for this activity, keyed by an identifier that's unique for this activity (not guaranteed to be unique between or across all activities, though should be unique for every *variant* of a given *conceptual* activity: for instance, the original D2 Raid has many variant DestinyActivityDefinitions. While other activities could potentially have the same option hashes, for any given D2 base Raid variant the hash will be unique).\r\nAs a concrete example of this data, the hashes you get for Raids will correspond to the currently active \"Challenge Mode\".\r\nWe don't have any human readable information for these, but saavy 3rd party app users could manually associate the key (a hash identifier for the \"option\" that is enabled/disabled) and the value (whether it's enabled or disabled presently)\r\nOn our side, we don't necessarily even know what these are used for (the game designers know, but we don't), and we have no human readable data for them. In order to use them, you will have to do some experimentation.",
    })
    .exactOptional(),
  challenges: z.array(DestinyChallengesDestinyChallengeStatusSchema).exactOptional(),
  loadoutRequirementIndex: z
    .int32()
    .meta({
      description:
        'If returned, this is the index into the DestinyActivityDefinition\'s "loadouts" property, indicating the currently active loadout requirements.',
    })
    .exactOptional(),
  modifierHashes: z
    .array(z.uint32())
    .meta({
      description:
        "If the activity has modifiers, this will be the list of modifiers that all variants have in common. Perform lookups against DestinyActivityModifierDefinition which defines the modifier being applied to get at the modifier data.\r\nNote that, in the DestiyActivityDefinition, you will see many more modifiers than this being referred to: those are all *possible* modifiers for the activity, not the active ones. Use only the active ones to match what's really live.",
    })
    .exactOptional(),
  phases: z
    .array(DestinyMilestonesDestinyMilestoneActivityPhaseSchema)
    .meta({
      description:
        'If the Activity has discrete "phases" that we can track, that info will be here. Otherwise, this value will be NULL. Note that this is a list and not a dictionary: the order implies the ascending order of phases or progression in this activity.',
    })
    .exactOptional(),
})

export type DestinyMilestonesDestinyMilestoneChallengeActivitySchema = z.infer<
  typeof DestinyMilestonesDestinyMilestoneChallengeActivitySchema
>

export const DestinyMilestonesDestinyMilestoneActivityCompletionStatusSchema = z
  .object({
    completed: z
      .boolean()
      .meta({
        description:
          'If the activity has been "completed", that information will be returned here.',
      })
      .exactOptional(),
    phases: z
      .array(DestinyMilestonesDestinyMilestoneActivityPhaseSchema)
      .meta({
        description:
          'If the Activity has discrete "phases" that we can track, that info will be here. Otherwise, this value will be NULL. Note that this is a list and not a dictionary: the order implies the ascending order of phases or progression in this activity.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents this player's personal completion status for the Activity under a Milestone, if the activity has trackable completion and progress information. (most activities won't, or the concept won't apply. For instance, it makes sense to talk about a tier of a raid as being Completed or having progress, but it doesn't make sense to talk about a Crucible Playlist in those terms.",
  })

export type DestinyMilestonesDestinyMilestoneActivityCompletionStatusSchema = z.infer<
  typeof DestinyMilestonesDestinyMilestoneActivityCompletionStatusSchema
>

export const DestinyMilestonesDestinyMilestoneActivityVariantSchema = z
  .object({
    activityHash: z
      .uint32()
      .meta({
        description:
          'The hash for the specific variant of the activity related to this milestone. You can pull more detailed static info from the DestinyActivityDefinition, such as difficulty level.',
      })
      .exactOptional(),
    activityModeHash: z
      .uint32()
      .meta({
        description:
          "The hash identifier of the most specific Activity Mode under which this activity is played. This is useful for situations where the activity in question is - for instance - a PVP map, but it's not clear what mode the PVP map is being played under. If it's a playlist, this will be less specific: but hopefully useful in some way.",
      })
      .exactOptional(),
    activityModeType: z
      .union([
        z.literal('0'),
        z.literal('2'),
        z.literal('3'),
        z.literal('4'),
        z.literal('5'),
        z.literal('6'),
        z.literal('7'),
        z.literal('9'),
        z.literal('10'),
        z.literal('11'),
        z.literal('12'),
        z.literal('13'),
        z.literal('15'),
        z.literal('16'),
        z.literal('17'),
        z.literal('18'),
        z.literal('19'),
        z.literal('20'),
        z.literal('21'),
        z.literal('22'),
        z.literal('24'),
        z.literal('25'),
        z.literal('26'),
        z.literal('27'),
        z.literal('28'),
        z.literal('29'),
        z.literal('30'),
        z.literal('31'),
        z.literal('32'),
        z.literal('37'),
        z.literal('38'),
        z.literal('39'),
        z.literal('40'),
        z.literal('41'),
        z.literal('42'),
        z.literal('43'),
        z.literal('44'),
        z.literal('45'),
        z.literal('46'),
        z.literal('47'),
        z.literal('48'),
        z.literal('49'),
        z.literal('50'),
        z.literal('51'),
        z.literal('52'),
        z.literal('53'),
        z.literal('54'),
        z.literal('55'),
        z.literal('56'),
        z.literal('57'),
        z.literal('58'),
        z.literal('59'),
        z.literal('60'),
        z.literal('61'),
        z.literal('62'),
        z.literal('63'),
        z.literal('64'),
        z.literal('65'),
        z.literal('66'),
        z.literal('67'),
        z.literal('68'),
        z.literal('69'),
        z.literal('70'),
        z.literal('71'),
        z.literal('72'),
        z.literal('73'),
        z.literal('74'),
        z.literal('75'),
        z.literal('76'),
        z.literal('77'),
        z.literal('78'),
        z.literal('79'),
        z.literal('80'),
        z.literal('81'),
        z.literal('82'),
        z.literal('83'),
        z.literal('84'),
        z.literal('85'),
        z.literal('86'),
        z.literal('87'),
        z.literal('88'),
        z.literal('89'),
        z.literal('90'),
        z.literal('91'),
      ])
      .meta({
        description:
          'The enumeration equivalent of the most specific Activity Mode under which this activity is played.',
      })
      .exactOptional(),
    completionStatus: DestinyMilestonesDestinyMilestoneActivityCompletionStatusSchema.meta({
      description:
        'An OPTIONAL component: if it makes sense to talk about this activity variant in terms of whether or not it has been completed or what progress you have made in it, this will be returned. Otherwise, this will be NULL.',
    }).exactOptional(),
  })
  .meta({
    description: 'Represents custom data that we know about an individual variant of an activity.',
  })

export type DestinyMilestonesDestinyMilestoneActivityVariantSchema = z.infer<
  typeof DestinyMilestonesDestinyMilestoneActivityVariantSchema
>

export const DestinyMilestonesDestinyMilestoneActivitySchema = z
  .object({
    activityHash: z
      .uint32()
      .meta({
        description:
          "The hash of an arbitrarily chosen variant of this activity. We'll go ahead and call that the \"canonical\" activity, because if you're using this value you should only use it for properties that are common across the variants: things like the name of the activity, it's location, etc... Use this hash to look up the DestinyActivityDefinition of this activity for rendering data.",
      })
      .exactOptional(),
    activityModeHash: z
      .uint32()
      .meta({
        description:
          "The hash identifier of the most specific Activity Mode under which this activity is played. This is useful for situations where the activity in question is - for instance - a PVP map, but it's not clear what mode the PVP map is being played under. If it's a playlist, this will be less specific: but hopefully useful in some way.",
      })
      .exactOptional(),
    activityModeType: z
      .union([
        z.literal('0'),
        z.literal('2'),
        z.literal('3'),
        z.literal('4'),
        z.literal('5'),
        z.literal('6'),
        z.literal('7'),
        z.literal('9'),
        z.literal('10'),
        z.literal('11'),
        z.literal('12'),
        z.literal('13'),
        z.literal('15'),
        z.literal('16'),
        z.literal('17'),
        z.literal('18'),
        z.literal('19'),
        z.literal('20'),
        z.literal('21'),
        z.literal('22'),
        z.literal('24'),
        z.literal('25'),
        z.literal('26'),
        z.literal('27'),
        z.literal('28'),
        z.literal('29'),
        z.literal('30'),
        z.literal('31'),
        z.literal('32'),
        z.literal('37'),
        z.literal('38'),
        z.literal('39'),
        z.literal('40'),
        z.literal('41'),
        z.literal('42'),
        z.literal('43'),
        z.literal('44'),
        z.literal('45'),
        z.literal('46'),
        z.literal('47'),
        z.literal('48'),
        z.literal('49'),
        z.literal('50'),
        z.literal('51'),
        z.literal('52'),
        z.literal('53'),
        z.literal('54'),
        z.literal('55'),
        z.literal('56'),
        z.literal('57'),
        z.literal('58'),
        z.literal('59'),
        z.literal('60'),
        z.literal('61'),
        z.literal('62'),
        z.literal('63'),
        z.literal('64'),
        z.literal('65'),
        z.literal('66'),
        z.literal('67'),
        z.literal('68'),
        z.literal('69'),
        z.literal('70'),
        z.literal('71'),
        z.literal('72'),
        z.literal('73'),
        z.literal('74'),
        z.literal('75'),
        z.literal('76'),
        z.literal('77'),
        z.literal('78'),
        z.literal('79'),
        z.literal('80'),
        z.literal('81'),
        z.literal('82'),
        z.literal('83'),
        z.literal('84'),
        z.literal('85'),
        z.literal('86'),
        z.literal('87'),
        z.literal('88'),
        z.literal('89'),
        z.literal('90'),
        z.literal('91'),
      ])
      .meta({
        description:
          'The enumeration equivalent of the most specific Activity Mode under which this activity is played.',
      })
      .exactOptional(),
    modifierHashes: z
      .array(z.uint32())
      .meta({
        description:
          "If the activity has modifiers, this will be the list of modifiers that all variants have in common. Perform lookups against DestinyActivityModifierDefinition which defines the modifier being applied to get at the modifier data. Note that, in the DestiyActivityDefinition, you will see many more modifiers than this being referred to: those are all *possible* modifiers for the activity, not the active ones. Use only the active ones to match what's really live.",
      })
      .exactOptional(),
    variants: z
      .array(DestinyMilestonesDestinyMilestoneActivityVariantSchema)
      .meta({
        description:
          "If you want more than just name/location/etc... you're going to have to dig into and show the variants of the conceptual activity. These will differ in seemingly arbitrary ways, like difficulty level and modifiers applied. Show it in whatever way tickles your fancy.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Sometimes, we know the specific activity that the Milestone wants you to play. This entity provides additional information about that Activity and all of its variants. (sometimes there's only one variant, but I think you get the point)",
  })

export type DestinyMilestonesDestinyMilestoneActivitySchema = z.infer<
  typeof DestinyMilestonesDestinyMilestoneActivitySchema
>

export const DestinyQuestsDestinyQuestStatusSchema = z
  .object({
    completed: z
      .boolean()
      .meta({
        description:
          'Whether or not the whole quest has been completed, regardless of whether or not you have redeemed the rewards for the quest.',
      })
      .exactOptional(),
    itemInstanceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "The current Quest Step will be an instanced item in the player's inventory. If you care about that, this is the instance ID of that item.",
      })
      .exactOptional(),
    questHash: z
      .uint32()
      .meta({
        description:
          "The hash identifier for the Quest Item. (Note: Quests are defined as Items, and thus you would use this to look up the quest's DestinyInventoryItemDefinition). For information on all steps in the quest, you can then examine its DestinyInventoryItemDefinition.setData property for Quest Steps (which are *also* items). You can use the Item Definition to display human readable data about the overall quest.",
      })
      .exactOptional(),
    redeemed: z
      .boolean()
      .meta({ description: 'Whether or not you have redeemed rewards for this quest.' })
      .exactOptional(),
    started: z
      .boolean()
      .meta({ description: 'Whether or not you have started this quest.' })
      .exactOptional(),
    stepHash: z
      .uint32()
      .meta({
        description:
          'The hash identifier of the current Quest Step, which is also a DestinyInventoryItemDefinition. You can use this to get human readable data about the current step and what to do in that step.',
      })
      .exactOptional(),
    stepObjectives: z
      .array(DestinyQuestsDestinyObjectiveProgressSchema)
      .meta({
        description:
          'A step can have multiple objectives. This will give you the progress for each objective in the current step, in the order in which they are rendered in-game.',
      })
      .exactOptional(),
    tracked: z
      .boolean()
      .meta({ description: 'Whether or not the quest is tracked' })
      .exactOptional(),
    vendorHash: z
      .uint32()
      .meta({
        description:
          'If the quest has a related Vendor that you should talk to in order to initiate the quest/earn rewards/continue the quest, this will be the hash identifier of that Vendor. Look it up its DestinyVendorDefinition.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Data regarding the progress of a Quest for a specific character. Quests are composed of multiple steps, each with potentially multiple objectives: this QuestStatus will return Objective data for the *currently active* step in this quest.',
  })

export type DestinyQuestsDestinyQuestStatusSchema = z.infer<
  typeof DestinyQuestsDestinyQuestStatusSchema
>

export const DestinyMilestonesDestinyMilestoneQuestSchema = z
  .object({
    activity: DestinyMilestonesDestinyMilestoneActivitySchema.meta({
      description:
        "*IF* the Milestone has an active Activity that can give you greater details about what you need to do, it will be returned here. Remember to associate this with the DestinyMilestoneDefinition's activities to get details about the activity, including what specific quest it is related to if you have multiple quests to choose from.",
    }).exactOptional(),
    challenges: z
      .array(DestinyChallengesDestinyChallengeStatusSchema)
      .meta({
        description:
          "The activities referred to by this quest can have many associated challenges. They are all contained here, with activityHashes so that you can associate them with the specific activity variants in which they can be found. In retrospect, I probably should have put these under the specific Activity Variants, but it's too late to change it now. Theoretically, a quest without Activities can still have Challenges, which is why this is on a higher level than activity/variants, but it probably should have been in both places. That may come as a later revision.",
      })
      .exactOptional(),
    questItemHash: z
      .uint32()
      .meta({
        description:
          "Quests are defined as Items in content. As such, this is the hash identifier of the DestinyInventoryItemDefinition that represents this quest. It will have pointers to all of the steps in the quest, and display information for the quest (title, description, icon etc) Individual steps will be referred to in the Quest item's DestinyInventoryItemDefinition.setData property, and themselves are Items with their own renderable data.",
      })
      .exactOptional(),
    status: DestinyQuestsDestinyQuestStatusSchema.meta({
      description: 'The current status of the quest for the character making the request.',
    }).exactOptional(),
  })
  .meta({
    description:
      "If a Milestone has one or more Quests, this will contain the live information for the character's status with one of those quests.",
  })

export type DestinyMilestonesDestinyMilestoneQuestSchema = z.infer<
  typeof DestinyMilestonesDestinyMilestoneQuestSchema
>

export const DestinyMilestonesDestinyMilestoneRewardEntrySchema = z
  .object({
    earned: z
      .boolean()
      .meta({ description: 'If TRUE, the player has earned this reward.' })
      .exactOptional(),
    redeemed: z
      .boolean()
      .meta({
        description:
          'If TRUE, the player has redeemed/picked up/obtained this reward. Feel free to alias this to "gotTheShinyBauble" in your own codebase.',
      })
      .exactOptional(),
    rewardEntryHash: z
      .uint32()
      .meta({
        description:
          "The identifier for the reward entry in question. It is important to look up the related DestinyMilestoneRewardEntryDefinition to get the static details about the reward, which you can do by looking up the milestone's DestinyMilestoneDefinition and examining the DestinyMilestoneDefinition.rewards[rewardCategoryHash].rewardEntries[rewardEntryHash] data.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The character-specific data for a milestone's reward entry. See DestinyMilestoneDefinition for more information about Reward Entries.",
  })

export type DestinyMilestonesDestinyMilestoneRewardEntrySchema = z.infer<
  typeof DestinyMilestonesDestinyMilestoneRewardEntrySchema
>

export const DestinyMilestonesDestinyMilestoneRewardCategorySchema = z
  .object({
    entries: z
      .array(DestinyMilestonesDestinyMilestoneRewardEntrySchema)
      .meta({ description: 'The individual reward entries for this category, and their status.' })
      .exactOptional(),
    rewardCategoryHash: z
      .uint32()
      .meta({
        description:
          'Look up the relevant DestinyMilestoneDefinition, and then use rewardCategoryHash to look up the category info in DestinyMilestoneDefinition.rewards.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a category of "summary" rewards that can be earned for the Milestone regardless of specific quest rewards that can be earned.',
  })

export type DestinyMilestonesDestinyMilestoneRewardCategorySchema = z.infer<
  typeof DestinyMilestonesDestinyMilestoneRewardCategorySchema
>

export const DestinyMilestonesDestinyMilestoneVendorSchema = z
  .object({
    previewItemHash: z
      .uint32()
      .meta({
        description:
          "If this vendor is featuring a specific item for this event, this will be the hash identifier of that item. I'm taking bets now on how long we go before this needs to be a list or some other, more complex representation instead and I deprecate this too. I'm going to go with 5 months. Calling it now, 2017-09-14 at 9:46pm PST.",
      })
      .exactOptional(),
    vendorHash: z
      .uint32()
      .meta({
        description:
          'The hash identifier of the Vendor related to this Milestone. You can show useful things from this, such as thier Faction icon or whatever you might care about.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'If a Milestone has one or more Vendors that are relevant to it, this will contain information about that vendor that you can choose to show.',
  })

export type DestinyMilestonesDestinyMilestoneVendorSchema = z.infer<
  typeof DestinyMilestonesDestinyMilestoneVendorSchema
>

export const DestinyMilestonesDestinyMilestoneSchema = z
  .object({
    activities: z
      .array(DestinyMilestonesDestinyMilestoneChallengeActivitySchema)
      .meta({
        description:
          'The currently active Activities in this milestone, when the Milestone is driven by Challenges.\r\nNot all Milestones have Challenges, but when they do this will indicate the Activities and Challenges under those Activities related to this Milestone.',
      })
      .exactOptional(),
    availableQuests: z
      .array(DestinyMilestonesDestinyMilestoneQuestSchema)
      .meta({
        description:
          'Indicates what quests are available for this Milestone. Usually this will be only a single Quest, but some quests have multiple available that you can choose from at any given time. All possible quests for a milestone can be found in the DestinyMilestoneDefinition, but they must be combined with this Live data to determine which one(s) are actually active right now. It is possible for Milestones to not have any quests.',
      })
      .exactOptional(),
    endDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'If known, this is the date when the event will next end or repeat. It will only be populated for events with fixed and repeating start and end dates.',
      })
      .exactOptional(),
    milestoneHash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for the Milestone. Use it to look up the DestinyMilestoneDefinition, so you can combine the other data in this contract with static definition data.',
      })
      .exactOptional(),
    order: z
      .int32()
      .meta({
        description:
          'Used for ordering milestones in a display to match how we order them in BNet. May pull from static data, or possibly in the future from dynamic information.',
      })
      .exactOptional(),
    rewards: z
      .array(DestinyMilestonesDestinyMilestoneRewardCategorySchema)
      .meta({
        description:
          'If the entity to which this component is attached has known active Rewards for the player, this will detail information about those rewards, keyed by the RewardEntry Hash. (See DestinyMilestoneDefinition for more information about Reward Entries) Note that these rewards are not for the Quests related to the Milestone. Think of these as "overview/checklist" rewards that may be provided for Milestones that may provide rewards for performing a variety of tasks that aren\'t under a specific Quest.',
      })
      .exactOptional(),
    startDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'If known, this is the date when the event last began or refreshed. It will only be populated for events with fixed and repeating start and end dates.',
      })
      .exactOptional(),
    values: z
      .record(z.string(), z.float32())
      .meta({
        description:
          "Milestones may have arbitrary key/value pairs associated with them, for data that users will want to know about but that doesn't fit neatly into any of the common components such as Quests. A good example of this would be - if this existed in Destiny 1 - the number of wins you currently have on your Trials of Osiris ticket. Looking in the DestinyMilestoneDefinition, you can use the string identifier of this dictionary to look up more info about the value, including localized string content for displaying the value. The value in the dictionary is the floating point number. The definition will tell you how to format this number.",
      })
      .exactOptional(),
    vendorHashes: z
      .array(z.uint32())
      .meta({
        description:
          "A milestone may have one or more active vendors that are \"related\" to it (that provide rewards, or that are the initiators of the Milestone). I already regret this, even as I'm typing it. [I told you I'd regret this] You see, sometimes a milestone may be directly correlated with a set of vendors that provide varying tiers of rewards. The player may not be able to interact with one or more of those vendors. This will return the hashes of the Vendors that the player *can* interact with, allowing you to show their current inventory as rewards or related items to the Milestone or its activities.\r\nBefore we even use it, it's already deprecated! How much of a bummer is that? We need more data.",
      })
      .exactOptional(),
    vendors: z
      .array(DestinyMilestonesDestinyMilestoneVendorSchema)
      .meta({
        description:
          'Replaces vendorHashes, which I knew was going to be trouble the day it walked in the door. This will return not only what Vendors are active and relevant to the activity (in an implied order that you can choose to ignore), but also other data - for example, if the Vendor is featuring a specific item relevant to this event that you should show with them.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a runtime instance of a user\'s milestone status. Live Milestone data should be combined with DestinyMilestoneDefinition data to show the user a picture of what is available for them to do in the game, and their status in regards to said "things to do." Consider it a big, wonky to-do list, or Advisors 3.0 for those who remember the Destiny 1 API.',
  })

export type DestinyMilestonesDestinyMilestoneSchema = z.infer<
  typeof DestinyMilestonesDestinyMilestoneSchema
>

export const DestinyPerksDestinyPerkReferenceSchema = z
  .object({
    iconPath: z.string().meta({ description: 'The icon for the perk.' }).exactOptional(),
    isActive: z
      .boolean()
      .meta({
        description:
          "Whether this perk is currently active. (We may return perks that you have not actually activated yet: these represent perks that you should show in the item's tooltip, but that the user has not yet activated.)",
      })
      .exactOptional(),
    perkHash: z
      .uint32()
      .meta({
        description:
          "The hash identifier for the perk, which can be used to look up DestinySandboxPerkDefinition if it exists. Be warned, perks frequently do not have user-viewable information. You should examine whether you actually found a name/description in the perk's definition before you show it to the user.",
      })
      .exactOptional(),
    visible: z
      .boolean()
      .meta({
        description:
          "Some perks provide benefits, but aren't visible in the UI. This value will let you know if this is perk should be shown in your UI.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The list of perks to display in an item tooltip - and whether or not they have been activated.\r\nPerks apply a variety of effects to a character, and are generally either intrinsic to the item or provided in activated talent nodes or sockets.',
  })

export type DestinyPerksDestinyPerkReferenceSchema = z.infer<
  typeof DestinyPerksDestinyPerkReferenceSchema
>

export const DestinyEntitiesItemsDestinyItemPerksComponentSchema = z
  .object({
    perks: z
      .array(DestinyPerksDestinyPerkReferenceSchema)
      .meta({
        description:
          'The list of perks to display in an item tooltip - and whether or not they have been activated.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Instanced items can have perks: benefits that the item bestows.\r\nThese are related to DestinySandboxPerkDefinition, and sometimes - but not always - have human readable info. When they do, they are the icons and text that you see in an item's tooltip.\r\nTalent Grids, Sockets, and the item itself can apply Perks, which are then summarized here for your convenience.",
  })

export type DestinyEntitiesItemsDestinyItemPerksComponentSchema = z.infer<
  typeof DestinyEntitiesItemsDestinyItemPerksComponentSchema
>

export const DestinyEntitiesCharactersDestinyCharacterProgressionComponentSchema = z
  .object({
    checklists: z
      .record(z.string(), z.record(z.string(), z.boolean()))
      .meta({
        description:
          "The set of checklists that can be examined for this specific character, keyed by the hash identifier of the Checklist (DestinyChecklistDefinition)\r\nFor each checklist returned, its value is itself a Dictionary keyed by the checklist's hash identifier with the value being a boolean indicating if it's been discovered yet.",
      })
      .exactOptional(),
    factions: z
      .record(z.string(), DestinyProgressionDestinyFactionProgressionSchema)
      .meta({
        description:
          "A dictionary of all known Factions, keyed by the Faction's hash. It contains data about this character's status with the faction.",
      })
      .exactOptional(),
    milestones: z
      .record(z.string(), DestinyMilestonesDestinyMilestoneSchema)
      .meta({
        description:
          "Milestones are related to the simple progressions shown in the game, but return additional and hopefully helpful information for users about the specifics of the Milestone's status.",
      })
      .exactOptional(),
    progressions: z
      .record(z.string(), DestinyDestinyProgressionSchema)
      .meta({
        description:
          "A Dictionary of all known progressions for the Character, keyed by the Progression's hash.\r\nNot all progressions have user-facing data, but those who do will have that data contained in the DestinyProgressionDefinition.",
      })
      .exactOptional(),
    quests: z
      .array(DestinyQuestsDestinyQuestStatusSchema)
      .meta({
        description:
          "If the user has any active quests, the quests' statuses will be returned here.\r\n Note that quests have been largely supplanted by Milestones, but that doesn't mean that they won't make a comeback independent of milestones at some point.\r\n (Fun fact: quests came back as I feared they would, but we never looped back to populate this... I'm going to put that in the backlog.)",
      })
      .exactOptional(),
    seasonalArtifact: DestinyArtifactsDestinyArtifactCharacterScopedSchema.meta({
      description:
        "Data related to your progress on the current season's artifact that can vary per character.",
    }).exactOptional(),
    uninstancedItemObjectives: z
      .record(z.string(), z.array(DestinyQuestsDestinyObjectiveProgressSchema))
      .meta({
        description:
          "Sometimes, you have items in your inventory that don't have instances, but still have Objective information. This provides you that objective information for uninstanced items. \r\nThis dictionary is keyed by the item's hash: which you can use to look up the name and description for the overall task(s) implied by the objective. The value is the list of objectives for this item, and their statuses.",
      })
      .exactOptional(),
    uninstancedItemPerks: z
      .record(z.string(), DestinyEntitiesItemsDestinyItemPerksComponentSchema)
      .meta({
        description:
          "Sometimes, you have items in your inventory that don't have instances, but still have perks (for example: Trials passage cards). This gives you the perk information for uninstanced items.\r\nThis dictionary is keyed by item hash, which you can use to look up the corresponding item definition. The value is the list of perks states for the item.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This component returns anything that could be considered "Progression" on a user: data where the user is gaining levels, reputation, completions, rewards, etc...',
  })

export type DestinyEntitiesCharactersDestinyCharacterProgressionComponentSchema = z.infer<
  typeof DestinyEntitiesCharactersDestinyCharacterProgressionComponentSchema
>

export const DestinyEntitiesCharactersDestinyCharacterRenderComponentSchema = z
  .object({
    customDyes: z
      .array(DestinyDyeReferenceSchema)
      .meta({
        description:
          "Custom dyes, calculated by iterating over the character's equipped items. Useful for pre-fetching all of the dye data needed from our server.",
      })
      .exactOptional(),
    customization: DestinyCharacterDestinyCharacterCustomizationSchema.meta({
      description:
        "This is actually something that Spasm.js *doesn't* do right now, and that we don't return assets for yet. This is the data about what character customization options you picked. You can combine this with DestinyCharacterCustomizationOptionDefinition to show some cool info, and hopefully someday to actually render a user's face in 3D. We'll see if we ever end up with time for that.",
    }).exactOptional(),
    peerView: DestinyCharacterDestinyCharacterPeerViewSchema.meta({
      description:
        'A minimal view of:\r\n- Equipped items\r\n- The rendering-related custom options on those equipped items\r\nCombined, that should be enough to render all of the items on the equipped character.',
    }).exactOptional(),
  })
  .meta({
    description:
      "Only really useful if you're attempting to render the character's current appearance in 3D, this returns a bare minimum of information, pre-aggregated, that you'll need to perform that rendering. Note that you need to combine this with other 3D assets and data from our servers.\r\nExamine the Javascript returned by https://bungie.net/sharedbundle/spasm to see how we use this data, but be warned: the rabbit hole goes pretty deep.",
  })

export type DestinyEntitiesCharactersDestinyCharacterRenderComponentSchema = z.infer<
  typeof DestinyEntitiesCharactersDestinyCharacterRenderComponentSchema
>

export const DestinyEntitiesInventoryDestinyInventoryComponentSchema = z
  .object({
    items: z
      .array(DestinyEntitiesItemsDestinyItemComponentSchema)
      .meta({
        description:
          "The items in this inventory. If you care to bucket them, use the item's bucketHash property to group them.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A list of minimal information for items in an inventory: be it a character's inventory, or a Profile's inventory. (Note that the Vault is a collection of inventory buckets in the Profile's inventory)\r\nInventory Items returned here are in a flat list, but importantly they have a bucketHash property that indicates the specific inventory bucket that is holding them. These buckets constitute things like the separate sections of the Vault, the user's inventory slots, etc. See DestinyInventoryBucketDefinition for more info.",
  })

export type DestinyEntitiesInventoryDestinyInventoryComponentSchema = z.infer<
  typeof DestinyEntitiesInventoryDestinyInventoryComponentSchema
>

export const Schema98Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('4'),
    z.literal('8'),
    z.literal('16'),
    z.literal('32'),
    z.literal('64'),
    z.literal('128'),
  ])
  .meta({
    description:
      'The reasons why an item cannot be equipped, if any. Many flags can be set, or "None" if',
  })

export type Schema98Schema = z.infer<typeof Schema98Schema>

export const DestinyEntitiesItemsDestinyItemInstanceEnergySchema = z.object({
  energyCapacity: z
    .int32()
    .meta({
      description:
        'The total capacity of Energy that the item currently has, regardless of if it is currently being used.',
    })
    .exactOptional(),
  energyType: z
    .int32()
    .meta({ description: 'This is the enum version of the Energy Type value, for convenience.' })
    .exactOptional(),
  energyTypeHash: z
    .uint32()
    .meta({
      description:
        'The type of energy for this item. Plugs that require Energy can only be inserted if they have the "Any" Energy Type or the matching energy type of this item. This is a reference to the DestinyEnergyTypeDefinition for the energy type, where you can find extended info about it.',
    })
    .exactOptional(),
  energyUnused: z
    .int32()
    .meta({ description: 'The amount of energy still available for inserting new plugs.' })
    .exactOptional(),
  energyUsed: z
    .int32()
    .meta({ description: 'The amount of Energy currently in use by inserted plugs.' })
    .exactOptional(),
})

export type DestinyEntitiesItemsDestinyItemInstanceEnergySchema = z.infer<
  typeof DestinyEntitiesItemsDestinyItemInstanceEnergySchema
>

export const DestinyEntitiesItemsDestinyItemInstanceComponentSchema = z
  .object({
    breakerType: z
      .union([z.literal('0'), z.literal('1'), z.literal('2'), z.literal('3')])
      .meta({
        description:
          'If populated, this item has a breaker type corresponding to the given value. See DestinyBreakerTypeDefinition for more details.',
      })
      .exactOptional(),
    breakerTypeHash: z
      .uint32()
      .meta({
        description:
          "If populated, this is the hash identifier for the item's breaker type. See DestinyBreakerTypeDefinition for more details.",
      })
      .exactOptional(),
    canEquip: z
      .boolean()
      .meta({
        description:
          'If this is an equippable item, you can check it here. There are permanent as well as transitory reasons why an item might not be able to be equipped: check cannotEquipReason for details.',
      })
      .exactOptional(),
    cannotEquipReason: z
      .int32()
      .meta({
        description:
          "If you cannot equip the item, this is a flags enum that enumerates all of the reasons why you couldn't equip the item. You may need to refine your UI further by using unlockHashesRequiredToEquip and equipRequiredLevel.",
      })
      .exactOptional(),
    damageType: z
      .int32()
      .meta({
        description: "If the item has a damage type, this is the item's current damage type.",
      })
      .exactOptional(),
    damageTypeHash: z
      .uint32()
      .meta({
        description:
          "The current damage type's hash, so you can look up localized info and icons for it.",
      })
      .exactOptional(),
    energy: DestinyEntitiesItemsDestinyItemInstanceEnergySchema.meta({
      description:
        'IF populated, this item supports Energy mechanics (i.e. Armor 2.0), and these are the current details of its energy type and available capacity to spend energy points.',
    }).exactOptional(),
    equipRequiredLevel: z
      .int32()
      .meta({
        description:
          'If the item cannot be equipped until you reach a certain level, that level will be reflected here.',
      })
      .exactOptional(),
    isEquipped: z
      .boolean()
      .meta({ description: 'Is the item currently equipped on the given character?' })
      .exactOptional(),
    itemLevel: z
      .int32()
      .meta({
        description:
          'The Item\'s "Level" has the most significant bearing on its stats, such as Light and Power.',
      })
      .exactOptional(),
    primaryStat: DestinyDestinyStatSchema.meta({
      description:
        'The item stat that we consider to be "primary" for the item. For instance, this would be "Attack" for Weapons or "Defense" for armor.',
    }).exactOptional(),
    quality: z
      .int32()
      .meta({
        description:
          'The "Quality" of the item has a lesser - but still impactful - bearing on stats like Light and Power.',
      })
      .exactOptional(),
    unlockHashesRequiredToEquip: z
      .array(z.uint32())
      .meta({
        description:
          'Sometimes, there are limitations to equipping that are represented by character-level flags called "unlocks".\r\nThis is a list of flags that they need in order to equip the item that the character has not met. Use these to look up the descriptions to show in your UI by looking up the relevant DestinyUnlockDefinitions for the hashes.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'If an item is "instanced", this will contain information about the item\'s instance that doesn\'t fit easily into other components. One might say this is the "essential" instance data for the item.\r\nItems are instanced if they require information or state that can vary. For instance, weapons are Instanced: they are given a unique identifier, uniquely generated stats, and can have their properties altered. Non-instanced items have none of these things: for instance, Glimmer has no unique properties aside from how much of it you own.\r\nYou can tell from an item\'s definition whether it will be instanced or not by looking at the DestinyInventoryItemDefinition\'s definition.inventory.isInstanceItem property.',
  })

export type DestinyEntitiesItemsDestinyItemInstanceComponentSchema = z.infer<
  typeof DestinyEntitiesItemsDestinyItemInstanceComponentSchema
>

export const DestinyEntitiesItemsDestinyItemObjectivesComponentSchema = z
  .object({
    dateCompleted: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "If we have any information on when these objectives were completed, this will be the date of that completion. This won't be on many items, but could be interesting for some items that do store this information.",
      })
      .exactOptional(),
    flavorObjective: DestinyQuestsDestinyObjectiveProgressSchema.meta({
      description:
        'I may regret naming it this way - but this represents when an item has an objective that doesn\'t serve a beneficial purpose, but rather is used for "flavor" or additional information. For instance, when Emblems track specific stats, those stats are represented as Objectives on the item.',
    }).exactOptional(),
    objectives: z
      .array(DestinyQuestsDestinyObjectiveProgressSchema)
      .meta({
        description:
          'If the item has a hard association with objectives, your progress on them will be defined here. \r\nObjectives are our standard way to describe a series of tasks that have to be completed for a reward.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Items can have objectives and progression. When you request this block, you will obtain information about any Objectives and progression tied to this item.',
  })

export type DestinyEntitiesItemsDestinyItemObjectivesComponentSchema = z.infer<
  typeof DestinyEntitiesItemsDestinyItemObjectivesComponentSchema
>

export const DestinyEntitiesItemsDestinyItemRenderComponentSchema = z
  .object({
    artRegions: z
      .record(z.string(), z.int32())
      .meta({
        description:
          'A dictionary for rendering gear components, with:\r\nkey = Art Arrangement Region Index\r\nvalue = The chosen Arrangement Index for the Region, based on the value of a stat on the item used for making the choice.',
      })
      .exactOptional(),
    useCustomDyes: z
      .boolean()
      .meta({
        description: 'If you should use custom dyes on this item, it will be indicated here.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Many items can be rendered in 3D. When you request this block, you will obtain the custom data needed to render this specific instance of the item.',
  })

export type DestinyEntitiesItemsDestinyItemRenderComponentSchema = z.infer<
  typeof DestinyEntitiesItemsDestinyItemRenderComponentSchema
>

export const DestinyEntitiesItemsDestinyItemSocketStateSchema = z
  .object({
    enableFailIndexes: z
      .array(z.int32())
      .meta({
        description:
          "If a plug is inserted but not enabled, this will be populated with indexes into the plug item definition's plug.enabledRules property, so that you can show the reasons why it is not enabled.",
      })
      .exactOptional(),
    isEnabled: z
      .boolean()
      .meta({
        description:
          "Even if a plug is inserted, it doesn't mean it's enabled.\r\nThis flag indicates whether the plug is active and providing its benefits.",
      })
      .exactOptional(),
    isVisible: z
      .boolean()
      .meta({
        description:
          "A plug may theoretically provide benefits but not be visible - for instance, some older items use a plug's damage type perk to modify their own damage type. These, though they are not visible, still affect the item. This field indicates that state.\r\nAn invisible plug, while it provides benefits if it is Enabled, cannot be directly modified by the user.",
      })
      .exactOptional(),
    plugHash: z
      .uint32()
      .meta({
        description:
          "The currently active plug, if any.\r\nNote that, because all plugs are statically defined, its effect on stats and perks can be statically determined using the plug item's definition. The stats and perks can be taken at face value on the plug item as the stats and perks it will provide to the user/item.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The status of a given item\'s socket. (which plug is inserted, if any: whether it is enabled, what "reusable" plugs can be inserted, etc...)\r\nIf I had it to do over, this would probably have a DestinyItemPlug representing the inserted item instead of most of these properties. :shrug:',
  })

export type DestinyEntitiesItemsDestinyItemSocketStateSchema = z.infer<
  typeof DestinyEntitiesItemsDestinyItemSocketStateSchema
>

export const DestinyEntitiesItemsDestinyItemSocketsComponentSchema = z
  .object({
    sockets: z
      .array(DestinyEntitiesItemsDestinyItemSocketStateSchema)
      .meta({ description: 'The list of all sockets on the item, and their status information.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Instanced items can have sockets, which are slots on the item where plugs can be inserted.\r\nSockets are a bit complex: be sure to examine the documentation on the DestinyInventoryItemDefinition\'s "socket" block and elsewhere on these objects for more details.',
  })

export type DestinyEntitiesItemsDestinyItemSocketsComponentSchema = z.infer<
  typeof DestinyEntitiesItemsDestinyItemSocketsComponentSchema
>

export const DestinyEntitiesItemsDestinyItemStatsComponentSchema = z
  .object({
    stats: z
      .record(z.string(), DestinyDestinyStatSchema)
      .meta({
        description:
          'If the item has stats that it provides (damage, defense, etc...), it will be given here.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "If you want the stats on an item's instanced data, get this component.\r\nThese are stats like Attack, Defense etc... and *not* historical stats.\r\nNote that some stats have additional computation in-game at runtime - for instance, Magazine Size - and thus these stats might not be 100% accurate compared to what you see in-game for some stats. I know, it sucks. I hate it too.",
  })

export type DestinyEntitiesItemsDestinyItemStatsComponentSchema = z.infer<
  typeof DestinyEntitiesItemsDestinyItemStatsComponentSchema
>

export const DestinyEntitiesItemsDestinyItemTalentGridComponentSchema = z
  .object({
    gridProgression: DestinyDestinyProgressionSchema.meta({
      description:
        'If the item has a progression, it will be detailed here. A progression means that the item can gain experience. Thresholds of experience are what determines whether and when a talent node can be activated.',
    }).exactOptional(),
    isGridComplete: z
      .boolean()
      .meta({
        description:
          'Indicates whether the talent grid on this item is completed, and thus whether it should have a gold border around it.\r\nOnly will be true if the item actually *has* a talent grid, and only then if it is completed (i.e. every exclusive set has an activated node, and every non-exclusive set node has been activated)',
      })
      .exactOptional(),
    nodes: z
      .array(DestinyDestinyTalentNodeSchema)
      .meta({
        description:
          'Detailed information about the individual nodes in the talent grid.\r\nA node represents a single visual "pip" in the talent grid or Build detail view, though each node may have multiple "steps" which indicate the actual bonuses and visual representation of that node.',
      })
      .exactOptional(),
    talentGridHash: z
      .uint32()
      .meta({
        description:
          "Most items don't have useful talent grids anymore, but Builds in particular still do.\r\nYou can use this hash to lookup the DestinyTalentGridDefinition attached to this item, which will be crucial for understanding the node values on the item.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Well, we're here in Destiny 2, and Talent Grids are unfortunately still around.\r\nThe good news is that they're pretty much only being used for certain base information on items and for Builds/Subclasses. The bad news is that they still suck. If you really want this information, grab this component.\r\nAn important note is that talent grids are defined as such:\r\nA Grid has 1:M Nodes, which has 1:M Steps.\r\nAny given node can only have a single step active at one time, which represents the actual visual contents and effects of the Node (for instance, if you see a \"Super Cool Bonus\" node, the actual icon and text for the node is coming from the current Step of that node).\r\nNodes can be grouped into exclusivity sets *and* as of D2, exclusivity groups (which are collections of exclusivity sets that affect each other).\r\nSee DestinyTalentGridDefinition for more information. Brace yourself, the water's cold out there in the deep end.",
  })

export type DestinyEntitiesItemsDestinyItemTalentGridComponentSchema = z.infer<
  typeof DestinyEntitiesItemsDestinyItemTalentGridComponentSchema
>

export const DestinyEntitiesProfilesDestinyProfileComponentSchema = z
  .object({
    activeEventCardHash: z
      .uint32()
      .meta({
        description:
          'If populated, this is a reference to the event card that is currently active.',
      })
      .exactOptional(),
    characterIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'A list of the character IDs, for further querying on your part.' })
      .exactOptional(),
    currentGuardianRank: z
      .int32()
      .meta({ description: "The 'current' Guardian Rank value, which starts at rank 1." })
      .exactOptional(),
    currentSeasonHash: z
      .uint32()
      .meta({
        description: 'If populated, this is a reference to the season that is currently active.',
      })
      .exactOptional(),
    currentSeasonRewardPowerCap: z
      .int32()
      .meta({ description: 'If populated, this is the reward power cap for the current season.' })
      .exactOptional(),
    dateLastPlayed: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The last time the user played with any character on this Profile.' })
      .exactOptional(),
    eventCardHashesOwned: z
      .array(z.uint32())
      .meta({
        description:
          'A list of hashes for event cards that a profile owns. Unlike most values in versionsOwned, these stay with the profile across all platforms.',
      })
      .exactOptional(),
    lifetimeHighestGuardianRank: z
      .int32()
      .meta({ description: "The 'lifetime highest' Guardian Rank value, which starts at rank 1." })
      .exactOptional(),
    seasonHashes: z
      .array(z.uint32())
      .meta({
        description:
          "A list of seasons that this profile owns. Unlike versionsOwned, these stay with the profile across Platforms, and thus will be valid.\r\n It turns out that Stadia Pro subscriptions will give access to seasons but only while playing on Stadia and with an active subscription. So some users (users who have Stadia Pro but choose to play on some other platform) won't see these as available: it will be whatever seasons are available for the platform on which they last played.",
      })
      .exactOptional(),
    userInfo: UserUserInfoCardSchema.meta({
      description:
        'If you need to render the Profile (their platform name, icon, etc...) somewhere, this property contains that information.',
    }).exactOptional(),
    versionsOwned: z
      .int32()
      .meta({
        description:
          "If you want to know what expansions they own, this will contain that data.\r\n IMPORTANT: This field may not return the data you're interested in for Cross-Saved users. It returns the last ownership data we saw for this account - which is to say, what they've purchased on the platform on which they last played, which now could be a different platform.\r\n If you don't care about per-platform ownership and only care about whatever platform it seems they are playing on most recently, then this should be \"good enough.\" Otherwise, this should be considered deprecated. We do not have a good alternative to provide at this time with platform specific ownership data for DLC.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The most essential summary information about a Profile (in Destiny 1, we called these "Accounts").',
  })

export type DestinyEntitiesProfilesDestinyProfileComponentSchema = z.infer<
  typeof DestinyEntitiesProfilesDestinyProfileComponentSchema
>

export const DestinyVendorsDestinyVendorReceiptSchema = z
  .object({
    currencyPaid: z
      .array(DestinyDestinyItemQuantitySchema)
      .meta({
        description:
          'The amount paid for the item, in terms of items that were consumed in the purchase and their quantity.',
      })
      .exactOptional(),
    expiresOn: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date at which this receipt is rendered invalid.' })
      .exactOptional(),
    itemReceived: DestinyDestinyItemQuantitySchema.meta({
      description: 'The item that was received, and its quantity.',
    }).exactOptional(),
    licenseUnlockHash: z
      .uint32()
      .meta({
        description: 'The unlock flag used to determine whether you still have the purchased item.',
      })
      .exactOptional(),
    purchasedByCharacterId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the character who made the purchase.' })
      .exactOptional(),
    refundPolicy: z
      .int32()
      .meta({
        description:
          'Whether you can get a refund, and what happens in order for the refund to be received. See the DestinyVendorItemRefundPolicy enum for details.',
      })
      .exactOptional(),
    sequenceNumber: z
      .int32()
      .meta({ description: 'The identifier of this receipt.' })
      .exactOptional(),
    timeToExpiration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The seconds since epoch at which this receipt is rendered invalid.' })
      .exactOptional(),
  })
  .meta({
    description:
      "If a character purchased an item that is refundable, a Vendor Receipt will be created on the user's Destiny Profile. These expire after a configurable period of time, but until then can be used to get refunds on items. BNet does not provide the ability to refund a purchase *yet*, but you know.",
  })

export type DestinyVendorsDestinyVendorReceiptSchema = z.infer<
  typeof DestinyVendorsDestinyVendorReceiptSchema
>

export const DestinyEntitiesProfilesDestinyVendorReceiptsComponentSchema = z
  .object({
    receipts: z
      .array(DestinyVendorsDestinyVendorReceiptSchema)
      .meta({ description: 'The receipts for refundable purchases made at a vendor.' })
      .exactOptional(),
  })
  .meta({
    description:
      "For now, this isn't used for much: it's a record of the recent refundable purchases that the user has made. In the future, it could be used for providing refunds/buyback via the API. Wouldn't that be fun?",
  })

export type DestinyEntitiesProfilesDestinyVendorReceiptsComponentSchema = z.infer<
  typeof DestinyEntitiesProfilesDestinyVendorReceiptsComponentSchema
>

export const DestinyEntitiesVendorsDestinyVendorCategorySchema = z
  .object({
    displayCategoryIndex: z
      .int32()
      .meta({
        description:
          'An index into the DestinyVendorDefinition.displayCategories property, so you can grab the display data for this category.',
      })
      .exactOptional(),
    itemIndexes: z
      .array(z.int32())
      .meta({
        description:
          'An ordered list of indexes into items being sold in this category (DestinyVendorDefinition.itemList) which will contain more information about the items being sold themselves. Can also be used to index into DestinyVendorSaleItemComponent data, if you asked for that data to be returned.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Information about the category and items currently sold in that category.',
  })

export type DestinyEntitiesVendorsDestinyVendorCategorySchema = z.infer<
  typeof DestinyEntitiesVendorsDestinyVendorCategorySchema
>

export const DestinyEntitiesVendorsDestinyVendorCategoriesComponentSchema = z
  .object({
    categories: z
      .array(DestinyEntitiesVendorsDestinyVendorCategorySchema)
      .meta({
        description:
          'The list of categories for items that the vendor sells, in rendering order.\r\nThese categories each point to a "display category" in the displayCategories property of the DestinyVendorDefinition, as opposed to the other categories.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A vendor can have many categories of items that they sell. This component will return the category information for available items, as well as the index into those items in the user's sale item list.\r\nNote that, since both the category and items are indexes, this data is Content Version dependent. Be sure to check that your content is up to date before using this data. This is an unfortunate, but permanent, limitation of Vendor data.",
  })

export type DestinyEntitiesVendorsDestinyVendorCategoriesComponentSchema = z.infer<
  typeof DestinyEntitiesVendorsDestinyVendorCategoriesComponentSchema
>

export const DestinyEntitiesVendorsDestinyVendorComponentSchema = z
  .object({
    canPurchase: z
      .boolean()
      .meta({ description: 'If True, you can purchase from the Vendor.' })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description:
          'If True, the Vendor is currently accessible. \r\nIf False, they may not actually be visible in the world at the moment.',
      })
      .exactOptional(),
    nextRefreshDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "The date when this vendor's inventory will next rotate/refresh.\r\nNote that this is distinct from the date ranges that the vendor is visible/available in-game: this field indicates the specific time when the vendor's available items refresh and rotate, regardless of whether the vendor is actually available at that time. Unfortunately, these two values may be (and are, for the case of important vendors like Xur) different.\r\nIssue https://github.com/Bungie-net/api/issues/353 is tracking a fix to start providing visibility date ranges where possible in addition to this refresh date, so that all important dates for vendors are available for use.",
      })
      .exactOptional(),
    progression: DestinyDestinyProgressionSchema.meta({
      description:
        "If the Vendor has a related Reputation, this is the Progression data that represents the character's Reputation level with this Vendor.",
    }).exactOptional(),
    seasonalRank: z
      .int32()
      .meta({
        description:
          "If this vendor has a seasonal rank, this will be the calculated value of that rank. How nice is that? I mean, that's pretty sweeet. It's a whole 32 bit integer.",
      })
      .exactOptional(),
    vendorHash: z
      .uint32()
      .meta({
        description:
          'The unique identifier for the vendor. Use it to look up their DestinyVendorDefinition.',
      })
      .exactOptional(),
    vendorLocationIndex: z
      .int32()
      .meta({
        description:
          'An index into the vendor definition\'s "locations" property array, indicating which location they are at currently. If -1, then the vendor has no known location (and you may choose not to show them in your UI as a result. I mean, it\'s your bag honey)',
      })
      .exactOptional(),
  })
  .meta({ description: 'This component contains essential/summary information about the vendor.' })

export type DestinyEntitiesVendorsDestinyVendorComponentSchema = z.infer<
  typeof DestinyEntitiesVendorsDestinyVendorComponentSchema
>

export const Schema100Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('4'),
  z.literal('8'),
  z.literal('16'),
  z.literal('32'),
  z.literal('64'),
  z.literal('128'),
  z.literal('256'),
  z.literal('512'),
  z.literal('1024'),
  z.literal('2048'),
  z.literal('4096'),
  z.literal('8192'),
])

export type Schema100Schema = z.infer<typeof Schema100Schema>

export const DestinyEntitiesVendorsDestinyVendorSaleItemComponentSchema = z
  .object({
    apiPurchasable: z
      .boolean()
      .meta({ description: 'If true, this item can be purchased through the Bungie.net API.' })
      .exactOptional(),
    augments: z
      .int32()
      .meta({
        description:
          'A flags enumeration value representing the current state of any "state modifiers" on the item being sold. These are meant to correspond with some sort of visual indicator as to the augmentation: for instance, if an item is on sale or if you already own the item in question.\r\nDetermining how you want to represent these in your own app (or if you even want to) is an exercise left for the reader.',
      })
      .exactOptional(),
    costs: z
      .array(DestinyDestinyItemQuantitySchema)
      .meta({ description: 'A summary of the current costs of the item.' })
      .exactOptional(),
    failureIndexes: z
      .array(z.int32())
      .meta({
        description:
          'Indexes in to the "failureStrings" lookup table in DestinyVendorDefinition for the given Vendor. Gives some more reliable failure information for why you can\'t purchase an item.\r\nIt is preferred to use these over requiredUnlocks and unlockStatuses: the latter are provided mostly in case someone can do something interesting with it that I didn\'t anticipate.',
      })
      .exactOptional(),
    itemHash: z
      .uint32()
      .meta({
        description:
          'The hash of the item being sold, as a quick shortcut for looking up the DestinyInventoryItemDefinition of the sale item.',
      })
      .exactOptional(),
    itemValueVisibility: z
      .array(z.boolean())
      .meta({
        description:
          'If available, a list that describes which item values (rewards) should be shown (true) or hidden (false).',
      })
      .exactOptional(),
    overrideNextRefreshDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "If this item has its own custom date where it may be removed from the Vendor's rotation, this is that date.\r\nNote that there's not actually any guarantee that it will go away: it could be chosen again and end up still being in the Vendor's sale items! But this is the next date where that test will occur, and is also the date that the game shows for availability on things like Bounties being sold. So it's the best we can give.",
      })
      .exactOptional(),
    overrideStyleItemHash: z
      .uint32()
      .meta({
        description:
          'If populated, this is the hash of the item whose icon (and other secondary styles, but *not* the human readable strings) should override whatever icons/styles are on the item being sold.\r\nIf you don\'t do this, certain items whose styles are being overridden by socketed items - such as the "Recycle Shader" item - would show whatever their default icon/style is, and it wouldn\'t be pretty or look accurate.',
      })
      .exactOptional(),
    quantity: z
      .int32()
      .meta({ description: "How much of the item you'll be getting." })
      .exactOptional(),
    requiredUnlocks: z
      .array(z.uint32())
      .meta({
        description:
          "If you can't buy the item due to a complex character state, these will be hashes for DestinyUnlockDefinitions that you can check to see messages regarding the failure (if the unlocks have human readable information: it is not guaranteed that Unlocks will have human readable strings, and your application will have to handle that)\r\nPrefer using failureIndexes instead. These are provided for informational purposes, but have largely been supplanted by failureIndexes.",
      })
      .exactOptional(),
    saleStatus: z
      .int32()
      .meta({
        description:
          "A flag indicating whether the requesting character can buy the item, and if not the reasons why the character can't buy it.",
      })
      .exactOptional(),
    unlockStatuses: z
      .array(DestinyDestinyUnlockStatusSchema)
      .meta({
        description:
          'If any complex unlock states are checked in determining purchasability, these will be returned here along with the status of the unlock check.\r\nPrefer using failureIndexes instead. These are provided for informational purposes, but have largely been supplanted by failureIndexes.',
      })
      .exactOptional(),
    vendorItemIndex: z
      .int32()
      .meta({
        description:
          'The index into the DestinyVendorDefinition.itemList property. Note that this means Vendor data *is* Content Version dependent: make sure you have the latest content before you use Vendor data, or these indexes may mismatch. \r\nMost systems avoid this problem, but Vendors is one area where we are unable to reasonably avoid content dependency at the moment.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request this component if you want the details about an item being sold in relation to the character making the request: whether the character can buy it, whether they can afford it, and other data related to purchasing the item.\r\nNote that if you want instance, stats, etc... data for the item, you\'ll have to request additional components such as ItemInstances, ItemPerks etc... and acquire them from the DestinyVendorResponse\'s "items" property.',
  })

export type DestinyEntitiesVendorsDestinyVendorSaleItemComponentSchema = z.infer<
  typeof DestinyEntitiesVendorsDestinyVendorSaleItemComponentSchema
>

export const DestinyEquipFailureReasonSchema = Schema98Schema

export type DestinyEquipFailureReasonSchema = z.infer<typeof DestinyEquipFailureReasonSchema>

export const DestinyEquippingItemBlockAttributesSchema = Schema40Schema

export type DestinyEquippingItemBlockAttributesSchema = z.infer<
  typeof DestinyEquippingItemBlockAttributesSchema
>

export const DestinyHistoricalStatsDefinitionsDestinyActivityModeTypeSchema = Schema4Schema

export type DestinyHistoricalStatsDefinitionsDestinyActivityModeTypeSchema = z.infer<
  typeof DestinyHistoricalStatsDefinitionsDestinyActivityModeTypeSchema
>

export const DestinyHistoricalStatsDefinitionsDestinyActivityModeTypeArraySchema = z.array(
  z
    .int32()
    .meta({
      description:
        "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
    }),
)

export type DestinyHistoricalStatsDefinitionsDestinyActivityModeTypeArraySchema = z.infer<
  typeof DestinyHistoricalStatsDefinitionsDestinyActivityModeTypeArraySchema
>

export const Schema104Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
  z.literal('5'),
  z.literal('6'),
  z.literal('7'),
  z.literal('8'),
  z.literal('9'),
  z.literal('10'),
  z.literal('11'),
  z.literal('12'),
  z.literal('13'),
  z.literal('14'),
  z.literal('15'),
])

export type Schema104Schema = z.infer<typeof Schema104Schema>

export const Schema3Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('3'),
    z.literal('100'),
    z.literal('101'),
    z.literal('102'),
    z.literal('103'),
    z.literal('104'),
  ])
  .meta({
    description:
      'If the enum value is > 100, it is a "special" group that cannot be queried for directly (special cases apply to when they are returned, and are not relevant in general cases)',
  })

export type Schema3Schema = z.infer<typeof Schema3Schema>

export const Schema103Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
])

export type Schema103Schema = z.infer<typeof Schema103Schema>

export const Schema105Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
  z.literal('5'),
  z.literal('6'),
  z.literal('7'),
  z.literal('8'),
  z.literal('9'),
  z.literal('10'),
  z.literal('11'),
  z.literal('12'),
  z.literal('13'),
])

export type Schema105Schema = z.infer<typeof Schema105Schema>

export const DestinyHistoricalStatsDefinitionsDestinyHistoricalStatsDefinitionSchema = z.object({
  category: z.int32().meta({ description: 'Category for the stat.' }).exactOptional(),
  group: z.int32().meta({ description: 'Statistic group' }).exactOptional(),
  iconImage: z
    .string()
    .meta({ description: 'Optional URI to an icon for the statistic' })
    .exactOptional(),
  medalTierHash: z
    .uint32()
    .meta({ description: 'The tier associated with this medal - be it implicitly or explicitly.' })
    .exactOptional(),
  mergeMethod: z
    .union([z.literal('0'), z.literal('1'), z.literal('2')])
    .meta({ description: 'Optional icon for the statistic' })
    .exactOptional(),
  modes: z
    .array(
      z
        .int32()
        .meta({
          description:
            "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
        }),
    )
    .meta({ description: 'Game modes where this statistic can be reported.' })
    .exactOptional(),
  periodTypes: z
    .array(z.int32())
    .meta({ description: 'Time periods the statistic covers' })
    .exactOptional(),
  statDescription: z
    .string()
    .meta({ description: 'Description of a stat if applicable.' })
    .exactOptional(),
  statId: z
    .string()
    .meta({ description: 'Unique programmer friendly ID for this stat' })
    .exactOptional(),
  statName: z.string().meta({ description: 'Display name' }).exactOptional(),
  statNameAbbr: z.string().meta({ description: 'Display name abbreviated' }).exactOptional(),
  unitLabel: z.string().meta({ description: 'Localized Unit Name for the stat.' }).exactOptional(),
  unitType: z.int32().meta({ description: 'Unit, if any, for the statistic' }).exactOptional(),
  weight: z
    .int32()
    .meta({ description: 'Weight assigned to this stat indicating its relative impressiveness.' })
    .exactOptional(),
})

export type DestinyHistoricalStatsDefinitionsDestinyHistoricalStatsDefinitionSchema = z.infer<
  typeof DestinyHistoricalStatsDefinitionsDestinyHistoricalStatsDefinitionSchema
>

export const DestinyHistoricalStatsDefinitionsDestinyStatsCategoryTypeSchema = Schema104Schema

export type DestinyHistoricalStatsDefinitionsDestinyStatsCategoryTypeSchema = z.infer<
  typeof DestinyHistoricalStatsDefinitionsDestinyStatsCategoryTypeSchema
>

export const DestinyHistoricalStatsDefinitionsDestinyStatsGroupTypeSchema = Schema3Schema

export type DestinyHistoricalStatsDefinitionsDestinyStatsGroupTypeSchema = z.infer<
  typeof DestinyHistoricalStatsDefinitionsDestinyStatsGroupTypeSchema
>

export const DestinyHistoricalStatsDefinitionsDestinyStatsMergeMethodSchema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
])

export type DestinyHistoricalStatsDefinitionsDestinyStatsMergeMethodSchema = z.infer<
  typeof DestinyHistoricalStatsDefinitionsDestinyStatsMergeMethodSchema
>

export const DestinyHistoricalStatsDefinitionsPeriodTypeSchema = Schema103Schema

export type DestinyHistoricalStatsDefinitionsPeriodTypeSchema = z.infer<
  typeof DestinyHistoricalStatsDefinitionsPeriodTypeSchema
>

export const DestinyHistoricalStatsDefinitionsPeriodTypeArraySchema = z.array(z.int32())

export type DestinyHistoricalStatsDefinitionsPeriodTypeArraySchema = z.infer<
  typeof DestinyHistoricalStatsDefinitionsPeriodTypeArraySchema
>

export const DestinyHistoricalStatsDefinitionsUnitTypeSchema = Schema105Schema

export type DestinyHistoricalStatsDefinitionsUnitTypeSchema = z.infer<
  typeof DestinyHistoricalStatsDefinitionsUnitTypeSchema
>

export const DestinyHistoricalStatsDestinyHistoricalStatsActivitySchema = z
  .object({
    directorActivityHash: z
      .uint32()
      .meta({
        description: 'The unique hash identifier of the DestinyActivityDefinition that was played.',
      })
      .exactOptional(),
    instanceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier for this *specific* match that was played.\r\nThis value can be used to get additional data about this activity such as who else was playing via the GetPostGameCarnageReport endpoint.',
      })
      .exactOptional(),
    isPrivate: z
      .boolean()
      .meta({ description: 'Whether or not the match was a private match.' })
      .exactOptional(),
    membershipType: z
      .int32()
      .meta({
        description: 'The Membership Type indicating the platform on which this match was played.',
      })
      .exactOptional(),
    mode: z
      .int32()
      .meta({
        description: 'Indicates the most specific game mode of the activity that we could find.',
      })
      .exactOptional(),
    modes: z
      .array(
        z
          .int32()
          .meta({
            description:
              "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
          }),
      )
      .meta({
        description:
          'The list of all Activity Modes to which this activity applies, including aggregates. This will let you see, for example, whether the activity was both Clash and part of the Trials of the Nine event.',
      })
      .exactOptional(),
    referenceId: z
      .uint32()
      .meta({
        description:
          "The unique hash identifier of the DestinyActivityDefinition that was played. If I had this to do over, it'd be named activityHash. Too late now.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Summary information about the activity that was played.' })

export type DestinyHistoricalStatsDestinyHistoricalStatsActivitySchema = z.infer<
  typeof DestinyHistoricalStatsDestinyHistoricalStatsActivitySchema
>

export const DestinyHistoricalStatsDestinyHistoricalStatsValuePairSchema = z.object({
  displayValue: z
    .string()
    .meta({ description: 'Localized formated version of the value.' })
    .exactOptional(),
  value: z.number().meta({ description: 'Raw value of the statistic' }).exactOptional(),
})

export type DestinyHistoricalStatsDestinyHistoricalStatsValuePairSchema = z.infer<
  typeof DestinyHistoricalStatsDestinyHistoricalStatsValuePairSchema
>

export const DestinyHistoricalStatsDestinyHistoricalStatsValueSchema = z.object({
  activityId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'When a stat represents the best, most, longest, fastest or some other personal best, the actual activity ID where that personal best was established is available on this property.',
    })
    .exactOptional(),
  basic: DestinyHistoricalStatsDestinyHistoricalStatsValuePairSchema.meta({
    description: 'Basic stat value.',
  }).exactOptional(),
  pga: DestinyHistoricalStatsDestinyHistoricalStatsValuePairSchema.meta({
    description: 'Per game average for the statistic, if applicable',
  }).exactOptional(),
  statId: z.string().meta({ description: 'Unique ID for this stat' }).exactOptional(),
  weighted: DestinyHistoricalStatsDestinyHistoricalStatsValuePairSchema.meta({
    description: 'Weighted value of the stat if a weight greater than 1 has been assigned.',
  }).exactOptional(),
})

export type DestinyHistoricalStatsDestinyHistoricalStatsValueSchema = z.infer<
  typeof DestinyHistoricalStatsDestinyHistoricalStatsValueSchema
>

export const DestinyHistoricalStatsDestinyHistoricalStatsPeriodGroupSchema = z.object({
  activityDetails: DestinyHistoricalStatsDestinyHistoricalStatsActivitySchema.meta({
    description: 'If the period group is for a specific activity, this property will be set.',
  }).exactOptional(),
  period: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "Period for the group. If the stat periodType is day, then this will have a specific day. If the type is monthly, then this value will be the first day of the applicable month. This value is not set when the periodType is 'all time'.",
    })
    .exactOptional(),
  values: z
    .record(z.string(), DestinyHistoricalStatsDestinyHistoricalStatsValueSchema)
    .meta({ description: 'Collection of stats for the period.' })
    .exactOptional(),
})

export type DestinyHistoricalStatsDestinyHistoricalStatsPeriodGroupSchema = z.infer<
  typeof DestinyHistoricalStatsDestinyHistoricalStatsPeriodGroupSchema
>

export const DestinyHistoricalStatsDestinyActivityHistoryResultsSchema = z.object({
  activities: z
    .array(DestinyHistoricalStatsDestinyHistoricalStatsPeriodGroupSchema)
    .meta({ description: 'List of activities, the most recent activity first.' })
    .exactOptional(),
})

export type DestinyHistoricalStatsDestinyActivityHistoryResultsSchema = z.infer<
  typeof DestinyHistoricalStatsDestinyActivityHistoryResultsSchema
>

export const DestinyHistoricalStatsDestinyAggregateActivityStatsSchema = z.object({
  activityHash: z
    .uint32()
    .meta({ description: 'Hash ID that can be looked up in the DestinyActivityTable.' })
    .exactOptional(),
  values: z
    .record(z.string(), DestinyHistoricalStatsDestinyHistoricalStatsValueSchema)
    .meta({ description: 'Collection of stats for the player in this activity.' })
    .exactOptional(),
})

export type DestinyHistoricalStatsDestinyAggregateActivityStatsSchema = z.infer<
  typeof DestinyHistoricalStatsDestinyAggregateActivityStatsSchema
>

export const DestinyHistoricalStatsDestinyAggregateActivityResultsSchema = z.object({
  activities: z
    .array(DestinyHistoricalStatsDestinyAggregateActivityStatsSchema)
    .meta({ description: 'List of all activities the player has participated in.' })
    .exactOptional(),
})

export type DestinyHistoricalStatsDestinyAggregateActivityResultsSchema = z.infer<
  typeof DestinyHistoricalStatsDestinyAggregateActivityResultsSchema
>

export const DestinyHistoricalStatsDestinyClanAggregateStatSchema = z.object({
  mode: z
    .int32()
    .meta({ description: 'The id of the mode of stats (allPvp, allPvE, etc)' })
    .exactOptional(),
  statId: z.string().meta({ description: 'The id of the stat' }).exactOptional(),
  value: DestinyHistoricalStatsDestinyHistoricalStatsValueSchema.meta({
    description: 'Value of the stat for this player',
  }).exactOptional(),
})

export type DestinyHistoricalStatsDestinyClanAggregateStatSchema = z.infer<
  typeof DestinyHistoricalStatsDestinyClanAggregateStatSchema
>

export const DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema = z.object({
  allTime: z
    .record(z.string(), DestinyHistoricalStatsDestinyHistoricalStatsValueSchema)
    .exactOptional(),
  allTimeTier1: z
    .record(z.string(), DestinyHistoricalStatsDestinyHistoricalStatsValueSchema)
    .exactOptional(),
  allTimeTier2: z
    .record(z.string(), DestinyHistoricalStatsDestinyHistoricalStatsValueSchema)
    .exactOptional(),
  allTimeTier3: z
    .record(z.string(), DestinyHistoricalStatsDestinyHistoricalStatsValueSchema)
    .exactOptional(),
  daily: z.array(DestinyHistoricalStatsDestinyHistoricalStatsPeriodGroupSchema).exactOptional(),
  monthly: z.array(DestinyHistoricalStatsDestinyHistoricalStatsPeriodGroupSchema).exactOptional(),
})

export type DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema = z.infer<
  typeof DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema
>

export const DestinyHistoricalStatsDestinyHistoricalStatsPerCharacterSchema = z.object({
  characterId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  deleted: z.boolean().exactOptional(),
  merged: DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema.exactOptional(),
  results: z
    .record(z.string(), DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema)
    .exactOptional(),
})

export type DestinyHistoricalStatsDestinyHistoricalStatsPerCharacterSchema = z.infer<
  typeof DestinyHistoricalStatsDestinyHistoricalStatsPerCharacterSchema
>

export const DestinyHistoricalStatsDestinyHistoricalStatsWithMergedSchema = z.object({
  merged: DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema.exactOptional(),
  results: z
    .record(z.string(), DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema)
    .exactOptional(),
})

export type DestinyHistoricalStatsDestinyHistoricalStatsWithMergedSchema = z.infer<
  typeof DestinyHistoricalStatsDestinyHistoricalStatsWithMergedSchema
>

export const DestinyHistoricalStatsDestinyHistoricalStatsAccountResultSchema = z.object({
  characters: z
    .array(DestinyHistoricalStatsDestinyHistoricalStatsPerCharacterSchema)
    .exactOptional(),
  mergedAllCharacters: DestinyHistoricalStatsDestinyHistoricalStatsWithMergedSchema.exactOptional(),
  mergedDeletedCharacters:
    DestinyHistoricalStatsDestinyHistoricalStatsWithMergedSchema.exactOptional(),
})

export type DestinyHistoricalStatsDestinyHistoricalStatsAccountResultSchema = z.infer<
  typeof DestinyHistoricalStatsDestinyHistoricalStatsAccountResultSchema
>

export const DestinyHistoricalStatsDestinyHistoricalStatsResultsSchema = z.record(
  z.string(),
  DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema,
)

export type DestinyHistoricalStatsDestinyHistoricalStatsResultsSchema = z.infer<
  typeof DestinyHistoricalStatsDestinyHistoricalStatsResultsSchema
>

export const DestinyHistoricalStatsDestinyHistoricalWeaponStatsSchema = z.object({
  referenceId: z
    .uint32()
    .meta({ description: 'The hash ID of the item definition that describes the weapon.' })
    .exactOptional(),
  values: z
    .record(z.string(), DestinyHistoricalStatsDestinyHistoricalStatsValueSchema)
    .meta({ description: 'Collection of stats for the period.' })
    .exactOptional(),
})

export type DestinyHistoricalStatsDestinyHistoricalWeaponStatsSchema = z.infer<
  typeof DestinyHistoricalStatsDestinyHistoricalWeaponStatsSchema
>

export const DestinyHistoricalStatsDestinyHistoricalWeaponStatsDataSchema = z.object({
  weapons: z
    .array(DestinyHistoricalStatsDestinyHistoricalWeaponStatsSchema)
    .meta({ description: 'List of weapons and their perspective values.' })
    .exactOptional(),
})

export type DestinyHistoricalStatsDestinyHistoricalWeaponStatsDataSchema = z.infer<
  typeof DestinyHistoricalStatsDestinyHistoricalWeaponStatsDataSchema
>

export const DestinyHistoricalStatsDestinyPlayerSchema = z.object({
  bungieNetUserInfo: UserUserInfoCardSchema.meta({
    description:
      'Details about the player as they are known on BungieNet. This will be undefined if the player has marked their credential private, or does not have a BungieNet account.',
  }).exactOptional(),
  characterClass: z
    .string()
    .meta({ description: 'Class of the character if applicable and available.' })
    .exactOptional(),
  characterLevel: z
    .int32()
    .meta({ description: 'Level of the character if available. Zero if it is not available.' })
    .exactOptional(),
  clanName: z
    .string()
    .meta({
      description:
        'Current clan name for the player. This value may be null or an empty string if the user does not have a clan.',
    })
    .exactOptional(),
  clanTag: z
    .string()
    .meta({
      description:
        'Current clan tag for the player. This value may be null or an empty string if the user does not have a clan.',
    })
    .exactOptional(),
  classHash: z.uint32().exactOptional(),
  destinyUserInfo: UserUserInfoCardSchema.meta({
    description:
      'Details about the player as they are known in game (platform display name, Destiny emblem)',
  }).exactOptional(),
  emblemHash: z
    .uint32()
    .meta({
      description:
        "If we know the emblem's hash, this can be used to look up the player's emblem at the time of a match when receiving PGCR data, or otherwise their currently equipped emblem (if we are able to obtain it).",
    })
    .exactOptional(),
  genderHash: z.uint32().exactOptional(),
  lightLevel: z
    .int32()
    .meta({
      description: 'Light Level of the character if available. Zero if it is not available.',
    })
    .exactOptional(),
  raceHash: z.uint32().exactOptional(),
})

export type DestinyHistoricalStatsDestinyPlayerSchema = z.infer<
  typeof DestinyHistoricalStatsDestinyPlayerSchema
>

export const DestinyHistoricalStatsDestinyLeaderboardEntrySchema = z.object({
  characterId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: "ID of the player's best character for the reported stat." })
    .exactOptional(),
  player: DestinyHistoricalStatsDestinyPlayerSchema.meta({
    description: 'Identity details of the player',
  }).exactOptional(),
  rank: z
    .int32()
    .meta({
      description: 'Where this player ranks on the leaderboard. A value of 1 is the top rank.',
    })
    .exactOptional(),
  value: DestinyHistoricalStatsDestinyHistoricalStatsValueSchema.meta({
    description: 'Value of the stat for this player',
  }).exactOptional(),
})

export type DestinyHistoricalStatsDestinyLeaderboardEntrySchema = z.infer<
  typeof DestinyHistoricalStatsDestinyLeaderboardEntrySchema
>

export const DestinyHistoricalStatsDestinyLeaderboardSchema = z.object({
  entries: z.array(DestinyHistoricalStatsDestinyLeaderboardEntrySchema).exactOptional(),
  statId: z.string().exactOptional(),
})

export type DestinyHistoricalStatsDestinyLeaderboardSchema = z.infer<
  typeof DestinyHistoricalStatsDestinyLeaderboardSchema
>

export const DestinyHistoricalStatsDestinyLeaderboardResultsSchema = z
  .looseObject({
    focusCharacterId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Indicate the character ID of the character that is the focal point of the provided leaderboards. May be null, in which case any character from the focus membership can appear in the provided leaderboards.',
      })
      .exactOptional(),
    focusMembershipId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Indicate the membership ID of the account that is the focal point of the provided leaderboards.',
      })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['focusCharacterId', 'focusMembershipId'].includes(key) ||
        z.record(z.string(), DestinyHistoricalStatsDestinyLeaderboardSchema).safeParse(value)
          .success,
    ),
  )

export type DestinyHistoricalStatsDestinyLeaderboardResultsSchema = z.infer<
  typeof DestinyHistoricalStatsDestinyLeaderboardResultsSchema
>

export const DestinyHistoricalStatsDestinyPostGameCarnageReportExtendedDataSchema = z.object({
  values: z
    .record(z.string(), DestinyHistoricalStatsDestinyHistoricalStatsValueSchema)
    .meta({ description: 'Collection of stats for the player in this activity.' })
    .exactOptional(),
  weapons: z
    .array(DestinyHistoricalStatsDestinyHistoricalWeaponStatsSchema)
    .meta({ description: 'List of weapons and their perspective values.' })
    .exactOptional(),
})

export type DestinyHistoricalStatsDestinyPostGameCarnageReportExtendedDataSchema = z.infer<
  typeof DestinyHistoricalStatsDestinyPostGameCarnageReportExtendedDataSchema
>

export const DestinyHistoricalStatsDestinyPostGameCarnageReportEntrySchema = z.object({
  characterId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: "ID of the player's character used in the activity." })
    .exactOptional(),
  extended: DestinyHistoricalStatsDestinyPostGameCarnageReportExtendedDataSchema.meta({
    description: 'Extended data extracted from the activity blob.',
  }).exactOptional(),
  player: DestinyHistoricalStatsDestinyPlayerSchema.meta({
    description: 'Identity details of the player',
  }).exactOptional(),
  score: DestinyHistoricalStatsDestinyHistoricalStatsValueSchema.meta({
    description: 'Score of the player if available',
  }).exactOptional(),
  standing: z.int32().meta({ description: 'Standing of the player' }).exactOptional(),
  values: z
    .record(z.string(), DestinyHistoricalStatsDestinyHistoricalStatsValueSchema)
    .meta({ description: 'Collection of stats for the player in this activity.' })
    .exactOptional(),
})

export type DestinyHistoricalStatsDestinyPostGameCarnageReportEntrySchema = z.infer<
  typeof DestinyHistoricalStatsDestinyPostGameCarnageReportEntrySchema
>

export const DestinyHistoricalStatsDestinyPostGameCarnageReportTeamEntrySchema = z.object({
  score: DestinyHistoricalStatsDestinyHistoricalStatsValueSchema.meta({
    description: 'Score earned by the team',
  }).exactOptional(),
  standing: DestinyHistoricalStatsDestinyHistoricalStatsValueSchema.meta({
    description: "Team's standing relative to other teams.",
  }).exactOptional(),
  teamId: z.int32().meta({ description: 'Integer ID for the team.' }).exactOptional(),
  teamName: z.string().meta({ description: 'Alpha or Bravo' }).exactOptional(),
})

export type DestinyHistoricalStatsDestinyPostGameCarnageReportTeamEntrySchema = z.infer<
  typeof DestinyHistoricalStatsDestinyPostGameCarnageReportTeamEntrySchema
>

export const DestinyHistoricalStatsDestinyPostGameCarnageReportDataSchema = z.object({
  activityDetails: DestinyHistoricalStatsDestinyHistoricalStatsActivitySchema.meta({
    description: 'Details about the activity.',
  }).exactOptional(),
  activityWasStartedFromBeginning: z
    .boolean()
    .meta({
      description:
        'True if the activity was started from the beginning, if that information is available and the activity was played post Witch Queen release.',
    })
    .exactOptional(),
  entries: z
    .array(DestinyHistoricalStatsDestinyPostGameCarnageReportEntrySchema)
    .meta({ description: 'Collection of players and their data for this activity.' })
    .exactOptional(),
  period: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date and time for the activity.' })
    .exactOptional(),
  startingPhaseIndex: z
    .int32()
    .meta({
      description:
        'If this activity has "phases", this is the phase at which the activity was started. This value is only valid for activities before the Beyond Light expansion shipped. Subsequent activities will not have a valid value here.',
    })
    .exactOptional(),
  teams: z
    .array(DestinyHistoricalStatsDestinyPostGameCarnageReportTeamEntrySchema)
    .meta({ description: 'Collection of stats for the player in this activity.' })
    .exactOptional(),
})

export type DestinyHistoricalStatsDestinyPostGameCarnageReportDataSchema = z.infer<
  typeof DestinyHistoricalStatsDestinyPostGameCarnageReportDataSchema
>

export const DestinyItemBindStatusSchema = Schema83Schema

export type DestinyItemBindStatusSchema = z.infer<typeof DestinyItemBindStatusSchema>

export const DestinyItemLocationSchema = Schema37Schema

export type DestinyItemLocationSchema = z.infer<typeof DestinyItemLocationSchema>

export const DestinyItemPerkVisibilitySchema = Schema74Schema

export type DestinyItemPerkVisibilitySchema = z.infer<typeof DestinyItemPerkVisibilitySchema>

export const DestinyItemStateSchema = Schema85Schema

export type DestinyItemStateSchema = z.infer<typeof DestinyItemStateSchema>

export const DestinyMilestonesDestinyMilestoneContentItemCategorySchema = z
  .object({ itemHashes: z.array(z.uint32()).exactOptional(), title: z.string().exactOptional() })
  .meta({
    description:
      "Part of our dynamic, localized Milestone content is arbitrary categories of items. These are built in our content management system, and thus aren't the same as programmatically generated rewards.",
  })

export type DestinyMilestonesDestinyMilestoneContentItemCategorySchema = z.infer<
  typeof DestinyMilestonesDestinyMilestoneContentItemCategorySchema
>

export const DestinyMilestonesDestinyMilestoneContentSchema = z
  .object({
    about: z
      .string()
      .meta({ description: 'The "About this Milestone" text from the Firehose.' })
      .exactOptional(),
    itemCategories: z
      .array(DestinyMilestonesDestinyMilestoneContentItemCategorySchema)
      .meta({
        description:
          'If DPS has defined items related to this Milestone, they can categorize those items in the Firehose. That data will then be returned as item categories here.',
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The Current Status of the Milestone, as driven by the Firehose.' })
      .exactOptional(),
    tips: z
      .array(z.string())
      .meta({ description: 'A list of tips, provided by the Firehose.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents localized, extended content related to Milestones. This is intentionally returned by a separate endpoint and not with Character-level Milestone data because we do not put localized data into standard Destiny responses, both for brevity of response and for caching purposes. If you really need this data, hit the Milestone Content endpoint.',
  })

export type DestinyMilestonesDestinyMilestoneContentSchema = z.infer<
  typeof DestinyMilestonesDestinyMilestoneContentSchema
>

export const DestinyMilestonesDestinyPublicMilestoneChallengeActivitySchema = z.object({
  activityHash: z.uint32().exactOptional(),
  booleanActivityOptions: z
    .record(z.string(), z.boolean())
    .meta({
      description:
        'The set of activity options for this activity, keyed by an identifier that\'s unique for this activity (not guaranteed to be unique between or across all activities, though should be unique for every *variant* of a given *conceptual* activity: for instance, the original D2 Raid has many variant DestinyActivityDefinitions. While other activities could potentially have the same option hashes, for any given D2 base Raid variant the hash will be unique).\r\nAs a concrete example of this data, the hashes you get for Raids will correspond to the currently active "Challenge Mode".\r\nWe have no human readable information for this data, so it\'s up to you if you want to associate it with such info to show it.',
    })
    .exactOptional(),
  challengeObjectiveHashes: z.array(z.uint32()).exactOptional(),
  loadoutRequirementIndex: z
    .int32()
    .meta({
      description:
        'If returned, this is the index into the DestinyActivityDefinition\'s "loadouts" property, indicating the currently active loadout requirements.',
    })
    .exactOptional(),
  modifierHashes: z
    .array(z.uint32())
    .meta({
      description:
        "If the activity has modifiers, this will be the list of modifiers that all variants have in common. Perform lookups against DestinyActivityModifierDefinition which defines the modifier being applied to get at the modifier data.\r\nNote that, in the DestiyActivityDefinition, you will see many more modifiers than this being referred to: those are all *possible* modifiers for the activity, not the active ones. Use only the active ones to match what's really live.",
    })
    .exactOptional(),
  phaseHashes: z
    .array(z.uint32())
    .meta({
      description:
        'The ordered list of phases for this activity, if any. Note that we have no human readable info for phases, nor any entities to relate them to: relating these hashes to something human readable is up to you unfortunately.',
    })
    .exactOptional(),
})

export type DestinyMilestonesDestinyPublicMilestoneChallengeActivitySchema = z.infer<
  typeof DestinyMilestonesDestinyPublicMilestoneChallengeActivitySchema
>

export const DestinyMilestonesDestinyPublicMilestoneActivityVariantSchema = z
  .object({
    activityHash: z
      .uint32()
      .meta({
        description:
          "The hash identifier of this activity variant. Examine the activity's definition in the Manifest database to determine what makes it a distinct variant. Usually it will be difficulty level or whether or not it is a guided game variant of the activity, but theoretically it could be distinguished in any arbitrary way.",
      })
      .exactOptional(),
    activityModeHash: z
      .uint32()
      .meta({
        description:
          "The hash identifier of the most specific Activity Mode under which this activity is played. This is useful for situations where the activity in question is - for instance - a PVP map, but it's not clear what mode the PVP map is being played under. If it's a playlist, this will be less specific: but hopefully useful in some way.",
      })
      .exactOptional(),
    activityModeType: z
      .union([
        z.literal('0'),
        z.literal('2'),
        z.literal('3'),
        z.literal('4'),
        z.literal('5'),
        z.literal('6'),
        z.literal('7'),
        z.literal('9'),
        z.literal('10'),
        z.literal('11'),
        z.literal('12'),
        z.literal('13'),
        z.literal('15'),
        z.literal('16'),
        z.literal('17'),
        z.literal('18'),
        z.literal('19'),
        z.literal('20'),
        z.literal('21'),
        z.literal('22'),
        z.literal('24'),
        z.literal('25'),
        z.literal('26'),
        z.literal('27'),
        z.literal('28'),
        z.literal('29'),
        z.literal('30'),
        z.literal('31'),
        z.literal('32'),
        z.literal('37'),
        z.literal('38'),
        z.literal('39'),
        z.literal('40'),
        z.literal('41'),
        z.literal('42'),
        z.literal('43'),
        z.literal('44'),
        z.literal('45'),
        z.literal('46'),
        z.literal('47'),
        z.literal('48'),
        z.literal('49'),
        z.literal('50'),
        z.literal('51'),
        z.literal('52'),
        z.literal('53'),
        z.literal('54'),
        z.literal('55'),
        z.literal('56'),
        z.literal('57'),
        z.literal('58'),
        z.literal('59'),
        z.literal('60'),
        z.literal('61'),
        z.literal('62'),
        z.literal('63'),
        z.literal('64'),
        z.literal('65'),
        z.literal('66'),
        z.literal('67'),
        z.literal('68'),
        z.literal('69'),
        z.literal('70'),
        z.literal('71'),
        z.literal('72'),
        z.literal('73'),
        z.literal('74'),
        z.literal('75'),
        z.literal('76'),
        z.literal('77'),
        z.literal('78'),
        z.literal('79'),
        z.literal('80'),
        z.literal('81'),
        z.literal('82'),
        z.literal('83'),
        z.literal('84'),
        z.literal('85'),
        z.literal('86'),
        z.literal('87'),
        z.literal('88'),
        z.literal('89'),
        z.literal('90'),
        z.literal('91'),
      ])
      .meta({
        description:
          'The enumeration equivalent of the most specific Activity Mode under which this activity is played.',
      })
      .exactOptional(),
  })
  .meta({ description: "Represents a variant of an activity that's relevant to a milestone." })

export type DestinyMilestonesDestinyPublicMilestoneActivityVariantSchema = z.infer<
  typeof DestinyMilestonesDestinyPublicMilestoneActivityVariantSchema
>

export const DestinyMilestonesDestinyPublicMilestoneActivitySchema = z
  .object({
    activityHash: z
      .uint32()
      .meta({
        description:
          'The hash identifier of the activity that\'s been chosen to be considered the canonical "conceptual" activity definition. This may have many variants, defined herein.',
      })
      .exactOptional(),
    activityModeHash: z
      .uint32()
      .meta({
        description:
          "The hash identifier of the most specific Activity Mode under which this activity is played. This is useful for situations where the activity in question is - for instance - a PVP map, but it's not clear what mode the PVP map is being played under. If it's a playlist, this will be less specific: but hopefully useful in some way.",
      })
      .exactOptional(),
    activityModeType: z
      .union([
        z.literal('0'),
        z.literal('2'),
        z.literal('3'),
        z.literal('4'),
        z.literal('5'),
        z.literal('6'),
        z.literal('7'),
        z.literal('9'),
        z.literal('10'),
        z.literal('11'),
        z.literal('12'),
        z.literal('13'),
        z.literal('15'),
        z.literal('16'),
        z.literal('17'),
        z.literal('18'),
        z.literal('19'),
        z.literal('20'),
        z.literal('21'),
        z.literal('22'),
        z.literal('24'),
        z.literal('25'),
        z.literal('26'),
        z.literal('27'),
        z.literal('28'),
        z.literal('29'),
        z.literal('30'),
        z.literal('31'),
        z.literal('32'),
        z.literal('37'),
        z.literal('38'),
        z.literal('39'),
        z.literal('40'),
        z.literal('41'),
        z.literal('42'),
        z.literal('43'),
        z.literal('44'),
        z.literal('45'),
        z.literal('46'),
        z.literal('47'),
        z.literal('48'),
        z.literal('49'),
        z.literal('50'),
        z.literal('51'),
        z.literal('52'),
        z.literal('53'),
        z.literal('54'),
        z.literal('55'),
        z.literal('56'),
        z.literal('57'),
        z.literal('58'),
        z.literal('59'),
        z.literal('60'),
        z.literal('61'),
        z.literal('62'),
        z.literal('63'),
        z.literal('64'),
        z.literal('65'),
        z.literal('66'),
        z.literal('67'),
        z.literal('68'),
        z.literal('69'),
        z.literal('70'),
        z.literal('71'),
        z.literal('72'),
        z.literal('73'),
        z.literal('74'),
        z.literal('75'),
        z.literal('76'),
        z.literal('77'),
        z.literal('78'),
        z.literal('79'),
        z.literal('80'),
        z.literal('81'),
        z.literal('82'),
        z.literal('83'),
        z.literal('84'),
        z.literal('85'),
        z.literal('86'),
        z.literal('87'),
        z.literal('88'),
        z.literal('89'),
        z.literal('90'),
        z.literal('91'),
      ])
      .meta({
        description:
          'The enumeration equivalent of the most specific Activity Mode under which this activity is played.',
      })
      .exactOptional(),
    modifierHashes: z
      .array(z.uint32())
      .meta({
        description:
          'The activity may have 0-to-many modifiers: if it does, this will contain the hashes to the DestinyActivityModifierDefinition that defines the modifier being applied.',
      })
      .exactOptional(),
    variants: z
      .array(DestinyMilestonesDestinyPublicMilestoneActivityVariantSchema)
      .meta({
        description:
          'Every relevant variation of this conceptual activity, including the conceptual activity itself, have variants defined here.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A milestone may have one or more conceptual Activities associated with it, and each of those conceptual activities could have a variety of variants, modes, tiers, what-have-you. Our attempts to determine what qualifies as a conceptual activity are, unfortunately, janky. So if you see missing modes or modes that don't seem appropriate to you, let us know and I'll buy you a beer if we ever meet up in person.",
  })

export type DestinyMilestonesDestinyPublicMilestoneActivitySchema = z.infer<
  typeof DestinyMilestonesDestinyPublicMilestoneActivitySchema
>

export const DestinyMilestonesDestinyPublicMilestoneChallengeSchema = z
  .object({
    activityHash: z
      .uint32()
      .meta({
        description:
          "IF the Objective is related to a specific Activity, this will be that activity's hash. Use it to look up the DestinyActivityDefinition for additional data to show.",
      })
      .exactOptional(),
    objectiveHash: z
      .uint32()
      .meta({
        description:
          'The objective for the Challenge, which should have human-readable data about what needs to be done to accomplish the objective. Use this hash to look up the DestinyObjectiveDefinition.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Milestone can have many Challenges. Challenges are just extra Objectives that provide a fun way to mix-up play and provide extra rewards.',
  })

export type DestinyMilestonesDestinyPublicMilestoneChallengeSchema = z.infer<
  typeof DestinyMilestonesDestinyPublicMilestoneChallengeSchema
>

export const DestinyMilestonesDestinyPublicMilestoneQuestSchema = z.object({
  activity: DestinyMilestonesDestinyPublicMilestoneActivitySchema.meta({
    description:
      'A milestone need not have an active activity, but if there is one it will be returned here, along with any variant and additional information.',
  }).exactOptional(),
  challenges: z
    .array(DestinyMilestonesDestinyPublicMilestoneChallengeSchema)
    .meta({
      description:
        'For the given quest there could be 0-to-Many challenges: mini quests that you can perform in the course of doing this quest, that may grant you rewards and benefits.',
    })
    .exactOptional(),
  questItemHash: z
    .uint32()
    .meta({
      description:
        "Quests are defined as Items in content. As such, this is the hash identifier of the DestinyInventoryItemDefinition that represents this quest. It will have pointers to all of the steps in the quest, and display information for the quest (title, description, icon etc) Individual steps will be referred to in the Quest item's DestinyInventoryItemDefinition.setData property, and themselves are Items with their own renderable data.",
    })
    .exactOptional(),
})

export type DestinyMilestonesDestinyPublicMilestoneQuestSchema = z.infer<
  typeof DestinyMilestonesDestinyPublicMilestoneQuestSchema
>

export const DestinyMilestonesDestinyPublicMilestoneVendorSchema = z.object({
  previewItemHash: z
    .uint32()
    .meta({
      description:
        "If this vendor is featuring a specific item for this event, this will be the hash identifier of that item. I'm taking bets now on how long we go before this needs to be a list or some other, more complex representation instead and I deprecate this too. I'm going to go with 5 months. Calling it now, 2017-09-14 at 9:46pm PST.",
    })
    .exactOptional(),
  vendorHash: z
    .uint32()
    .meta({
      description:
        'The hash identifier of the Vendor related to this Milestone. You can show useful things from this, such as thier Faction icon or whatever you might care about.',
    })
    .exactOptional(),
})

export type DestinyMilestonesDestinyPublicMilestoneVendorSchema = z.infer<
  typeof DestinyMilestonesDestinyPublicMilestoneVendorSchema
>

export const DestinyMilestonesDestinyPublicMilestoneSchema = z
  .object({
    activities: z
      .array(DestinyMilestonesDestinyPublicMilestoneChallengeActivitySchema)
      .exactOptional(),
    availableQuests: z
      .array(DestinyMilestonesDestinyPublicMilestoneQuestSchema)
      .meta({
        description:
          'A milestone not need have even a single quest, but if there are active quests they will be returned here.',
      })
      .exactOptional(),
    endDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'If known, this is the date when the Milestone will expire/recycle/end.',
      })
      .exactOptional(),
    milestoneHash: z
      .uint32()
      .meta({
        description:
          'The hash identifier for the milestone. Use it to look up the DestinyMilestoneDefinition for static data about the Milestone.',
      })
      .exactOptional(),
    order: z
      .int32()
      .meta({
        description:
          'Used for ordering milestones in a display to match how we order them in BNet. May pull from static data, or possibly in the future from dynamic information.',
      })
      .exactOptional(),
    startDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'If known, this is the date when the Milestone started/became active.' })
      .exactOptional(),
    vendorHashes: z
      .array(z.uint32())
      .meta({
        description:
          'Sometimes milestones - or activities active in milestones - will have relevant vendors. These are the vendors that are currently relevant.\r\nDeprecated, already, for the sake of the new "vendors" property that has more data. What was I thinking.',
      })
      .exactOptional(),
    vendors: z
      .array(DestinyMilestonesDestinyPublicMilestoneVendorSchema)
      .meta({
        description:
          "This is why we can't have nice things. This is the ordered list of vendors to be shown that relate to this milestone, potentially along with other interesting data.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information about milestones, presented in a character state-agnostic manner. Combine this data with DestinyMilestoneDefinition to get a full picture of the milestone, which is basically a checklist of things to do in the game. Think of this as GetPublicAdvisors 3.0, for those who used the Destiny 1 API.',
  })

export type DestinyMilestonesDestinyPublicMilestoneSchema = z.infer<
  typeof DestinyMilestonesDestinyPublicMilestoneSchema
>

export const DestinyPlugAvailabilityModeSchema = Schema71Schema

export type DestinyPlugAvailabilityModeSchema = z.infer<typeof DestinyPlugAvailabilityModeSchema>

export const DestinyPlugUiStylesSchema = Schema70Schema

export type DestinyPlugUiStylesSchema = z.infer<typeof DestinyPlugUiStylesSchema>

export const DestinyReportingRequestsDestinyReportOffensePgcrRequestSchema = z
  .object({
    offendingCharacterId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Within the PGCR provided when calling the Reporting endpoint, this should be the character ID of the user that you thought was violating terms of use. They must exist in the PGCR provided.',
      })
      .exactOptional(),
    reasonCategoryHashes: z
      .array(z.uint32())
      .meta({
        description:
          "So you've decided to report someone instead of cursing them and their descendants. Well, okay then. This is the category or categorie(s) of infractions for which you are reporting the user. These are hash identifiers that map to DestinyReportReasonCategoryDefinition entries.",
      })
      .exactOptional(),
    reasonHashes: z
      .array(z.uint32())
      .meta({
        description:
          'If applicable, provide a more specific reason(s) within the general category of problems provided by the reasonHash. This is also an identifier for a reason. All reasonHashes provided must be children of at least one the reasonCategoryHashes provided.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "If you want to report a player causing trouble in a game, this request will let you report that player and the specific PGCR in which the trouble was caused, along with why.\r\nPlease don't do this just because you dislike the person! I mean, I know people will do it anyways, but can you like take a good walk, or put a curse on them or something? Do me a solid and reconsider.\r\nNote that this request object doesn't have the actual PGCR ID nor your Account/Character ID in it. We will infer that information from your authentication information and the PGCR ID that you pass into the URL of the reporting endpoint itself.",
  })

export type DestinyReportingRequestsDestinyReportOffensePgcrRequestSchema = z.infer<
  typeof DestinyReportingRequestsDestinyReportOffensePgcrRequestSchema
>

export const DestinyRequestsActionsDestinyActionRequestSchema = z.object({
  membershipType: z.int32().exactOptional(),
})

export type DestinyRequestsActionsDestinyActionRequestSchema = z.infer<
  typeof DestinyRequestsActionsDestinyActionRequestSchema
>

export const DestinyRequestsActionsDestinyCharacterActionRequestSchema = z.object({
  characterId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  membershipType: z.int32().exactOptional(),
})

export type DestinyRequestsActionsDestinyCharacterActionRequestSchema = z.infer<
  typeof DestinyRequestsActionsDestinyCharacterActionRequestSchema
>

export const Schema102Schema = z
  .union([z.literal('0'), z.literal('1')])
  .meta({
    description:
      'If you look in the DestinyInventoryItemDefinition\'s "sockets" property, you\'ll see that there are two types of sockets: intrinsic, and "socketEntry."\r\nUnfortunately, because Intrinsic sockets are a whole separate array, it is no longer sufficient to know the index into that array to know which socket we\'re talking about. You have to know whether it\'s in the default "socketEntries" or if it\'s in the "intrinsic" list.',
  })

export type Schema102Schema = z.infer<typeof Schema102Schema>

export const DestinyRequestsActionsDestinyInsertPlugsRequestEntrySchema = z
  .object({
    plugItemHash: z
      .uint32()
      .meta({
        description:
          "Plugs are never instanced (except in infusion). So with the hash alone, we should be able to: 1) Infer whether the player actually needs to have the item, or if it's a reusable plug 2) Perform any operation needed to use the Plug, including removing the plug item and running reward sheets.",
      })
      .exactOptional(),
    socketArrayType: z
      .int32()
      .meta({
        description:
          'This property, combined with the socketIndex, tells us which socket we are referring to (since operations can be performed on both Intrinsic and "default" sockets, and they occupy different arrays in the Inventory Item Definition). I know, I know. Don\'t give me that look.',
      })
      .exactOptional(),
    socketIndex: z
      .int32()
      .meta({
        description:
          "The index into the socket array, which identifies the specific socket being operated on. We also need to know the socketArrayType in order to uniquely identify the socket.\r\nDon't point to or try to insert a plug into an infusion socket. It won't work.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents all of the data related to a single plug to be inserted.\r\nNote that, while you *can* point to a socket that represents infusion, you will receive an error if you attempt to do so. Come on guys, let's play nice.",
  })

export type DestinyRequestsActionsDestinyInsertPlugsRequestEntrySchema = z.infer<
  typeof DestinyRequestsActionsDestinyInsertPlugsRequestEntrySchema
>

export const DestinyRequestsActionsDestinyInsertPlugsActionRequestSchema = z.object({
  actionToken: z
    .string()
    .meta({ description: 'Action token provided by the AwaGetActionToken API call.' })
    .exactOptional(),
  characterId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  itemInstanceId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The instance ID of the item having a plug inserted. Only instanced items can have sockets.',
    })
    .exactOptional(),
  membershipType: z.int32().exactOptional(),
  plug: DestinyRequestsActionsDestinyInsertPlugsRequestEntrySchema.meta({
    description: 'The plugs being inserted.',
  }).exactOptional(),
})

export type DestinyRequestsActionsDestinyInsertPlugsActionRequestSchema = z.infer<
  typeof DestinyRequestsActionsDestinyInsertPlugsActionRequestSchema
>

export const DestinyRequestsActionsDestinyInsertPlugsFreeActionRequestSchema = z.object({
  characterId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  itemId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The instance ID of the item for this action request.' })
    .exactOptional(),
  membershipType: z.int32().exactOptional(),
  plug: DestinyRequestsActionsDestinyInsertPlugsRequestEntrySchema.meta({
    description: 'The plugs being inserted.',
  }).exactOptional(),
})

export type DestinyRequestsActionsDestinyInsertPlugsFreeActionRequestSchema = z.infer<
  typeof DestinyRequestsActionsDestinyInsertPlugsFreeActionRequestSchema
>

export const DestinyRequestsActionsDestinyItemActionRequestSchema = z.object({
  characterId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  itemId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The instance ID of the item for this action request.' })
    .exactOptional(),
  membershipType: z.int32().exactOptional(),
})

export type DestinyRequestsActionsDestinyItemActionRequestSchema = z.infer<
  typeof DestinyRequestsActionsDestinyItemActionRequestSchema
>

export const DestinyRequestsActionsDestinyItemSetActionRequestSchema = z.object({
  characterId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  itemIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  membershipType: z.int32().exactOptional(),
})

export type DestinyRequestsActionsDestinyItemSetActionRequestSchema = z.infer<
  typeof DestinyRequestsActionsDestinyItemSetActionRequestSchema
>

export const DestinyRequestsActionsDestinyItemStateRequestSchema = z.object({
  characterId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  itemId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The instance ID of the item for this action request.' })
    .exactOptional(),
  membershipType: z.int32().exactOptional(),
  state: z.boolean().exactOptional(),
})

export type DestinyRequestsActionsDestinyItemStateRequestSchema = z.infer<
  typeof DestinyRequestsActionsDestinyItemStateRequestSchema
>

export const DestinyRequestsActionsDestinyLoadoutActionRequestSchema = z.object({
  characterId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  loadoutIndex: z
    .int32()
    .meta({ description: 'The index of the loadout for this action request.' })
    .exactOptional(),
  membershipType: z.int32().exactOptional(),
})

export type DestinyRequestsActionsDestinyLoadoutActionRequestSchema = z.infer<
  typeof DestinyRequestsActionsDestinyLoadoutActionRequestSchema
>

export const DestinyRequestsActionsDestinyLoadoutUpdateActionRequestSchema = z.object({
  characterId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  colorHash: z.uint32().exactOptional(),
  iconHash: z.uint32().exactOptional(),
  loadoutIndex: z
    .int32()
    .meta({ description: 'The index of the loadout for this action request.' })
    .exactOptional(),
  membershipType: z.int32().exactOptional(),
  nameHash: z.uint32().exactOptional(),
})

export type DestinyRequestsActionsDestinyLoadoutUpdateActionRequestSchema = z.infer<
  typeof DestinyRequestsActionsDestinyLoadoutUpdateActionRequestSchema
>

export const DestinyRequestsActionsDestinyPostmasterTransferRequestSchema = z.object({
  characterId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  itemId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The instance ID of the item for this action request.' })
    .exactOptional(),
  itemReferenceHash: z.uint32().exactOptional(),
  membershipType: z.int32().exactOptional(),
  stackSize: z.int32().exactOptional(),
})

export type DestinyRequestsActionsDestinyPostmasterTransferRequestSchema = z.infer<
  typeof DestinyRequestsActionsDestinyPostmasterTransferRequestSchema
>

export const DestinyRequestsActionsDestinySocketArrayTypeSchema = Schema102Schema

export type DestinyRequestsActionsDestinySocketArrayTypeSchema = z.infer<
  typeof DestinyRequestsActionsDestinySocketArrayTypeSchema
>

export const DestinyRequestsDestinyItemTransferRequestSchema = z.object({
  characterId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  itemId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The instance ID of the item for this action request.' })
    .exactOptional(),
  itemReferenceHash: z.uint32().exactOptional(),
  membershipType: z.int32().exactOptional(),
  stackSize: z.int32().exactOptional(),
  transferToVault: z.boolean().exactOptional(),
})

export type DestinyRequestsDestinyItemTransferRequestSchema = z.infer<
  typeof DestinyRequestsDestinyItemTransferRequestSchema
>

export const SingleComponentResponseOfDestinyCharacterActivitiesComponentSchema = z.object({
  data: DestinyEntitiesCharactersDestinyCharacterActivitiesComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyCharacterActivitiesComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyCharacterActivitiesComponentSchema
>

export const SingleComponentResponseOfDestinyCharacterComponentSchema = z.object({
  data: DestinyEntitiesCharactersDestinyCharacterComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyCharacterComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyCharacterComponentSchema
>

export const SingleComponentResponseOfDestinyCollectiblesComponentSchema = z.object({
  data: DestinyComponentsCollectiblesDestinyCollectiblesComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyCollectiblesComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyCollectiblesComponentSchema
>

export const SingleComponentResponseOfDestinyCurrenciesComponentSchema = z.object({
  data: DestinyComponentsInventoryDestinyCurrenciesComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyCurrenciesComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyCurrenciesComponentSchema
>

export const SingleComponentResponseOfDestinyInventoryComponentSchema = z.object({
  data: DestinyEntitiesInventoryDestinyInventoryComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyInventoryComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyInventoryComponentSchema
>

export const DictionaryComponentResponseOfint64AndDestinyItemInstanceComponentSchema = z.object({
  data: z
    .record(z.string(), DestinyEntitiesItemsDestinyItemInstanceComponentSchema)
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint64AndDestinyItemInstanceComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyItemInstanceComponentSchema
>

export const DictionaryComponentResponseOfint64AndDestinyItemObjectivesComponentSchema = z.object({
  data: z
    .record(z.string(), DestinyEntitiesItemsDestinyItemObjectivesComponentSchema)
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint64AndDestinyItemObjectivesComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyItemObjectivesComponentSchema
>

export const DictionaryComponentResponseOfint64AndDestinyItemPerksComponentSchema = z.object({
  data: z.record(z.string(), DestinyEntitiesItemsDestinyItemPerksComponentSchema).exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint64AndDestinyItemPerksComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyItemPerksComponentSchema
>

export const DictionaryComponentResponseOfint64AndDestinyItemPlugObjectivesComponentSchema =
  z.object({
    data: z
      .record(z.string(), DestinyComponentsItemsDestinyItemPlugObjectivesComponentSchema)
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'If true, this component is disabled.' })
      .exactOptional(),
    privacy: z.int32().exactOptional(),
  })

export type DictionaryComponentResponseOfint64AndDestinyItemPlugObjectivesComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyItemPlugObjectivesComponentSchema
>

export const DictionaryComponentResponseOfuint32AndDestinyItemPlugComponentSchema = z.object({
  data: z.record(z.string(), DestinyComponentsItemsDestinyItemPlugComponentSchema).exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfuint32AndDestinyItemPlugComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfuint32AndDestinyItemPlugComponentSchema
>

export const DictionaryComponentResponseOfint64AndDestinyItemRenderComponentSchema = z.object({
  data: z.record(z.string(), DestinyEntitiesItemsDestinyItemRenderComponentSchema).exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint64AndDestinyItemRenderComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyItemRenderComponentSchema
>

export const DictionaryComponentResponseOfint64AndDestinyItemReusablePlugsComponentSchema =
  z.object({
    data: z
      .record(z.string(), DestinyComponentsItemsDestinyItemReusablePlugsComponentSchema)
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'If true, this component is disabled.' })
      .exactOptional(),
    privacy: z.int32().exactOptional(),
  })

export type DictionaryComponentResponseOfint64AndDestinyItemReusablePlugsComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyItemReusablePlugsComponentSchema
>

export const DictionaryComponentResponseOfint64AndDestinyItemSocketsComponentSchema = z.object({
  data: z.record(z.string(), DestinyEntitiesItemsDestinyItemSocketsComponentSchema).exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint64AndDestinyItemSocketsComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyItemSocketsComponentSchema
>

export const DictionaryComponentResponseOfint64AndDestinyItemStatsComponentSchema = z.object({
  data: z.record(z.string(), DestinyEntitiesItemsDestinyItemStatsComponentSchema).exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint64AndDestinyItemStatsComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyItemStatsComponentSchema
>

export const DictionaryComponentResponseOfint64AndDestinyItemTalentGridComponentSchema = z.object({
  data: z
    .record(z.string(), DestinyEntitiesItemsDestinyItemTalentGridComponentSchema)
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint64AndDestinyItemTalentGridComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyItemTalentGridComponentSchema
>

export const DestinyItemComponentSetOfint64Schema = z.object({
  instances:
    DictionaryComponentResponseOfint64AndDestinyItemInstanceComponentSchema.exactOptional(),
  objectives:
    DictionaryComponentResponseOfint64AndDestinyItemObjectivesComponentSchema.exactOptional(),
  perks: DictionaryComponentResponseOfint64AndDestinyItemPerksComponentSchema.exactOptional(),
  plugObjectives:
    DictionaryComponentResponseOfint64AndDestinyItemPlugObjectivesComponentSchema.exactOptional(),
  plugStates: DictionaryComponentResponseOfuint32AndDestinyItemPlugComponentSchema.exactOptional(),
  renderData: DictionaryComponentResponseOfint64AndDestinyItemRenderComponentSchema.exactOptional(),
  reusablePlugs:
    DictionaryComponentResponseOfint64AndDestinyItemReusablePlugsComponentSchema.exactOptional(),
  sockets: DictionaryComponentResponseOfint64AndDestinyItemSocketsComponentSchema.exactOptional(),
  stats: DictionaryComponentResponseOfint64AndDestinyItemStatsComponentSchema.exactOptional(),
  talentGrids:
    DictionaryComponentResponseOfint64AndDestinyItemTalentGridComponentSchema.exactOptional(),
})

export type DestinyItemComponentSetOfint64Schema = z.infer<
  typeof DestinyItemComponentSetOfint64Schema
>

export const SingleComponentResponseOfDestinyKiosksComponentSchema = z.object({
  data: DestinyComponentsKiosksDestinyKiosksComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyKiosksComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyKiosksComponentSchema
>

export const SingleComponentResponseOfDestinyLoadoutsComponentSchema = z.object({
  data: DestinyComponentsLoadoutsDestinyLoadoutsComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyLoadoutsComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyLoadoutsComponentSchema
>

export const SingleComponentResponseOfDestinyPlugSetsComponentSchema = z.object({
  data: DestinyComponentsPlugSetsDestinyPlugSetsComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyPlugSetsComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyPlugSetsComponentSchema
>

export const SingleComponentResponseOfDestinyPresentationNodesComponentSchema = z.object({
  data: DestinyComponentsPresentationDestinyPresentationNodesComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyPresentationNodesComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyPresentationNodesComponentSchema
>

export const SingleComponentResponseOfDestinyCharacterProgressionComponentSchema = z.object({
  data: DestinyEntitiesCharactersDestinyCharacterProgressionComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyCharacterProgressionComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyCharacterProgressionComponentSchema
>

export const SingleComponentResponseOfDestinyCharacterRecordsComponentSchema = z.object({
  data: DestinyComponentsRecordsDestinyCharacterRecordsComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyCharacterRecordsComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyCharacterRecordsComponentSchema
>

export const SingleComponentResponseOfDestinyCharacterRenderComponentSchema = z.object({
  data: DestinyEntitiesCharactersDestinyCharacterRenderComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyCharacterRenderComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyCharacterRenderComponentSchema
>

export const DictionaryComponentResponseOfuint32AndDestinyItemObjectivesComponentSchema = z.object({
  data: z
    .record(z.string(), DestinyEntitiesItemsDestinyItemObjectivesComponentSchema)
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfuint32AndDestinyItemObjectivesComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfuint32AndDestinyItemObjectivesComponentSchema
>

export const DictionaryComponentResponseOfuint32AndDestinyItemPerksComponentSchema = z.object({
  data: z.record(z.string(), DestinyEntitiesItemsDestinyItemPerksComponentSchema).exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfuint32AndDestinyItemPerksComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfuint32AndDestinyItemPerksComponentSchema
>

export const DestinyBaseItemComponentSetOfuint32Schema = z.object({
  objectives:
    DictionaryComponentResponseOfuint32AndDestinyItemObjectivesComponentSchema.exactOptional(),
  perks: DictionaryComponentResponseOfuint32AndDestinyItemPerksComponentSchema.exactOptional(),
})

export type DestinyBaseItemComponentSetOfuint32Schema = z.infer<
  typeof DestinyBaseItemComponentSetOfuint32Schema
>

export const DestinyResponsesDestinyCharacterResponseSchema = z
  .object({
    activities: SingleComponentResponseOfDestinyCharacterActivitiesComponentSchema.meta({
      description:
        'Activity data - info about current activities available to the player.\r\nCOMPONENT TYPE: CharacterActivities',
    }).exactOptional(),
    character: SingleComponentResponseOfDestinyCharacterComponentSchema.meta({
      description:
        'Base information about the character in question.\r\nCOMPONENT TYPE: Characters',
    }).exactOptional(),
    collectibles: SingleComponentResponseOfDestinyCollectiblesComponentSchema.meta({
      description: 'COMPONENT TYPE: Collectibles',
    }).exactOptional(),
    currencyLookups: SingleComponentResponseOfDestinyCurrenciesComponentSchema.meta({
      description:
        'A "lookup" convenience component that can be used to quickly check if the character has access to items that can be used for purchasing.\r\nCOMPONENT TYPE: CurrencyLookups',
    }).exactOptional(),
    equipment: SingleComponentResponseOfDestinyInventoryComponentSchema.meta({
      description: 'Equipped items on the character.\r\nCOMPONENT TYPE: CharacterEquipment',
    }).exactOptional(),
    inventory: SingleComponentResponseOfDestinyInventoryComponentSchema.meta({
      description:
        'The character-level non-equipped inventory items.\r\nCOMPONENT TYPE: CharacterInventories',
    }).exactOptional(),
    itemComponents: DestinyItemComponentSetOfint64Schema.meta({
      description:
        "The set of components belonging to the player's instanced items.\r\nCOMPONENT TYPE: [See inside the DestinyItemComponentSet contract for component types.]",
    }).exactOptional(),
    kiosks: SingleComponentResponseOfDestinyKiosksComponentSchema.meta({
      description:
        'Items available from Kiosks that are available to this specific character. \r\nCOMPONENT TYPE: Kiosks',
    }).exactOptional(),
    loadouts: SingleComponentResponseOfDestinyLoadoutsComponentSchema.meta({
      description: 'The loadouts available to the character.\r\nCOMPONENT TYPE: CharacterLoadouts',
    }).exactOptional(),
    plugSets: SingleComponentResponseOfDestinyPlugSetsComponentSchema.meta({
      description:
        'When sockets refer to reusable Plug Sets (see DestinyPlugSetDefinition for more info), this is the set of plugs and their states that are scoped to this character.\r\nThis comes back with ItemSockets, as it is needed for a complete picture of the sockets on requested items.\r\nCOMPONENT TYPE: ItemSockets',
    }).exactOptional(),
    presentationNodes: SingleComponentResponseOfDestinyPresentationNodesComponentSchema.meta({
      description: 'COMPONENT TYPE: PresentationNodes',
    }).exactOptional(),
    progressions: SingleComponentResponseOfDestinyCharacterProgressionComponentSchema.meta({
      description:
        'Character progression data, including Milestones.\r\nCOMPONENT TYPE: CharacterProgressions',
    }).exactOptional(),
    records: SingleComponentResponseOfDestinyCharacterRecordsComponentSchema.meta({
      description: 'COMPONENT TYPE: Records',
    }).exactOptional(),
    renderData: SingleComponentResponseOfDestinyCharacterRenderComponentSchema.meta({
      description:
        'Character rendering data - a minimal set of information about equipment and dyes used for rendering.\r\nCOMPONENT TYPE: CharacterRenderData',
    }).exactOptional(),
    uninstancedItemComponents: DestinyBaseItemComponentSetOfuint32Schema.meta({
      description:
        "The set of components belonging to the player's UNinstanced items. Because apparently now those too can have information relevant to the character's state.\r\nCOMPONENT TYPE: [See inside the DestinyItemComponentSet contract for component types.]",
    }).exactOptional(),
  })
  .meta({
    description:
      'The response contract for GetDestinyCharacter, with components that can be returned for character and item-level data.',
  })

export type DestinyResponsesDestinyCharacterResponseSchema = z.infer<
  typeof DestinyResponsesDestinyCharacterResponseSchema
>

export const DictionaryComponentResponseOfuint32AndDestinyItemInstanceComponentSchema = z.object({
  data: z
    .record(z.string(), DestinyEntitiesItemsDestinyItemInstanceComponentSchema)
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfuint32AndDestinyItemInstanceComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfuint32AndDestinyItemInstanceComponentSchema
>

export const DictionaryComponentResponseOfuint32AndDestinyItemPlugObjectivesComponentSchema =
  z.object({
    data: z
      .record(z.string(), DestinyComponentsItemsDestinyItemPlugObjectivesComponentSchema)
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'If true, this component is disabled.' })
      .exactOptional(),
    privacy: z.int32().exactOptional(),
  })

export type DictionaryComponentResponseOfuint32AndDestinyItemPlugObjectivesComponentSchema =
  z.infer<typeof DictionaryComponentResponseOfuint32AndDestinyItemPlugObjectivesComponentSchema>

export const DictionaryComponentResponseOfuint32AndDestinyItemRenderComponentSchema = z.object({
  data: z.record(z.string(), DestinyEntitiesItemsDestinyItemRenderComponentSchema).exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfuint32AndDestinyItemRenderComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfuint32AndDestinyItemRenderComponentSchema
>

export const DictionaryComponentResponseOfuint32AndDestinyItemReusablePlugsComponentSchema =
  z.object({
    data: z
      .record(z.string(), DestinyComponentsItemsDestinyItemReusablePlugsComponentSchema)
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'If true, this component is disabled.' })
      .exactOptional(),
    privacy: z.int32().exactOptional(),
  })

export type DictionaryComponentResponseOfuint32AndDestinyItemReusablePlugsComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfuint32AndDestinyItemReusablePlugsComponentSchema
>

export const DictionaryComponentResponseOfuint32AndDestinyItemSocketsComponentSchema = z.object({
  data: z.record(z.string(), DestinyEntitiesItemsDestinyItemSocketsComponentSchema).exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfuint32AndDestinyItemSocketsComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfuint32AndDestinyItemSocketsComponentSchema
>

export const DictionaryComponentResponseOfuint32AndDestinyItemStatsComponentSchema = z.object({
  data: z.record(z.string(), DestinyEntitiesItemsDestinyItemStatsComponentSchema).exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfuint32AndDestinyItemStatsComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfuint32AndDestinyItemStatsComponentSchema
>

export const DictionaryComponentResponseOfuint32AndDestinyItemTalentGridComponentSchema = z.object({
  data: z
    .record(z.string(), DestinyEntitiesItemsDestinyItemTalentGridComponentSchema)
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfuint32AndDestinyItemTalentGridComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfuint32AndDestinyItemTalentGridComponentSchema
>

export const DestinyItemComponentSetOfuint32Schema = z.object({
  instances:
    DictionaryComponentResponseOfuint32AndDestinyItemInstanceComponentSchema.exactOptional(),
  objectives:
    DictionaryComponentResponseOfuint32AndDestinyItemObjectivesComponentSchema.exactOptional(),
  perks: DictionaryComponentResponseOfuint32AndDestinyItemPerksComponentSchema.exactOptional(),
  plugObjectives:
    DictionaryComponentResponseOfuint32AndDestinyItemPlugObjectivesComponentSchema.exactOptional(),
  plugStates: DictionaryComponentResponseOfuint32AndDestinyItemPlugComponentSchema.exactOptional(),
  renderData:
    DictionaryComponentResponseOfuint32AndDestinyItemRenderComponentSchema.exactOptional(),
  reusablePlugs:
    DictionaryComponentResponseOfuint32AndDestinyItemReusablePlugsComponentSchema.exactOptional(),
  sockets: DictionaryComponentResponseOfuint32AndDestinyItemSocketsComponentSchema.exactOptional(),
  stats: DictionaryComponentResponseOfuint32AndDestinyItemStatsComponentSchema.exactOptional(),
  talentGrids:
    DictionaryComponentResponseOfuint32AndDestinyItemTalentGridComponentSchema.exactOptional(),
})

export type DestinyItemComponentSetOfuint32Schema = z.infer<
  typeof DestinyItemComponentSetOfuint32Schema
>

export const DestinyResponsesDestinyCollectibleNodeDetailResponseSchema = z
  .object({
    collectibleItemComponents: DestinyItemComponentSetOfuint32Schema.meta({
      description:
        "Item components, keyed by the item hash of the items pointed at collectibles found under the requested Presentation Node.\r\nNOTE: I had a lot of hemming and hawing about whether these should be keyed by collectible hash or item hash... but ultimately having it be keyed by item hash meant that UI that already uses DestinyItemComponentSet data wouldn't have to have a special override to do the collectible -> item lookup once you delve into an item's details, and it also meant that you didn't have to remember that the Hash being used as the key for plugSets was different from the Hash being used for the other Dictionaries. As a result, using the Item Hash felt like the least crappy solution.\r\nWe may all come to regret this decision. We will see.\r\nCOMPONENT TYPE: [See inside the DestinyItemComponentSet contract for component types.]",
    }).exactOptional(),
    collectibles: SingleComponentResponseOfDestinyCollectiblesComponentSchema.meta({
      description: 'COMPONENT TYPE: Collectibles',
    }).exactOptional(),
  })
  .meta({
    description:
      'Returns the detailed information about a Collectible Presentation Node and any Collectibles that are direct descendants.',
  })

export type DestinyResponsesDestinyCollectibleNodeDetailResponseSchema = z.infer<
  typeof DestinyResponsesDestinyCollectibleNodeDetailResponseSchema
>

export const DestinyResponsesDestinyErrorProfileSchema = z
  .object({
    errorCode: z
      .int32()
      .meta({
        description:
          'The error that we encountered. You should be able to look up localized text to show to the user for these failures.',
      })
      .exactOptional(),
    infoCard: UserUserInfoCardSchema.meta({
      description:
        "Basic info about the account that failed. Don't expect anything other than membership ID, Membership Type, and displayName to be populated.",
    }).exactOptional(),
  })
  .meta({
    description:
      "If a Destiny Profile can't be returned, but we're pretty certain it's a valid Destiny account, this will contain as much info as we can get about the profile for your use.\r\nAssume that the most you'll get is the Error Code, the Membership Type and the Membership ID.",
  })

export type DestinyResponsesDestinyErrorProfileSchema = z.infer<
  typeof DestinyResponsesDestinyErrorProfileSchema
>

export const SingleComponentResponseOfDestinyItemInstanceComponentSchema = z.object({
  data: DestinyEntitiesItemsDestinyItemInstanceComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyItemInstanceComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyItemInstanceComponentSchema
>

export const SingleComponentResponseOfDestinyItemComponentSchema = z.object({
  data: DestinyEntitiesItemsDestinyItemComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyItemComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyItemComponentSchema
>

export const SingleComponentResponseOfDestinyItemObjectivesComponentSchema = z.object({
  data: DestinyEntitiesItemsDestinyItemObjectivesComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyItemObjectivesComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyItemObjectivesComponentSchema
>

export const SingleComponentResponseOfDestinyItemPerksComponentSchema = z.object({
  data: DestinyEntitiesItemsDestinyItemPerksComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyItemPerksComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyItemPerksComponentSchema
>

export const SingleComponentResponseOfDestinyItemPlugObjectivesComponentSchema = z.object({
  data: DestinyComponentsItemsDestinyItemPlugObjectivesComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyItemPlugObjectivesComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyItemPlugObjectivesComponentSchema
>

export const SingleComponentResponseOfDestinyItemRenderComponentSchema = z.object({
  data: DestinyEntitiesItemsDestinyItemRenderComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyItemRenderComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyItemRenderComponentSchema
>

export const SingleComponentResponseOfDestinyItemReusablePlugsComponentSchema = z.object({
  data: DestinyComponentsItemsDestinyItemReusablePlugsComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyItemReusablePlugsComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyItemReusablePlugsComponentSchema
>

export const SingleComponentResponseOfDestinyItemSocketsComponentSchema = z.object({
  data: DestinyEntitiesItemsDestinyItemSocketsComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyItemSocketsComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyItemSocketsComponentSchema
>

export const SingleComponentResponseOfDestinyItemStatsComponentSchema = z.object({
  data: DestinyEntitiesItemsDestinyItemStatsComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyItemStatsComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyItemStatsComponentSchema
>

export const SingleComponentResponseOfDestinyItemTalentGridComponentSchema = z.object({
  data: DestinyEntitiesItemsDestinyItemTalentGridComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyItemTalentGridComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyItemTalentGridComponentSchema
>

export const DestinyResponsesDestinyItemResponseSchema = z
  .object({
    characterId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'If the item is on a character, this will return the ID of the character that is holding the item.',
      })
      .exactOptional(),
    instance: SingleComponentResponseOfDestinyItemInstanceComponentSchema.meta({
      description: 'Basic instance data for the item.\r\nCOMPONENT TYPE: ItemInstances',
    }).exactOptional(),
    item: SingleComponentResponseOfDestinyItemComponentSchema.meta({
      description:
        'Common data for the item relevant to its non-instanced properties.\r\nCOMPONENT TYPE: ItemCommonData',
    }).exactOptional(),
    objectives: SingleComponentResponseOfDestinyItemObjectivesComponentSchema.meta({
      description:
        "Information specifically about the item's objectives.\r\nCOMPONENT TYPE: ItemObjectives",
    }).exactOptional(),
    perks: SingleComponentResponseOfDestinyItemPerksComponentSchema.meta({
      description:
        'Information specifically about the perks currently active on the item.\r\nCOMPONENT TYPE: ItemPerks',
    }).exactOptional(),
    plugObjectives: SingleComponentResponseOfDestinyItemPlugObjectivesComponentSchema.meta({
      description:
        "Information about objectives on Plugs for a given item. See the component's documentation for more info.\r\nCOMPONENT TYPE: ItemPlugObjectives",
    }).exactOptional(),
    renderData: SingleComponentResponseOfDestinyItemRenderComponentSchema.meta({
      description:
        'Information about how to render the item in 3D.\r\nCOMPONENT TYPE: ItemRenderData',
    }).exactOptional(),
    reusablePlugs: SingleComponentResponseOfDestinyItemReusablePlugsComponentSchema.meta({
      description:
        'Information about the Reusable Plugs for sockets on an item. These are plugs that you can insert into the given socket regardless of if you actually own an instance of that plug: they are logic-driven plugs rather than inventory-driven.\r\n These may need to be combined with Plug Set component data to get a full picture of available plugs on a given socket.\r\n COMPONENT TYPE: ItemReusablePlugs',
    }).exactOptional(),
    sockets: SingleComponentResponseOfDestinyItemSocketsComponentSchema.meta({
      description:
        'Information about the sockets of the item: which are currently active, what potential sockets you could have and the stats/abilities/perks you can gain from them.\r\nCOMPONENT TYPE: ItemSockets',
    }).exactOptional(),
    stats: SingleComponentResponseOfDestinyItemStatsComponentSchema.meta({
      description:
        'Information about the computed stats of the item: power, defense, etc...\r\nCOMPONENT TYPE: ItemStats',
    }).exactOptional(),
    talentGrid: SingleComponentResponseOfDestinyItemTalentGridComponentSchema.meta({
      description:
        'Information about the talent grid attached to the item. Talent nodes can provide a variety of benefits and abilities, and in Destiny 2 are used almost exclusively for the character\'s "Builds".\r\nCOMPONENT TYPE: ItemTalentGrids',
    }).exactOptional(),
  })
  .meta({
    description:
      'The response object for retrieving an individual instanced item. None of these components are relevant for an item that doesn\'t have an "itemInstanceId": for those, get your information from the DestinyInventoryDefinition.',
  })

export type DestinyResponsesDestinyItemResponseSchema = z.infer<
  typeof DestinyResponsesDestinyItemResponseSchema
>

export const DestinyResponsesDestinyItemChangeResponseSchema = z.object({
  addedInventoryItems: z
    .array(DestinyEntitiesItemsDestinyItemComponentSchema)
    .meta({
      description: 'Items that appeared in the inventory possibly as a result of an action.',
    })
    .exactOptional(),
  item: DestinyResponsesDestinyItemResponseSchema.exactOptional(),
  removedInventoryItems: z
    .array(DestinyEntitiesItemsDestinyItemComponentSchema)
    .meta({
      description: 'Items that disappeared from the inventory possibly as a result of an action.',
    })
    .exactOptional(),
})

export type DestinyResponsesDestinyItemChangeResponseSchema = z.infer<
  typeof DestinyResponsesDestinyItemChangeResponseSchema
>

export const DestinyResponsesDestinyProfileUserInfoCardSchema = z.object({
  applicableMembershipTypes: z
    .array(
      z
        .int32()
        .meta({
          description:
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        }),
    )
    .meta({
      description:
        'The list of Membership Types indicating the platforms on which this Membership can be used.\r\n Not in Cross Save = its original membership type. Cross Save Primary = Any membership types it is overridding, and its original membership type Cross Save Overridden = Empty list',
    })
    .exactOptional(),
  bungieGlobalDisplayName: z
    .string()
    .meta({ description: 'The bungie global display name, if set.' })
    .exactOptional(),
  bungieGlobalDisplayNameCode: z
    .int()
    .meta({ description: 'The bungie global display name code, if set.' })
    .exactOptional(),
  crossSaveOverride: z
    .int32()
    .meta({
      description:
        'If there is a cross save override in effect, this value will tell you the type that is overridding this one.',
    })
    .exactOptional(),
  dateLastPlayed: z.iso.datetime({ offset: true }).exactOptional(),
  displayName: z
    .string()
    .meta({
      description:
        'Display Name the player has chosen for themselves. The display name is optional when the data type is used as input to a platform API.',
    })
    .exactOptional(),
  iconPath: z.string().meta({ description: 'URL the Icon if available.' }).exactOptional(),
  isCrossSavePrimary: z
    .boolean()
    .meta({
      description:
        'If true, this account is hooked up as the "Primary" cross save account for one or more platforms.',
    })
    .exactOptional(),
  isOverridden: z
    .boolean()
    .meta({
      description:
        'If this profile is being overridden/obscured by Cross Save, this will be set to true. We will still return the profile for display purposes where users need to know the info: it is up to any given area of the app/site to determine if this profile should still be shown.',
    })
    .exactOptional(),
  isPublic: z
    .boolean()
    .meta({ description: 'If True, this is a public user membership.' })
    .exactOptional(),
  membershipId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Membership ID as they user is known in the Accounts service' })
    .exactOptional(),
  membershipType: z
    .int32()
    .meta({ description: 'Type of the membership. Not necessarily the native type.' })
    .exactOptional(),
  platformSilver: DestinyComponentsInventoryDestinyPlatformSilverComponentSchema.meta({
    description:
      'This is the silver available on this Profile across any platforms on which they have purchased silver.\r\n This is only available if you are requesting yourself.',
  }).exactOptional(),
  supplementalDisplayName: z
    .string()
    .meta({
      description:
        'A platform specific additional display name - ex: psn Real Name, bnet Unique Name, etc.',
    })
    .exactOptional(),
  unpairedGameVersions: z
    .union([
      z.literal('0'),
      z.literal('1'),
      z.literal('2'),
      z.literal('4'),
      z.literal('8'),
      z.literal('16'),
      z.literal('32'),
      z.literal('64'),
      z.literal('128'),
      z.literal('256'),
      z.literal('512'),
    ])
    .meta({
      description:
        "If this profile is not in a cross save pairing, this will return the game versions that we believe this profile has access to.\r\n For the time being, we will not return this information for any membership that is in a cross save pairing. The gist is that, once the pairing occurs, we do not currently have a consistent way to get that information for the profile's original Platform, and thus gameVersions would be too inconsistent (based on the last platform they happened to play on) for the info to be useful.\r\n If we ever can get this data, this field will be deprecated and replaced with data on the DestinyLinkedProfileResponse itself, with game versions per linked Platform. But since we can't get that, we have this as a stop-gap measure for getting the data in the only situation that we currently need it.",
    })
    .exactOptional(),
})

export type DestinyResponsesDestinyProfileUserInfoCardSchema = z.infer<
  typeof DestinyResponsesDestinyProfileUserInfoCardSchema
>

export const DestinyResponsesDestinyLinkedProfilesResponseSchema = z
  .object({
    bnetMembership: UserUserInfoCardSchema.meta({
      description:
        "If the requested membership had a linked Bungie.Net membership ID, this is the basic information about that BNet account.\r\nI know, Tetron; I know this is mixing UserServices concerns with DestinyServices concerns. But it's so damn convenient! https://www.youtube.com/watch?v=X5R-bB-gKVI",
    }).exactOptional(),
    profiles: z
      .array(DestinyResponsesDestinyProfileUserInfoCardSchema)
      .meta({
        description:
          'Any Destiny account for whom we could successfully pull characters will be returned here, as the Platform-level summary of user data. (no character data, no Destiny account data other than the Membership ID and Type so you can make further queries)',
      })
      .exactOptional(),
    profilesWithErrors: z
      .array(DestinyResponsesDestinyErrorProfileSchema)
      .meta({
        description:
          'This is brief summary info for profiles that we believe have valid Destiny info, but who failed to return data for some other reason and thus we know that subsequent calls for their info will also fail.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'I know what you seek. You seek linked accounts. Found them, you have.\r\nThis contract returns a minimal amount of data about Destiny Accounts that are linked through your Bungie.Net account. We will not return accounts in this response whose',
  })

export type DestinyResponsesDestinyLinkedProfilesResponseSchema = z.infer<
  typeof DestinyResponsesDestinyLinkedProfilesResponseSchema
>

export const DictionaryComponentResponseOfint64AndDestinyCharacterActivitiesComponentSchema =
  z.object({
    data: z
      .record(z.string(), DestinyEntitiesCharactersDestinyCharacterActivitiesComponentSchema)
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'If true, this component is disabled.' })
      .exactOptional(),
    privacy: z.int32().exactOptional(),
  })

export type DictionaryComponentResponseOfint64AndDestinyCharacterActivitiesComponentSchema =
  z.infer<typeof DictionaryComponentResponseOfint64AndDestinyCharacterActivitiesComponentSchema>

export const DictionaryComponentResponseOfint64AndDestinyCollectiblesComponentSchema = z.object({
  data: z
    .record(z.string(), DestinyComponentsCollectiblesDestinyCollectiblesComponentSchema)
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint64AndDestinyCollectiblesComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyCollectiblesComponentSchema
>

export const DictionaryComponentResponseOfint64AndDestinyCraftablesComponentSchema = z.object({
  data: z
    .record(z.string(), DestinyComponentsCraftablesDestinyCraftablesComponentSchema)
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint64AndDestinyCraftablesComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyCraftablesComponentSchema
>

export const DictionaryComponentResponseOfint64AndDestinyCurrenciesComponentSchema = z.object({
  data: z
    .record(z.string(), DestinyComponentsInventoryDestinyCurrenciesComponentSchema)
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint64AndDestinyCurrenciesComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyCurrenciesComponentSchema
>

export const DictionaryComponentResponseOfint64AndDestinyInventoryComponentSchema = z.object({
  data: z
    .record(z.string(), DestinyEntitiesInventoryDestinyInventoryComponentSchema)
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint64AndDestinyInventoryComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyInventoryComponentSchema
>

export const DictionaryComponentResponseOfint64AndDestinyKiosksComponentSchema = z.object({
  data: z.record(z.string(), DestinyComponentsKiosksDestinyKiosksComponentSchema).exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint64AndDestinyKiosksComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyKiosksComponentSchema
>

export const DictionaryComponentResponseOfint64AndDestinyLoadoutsComponentSchema = z.object({
  data: z
    .record(z.string(), DestinyComponentsLoadoutsDestinyLoadoutsComponentSchema)
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint64AndDestinyLoadoutsComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyLoadoutsComponentSchema
>

export const DictionaryComponentResponseOfint64AndDestinyPlugSetsComponentSchema = z.object({
  data: z
    .record(z.string(), DestinyComponentsPlugSetsDestinyPlugSetsComponentSchema)
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint64AndDestinyPlugSetsComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyPlugSetsComponentSchema
>

export const DictionaryComponentResponseOfint64AndDestinyPresentationNodesComponentSchema =
  z.object({
    data: z
      .record(z.string(), DestinyComponentsPresentationDestinyPresentationNodesComponentSchema)
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'If true, this component is disabled.' })
      .exactOptional(),
    privacy: z.int32().exactOptional(),
  })

export type DictionaryComponentResponseOfint64AndDestinyPresentationNodesComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyPresentationNodesComponentSchema
>

export const DictionaryComponentResponseOfint64AndDestinyCharacterProgressionComponentSchema =
  z.object({
    data: z
      .record(z.string(), DestinyEntitiesCharactersDestinyCharacterProgressionComponentSchema)
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'If true, this component is disabled.' })
      .exactOptional(),
    privacy: z.int32().exactOptional(),
  })

export type DictionaryComponentResponseOfint64AndDestinyCharacterProgressionComponentSchema =
  z.infer<typeof DictionaryComponentResponseOfint64AndDestinyCharacterProgressionComponentSchema>

export const DictionaryComponentResponseOfint64AndDestinyCharacterRecordsComponentSchema = z.object(
  {
    data: z
      .record(z.string(), DestinyComponentsRecordsDestinyCharacterRecordsComponentSchema)
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'If true, this component is disabled.' })
      .exactOptional(),
    privacy: z.int32().exactOptional(),
  },
)

export type DictionaryComponentResponseOfint64AndDestinyCharacterRecordsComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyCharacterRecordsComponentSchema
>

export const DictionaryComponentResponseOfint64AndDestinyCharacterRenderComponentSchema = z.object({
  data: z
    .record(z.string(), DestinyEntitiesCharactersDestinyCharacterRenderComponentSchema)
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint64AndDestinyCharacterRenderComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyCharacterRenderComponentSchema
>

export const DictionaryComponentResponseOfint64AndDestinyStringVariablesComponentSchema = z.object({
  data: z
    .record(z.string(), DestinyComponentsStringVariablesDestinyStringVariablesComponentSchema)
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint64AndDestinyStringVariablesComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyStringVariablesComponentSchema
>

export const DictionaryComponentResponseOfint64AndDestinyCharacterComponentSchema = z.object({
  data: z
    .record(z.string(), DestinyEntitiesCharactersDestinyCharacterComponentSchema)
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint64AndDestinyCharacterComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint64AndDestinyCharacterComponentSchema
>

export const SingleComponentResponseOfDestinyMetricsComponentSchema = z.object({
  data: DestinyComponentsMetricsDestinyMetricsComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyMetricsComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyMetricsComponentSchema
>

export const SingleComponentResponseOfDestinyPlatformSilverComponentSchema = z.object({
  data: DestinyComponentsInventoryDestinyPlatformSilverComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyPlatformSilverComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyPlatformSilverComponentSchema
>

export const SingleComponentResponseOfDestinyProfileComponentSchema = z.object({
  data: DestinyEntitiesProfilesDestinyProfileComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyProfileComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyProfileComponentSchema
>

export const SingleComponentResponseOfDestinyProfileCollectiblesComponentSchema = z.object({
  data: DestinyComponentsCollectiblesDestinyProfileCollectiblesComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyProfileCollectiblesComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyProfileCollectiblesComponentSchema
>

export const SingleComponentResponseOfDestinySocialCommendationsComponentSchema = z.object({
  data: DestinyComponentsSocialDestinySocialCommendationsComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinySocialCommendationsComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinySocialCommendationsComponentSchema
>

export const SingleComponentResponseOfDestinyProfileProgressionComponentSchema = z.object({
  data: DestinyComponentsProfilesDestinyProfileProgressionComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyProfileProgressionComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyProfileProgressionComponentSchema
>

export const SingleComponentResponseOfDestinyProfileRecordsComponentSchema = z.object({
  data: DestinyComponentsRecordsDestinyProfileRecordsComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyProfileRecordsComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyProfileRecordsComponentSchema
>

export const SingleComponentResponseOfDestinyStringVariablesComponentSchema = z.object({
  data: DestinyComponentsStringVariablesDestinyStringVariablesComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyStringVariablesComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyStringVariablesComponentSchema
>

export const SingleComponentResponseOfDestinyProfileTransitoryComponentSchema = z.object({
  data: DestinyComponentsProfilesDestinyProfileTransitoryComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyProfileTransitoryComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyProfileTransitoryComponentSchema
>

export const SingleComponentResponseOfDestinyVendorReceiptsComponentSchema = z.object({
  data: DestinyEntitiesProfilesDestinyVendorReceiptsComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyVendorReceiptsComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyVendorReceiptsComponentSchema
>

export const DestinyResponsesDestinyProfileResponseSchema = z
  .object({
    characterActivities:
      DictionaryComponentResponseOfint64AndDestinyCharacterActivitiesComponentSchema.meta({
        description:
          "Character activity data - the activities available to this character and its status, keyed by the Character's Id.\r\nCOMPONENT TYPE: CharacterActivities",
      }).exactOptional(),
    characterCollectibles:
      DictionaryComponentResponseOfint64AndDestinyCollectiblesComponentSchema.meta({
        description: 'COMPONENT TYPE: Collectibles',
      }).exactOptional(),
    characterCraftables: DictionaryComponentResponseOfint64AndDestinyCraftablesComponentSchema.meta(
      { description: 'COMPONENT TYPE: Craftables' },
    ).exactOptional(),
    characterCurrencyLookups:
      DictionaryComponentResponseOfint64AndDestinyCurrenciesComponentSchema.meta({
        description:
          'A "lookup" convenience component that can be used to quickly check if the character has access to items that can be used for purchasing.\r\nCOMPONENT TYPE: CurrencyLookups',
      }).exactOptional(),
    characterEquipment: DictionaryComponentResponseOfint64AndDestinyInventoryComponentSchema.meta({
      description:
        "The character's equipped items, keyed by the Character's Id.\r\nCOMPONENT TYPE: CharacterEquipment",
    }).exactOptional(),
    characterInventories: DictionaryComponentResponseOfint64AndDestinyInventoryComponentSchema.meta(
      {
        description:
          "The character-level non-equipped inventory items, keyed by the Character's Id.\r\nCOMPONENT TYPE: CharacterInventories",
      },
    ).exactOptional(),
    characterKiosks: DictionaryComponentResponseOfint64AndDestinyKiosksComponentSchema.meta({
      description:
        "Items available from Kiosks that are available to a specific character as opposed to the account as a whole. It must be combined with data from the profileKiosks property to get a full picture of the character's available items to check out of a kiosk.\r\nThis component returns information about what Kiosk items are available to you on a *Character* level. Usually, kiosk items will be earned for the entire Profile (all characters) at once. To find those, look in the profileKiosks property.\r\nCOMPONENT TYPE: Kiosks",
    }).exactOptional(),
    characterLoadouts: DictionaryComponentResponseOfint64AndDestinyLoadoutsComponentSchema.meta({
      description:
        "The character loadouts, keyed by the Character's Id.\r\nCOMPONENT TYPE: CharacterLoadouts",
    }).exactOptional(),
    characterPlugSets: DictionaryComponentResponseOfint64AndDestinyPlugSetsComponentSchema.meta({
      description:
        'When sockets refer to reusable Plug Sets (see DestinyPlugSetDefinition for more info), this is the set of plugs and their states, per character, that are character-scoped.\r\nThis comes back with ItemSockets, as it is needed for a complete picture of the sockets on requested items.\r\nCOMPONENT TYPE: ItemSockets',
    }).exactOptional(),
    characterPresentationNodes:
      DictionaryComponentResponseOfint64AndDestinyPresentationNodesComponentSchema.meta({
        description: 'COMPONENT TYPE: PresentationNodes',
      }).exactOptional(),
    characterProgressions:
      DictionaryComponentResponseOfint64AndDestinyCharacterProgressionComponentSchema.meta({
        description:
          "Character-level progression data, keyed by the Character's Id.\r\nCOMPONENT TYPE: CharacterProgressions",
      }).exactOptional(),
    characterRecords:
      DictionaryComponentResponseOfint64AndDestinyCharacterRecordsComponentSchema.meta({
        description: 'COMPONENT TYPE: Records',
      }).exactOptional(),
    characterRenderData:
      DictionaryComponentResponseOfint64AndDestinyCharacterRenderComponentSchema.meta({
        description:
          "Character rendering data - a minimal set of info needed to render a character in 3D - keyed by the Character's Id.\r\nCOMPONENT TYPE: CharacterRenderData",
      }).exactOptional(),
    characterStringVariables:
      DictionaryComponentResponseOfint64AndDestinyStringVariablesComponentSchema.meta({
        description: 'COMPONENT TYPE: StringVariables',
      }).exactOptional(),
    characterUninstancedItemComponents: z
      .record(z.string(), DestinyBaseItemComponentSetOfuint32Schema)
      .meta({
        description:
          "Do you ever get the feeling that a system was designed *too* flexibly? That it can be used in so many different ways that you end up being unable to provide an easy to use abstraction for the mess that's happening under the surface?\r\nLet's talk about character-specific data that might be related to items without instances. These two statements are totally unrelated, I promise.\r\nAt some point during D2, it was decided that items - such as Bounties - could be given to characters and *not* have instance data, but that *could* display and even use relevant state information on your account and character.\r\nUp to now, any item that had meaningful dependencies on character or account state had to be instanced, and thus \"itemComponents\" was all that you needed: it was keyed by item's instance IDs and provided the stateful information you needed inside.\r\nUnfortunately, we don't live in such a magical world anymore. This is information held on a per-character basis about non-instanced items that the characters have in their inventory - or that reference character-specific state information even if it's in Account-level inventory - and the values related to that item's state in relation to the given character.\r\nTo give a concrete example, look at a Moments of Triumph bounty. They exist in a character's inventory, and show/care about a character's progression toward completing the bounty. But the bounty itself is a non-instanced item, like a mod or a currency. This returns that data for the characters who have the bounty in their inventory.\r\nI'm not crying, you're crying Okay we're both crying but it's going to be okay I promise Actually I shouldn't promise that, I don't know if it's going to be okay",
      })
      .exactOptional(),
    characters: DictionaryComponentResponseOfint64AndDestinyCharacterComponentSchema.meta({
      description:
        'Basic information about each character, keyed by the CharacterId.\r\nCOMPONENT TYPE: Characters',
    }).exactOptional(),
    itemComponents: DestinyItemComponentSetOfint64Schema.meta({
      description:
        "Information about instanced items across all returned characters, keyed by the item's instance ID.\r\nCOMPONENT TYPE: [See inside the DestinyItemComponentSet contract for component types.]",
    }).exactOptional(),
    metrics: SingleComponentResponseOfDestinyMetricsComponentSchema.meta({
      description: 'COMPONENT TYPE: Metrics',
    }).exactOptional(),
    platformSilver: SingleComponentResponseOfDestinyPlatformSilverComponentSchema.meta({
      description:
        'Silver quantities for any platform on which this Profile plays destiny.\r\n COMPONENT TYPE: PlatformSilver',
    }).exactOptional(),
    profile: SingleComponentResponseOfDestinyProfileComponentSchema.meta({
      description:
        'The basic information about the Destiny Profile (formerly "Account").\r\nCOMPONENT TYPE: Profiles',
    }).exactOptional(),
    profileCollectibles: SingleComponentResponseOfDestinyProfileCollectiblesComponentSchema.meta({
      description: 'COMPONENT TYPE: Collectibles',
    }).exactOptional(),
    profileCommendations: SingleComponentResponseOfDestinySocialCommendationsComponentSchema.meta({
      description: 'COMPONENT TYPE: SocialCommendations',
    }).exactOptional(),
    profileCurrencies: SingleComponentResponseOfDestinyInventoryComponentSchema.meta({
      description:
        'The profile-level currencies owned by the Destiny Profile.\r\nCOMPONENT TYPE: ProfileCurrencies',
    }).exactOptional(),
    profileInventory: SingleComponentResponseOfDestinyInventoryComponentSchema.meta({
      description:
        'The profile-level inventory of the Destiny Profile.\r\nCOMPONENT TYPE: ProfileInventories',
    }).exactOptional(),
    profileKiosks: SingleComponentResponseOfDestinyKiosksComponentSchema.meta({
      description:
        'Items available from Kiosks that are available Profile-wide (i.e. across all characters)\r\nThis component returns information about what Kiosk items are available to you on a *Profile* level. It is theoretically possible for Kiosks to have items gated by specific Character as well. If you ever have those, you will find them on the characterKiosks property.\r\nCOMPONENT TYPE: Kiosks',
    }).exactOptional(),
    profilePlugSets: SingleComponentResponseOfDestinyPlugSetsComponentSchema.meta({
      description:
        'When sockets refer to reusable Plug Sets (see DestinyPlugSetDefinition for more info), this is the set of plugs and their states that are profile-scoped.\r\nThis comes back with ItemSockets, as it is needed for a complete picture of the sockets on requested items.\r\nCOMPONENT TYPE: ItemSockets',
    }).exactOptional(),
    profilePresentationNodes: SingleComponentResponseOfDestinyPresentationNodesComponentSchema.meta(
      { description: 'COMPONENT TYPE: PresentationNodes' },
    ).exactOptional(),
    profileProgression: SingleComponentResponseOfDestinyProfileProgressionComponentSchema.meta({
      description:
        'When we have progression information - such as Checklists - that may apply profile-wide, it will be returned here rather than in the per-character progression data.\r\nCOMPONENT TYPE: ProfileProgression',
    }).exactOptional(),
    profileRecords: SingleComponentResponseOfDestinyProfileRecordsComponentSchema.meta({
      description: 'COMPONENT TYPE: Records',
    }).exactOptional(),
    profileStringVariables: SingleComponentResponseOfDestinyStringVariablesComponentSchema.meta({
      description: 'COMPONENT TYPE: StringVariables',
    }).exactOptional(),
    profileTransitoryData: SingleComponentResponseOfDestinyProfileTransitoryComponentSchema.meta({
      description: 'COMPONENT TYPE: Transitory',
    }).exactOptional(),
    responseMintedTimestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Records the timestamp of when most components were last generated from the world server source. Unless the component type is specified in the documentation for secondaryComponentsMintedTimestamp, this value is sufficient to do data freshness.',
      })
      .exactOptional(),
    secondaryComponentsMintedTimestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Some secondary components are not tracked in the primary response timestamp and have their timestamp tracked here. If your component is any of the following, this field is where you will find your timestamp value:\r\n PresentationNodes, Records, Collectibles, Metrics, StringVariables, Craftables, Transitory\r\n All other component types may use the primary timestamp property.',
      })
      .exactOptional(),
    vendorReceipts: SingleComponentResponseOfDestinyVendorReceiptsComponentSchema.meta({
      description:
        "Recent, refundable purchases you have made from vendors. When will you use it? Couldn't say...\r\nCOMPONENT TYPE: VendorReceipts",
    }).exactOptional(),
  })
  .meta({
    description:
      'The response for GetDestinyProfile, with components for character and item-level data.',
  })

export type DestinyResponsesDestinyProfileResponseSchema = z.infer<
  typeof DestinyResponsesDestinyProfileResponseSchema
>

export const DictionaryComponentResponseOfuint32AndDestinyVendorCategoriesComponentSchema =
  z.object({
    data: z
      .record(z.string(), DestinyEntitiesVendorsDestinyVendorCategoriesComponentSchema)
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'If true, this component is disabled.' })
      .exactOptional(),
    privacy: z.int32().exactOptional(),
  })

export type DictionaryComponentResponseOfuint32AndDestinyVendorCategoriesComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfuint32AndDestinyVendorCategoriesComponentSchema
>

export const DestinyResponsesPublicDestinyVendorSaleItemSetComponentSchema = z.object({
  saleItems: z
    .record(z.string(), DestinyComponentsVendorsDestinyPublicVendorSaleItemComponentSchema)
    .exactOptional(),
})

export type DestinyResponsesPublicDestinyVendorSaleItemSetComponentSchema = z.infer<
  typeof DestinyResponsesPublicDestinyVendorSaleItemSetComponentSchema
>

export const DictionaryComponentResponseOfuint32AndPublicDestinyVendorSaleItemSetComponentSchema =
  z.object({
    data: z
      .record(z.string(), DestinyResponsesPublicDestinyVendorSaleItemSetComponentSchema)
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'If true, this component is disabled.' })
      .exactOptional(),
    privacy: z.int32().exactOptional(),
  })

export type DictionaryComponentResponseOfuint32AndPublicDestinyVendorSaleItemSetComponentSchema =
  z.infer<
    typeof DictionaryComponentResponseOfuint32AndPublicDestinyVendorSaleItemSetComponentSchema
  >

export const SingleComponentResponseOfDestinyVendorGroupComponentSchema = z.object({
  data: DestinyComponentsVendorsDestinyVendorGroupComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyVendorGroupComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyVendorGroupComponentSchema
>

export const DictionaryComponentResponseOfuint32AndDestinyPublicVendorComponentSchema = z.object({
  data: z
    .record(z.string(), DestinyComponentsVendorsDestinyPublicVendorComponentSchema)
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfuint32AndDestinyPublicVendorComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfuint32AndDestinyPublicVendorComponentSchema
>

export const DestinyResponsesDestinyPublicVendorsResponseSchema = z
  .object({
    categories: DictionaryComponentResponseOfuint32AndDestinyVendorCategoriesComponentSchema.meta({
      description:
        'Categories that the vendor has available, and references to the sales therein. These are keyed by the Vendor Hash, so you will get one Categories Component per vendor returned.\r\nCOMPONENT TYPE: VendorCategories',
    }).exactOptional(),
    sales: DictionaryComponentResponseOfuint32AndPublicDestinyVendorSaleItemSetComponentSchema.meta(
      {
        description:
          "Sales, keyed by the vendorItemIndex of the item being sold. These are keyed by the Vendor Hash, so you will get one Sale Item Set Component per vendor returned.\r\nNote that within the Sale Item Set component, the sales are themselves keyed by the vendorSaleIndex, so you can relate it to the corrent sale item definition within the Vendor's definition.\r\nCOMPONENT TYPE: VendorSales",
      },
    ).exactOptional(),
    stringVariables: SingleComponentResponseOfDestinyStringVariablesComponentSchema.meta({
      description:
        'A set of string variable values by hash for a public vendors context.\r\nCOMPONENT TYPE: StringVariables',
    }).exactOptional(),
    vendorGroups: SingleComponentResponseOfDestinyVendorGroupComponentSchema.meta({
      description:
        'For Vendors being returned, this will give you the information you need to group them and order them in the same way that the Bungie Companion app performs grouping. It will automatically be returned if you request the Vendors component.\r\nCOMPONENT TYPE: Vendors',
    }).exactOptional(),
    vendors: DictionaryComponentResponseOfuint32AndDestinyPublicVendorComponentSchema.meta({
      description:
        'The base properties of the vendor. These are keyed by the Vendor Hash, so you will get one Vendor Component per vendor returned.\r\nCOMPONENT TYPE: Vendors',
    }).exactOptional(),
  })
  .meta({
    description:
      "A response containing all valid components for the public Vendors endpoint.\r\n It is a decisively smaller subset of data compared to what we can get when we know the specific user making the request.\r\n If you want any of the other data - item details, whether or not you can buy it, etc... you'll have to call in the context of a character. I know, sad but true.",
  })

export type DestinyResponsesDestinyPublicVendorsResponseSchema = z.infer<
  typeof DestinyResponsesDestinyPublicVendorsResponseSchema
>

export const SingleComponentResponseOfDestinyVendorCategoriesComponentSchema = z.object({
  data: DestinyEntitiesVendorsDestinyVendorCategoriesComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyVendorCategoriesComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyVendorCategoriesComponentSchema
>

export const DictionaryComponentResponseOfint32AndDestinyItemInstanceComponentSchema = z.object({
  data: z
    .record(z.string(), DestinyEntitiesItemsDestinyItemInstanceComponentSchema)
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint32AndDestinyItemInstanceComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint32AndDestinyItemInstanceComponentSchema
>

export const DictionaryComponentResponseOfint32AndDestinyItemObjectivesComponentSchema = z.object({
  data: z
    .record(z.string(), DestinyEntitiesItemsDestinyItemObjectivesComponentSchema)
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint32AndDestinyItemObjectivesComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint32AndDestinyItemObjectivesComponentSchema
>

export const DictionaryComponentResponseOfint32AndDestinyItemPerksComponentSchema = z.object({
  data: z.record(z.string(), DestinyEntitiesItemsDestinyItemPerksComponentSchema).exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint32AndDestinyItemPerksComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint32AndDestinyItemPerksComponentSchema
>

export const DictionaryComponentResponseOfint32AndDestinyItemPlugObjectivesComponentSchema =
  z.object({
    data: z
      .record(z.string(), DestinyComponentsItemsDestinyItemPlugObjectivesComponentSchema)
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'If true, this component is disabled.' })
      .exactOptional(),
    privacy: z.int32().exactOptional(),
  })

export type DictionaryComponentResponseOfint32AndDestinyItemPlugObjectivesComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint32AndDestinyItemPlugObjectivesComponentSchema
>

export const DictionaryComponentResponseOfint32AndDestinyItemRenderComponentSchema = z.object({
  data: z.record(z.string(), DestinyEntitiesItemsDestinyItemRenderComponentSchema).exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint32AndDestinyItemRenderComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint32AndDestinyItemRenderComponentSchema
>

export const DictionaryComponentResponseOfint32AndDestinyItemReusablePlugsComponentSchema =
  z.object({
    data: z
      .record(z.string(), DestinyComponentsItemsDestinyItemReusablePlugsComponentSchema)
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'If true, this component is disabled.' })
      .exactOptional(),
    privacy: z.int32().exactOptional(),
  })

export type DictionaryComponentResponseOfint32AndDestinyItemReusablePlugsComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint32AndDestinyItemReusablePlugsComponentSchema
>

export const DictionaryComponentResponseOfint32AndDestinyItemSocketsComponentSchema = z.object({
  data: z.record(z.string(), DestinyEntitiesItemsDestinyItemSocketsComponentSchema).exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint32AndDestinyItemSocketsComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint32AndDestinyItemSocketsComponentSchema
>

export const DictionaryComponentResponseOfint32AndDestinyItemStatsComponentSchema = z.object({
  data: z.record(z.string(), DestinyEntitiesItemsDestinyItemStatsComponentSchema).exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint32AndDestinyItemStatsComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint32AndDestinyItemStatsComponentSchema
>

export const DictionaryComponentResponseOfint32AndDestinyItemTalentGridComponentSchema = z.object({
  data: z
    .record(z.string(), DestinyEntitiesItemsDestinyItemTalentGridComponentSchema)
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint32AndDestinyItemTalentGridComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint32AndDestinyItemTalentGridComponentSchema
>

export const DestinyItemComponentSetOfint32Schema = z.object({
  instances:
    DictionaryComponentResponseOfint32AndDestinyItemInstanceComponentSchema.exactOptional(),
  objectives:
    DictionaryComponentResponseOfint32AndDestinyItemObjectivesComponentSchema.exactOptional(),
  perks: DictionaryComponentResponseOfint32AndDestinyItemPerksComponentSchema.exactOptional(),
  plugObjectives:
    DictionaryComponentResponseOfint32AndDestinyItemPlugObjectivesComponentSchema.exactOptional(),
  plugStates: DictionaryComponentResponseOfuint32AndDestinyItemPlugComponentSchema.exactOptional(),
  renderData: DictionaryComponentResponseOfint32AndDestinyItemRenderComponentSchema.exactOptional(),
  reusablePlugs:
    DictionaryComponentResponseOfint32AndDestinyItemReusablePlugsComponentSchema.exactOptional(),
  sockets: DictionaryComponentResponseOfint32AndDestinyItemSocketsComponentSchema.exactOptional(),
  stats: DictionaryComponentResponseOfint32AndDestinyItemStatsComponentSchema.exactOptional(),
  talentGrids:
    DictionaryComponentResponseOfint32AndDestinyItemTalentGridComponentSchema.exactOptional(),
})

export type DestinyItemComponentSetOfint32Schema = z.infer<
  typeof DestinyItemComponentSetOfint32Schema
>

export const DictionaryComponentResponseOfint32AndDestinyVendorSaleItemComponentSchema = z.object({
  data: z
    .record(z.string(), DestinyEntitiesVendorsDestinyVendorSaleItemComponentSchema)
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfint32AndDestinyVendorSaleItemComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfint32AndDestinyVendorSaleItemComponentSchema
>

export const SingleComponentResponseOfDestinyVendorComponentSchema = z.object({
  data: DestinyEntitiesVendorsDestinyVendorComponentSchema.exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type SingleComponentResponseOfDestinyVendorComponentSchema = z.infer<
  typeof SingleComponentResponseOfDestinyVendorComponentSchema
>

export const DestinyResponsesDestinyVendorResponseSchema = z
  .object({
    categories: SingleComponentResponseOfDestinyVendorCategoriesComponentSchema.meta({
      description:
        'Categories that the vendor has available, and references to the sales therein.\r\nCOMPONENT TYPE: VendorCategories',
    }).exactOptional(),
    currencyLookups: SingleComponentResponseOfDestinyCurrenciesComponentSchema.meta({
      description:
        'A "lookup" convenience component that can be used to quickly check if the character has access to items that can be used for purchasing.\r\nCOMPONENT TYPE: CurrencyLookups',
    }).exactOptional(),
    itemComponents: DestinyItemComponentSetOfint32Schema.meta({
      description:
        'Item components, keyed by the vendorItemIndex of the active sale items.\r\nCOMPONENT TYPE: [See inside the DestinyItemComponentSet contract for component types.]',
    }).exactOptional(),
    sales: DictionaryComponentResponseOfint32AndDestinyVendorSaleItemComponentSchema.meta({
      description:
        'Sales, keyed by the vendorItemIndex of the item being sold.\r\nCOMPONENT TYPE: VendorSales',
    }).exactOptional(),
    stringVariables: SingleComponentResponseOfDestinyStringVariablesComponentSchema.meta({
      description:
        'A map of string variable values by hash for this character context.\r\nCOMPONENT TYPE: StringVariables',
    }).exactOptional(),
    vendor: SingleComponentResponseOfDestinyVendorComponentSchema.meta({
      description: 'The base properties of the vendor.\r\nCOMPONENT TYPE: Vendors',
    }).exactOptional(),
  })
  .meta({ description: 'A response containing all of the components for a vendor.' })

export type DestinyResponsesDestinyVendorResponseSchema = z.infer<
  typeof DestinyResponsesDestinyVendorResponseSchema
>

export const DestinyResponsesPersonalDestinyVendorSaleItemSetComponentSchema = z.object({
  saleItems: z
    .record(z.string(), DestinyEntitiesVendorsDestinyVendorSaleItemComponentSchema)
    .exactOptional(),
})

export type DestinyResponsesPersonalDestinyVendorSaleItemSetComponentSchema = z.infer<
  typeof DestinyResponsesPersonalDestinyVendorSaleItemSetComponentSchema
>

export const DictionaryComponentResponseOfuint32AndPersonalDestinyVendorSaleItemSetComponentSchema =
  z.object({
    data: z
      .record(z.string(), DestinyResponsesPersonalDestinyVendorSaleItemSetComponentSchema)
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'If true, this component is disabled.' })
      .exactOptional(),
    privacy: z.int32().exactOptional(),
  })

export type DictionaryComponentResponseOfuint32AndPersonalDestinyVendorSaleItemSetComponentSchema =
  z.infer<
    typeof DictionaryComponentResponseOfuint32AndPersonalDestinyVendorSaleItemSetComponentSchema
  >

export const DictionaryComponentResponseOfuint32AndDestinyVendorComponentSchema = z.object({
  data: z.record(z.string(), DestinyEntitiesVendorsDestinyVendorComponentSchema).exactOptional(),
  disabled: z
    .boolean()
    .meta({ description: 'If true, this component is disabled.' })
    .exactOptional(),
  privacy: z.int32().exactOptional(),
})

export type DictionaryComponentResponseOfuint32AndDestinyVendorComponentSchema = z.infer<
  typeof DictionaryComponentResponseOfuint32AndDestinyVendorComponentSchema
>

export const DestinyResponsesDestinyVendorsResponseSchema = z
  .object({
    categories: DictionaryComponentResponseOfuint32AndDestinyVendorCategoriesComponentSchema.meta({
      description:
        'Categories that the vendor has available, and references to the sales therein. These are keyed by the Vendor Hash, so you will get one Categories Component per vendor returned.\r\nCOMPONENT TYPE: VendorCategories',
    }).exactOptional(),
    currencyLookups: SingleComponentResponseOfDestinyCurrenciesComponentSchema.meta({
      description:
        'A "lookup" convenience component that can be used to quickly check if the character has access to items that can be used for purchasing.\r\nCOMPONENT TYPE: CurrencyLookups',
    }).exactOptional(),
    itemComponents: z
      .record(z.string(), DestinyItemComponentSetOfint32Schema)
      .meta({
        description:
          'The set of item detail components, one set of item components per Vendor. These are keyed by the Vendor Hash, so you will get one Item Component Set per vendor returned.\r\nThe components contained inside are themselves keyed by the vendorSaleIndex, and will have whatever item-level components you requested (Sockets, Stats, Instance data etc...) per item being sold by the vendor.',
      })
      .exactOptional(),
    sales:
      DictionaryComponentResponseOfuint32AndPersonalDestinyVendorSaleItemSetComponentSchema.meta({
        description:
          "Sales, keyed by the vendorItemIndex of the item being sold. These are keyed by the Vendor Hash, so you will get one Sale Item Set Component per vendor returned.\r\nNote that within the Sale Item Set component, the sales are themselves keyed by the vendorSaleIndex, so you can relate it to the corrent sale item definition within the Vendor's definition.\r\nCOMPONENT TYPE: VendorSales",
      }).exactOptional(),
    stringVariables: SingleComponentResponseOfDestinyStringVariablesComponentSchema.meta({
      description:
        'A map of string variable values by hash for this character context.\r\nCOMPONENT TYPE: StringVariables',
    }).exactOptional(),
    vendorGroups: SingleComponentResponseOfDestinyVendorGroupComponentSchema.meta({
      description:
        'For Vendors being returned, this will give you the information you need to group them and order them in the same way that the Bungie Companion app performs grouping. It will automatically be returned if you request the Vendors component.\r\nCOMPONENT TYPE: Vendors',
    }).exactOptional(),
    vendors: DictionaryComponentResponseOfuint32AndDestinyVendorComponentSchema.meta({
      description:
        'The base properties of the vendor. These are keyed by the Vendor Hash, so you will get one Vendor Component per vendor returned.\r\nCOMPONENT TYPE: Vendors',
    }).exactOptional(),
  })
  .meta({ description: 'A response containing all of the components for all requested vendors.' })

export type DestinyResponsesDestinyVendorsResponseSchema = z.infer<
  typeof DestinyResponsesDestinyVendorsResponseSchema
>

export const DestinyResponsesInventoryChangedResponseSchema = z
  .object({
    addedInventoryItems: z
      .array(DestinyEntitiesItemsDestinyItemComponentSchema)
      .meta({
        description: 'Items that appeared in the inventory possibly as a result of an action.',
      })
      .exactOptional(),
    removedInventoryItems: z
      .array(DestinyEntitiesItemsDestinyItemComponentSchema)
      .meta({
        description: 'Items that disappeared from the inventory possibly as a result of an action.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A response containing all of the components for all requested vendors.' })

export type DestinyResponsesInventoryChangedResponseSchema = z.infer<
  typeof DestinyResponsesInventoryChangedResponseSchema
>

export const DestinySocketPlugSourcesSchema = Schema73Schema

export type DestinySocketPlugSourcesSchema = z.infer<typeof DestinySocketPlugSourcesSchema>

export const DestinySocketTypeActionTypeSchema = Schema32Schema

export type DestinySocketTypeActionTypeSchema = z.infer<typeof DestinySocketTypeActionTypeSchema>

export const DestinySpecialItemTypeSchema = Schema25Schema

export type DestinySpecialItemTypeSchema = z.infer<typeof DestinySpecialItemTypeSchema>

export const DestinyTierTypeSchema = Schema34Schema

export type DestinyTierTypeSchema = z.infer<typeof DestinyTierTypeSchema>

export const DestinyTransferStatusesSchema = Schema84Schema

export type DestinyTransferStatusesSchema = z.infer<typeof DestinyTransferStatusesSchema>

export const DestinyVendorDisplayCategorySortOrderSchema = Schema44Schema

export type DestinyVendorDisplayCategorySortOrderSchema = z.infer<
  typeof DestinyVendorDisplayCategorySortOrderSchema
>

export const DestinyVendorInteractionTypeSchema = Schema45Schema

export type DestinyVendorInteractionTypeSchema = z.infer<typeof DestinyVendorInteractionTypeSchema>

export const DestinyVendorItemStatusSchema = Schema100Schema

export type DestinyVendorItemStatusSchema = z.infer<typeof DestinyVendorItemStatusSchema>

export const DestinyBaseItemComponentSetOfint32Schema = z.object({
  objectives:
    DictionaryComponentResponseOfint32AndDestinyItemObjectivesComponentSchema.exactOptional(),
  perks: DictionaryComponentResponseOfint32AndDestinyItemPerksComponentSchema.exactOptional(),
})

export type DestinyBaseItemComponentSetOfint32Schema = z.infer<
  typeof DestinyBaseItemComponentSetOfint32Schema
>

export const DestinyBaseItemComponentSetOfint64Schema = z.object({
  objectives:
    DictionaryComponentResponseOfint64AndDestinyItemObjectivesComponentSchema.exactOptional(),
  perks: DictionaryComponentResponseOfint64AndDestinyItemPerksComponentSchema.exactOptional(),
})

export type DestinyBaseItemComponentSetOfint64Schema = z.infer<
  typeof DestinyBaseItemComponentSetOfint64Schema
>

export const DestinyVendorSaleItemSetComponentOfDestinyPublicVendorSaleItemComponentSchema =
  z.object({
    saleItems: z
      .record(z.string(), DestinyComponentsVendorsDestinyPublicVendorSaleItemComponentSchema)
      .exactOptional(),
  })

export type DestinyVendorSaleItemSetComponentOfDestinyPublicVendorSaleItemComponentSchema = z.infer<
  typeof DestinyVendorSaleItemSetComponentOfDestinyPublicVendorSaleItemComponentSchema
>

export const DestinyVendorSaleItemSetComponentOfDestinyVendorSaleItemComponentSchema = z.object({
  saleItems: z
    .record(z.string(), DestinyEntitiesVendorsDestinyVendorSaleItemComponentSchema)
    .exactOptional(),
})

export type DestinyVendorSaleItemSetComponentOfDestinyVendorSaleItemComponentSchema = z.infer<
  typeof DestinyVendorSaleItemSetComponentOfDestinyVendorSaleItemComponentSchema
>

export const EntitiesEntityActionResultSchema = z.object({
  entityId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  result: z.int32().exactOptional(),
})

export type EntitiesEntityActionResultSchema = z.infer<typeof EntitiesEntityActionResultSchema>

export const ExceptionsPlatformErrorCodesSchema = Schema1Schema

export type ExceptionsPlatformErrorCodesSchema = z.infer<typeof ExceptionsPlatformErrorCodesSchema>

export const FireteamFireteamDateRangeSchema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
])

export type FireteamFireteamDateRangeSchema = z.infer<typeof FireteamFireteamDateRangeSchema>

export const FireteamFireteamUserInfoCardSchema = z.object({
  FireteamDisplayName: z.string().exactOptional(),
  FireteamMembershipType: z.int32().exactOptional(),
  applicableMembershipTypes: z
    .array(
      z
        .int32()
        .meta({
          description:
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        }),
    )
    .meta({
      description:
        'The list of Membership Types indicating the platforms on which this Membership can be used.\r\n Not in Cross Save = its original membership type. Cross Save Primary = Any membership types it is overridding, and its original membership type Cross Save Overridden = Empty list',
    })
    .exactOptional(),
  bungieGlobalDisplayName: z
    .string()
    .meta({ description: 'The bungie global display name, if set.' })
    .exactOptional(),
  bungieGlobalDisplayNameCode: z
    .int()
    .meta({ description: 'The bungie global display name code, if set.' })
    .exactOptional(),
  crossSaveOverride: z
    .int32()
    .meta({
      description:
        'If there is a cross save override in effect, this value will tell you the type that is overridding this one.',
    })
    .exactOptional(),
  displayName: z
    .string()
    .meta({
      description:
        'Display Name the player has chosen for themselves. The display name is optional when the data type is used as input to a platform API.',
    })
    .exactOptional(),
  iconPath: z.string().meta({ description: 'URL the Icon if available.' }).exactOptional(),
  isPublic: z
    .boolean()
    .meta({ description: 'If True, this is a public user membership.' })
    .exactOptional(),
  membershipId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Membership ID as they user is known in the Accounts service' })
    .exactOptional(),
  membershipType: z
    .int32()
    .meta({ description: 'Type of the membership. Not necessarily the native type.' })
    .exactOptional(),
  supplementalDisplayName: z
    .string()
    .meta({
      description:
        'A platform specific additional display name - ex: psn Real Name, bnet Unique Name, etc.',
    })
    .exactOptional(),
})

export type FireteamFireteamUserInfoCardSchema = z.infer<typeof FireteamFireteamUserInfoCardSchema>

export const Schema111Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
])

export type Schema111Schema = z.infer<typeof Schema111Schema>

export const FireteamFireteamMemberSchema = z.object({
  bungieNetUserInfo: UserUserInfoCardSchema.exactOptional(),
  characterId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  dateJoined: z.iso.datetime({ offset: true }).exactOptional(),
  destinyUserInfo: FireteamFireteamUserInfoCardSchema.exactOptional(),
  hasMicrophone: z.boolean().exactOptional(),
  lastPlatformInviteAttemptDate: z.iso.datetime({ offset: true }).exactOptional(),
  lastPlatformInviteAttemptResult: z.int().exactOptional(),
})

export type FireteamFireteamMemberSchema = z.infer<typeof FireteamFireteamMemberSchema>

export const Schema110Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
  z.literal('5'),
  z.literal('6'),
])

export type Schema110Schema = z.infer<typeof Schema110Schema>

export const FireteamFireteamPlatformSchema = Schema110Schema

export type FireteamFireteamPlatformSchema = z.infer<typeof FireteamFireteamPlatformSchema>

export const FireteamFireteamPlatformInviteResultSchema = Schema111Schema

export type FireteamFireteamPlatformInviteResultSchema = z.infer<
  typeof FireteamFireteamPlatformInviteResultSchema
>

export const FireteamFireteamPublicSearchOptionSchema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
])

export type FireteamFireteamPublicSearchOptionSchema = z.infer<
  typeof FireteamFireteamPublicSearchOptionSchema
>

export const FireteamFireteamSummarySchema = z.object({
  activityType: z.int32().exactOptional(),
  alternateSlotCount: z.int32().exactOptional(),
  availableAlternateSlotCount: z.int32().exactOptional(),
  availablePlayerSlotCount: z.int32().exactOptional(),
  dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  datePlayerModified: z.iso.datetime({ offset: true }).exactOptional(),
  fireteamId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  groupId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  isImmediate: z.boolean().exactOptional(),
  isPublic: z.boolean().exactOptional(),
  isValid: z.boolean().exactOptional(),
  locale: z.string().exactOptional(),
  ownerCurrentGuardianRankSnapshot: z.int32().exactOptional(),
  ownerHighestLifetimeGuardianRankSnapshot: z.int32().exactOptional(),
  ownerMembershipId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  ownerTotalCommendationScoreSnapshot: z.int32().exactOptional(),
  platform: z.int().exactOptional(),
  playerSlotCount: z.int32().exactOptional(),
  scheduledTime: z.iso.datetime({ offset: true }).exactOptional(),
  title: z.string().exactOptional(),
  titleBeforeModeration: z.string().exactOptional(),
})

export type FireteamFireteamSummarySchema = z.infer<typeof FireteamFireteamSummarySchema>

export const FireteamFireteamResponseSchema = z.object({
  Alternates: z.array(FireteamFireteamMemberSchema).exactOptional(),
  Members: z.array(FireteamFireteamMemberSchema).exactOptional(),
  Summary: FireteamFireteamSummarySchema.exactOptional(),
})

export type FireteamFireteamResponseSchema = z.infer<typeof FireteamFireteamResponseSchema>

export const FireteamFireteamSlotSearchSchema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
])

export type FireteamFireteamSlotSearchSchema = z.infer<typeof FireteamFireteamSlotSearchSchema>

export const ForumCommunityContentSortModeSchema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
])

export type ForumCommunityContentSortModeSchema = z.infer<
  typeof ForumCommunityContentSortModeSchema
>

export const Schema11Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
])

export type Schema11Schema = z.infer<typeof Schema11Schema>

export const ForumForumMediaTypeSchema = Schema11Schema

export type ForumForumMediaTypeSchema = z.infer<typeof ForumForumMediaTypeSchema>

export const Schema12Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
  z.literal('5'),
])

export type Schema12Schema = z.infer<typeof Schema12Schema>

export const ForumForumPostPopularitySchema = Schema12Schema

export type ForumForumPostPopularitySchema = z.infer<typeof ForumForumPostPopularitySchema>

export const ForumForumPostSortEnumSchema = z.union([z.literal('0'), z.literal('1')])

export type ForumForumPostSortEnumSchema = z.infer<typeof ForumForumPostSortEnumSchema>

export const Schema77Schema = z.union([z.literal('0'), z.literal('1'), z.literal('2')])

export type Schema77Schema = z.infer<typeof Schema77Schema>

export const Schema78Schema = z.union([z.literal('0'), z.literal('1'), z.literal('2')])

export type Schema78Schema = z.infer<typeof Schema78Schema>

export const ForumForumRecruitmentDetailSchema = z.object({
  Fireteam: z.array(UserGeneralUserSchema).exactOptional(),
  approved: z.boolean().exactOptional(),
  conversationId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  intensity: z.int().exactOptional(),
  kickedPlayerIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  microphoneRequired: z.boolean().exactOptional(),
  playerSlotsRemaining: z.int32().exactOptional(),
  playerSlotsTotal: z.int32().exactOptional(),
  tone: z.int().exactOptional(),
  topicId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ForumForumRecruitmentDetailSchema = z.infer<typeof ForumForumRecruitmentDetailSchema>

export const ForumForumRecruitmentIntensityLabelSchema = Schema77Schema

export type ForumForumRecruitmentIntensityLabelSchema = z.infer<
  typeof ForumForumRecruitmentIntensityLabelSchema
>

export const ForumForumRecruitmentToneLabelSchema = Schema78Schema

export type ForumForumRecruitmentToneLabelSchema = z.infer<
  typeof ForumForumRecruitmentToneLabelSchema
>

export const ForumForumTopicsCategoryFiltersEnumSchema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('4'),
  z.literal('8'),
  z.literal('16'),
  z.literal('32'),
  z.literal('64'),
  z.literal('128'),
])

export type ForumForumTopicsCategoryFiltersEnumSchema = z.infer<
  typeof ForumForumTopicsCategoryFiltersEnumSchema
>

export const ForumForumTopicsQuickDateEnumSchema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
])

export type ForumForumTopicsQuickDateEnumSchema = z.infer<
  typeof ForumForumTopicsQuickDateEnumSchema
>

export const ForumForumTopicsSortEnumSchema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
  z.literal('5'),
  z.literal('6'),
  z.literal('7'),
])

export type ForumForumTopicsSortEnumSchema = z.infer<typeof ForumForumTopicsSortEnumSchema>

export const ForumPollResultSchema = z.object({
  answerSlot: z.int32().exactOptional(),
  answerText: z.string().exactOptional(),
  lastVoteDate: z.iso.datetime({ offset: true }).exactOptional(),
  requestingUserVoted: z.boolean().exactOptional(),
  votes: z.int32().exactOptional(),
})

export type ForumPollResultSchema = z.infer<typeof ForumPollResultSchema>

export const ForumPollResponseSchema = z.object({
  results: z.array(ForumPollResultSchema).exactOptional(),
  topicId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  totalVotes: z.int32().exactOptional(),
})

export type ForumPollResponseSchema = z.infer<typeof ForumPollResponseSchema>

export const ForumPostResponseSchema = z.object({
  IsPinned: z.boolean().exactOptional(),
  ignoreStatus: IgnoresIgnoreResponseSchema.exactOptional(),
  isActive: z.boolean().exactOptional(),
  isAnnouncement: z.boolean().exactOptional(),
  lastReplyTimestamp: z.iso.datetime({ offset: true }).exactOptional(),
  latestReplyAuthorId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  latestReplyPostId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  locale: z.string().exactOptional(),
  popularity: z.int32().exactOptional(),
  thumbnail: z.string().exactOptional(),
  urlMediaType: z.int32().exactOptional(),
  userHasMutedPost: z.boolean().exactOptional(),
  userHasRated: z.boolean().exactOptional(),
  userRating: z.int32().exactOptional(),
})

export type ForumPostResponseSchema = z.infer<typeof ForumPostResponseSchema>

export const Schema13Schema = z.union([z.literal('0'), z.literal('1'), z.literal('2')])

export type Schema13Schema = z.infer<typeof Schema13Schema>

export const GroupsV2GroupUserInfoCardSchema = z.object({
  LastSeenDisplayName: z
    .string()
    .meta({
      description:
        'This will be the display name the clan server last saw the user as. If the account is an active cross save override, this will be the display name to use. Otherwise, this will match the displayName property.',
    })
    .exactOptional(),
  LastSeenDisplayNameType: z
    .int32()
    .meta({ description: 'The platform of the LastSeenDisplayName' })
    .exactOptional(),
  applicableMembershipTypes: z
    .array(
      z
        .int32()
        .meta({
          description:
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        }),
    )
    .meta({
      description:
        'The list of Membership Types indicating the platforms on which this Membership can be used.\r\n Not in Cross Save = its original membership type. Cross Save Primary = Any membership types it is overridding, and its original membership type Cross Save Overridden = Empty list',
    })
    .exactOptional(),
  bungieGlobalDisplayName: z
    .string()
    .meta({ description: 'The bungie global display name, if set.' })
    .exactOptional(),
  bungieGlobalDisplayNameCode: z
    .int()
    .meta({ description: 'The bungie global display name code, if set.' })
    .exactOptional(),
  crossSaveOverride: z
    .int32()
    .meta({
      description:
        'If there is a cross save override in effect, this value will tell you the type that is overridding this one.',
    })
    .exactOptional(),
  displayName: z
    .string()
    .meta({
      description:
        'Display Name the player has chosen for themselves. The display name is optional when the data type is used as input to a platform API.',
    })
    .exactOptional(),
  iconPath: z.string().meta({ description: 'URL the Icon if available.' }).exactOptional(),
  isPublic: z
    .boolean()
    .meta({ description: 'If True, this is a public user membership.' })
    .exactOptional(),
  membershipId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Membership ID as they user is known in the Accounts service' })
    .exactOptional(),
  membershipType: z
    .int32()
    .meta({ description: 'Type of the membership. Not necessarily the native type.' })
    .exactOptional(),
  supplementalDisplayName: z
    .string()
    .meta({
      description:
        'A platform specific additional display name - ex: psn Real Name, bnet Unique Name, etc.',
    })
    .exactOptional(),
})

export type GroupsV2GroupUserInfoCardSchema = z.infer<typeof GroupsV2GroupUserInfoCardSchema>

export const Schema21Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('3'),
    z.literal('4'),
    z.literal('5'),
  ])
  .meta({
    description:
      'The member levels used by all V2 Groups API. Individual group types use their own mappings in their native storage (general uses BnetDbGroupMemberType and D2 clans use ClanMemberLevel), but they are all translated to this in the runtime api. These runtime values should NEVER be stored anywhere, so the values can be changed as necessary.',
  })

export type Schema21Schema = z.infer<typeof Schema21Schema>

export const GroupsV2GroupMemberSchema = z.object({
  bungieNetUserInfo: UserUserInfoCardSchema.exactOptional(),
  destinyUserInfo: GroupsV2GroupUserInfoCardSchema.exactOptional(),
  groupId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  isOnline: z.boolean().exactOptional(),
  joinDate: z.iso.datetime({ offset: true }).exactOptional(),
  lastOnlineStatusChange: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  memberType: z.int32().exactOptional(),
})

export type GroupsV2GroupMemberSchema = z.infer<typeof GroupsV2GroupMemberSchema>

export const Schema76Schema = z.union([z.literal('0'), z.literal('1'), z.literal('2')])

export type Schema76Schema = z.infer<typeof Schema76Schema>

export const GroupsV2GroupPotentialMemberSchema = z.object({
  bungieNetUserInfo: UserUserInfoCardSchema.exactOptional(),
  destinyUserInfo: GroupsV2GroupUserInfoCardSchema.exactOptional(),
  groupId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  joinDate: z.iso.datetime({ offset: true }).exactOptional(),
  potentialStatus: z.int32().exactOptional(),
})

export type GroupsV2GroupPotentialMemberSchema = z.infer<typeof GroupsV2GroupPotentialMemberSchema>

export const Schema15Schema = z.union([z.literal('0'), z.literal('1')])

export type Schema15Schema = z.infer<typeof Schema15Schema>

export const GroupsV2ClanBannerSchema = z.object({
  decalBackgroundColorId: z.uint32().exactOptional(),
  decalColorId: z.uint32().exactOptional(),
  decalId: z.uint32().exactOptional(),
  gonfalonColorId: z.uint32().exactOptional(),
  gonfalonDetailColorId: z.uint32().exactOptional(),
  gonfalonDetailId: z.uint32().exactOptional(),
  gonfalonId: z.uint32().exactOptional(),
})

export type GroupsV2ClanBannerSchema = z.infer<typeof GroupsV2ClanBannerSchema>

export const GroupsV2GroupV2ClanInfoAndInvestmentSchema = z
  .object({
    clanBannerData: GroupsV2ClanBannerSchema.exactOptional(),
    clanCallsign: z.string().exactOptional(),
    d2ClanProgressions: z.record(z.string(), DestinyDestinyProgressionSchema).exactOptional(),
  })
  .meta({ description: 'The same as GroupV2ClanInfo, but includes any investment data.' })

export type GroupsV2GroupV2ClanInfoAndInvestmentSchema = z.infer<
  typeof GroupsV2GroupV2ClanInfoAndInvestmentSchema
>

export const Schema18Schema = z.union([z.literal('0'), z.literal('1'), z.literal('2')])

export type Schema18Schema = z.infer<typeof Schema18Schema>

export const Schema19Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('4'),
  z.literal('8'),
  z.literal('16'),
  z.literal('32'),
  z.literal('64'),
])

export type Schema19Schema = z.infer<typeof Schema19Schema>

export const Schema20Schema = z
  .union([z.literal('0'), z.literal('1'), z.literal('2')])
  .meta({
    description:
      'Used for setting the guided game permission level override (admins and founders can always host guided games).',
  })

export type Schema20Schema = z.infer<typeof Schema20Schema>

export const GroupsV2GroupFeaturesSchema = z.object({
  capabilities: z.int32().exactOptional(),
  hostGuidedGamePermissionOverride: z
    .int32()
    .meta({
      description:
        'Minimum Member Level allowed to host guided games\r\nAlways Allowed: Founder, Acting Founder, Admin\r\nAllowed Overrides: None, Member, Beginner\r\nDefault is Member for clans, None for groups, although this means nothing for groups.',
    })
    .exactOptional(),
  invitePermissionOverride: z
    .boolean()
    .meta({
      description:
        "Minimum Member Level allowed to invite new members to group\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
    })
    .exactOptional(),
  joinLevel: z
    .int32()
    .meta({
      description:
        'Level to join a member at when accepting an invite, application, or joining an open clan\r\nDefault is Beginner.',
    })
    .exactOptional(),
  maximumMembers: z.int32().exactOptional(),
  maximumMembershipsOfGroupType: z
    .int32()
    .meta({
      description:
        'Maximum number of groups of this type a typical membership may join. For example, a user may join about 50 General groups with their Bungie.net account. They may join one clan per Destiny membership.',
    })
    .exactOptional(),
  membershipTypes: z
    .array(
      z
        .int32()
        .meta({
          description:
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        }),
    )
    .exactOptional(),
  updateBannerPermissionOverride: z
    .boolean()
    .meta({
      description:
        "Minimum Member Level allowed to update banner\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
    })
    .exactOptional(),
  updateCulturePermissionOverride: z
    .boolean()
    .meta({
      description:
        "Minimum Member Level allowed to update group culture\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
    })
    .exactOptional(),
})

export type GroupsV2GroupFeaturesSchema = z.infer<typeof GroupsV2GroupFeaturesSchema>

export const Schema14Schema = z.union([z.literal('0'), z.literal('1')])

export type Schema14Schema = z.infer<typeof Schema14Schema>

export const Schema16Schema = z.union([z.literal('0'), z.literal('1'), z.literal('2')])

export type Schema16Schema = z.infer<typeof Schema16Schema>

export const Schema17Schema = z.union([z.literal('0'), z.literal('1'), z.literal('2')])

export type Schema17Schema = z.infer<typeof Schema17Schema>

export const GroupsV2GroupV2Schema = z.object({
  about: z.string().exactOptional(),
  allowChat: z.boolean().exactOptional(),
  avatarImageIndex: z.int32().exactOptional(),
  avatarPath: z.string().exactOptional(),
  banExpireDate: z.iso.datetime({ offset: true }).exactOptional(),
  bannerPath: z.string().exactOptional(),
  chatSecurity: z.int32().exactOptional(),
  clanInfo: GroupsV2GroupV2ClanInfoAndInvestmentSchema.exactOptional(),
  conversationId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  creationDate: z.iso.datetime({ offset: true }).exactOptional(),
  defaultPublicity: z.int32().exactOptional(),
  enableInvitationMessagingForAdmins: z.boolean().exactOptional(),
  features: GroupsV2GroupFeaturesSchema.exactOptional(),
  groupId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  groupType: z.int32().exactOptional(),
  homepage: z.int32().exactOptional(),
  isDefaultPostPublic: z.boolean().exactOptional(),
  isPublic: z.boolean().exactOptional(),
  isPublicTopicAdminOnly: z.boolean().exactOptional(),
  locale: z.string().exactOptional(),
  memberCount: z.int32().exactOptional(),
  membershipIdCreated: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  membershipOption: z.int32().exactOptional(),
  modificationDate: z.iso.datetime({ offset: true }).exactOptional(),
  motto: z.string().exactOptional(),
  name: z.string().exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  theme: z.string().exactOptional(),
})

export type GroupsV2GroupV2Schema = z.infer<typeof GroupsV2GroupV2Schema>

export const GroupsV2GroupResponseSchema = z.object({
  allianceStatus: z.int32().exactOptional(),
  alliedIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  currentUserMemberMap: z
    .record(z.string(), GroupsV2GroupMemberSchema)
    .meta({
      description:
        'This property will be populated if the authenticated user is a member of the group. Note that because of account linking, a user can sometimes be part of a clan more than once. As such, this returns the highest member type available.',
    })
    .exactOptional(),
  currentUserMembershipsInactiveForDestiny: z
    .boolean()
    .meta({
      description:
        'A convenience property that indicates if every membership you (the current user) have that is a part of this group are part of an account that is considered inactive - for example, overridden accounts in Cross Save.',
    })
    .exactOptional(),
  currentUserPotentialMemberMap: z
    .record(z.string(), GroupsV2GroupPotentialMemberSchema)
    .meta({
      description:
        'This property will be populated if the authenticated user is an applicant or has an outstanding invitation to join. Note that because of account linking, a user can sometimes be part of a clan more than once.',
    })
    .exactOptional(),
  detail: GroupsV2GroupV2Schema.exactOptional(),
  founder: GroupsV2GroupMemberSchema.exactOptional(),
  groupJoinInviteCount: z.int32().exactOptional(),
  parentGroup: GroupsV2GroupV2Schema.exactOptional(),
})

export type GroupsV2GroupResponseSchema = z.infer<typeof GroupsV2GroupResponseSchema>

export const TagsModelsContractsTagResponseSchema = z.object({
  ignoreStatus: IgnoresIgnoreResponseSchema.exactOptional(),
  tagText: z.string().exactOptional(),
})

export type TagsModelsContractsTagResponseSchema = z.infer<
  typeof TagsModelsContractsTagResponseSchema
>

export const ForumPostSearchResponseSchema = z.object({
  authors: z.array(UserGeneralUserSchema).exactOptional(),
  availablePages: z.int32().exactOptional(),
  groups: z.array(GroupsV2GroupResponseSchema).exactOptional(),
  hasMore: z.boolean().exactOptional(),
  polls: z.array(ForumPollResponseSchema).exactOptional(),
  query: QueriesPagedQuerySchema.exactOptional(),
  recruitmentDetails: z.array(ForumForumRecruitmentDetailSchema).exactOptional(),
  relatedPosts: z.array(ForumPostResponseSchema).exactOptional(),
  replacementContinuationToken: z.string().exactOptional(),
  results: z.array(ForumPostResponseSchema).exactOptional(),
  searchedTags: z.array(TagsModelsContractsTagResponseSchema).exactOptional(),
  totalResults: z.int32().exactOptional(),
  useTotalResults: z
    .boolean()
    .meta({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    })
    .exactOptional(),
})

export type ForumPostSearchResponseSchema = z.infer<typeof ForumPostSearchResponseSchema>

export const ForumsForumFlagsEnumSchema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('4'),
  z.literal('8'),
  z.literal('16'),
  z.literal('32'),
  z.literal('64'),
  z.literal('128'),
])

export type ForumsForumFlagsEnumSchema = z.infer<typeof ForumsForumFlagsEnumSchema>

export const ForumsForumPostCategoryEnumsSchema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('4'),
  z.literal('8'),
  z.literal('16'),
  z.literal('32'),
  z.literal('64'),
  z.literal('128'),
  z.literal('256'),
  z.literal('512'),
  z.literal('1024'),
])

export type ForumsForumPostCategoryEnumsSchema = z.infer<typeof ForumsForumPostCategoryEnumsSchema>

export const Schema117Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
])

export type Schema117Schema = z.infer<typeof Schema117Schema>

export const Schema118Schema = z.union([z.literal('0'), z.literal('1')])

export type Schema118Schema = z.infer<typeof Schema118Schema>

export const StreamInfoSchema = z.object({ ChannelName: z.string().exactOptional() })

export type StreamInfoSchema = z.infer<typeof StreamInfoSchema>

export const GlobalAlertSchema = z.object({
  AlertHtml: z.string().exactOptional(),
  AlertKey: z.string().exactOptional(),
  AlertLevel: z.int32().exactOptional(),
  AlertLink: z.string().exactOptional(),
  AlertTimestamp: z.iso.datetime({ offset: true }).exactOptional(),
  AlertType: z.int32().exactOptional(),
  StreamInfo: StreamInfoSchema.exactOptional(),
})

export type GlobalAlertSchema = z.infer<typeof GlobalAlertSchema>

export const GlobalAlertLevelSchema = Schema117Schema

export type GlobalAlertLevelSchema = z.infer<typeof GlobalAlertLevelSchema>

export const GlobalAlertTypeSchema = Schema118Schema

export type GlobalAlertTypeSchema = z.infer<typeof GlobalAlertTypeSchema>

export const GroupsV2CapabilitiesSchema = Schema19Schema

export type GroupsV2CapabilitiesSchema = z.infer<typeof GroupsV2CapabilitiesSchema>

export const GroupsV2ChatSecuritySettingSchema = Schema15Schema

export type GroupsV2ChatSecuritySettingSchema = z.infer<typeof GroupsV2ChatSecuritySettingSchema>

export const GroupsV2GroupMembershipSchema = z.object({
  group: GroupsV2GroupV2Schema.exactOptional(),
  member: GroupsV2GroupMemberSchema.exactOptional(),
})

export type GroupsV2GroupMembershipSchema = z.infer<typeof GroupsV2GroupMembershipSchema>

export const GroupsV2GetGroupsForMemberResponseSchema = z.object({
  areAllMembershipsInactive: z
    .record(z.string(), z.boolean())
    .meta({
      description:
        "A convenience property that indicates if every membership this user has that is a part of this group are part of an account that is considered inactive - for example, overridden accounts in Cross Save.\r\n The key is the Group ID for the group being checked, and the value is true if the users' memberships for that group are all inactive.",
    })
    .exactOptional(),
  hasMore: z.boolean().exactOptional(),
  query: QueriesPagedQuerySchema.exactOptional(),
  replacementContinuationToken: z.string().exactOptional(),
  results: z.array(GroupsV2GroupMembershipSchema).exactOptional(),
  totalResults: z.int32().exactOptional(),
  useTotalResults: z
    .boolean()
    .meta({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    })
    .exactOptional(),
})

export type GroupsV2GetGroupsForMemberResponseSchema = z.infer<
  typeof GroupsV2GetGroupsForMemberResponseSchema
>

export const GroupsV2GroupAllianceStatusSchema = Schema13Schema

export type GroupsV2GroupAllianceStatusSchema = z.infer<typeof GroupsV2GroupAllianceStatusSchema>

export const UserUserMembershipSchema = z
  .object({
    bungieGlobalDisplayName: z
      .string()
      .meta({ description: 'The bungie global display name, if set.' })
      .exactOptional(),
    bungieGlobalDisplayNameCode: z
      .int()
      .meta({ description: 'The bungie global display name code, if set.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Display Name the player has chosen for themselves. The display name is optional when the data type is used as input to a platform API.',
      })
      .exactOptional(),
    membershipId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Membership ID as they user is known in the Accounts service' })
      .exactOptional(),
    membershipType: z
      .int32()
      .meta({ description: 'Type of the membership. Not necessarily the native type.' })
      .exactOptional(),
  })
  .meta({ description: 'Very basic info about a user as returned by the Account server.' })

export type UserUserMembershipSchema = z.infer<typeof UserUserMembershipSchema>

export const GroupsV2GroupApplicationListRequestSchema = z.object({
  memberships: z.array(UserUserMembershipSchema).exactOptional(),
  message: z.string().exactOptional(),
})

export type GroupsV2GroupApplicationListRequestSchema = z.infer<
  typeof GroupsV2GroupApplicationListRequestSchema
>

export const GroupsV2GroupApplicationRequestSchema = z.object({
  message: z.string().exactOptional(),
})

export type GroupsV2GroupApplicationRequestSchema = z.infer<
  typeof GroupsV2GroupApplicationRequestSchema
>

export const Schema82Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
])

export type Schema82Schema = z.infer<typeof Schema82Schema>

export const GroupsV2GroupApplicationResolveStateSchema = Schema82Schema

export type GroupsV2GroupApplicationResolveStateSchema = z.infer<
  typeof GroupsV2GroupApplicationResolveStateSchema
>

export const GroupsV2GroupApplicationResponseSchema = z.object({
  resolution: z.int32().exactOptional(),
})

export type GroupsV2GroupApplicationResponseSchema = z.infer<
  typeof GroupsV2GroupApplicationResponseSchema
>

export const GroupsV2GroupBanSchema = z.object({
  bungieNetUserInfo: UserUserInfoCardSchema.exactOptional(),
  comment: z.string().exactOptional(),
  createdBy: UserUserInfoCardSchema.exactOptional(),
  dateBanned: z.iso.datetime({ offset: true }).exactOptional(),
  dateExpires: z.iso.datetime({ offset: true }).exactOptional(),
  destinyUserInfo: GroupsV2GroupUserInfoCardSchema.exactOptional(),
  groupId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lastModifiedBy: UserUserInfoCardSchema.exactOptional(),
})

export type GroupsV2GroupBanSchema = z.infer<typeof GroupsV2GroupBanSchema>

export const Schema81Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
  z.literal('5'),
  z.literal('6'),
  z.literal('7'),
  z.literal('8'),
  z.literal('9'),
  z.literal('10'),
  z.literal('11'),
])

export type Schema81Schema = z.infer<typeof Schema81Schema>

export const GroupsV2GroupBanRequestSchema = z.object({
  comment: z.string().exactOptional(),
  length: z.int32().exactOptional(),
})

export type GroupsV2GroupBanRequestSchema = z.infer<typeof GroupsV2GroupBanRequestSchema>

export const Schema79Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
])

export type Schema79Schema = z.infer<typeof Schema79Schema>

export const GroupsV2GroupDateRangeSchema = Schema79Schema

export type GroupsV2GroupDateRangeSchema = z.infer<typeof GroupsV2GroupDateRangeSchema>

export const GroupsV2GroupEditActionSchema = z.object({
  about: z.string().exactOptional(),
  allowChat: z.boolean().exactOptional(),
  avatarImageIndex: z.int32().exactOptional(),
  callsign: z.string().exactOptional(),
  chatSecurity: z.union([z.literal('0'), z.literal('1')]).exactOptional(),
  defaultPublicity: z.union([z.literal('0'), z.literal('1'), z.literal('2')]).exactOptional(),
  enableInvitationMessagingForAdmins: z.boolean().exactOptional(),
  homepage: z.union([z.literal('0'), z.literal('1'), z.literal('2')]).exactOptional(),
  isPublic: z.boolean().exactOptional(),
  isPublicTopicAdminOnly: z.boolean().exactOptional(),
  locale: z.string().exactOptional(),
  membershipOption: z.union([z.literal('0'), z.literal('1'), z.literal('2')]).exactOptional(),
  motto: z.string().exactOptional(),
  name: z.string().exactOptional(),
  tags: z.string().exactOptional(),
  theme: z.string().exactOptional(),
})

export type GroupsV2GroupEditActionSchema = z.infer<typeof GroupsV2GroupEditActionSchema>

export const GroupsV2GroupHomepageSchema = Schema16Schema

export type GroupsV2GroupHomepageSchema = z.infer<typeof GroupsV2GroupHomepageSchema>

export const GroupsV2GroupMemberApplicationSchema = z.object({
  bungieNetUserInfo: UserUserInfoCardSchema.exactOptional(),
  creationDate: z.iso.datetime({ offset: true }).exactOptional(),
  destinyUserInfo: GroupsV2GroupUserInfoCardSchema.exactOptional(),
  groupId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  requestMessage: z.string().exactOptional(),
  resolveDate: z.iso.datetime({ offset: true }).exactOptional(),
  resolveMessage: z.string().exactOptional(),
  resolveState: z.int32().exactOptional(),
  resolvedByMembershipId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type GroupsV2GroupMemberApplicationSchema = z.infer<
  typeof GroupsV2GroupMemberApplicationSchema
>

export const GroupsV2GroupMemberCountFilterSchema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
])

export type GroupsV2GroupMemberCountFilterSchema = z.infer<
  typeof GroupsV2GroupMemberCountFilterSchema
>

export const GroupsV2GroupMemberLeaveResultSchema = z.object({
  group: GroupsV2GroupV2Schema.exactOptional(),
  groupDeleted: z.boolean().exactOptional(),
})

export type GroupsV2GroupMemberLeaveResultSchema = z.infer<
  typeof GroupsV2GroupMemberLeaveResultSchema
>

export const GroupsV2GroupMembershipBaseSchema = z.object({
  group: GroupsV2GroupV2Schema.exactOptional(),
})

export type GroupsV2GroupMembershipBaseSchema = z.infer<typeof GroupsV2GroupMembershipBaseSchema>

export const GroupsV2GroupMembershipSearchResponseSchema = z.object({
  hasMore: z.boolean().exactOptional(),
  query: QueriesPagedQuerySchema.exactOptional(),
  replacementContinuationToken: z.string().exactOptional(),
  results: z.array(GroupsV2GroupMembershipSchema).exactOptional(),
  totalResults: z.int32().exactOptional(),
  useTotalResults: z
    .boolean()
    .meta({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    })
    .exactOptional(),
})

export type GroupsV2GroupMembershipSearchResponseSchema = z.infer<
  typeof GroupsV2GroupMembershipSearchResponseSchema
>

export const GroupsV2GroupNameSearchRequestSchema = z.object({
  groupName: z.string().exactOptional(),
  groupType: z.int32().exactOptional(),
})

export type GroupsV2GroupNameSearchRequestSchema = z.infer<
  typeof GroupsV2GroupNameSearchRequestSchema
>

export const GroupsV2GroupOptionalConversationSchema = z.object({
  chatEnabled: z.boolean().exactOptional(),
  chatName: z.string().exactOptional(),
  chatSecurity: z.int32().exactOptional(),
  conversationId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  groupId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type GroupsV2GroupOptionalConversationSchema = z.infer<
  typeof GroupsV2GroupOptionalConversationSchema
>

export const GroupsV2GroupOptionalConversationAddRequestSchema = z.object({
  chatName: z.string().exactOptional(),
  chatSecurity: z.int32().exactOptional(),
})

export type GroupsV2GroupOptionalConversationAddRequestSchema = z.infer<
  typeof GroupsV2GroupOptionalConversationAddRequestSchema
>

export const GroupsV2GroupOptionalConversationEditRequestSchema = z.object({
  chatEnabled: z.boolean().exactOptional(),
  chatName: z.string().exactOptional(),
  chatSecurity: z.union([z.literal('0'), z.literal('1')]).exactOptional(),
})

export type GroupsV2GroupOptionalConversationEditRequestSchema = z.infer<
  typeof GroupsV2GroupOptionalConversationEditRequestSchema
>

export const GroupsV2GroupOptionsEditActionSchema = z.object({
  HostGuidedGamePermissionOverride: z
    .union([z.literal('0'), z.literal('1'), z.literal('2')])
    .meta({
      description:
        'Minimum Member Level allowed to host guided games\r\nAlways Allowed: Founder, Acting Founder, Admin\r\nAllowed Overrides: None, Member, Beginner\r\nDefault is Member for clans, None for groups, although this means nothing for groups.',
    })
    .exactOptional(),
  InvitePermissionOverride: z
    .boolean()
    .meta({
      description:
        "Minimum Member Level allowed to invite new members to group\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
    })
    .exactOptional(),
  JoinLevel: z
    .union([
      z.literal('0'),
      z.literal('1'),
      z.literal('2'),
      z.literal('3'),
      z.literal('4'),
      z.literal('5'),
    ])
    .meta({
      description:
        'Level to join a member at when accepting an invite, application, or joining an open clan\r\nDefault is Beginner.',
    })
    .exactOptional(),
  UpdateBannerPermissionOverride: z
    .boolean()
    .meta({
      description:
        "Minimum Member Level allowed to update banner\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
    })
    .exactOptional(),
  UpdateCulturePermissionOverride: z
    .boolean()
    .meta({
      description:
        "Minimum Member Level allowed to update group culture\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
    })
    .exactOptional(),
})

export type GroupsV2GroupOptionsEditActionSchema = z.infer<
  typeof GroupsV2GroupOptionsEditActionSchema
>

export const GroupsV2GroupPostPublicitySchema = Schema18Schema

export type GroupsV2GroupPostPublicitySchema = z.infer<typeof GroupsV2GroupPostPublicitySchema>

export const GroupsV2GroupPotentialMemberStatusSchema = Schema76Schema

export type GroupsV2GroupPotentialMemberStatusSchema = z.infer<
  typeof GroupsV2GroupPotentialMemberStatusSchema
>

export const GroupsV2GroupPotentialMembershipSchema = z.object({
  group: GroupsV2GroupV2Schema.exactOptional(),
  member: GroupsV2GroupPotentialMemberSchema.exactOptional(),
})

export type GroupsV2GroupPotentialMembershipSchema = z.infer<
  typeof GroupsV2GroupPotentialMembershipSchema
>

export const GroupsV2GroupPotentialMembershipSearchResponseSchema = z.object({
  hasMore: z.boolean().exactOptional(),
  query: QueriesPagedQuerySchema.exactOptional(),
  replacementContinuationToken: z.string().exactOptional(),
  results: z.array(GroupsV2GroupPotentialMembershipSchema).exactOptional(),
  totalResults: z.int32().exactOptional(),
  useTotalResults: z
    .boolean()
    .meta({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    })
    .exactOptional(),
})

export type GroupsV2GroupPotentialMembershipSearchResponseSchema = z.infer<
  typeof GroupsV2GroupPotentialMembershipSearchResponseSchema
>

export const Schema80Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
])

export type Schema80Schema = z.infer<typeof Schema80Schema>

export const GroupsV2GroupQuerySchema = z
  .object({
    creationDate: z.int32().exactOptional(),
    currentPage: z.int32().exactOptional(),
    groupMemberCountFilter: z
      .union([z.literal('0'), z.literal('1'), z.literal('2'), z.literal('3')])
      .exactOptional(),
    groupType: z.int32().exactOptional(),
    itemsPerPage: z.int32().exactOptional(),
    localeFilter: z.string().exactOptional(),
    name: z.string().exactOptional(),
    requestContinuationToken: z.string().exactOptional(),
    sortBy: z.int32().exactOptional(),
    tagText: z.string().exactOptional(),
  })
  .meta({
    description:
      'NOTE: GroupQuery, as of Destiny 2, has essentially two totally different and incompatible "modes".\r\nIf you are querying for a group, you can pass any of the properties below.\r\nIf you are querying for a Clan, you MUST NOT pass any of the following properties (they must be null or undefined in your request, not just empty string/default values):\r\n- groupMemberCountFilter - localeFilter - tagText\r\nIf you pass these, you will get a useless InvalidParameters error.',
  })

export type GroupsV2GroupQuerySchema = z.infer<typeof GroupsV2GroupQuerySchema>

export const GroupsV2GroupV2ClanInfoSchema = z
  .object({
    clanBannerData: GroupsV2ClanBannerSchema.exactOptional(),
    clanCallsign: z.string().exactOptional(),
  })
  .meta({
    description:
      'This contract contains clan-specific group information. It does not include any investment data.',
  })

export type GroupsV2GroupV2ClanInfoSchema = z.infer<typeof GroupsV2GroupV2ClanInfoSchema>

export const GroupsV2GroupV2CardSchema = z
  .object({
    about: z.string().exactOptional(),
    avatarPath: z.string().exactOptional(),
    capabilities: z.int32().exactOptional(),
    clanInfo: GroupsV2GroupV2ClanInfoSchema.exactOptional(),
    creationDate: z.iso.datetime({ offset: true }).exactOptional(),
    groupId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    groupType: z.int32().exactOptional(),
    locale: z.string().exactOptional(),
    memberCount: z.int32().exactOptional(),
    membershipOption: z.int32().exactOptional(),
    motto: z.string().exactOptional(),
    name: z.string().exactOptional(),
    theme: z.string().exactOptional(),
  })
  .meta({
    description:
      'A small infocard of group information, usually used for when a list of groups are returned',
  })

export type GroupsV2GroupV2CardSchema = z.infer<typeof GroupsV2GroupV2CardSchema>

export const GroupsV2GroupSearchResponseSchema = z.object({
  hasMore: z.boolean().exactOptional(),
  query: QueriesPagedQuerySchema.exactOptional(),
  replacementContinuationToken: z.string().exactOptional(),
  results: z.array(GroupsV2GroupV2CardSchema).exactOptional(),
  totalResults: z.int32().exactOptional(),
  useTotalResults: z
    .boolean()
    .meta({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    })
    .exactOptional(),
})

export type GroupsV2GroupSearchResponseSchema = z.infer<typeof GroupsV2GroupSearchResponseSchema>

export const GroupsV2GroupSortBySchema = Schema80Schema

export type GroupsV2GroupSortBySchema = z.infer<typeof GroupsV2GroupSortBySchema>

export const GroupsV2GroupTypeSchema = Schema14Schema

export type GroupsV2GroupTypeSchema = z.infer<typeof GroupsV2GroupTypeSchema>

export const GroupsV2GroupUserBaseSchema = z.object({
  bungieNetUserInfo: UserUserInfoCardSchema.exactOptional(),
  destinyUserInfo: GroupsV2GroupUserInfoCardSchema.exactOptional(),
  groupId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  joinDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type GroupsV2GroupUserBaseSchema = z.infer<typeof GroupsV2GroupUserBaseSchema>

export const GroupsV2GroupsForMemberFilterSchema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
])

export type GroupsV2GroupsForMemberFilterSchema = z.infer<
  typeof GroupsV2GroupsForMemberFilterSchema
>

export const GroupsV2HostGuidedGamesPermissionLevelSchema = Schema20Schema

export type GroupsV2HostGuidedGamesPermissionLevelSchema = z.infer<
  typeof GroupsV2HostGuidedGamesPermissionLevelSchema
>

export const GroupsV2MembershipOptionSchema = Schema17Schema

export type GroupsV2MembershipOptionSchema = z.infer<typeof GroupsV2MembershipOptionSchema>

export const GroupsV2RuntimeGroupMemberTypeSchema = Schema21Schema

export type GroupsV2RuntimeGroupMemberTypeSchema = z.infer<
  typeof GroupsV2RuntimeGroupMemberTypeSchema
>

export const IgnoresIgnoreLengthSchema = Schema81Schema

export type IgnoresIgnoreLengthSchema = z.infer<typeof IgnoresIgnoreLengthSchema>

export const IgnoresIgnoreStatusSchema = Schema8Schema

export type IgnoresIgnoreStatusSchema = z.infer<typeof IgnoresIgnoreStatusSchema>

export const QueriesSearchResultSchema = z.object({
  hasMore: z.boolean().exactOptional(),
  query: QueriesPagedQuerySchema.exactOptional(),
  replacementContinuationToken: z.string().exactOptional(),
  totalResults: z.int32().exactOptional(),
  useTotalResults: z
    .boolean()
    .meta({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    })
    .exactOptional(),
})

export type QueriesSearchResultSchema = z.infer<typeof QueriesSearchResultSchema>

export const SearchResultOfContentItemPublicContractSchema = z.object({
  hasMore: z.boolean().exactOptional(),
  query: QueriesPagedQuerySchema.exactOptional(),
  replacementContinuationToken: z.string().exactOptional(),
  results: z.array(ContentContentItemPublicContractSchema).exactOptional(),
  totalResults: z.int32().exactOptional(),
  useTotalResults: z
    .boolean()
    .meta({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    })
    .exactOptional(),
})

export type SearchResultOfContentItemPublicContractSchema = z.infer<
  typeof SearchResultOfContentItemPublicContractSchema
>

export const SearchResultOfFireteamResponseSchema = z.object({
  hasMore: z.boolean().exactOptional(),
  query: QueriesPagedQuerySchema.exactOptional(),
  replacementContinuationToken: z.string().exactOptional(),
  results: z.array(FireteamFireteamResponseSchema).exactOptional(),
  totalResults: z.int32().exactOptional(),
  useTotalResults: z
    .boolean()
    .meta({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    })
    .exactOptional(),
})

export type SearchResultOfFireteamResponseSchema = z.infer<
  typeof SearchResultOfFireteamResponseSchema
>

export const SearchResultOfFireteamSummarySchema = z.object({
  hasMore: z.boolean().exactOptional(),
  query: QueriesPagedQuerySchema.exactOptional(),
  replacementContinuationToken: z.string().exactOptional(),
  results: z.array(FireteamFireteamSummarySchema).exactOptional(),
  totalResults: z.int32().exactOptional(),
  useTotalResults: z
    .boolean()
    .meta({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    })
    .exactOptional(),
})

export type SearchResultOfFireteamSummarySchema = z.infer<
  typeof SearchResultOfFireteamSummarySchema
>

export const SearchResultOfGroupBanSchema = z.object({
  hasMore: z.boolean().exactOptional(),
  query: QueriesPagedQuerySchema.exactOptional(),
  replacementContinuationToken: z.string().exactOptional(),
  results: z.array(GroupsV2GroupBanSchema).exactOptional(),
  totalResults: z.int32().exactOptional(),
  useTotalResults: z
    .boolean()
    .meta({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    })
    .exactOptional(),
})

export type SearchResultOfGroupBanSchema = z.infer<typeof SearchResultOfGroupBanSchema>

export const SearchResultOfGroupMemberSchema = z.object({
  hasMore: z.boolean().exactOptional(),
  query: QueriesPagedQuerySchema.exactOptional(),
  replacementContinuationToken: z.string().exactOptional(),
  results: z.array(GroupsV2GroupMemberSchema).exactOptional(),
  totalResults: z.int32().exactOptional(),
  useTotalResults: z
    .boolean()
    .meta({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    })
    .exactOptional(),
})

export type SearchResultOfGroupMemberSchema = z.infer<typeof SearchResultOfGroupMemberSchema>

export const SearchResultOfGroupMemberApplicationSchema = z.object({
  hasMore: z.boolean().exactOptional(),
  query: QueriesPagedQuerySchema.exactOptional(),
  replacementContinuationToken: z.string().exactOptional(),
  results: z.array(GroupsV2GroupMemberApplicationSchema).exactOptional(),
  totalResults: z.int32().exactOptional(),
  useTotalResults: z
    .boolean()
    .meta({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    })
    .exactOptional(),
})

export type SearchResultOfGroupMemberApplicationSchema = z.infer<
  typeof SearchResultOfGroupMemberApplicationSchema
>

export const SearchResultOfGroupMembershipSchema = z.object({
  hasMore: z.boolean().exactOptional(),
  query: QueriesPagedQuerySchema.exactOptional(),
  replacementContinuationToken: z.string().exactOptional(),
  results: z.array(GroupsV2GroupMembershipSchema).exactOptional(),
  totalResults: z.int32().exactOptional(),
  useTotalResults: z
    .boolean()
    .meta({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    })
    .exactOptional(),
})

export type SearchResultOfGroupMembershipSchema = z.infer<
  typeof SearchResultOfGroupMembershipSchema
>

export const SearchResultOfGroupPotentialMembershipSchema = z.object({
  hasMore: z.boolean().exactOptional(),
  query: QueriesPagedQuerySchema.exactOptional(),
  replacementContinuationToken: z.string().exactOptional(),
  results: z.array(GroupsV2GroupPotentialMembershipSchema).exactOptional(),
  totalResults: z.int32().exactOptional(),
  useTotalResults: z
    .boolean()
    .meta({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    })
    .exactOptional(),
})

export type SearchResultOfGroupPotentialMembershipSchema = z.infer<
  typeof SearchResultOfGroupPotentialMembershipSchema
>

export const SearchResultOfGroupV2CardSchema = z.object({
  hasMore: z.boolean().exactOptional(),
  query: QueriesPagedQuerySchema.exactOptional(),
  replacementContinuationToken: z.string().exactOptional(),
  results: z.array(GroupsV2GroupV2CardSchema).exactOptional(),
  totalResults: z.int32().exactOptional(),
  useTotalResults: z
    .boolean()
    .meta({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    })
    .exactOptional(),
})

export type SearchResultOfGroupV2CardSchema = z.infer<typeof SearchResultOfGroupV2CardSchema>

export const SearchResultOfPostResponseSchema = z.object({
  hasMore: z.boolean().exactOptional(),
  query: QueriesPagedQuerySchema.exactOptional(),
  replacementContinuationToken: z.string().exactOptional(),
  results: z.array(ForumPostResponseSchema).exactOptional(),
  totalResults: z.int32().exactOptional(),
  useTotalResults: z
    .boolean()
    .meta({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    })
    .exactOptional(),
})

export type SearchResultOfPostResponseSchema = z.infer<typeof SearchResultOfPostResponseSchema>

export const Schema109Schema = z
  .union([
    z.literal('0'),
    z.literal('1'),
    z.literal('2'),
    z.literal('3'),
    z.literal('4'),
    z.literal('5'),
    z.literal('6'),
    z.literal('7'),
    z.literal('8'),
    z.literal('9'),
    z.literal('10'),
    z.literal('11'),
  ])
  .meta({ description: 'The known entity types that you can have returned from Trending.' })

export type Schema109Schema = z.infer<typeof Schema109Schema>

type TrendingTrendingEntryType2 = {
  creationDate?: string
  displayName?: string
  endDate?: string
  entityType?: number
  featureImage?: string
  identifier?: string
  image?: string
  isFeatured?: boolean
  items?: TrendingTrendingEntryType2[]
  link?: string
  mp4Video?: string
  startDate?: string
  tagline?: string
  webmVideo?: string
  weight?: number
}

export const TrendingTrendingEntrySchema: z.ZodType<TrendingTrendingEntryType2> = z
  .object({
    creationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'If the entry has a date at which it was created, this is that date.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The localized "display name/article title/\'primary localized identifier\'" of the entity.',
      })
      .exactOptional(),
    endDate: z.iso.datetime({ offset: true }).exactOptional(),
    entityType: z
      .int32()
      .meta({
        description:
          'An enum - unfortunately - dictating all of the possible kinds of trending items that you might get in your result set, in case you want to do custom rendering or call to get the details of the item.',
      })
      .exactOptional(),
    featureImage: z
      .string()
      .meta({
        description:
          "If isFeatured, this image will be populated with whatever the featured image is. Note that this will likely be a very large image, so don't use it all the time.",
      })
      .exactOptional(),
    identifier: z
      .string()
      .meta({
        description:
          "We don't know whether the identifier will be a string, a uint, or a long... so we're going to cast it all to a string. But either way, we need any trending item created to have a single unique identifier for its type.",
      })
      .exactOptional(),
    image: z.string().exactOptional(),
    isFeatured: z.boolean().exactOptional(),
    items: z
      .array(z.lazy(() => TrendingTrendingEntrySchema))
      .meta({
        description:
          "If the item is of entityType TrendingEntryType.Container, it may have items - also Trending Entries - contained within it. This is the ordered list of those to display under the Container's header.",
      })
      .exactOptional(),
    link: z.string().exactOptional(),
    mp4Video: z
      .string()
      .meta({
        description:
          'If this is populated, the entry has a related MP4 video to show. I am 100% certain I am going to regret putting this directly on TrendingEntry, but it will work so yolo',
      })
      .exactOptional(),
    startDate: z.iso.datetime({ offset: true }).exactOptional(),
    tagline: z
      .string()
      .meta({
        description:
          'If the entity has a localized tagline/subtitle/motto/whatever, that is found here.',
      })
      .exactOptional(),
    webmVideo: z
      .string()
      .meta({
        description:
          'If this is populated, the entry has a related WebM video to show. I am 100% certain I am going to regret putting this directly on TrendingEntry, but it will work so yolo',
      })
      .exactOptional(),
    weight: z
      .number()
      .meta({ description: 'The weighted score of this trending item.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The list entry view for trending items. Returns just enough to show the item on the trending page.',
  })

export type TrendingTrendingEntrySchema = z.infer<typeof TrendingTrendingEntrySchema>

export const SearchResultOfTrendingEntrySchema = z.object({
  hasMore: z.boolean().exactOptional(),
  query: QueriesPagedQuerySchema.exactOptional(),
  replacementContinuationToken: z.string().exactOptional(),
  results: z.array(TrendingTrendingEntrySchema).exactOptional(),
  totalResults: z.int32().exactOptional(),
  useTotalResults: z
    .boolean()
    .meta({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    })
    .exactOptional(),
})

export type SearchResultOfTrendingEntrySchema = z.infer<typeof SearchResultOfTrendingEntrySchema>

export const Schema112Schema = z.union([z.literal('0'), z.literal('1')])

export type Schema112Schema = z.infer<typeof Schema112Schema>

export const Schema113Schema = z.union([z.literal('0'), z.literal('1'), z.literal('2')])

export type Schema113Schema = z.infer<typeof Schema113Schema>

export const Schema114Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
])

export type Schema114Schema = z.infer<typeof Schema114Schema>

export const SocialFriendsBungieFriendSchema = z.object({
  bungieGlobalDisplayName: z.string().exactOptional(),
  bungieGlobalDisplayNameCode: z.int().exactOptional(),
  bungieNetUser: UserGeneralUserSchema.exactOptional(),
  lastSeenAsBungieMembershipType: z.int32().exactOptional(),
  lastSeenAsMembershipId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  onlineStatus: z.int32().exactOptional(),
  onlineTitle: z.int32().exactOptional(),
  relationship: z.int32().exactOptional(),
})

export type SocialFriendsBungieFriendSchema = z.infer<typeof SocialFriendsBungieFriendSchema>

export const SocialFriendsBungieFriendListResponseSchema = z.object({
  friends: z.array(SocialFriendsBungieFriendSchema).exactOptional(),
})

export type SocialFriendsBungieFriendListResponseSchema = z.infer<
  typeof SocialFriendsBungieFriendListResponseSchema
>

export const SocialFriendsBungieFriendRequestListResponseSchema = z.object({
  incomingRequests: z.array(SocialFriendsBungieFriendSchema).exactOptional(),
  outgoingRequests: z.array(SocialFriendsBungieFriendSchema).exactOptional(),
})

export type SocialFriendsBungieFriendRequestListResponseSchema = z.infer<
  typeof SocialFriendsBungieFriendRequestListResponseSchema
>

export const SocialFriendsFriendRelationshipStateSchema = Schema114Schema

export type SocialFriendsFriendRelationshipStateSchema = z.infer<
  typeof SocialFriendsFriendRelationshipStateSchema
>

export const Schema115Schema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
  z.literal('3'),
  z.literal('4'),
])

export type Schema115Schema = z.infer<typeof Schema115Schema>

export const SocialFriendsPlatformFriendSchema = z.object({
  bungieGlobalDisplayName: z.string().exactOptional(),
  bungieGlobalDisplayNameCode: z.int().exactOptional(),
  bungieNetMembershipId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  destinyMembershipId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  destinyMembershipType: z
    .union([
      z.literal('0'),
      z.literal('1'),
      z.literal('2'),
      z.literal('3'),
      z.literal('4'),
      z.literal('5'),
      z.literal('6'),
      z.literal('10'),
      z.literal('254'),
      z.literal('-1'),
    ])
    .exactOptional(),
  friendPlatform: z.int32().exactOptional(),
  platformDisplayName: z.string().exactOptional(),
})

export type SocialFriendsPlatformFriendSchema = z.infer<typeof SocialFriendsPlatformFriendSchema>

export const SocialFriendsPlatformFriendResponseSchema = z.object({
  currentPage: z.int32().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  platformFriends: z.array(SocialFriendsPlatformFriendSchema).exactOptional(),
})

export type SocialFriendsPlatformFriendResponseSchema = z.infer<
  typeof SocialFriendsPlatformFriendResponseSchema
>

export const SocialFriendsPlatformFriendTypeSchema = Schema115Schema

export type SocialFriendsPlatformFriendTypeSchema = z.infer<
  typeof SocialFriendsPlatformFriendTypeSchema
>

export const SocialFriendsPresenceOnlineStateFlagsSchema = Schema113Schema

export type SocialFriendsPresenceOnlineStateFlagsSchema = z.infer<
  typeof SocialFriendsPresenceOnlineStateFlagsSchema
>

export const SocialFriendsPresenceStatusSchema = Schema112Schema

export type SocialFriendsPresenceStatusSchema = z.infer<typeof SocialFriendsPresenceStatusSchema>

export const StreamingDropStateEnumSchema = z.union([
  z.literal('0'),
  z.literal('1'),
  z.literal('2'),
])

export type StreamingDropStateEnumSchema = z.infer<typeof StreamingDropStateEnumSchema>

export const TokensRewardDisplayPropertiesSchema = z.object({
  Description: z.string().exactOptional(),
  ImagePath: z.string().exactOptional(),
  Name: z.string().exactOptional(),
})

export type TokensRewardDisplayPropertiesSchema = z.infer<
  typeof TokensRewardDisplayPropertiesSchema
>

export const TokensCollectibleDefinitionsSchema = z.object({
  CollectibleDefinition:
    DestinyDefinitionsCollectiblesDestinyCollectibleDefinitionSchema.exactOptional(),
  DestinyInventoryItemDefinition:
    DestinyDefinitionsDestinyInventoryItemDefinitionSchema.exactOptional(),
})

export type TokensCollectibleDefinitionsSchema = z.infer<typeof TokensCollectibleDefinitionsSchema>

export const TokensRewardAvailabilityModelSchema = z.object({
  CollectibleDefinitions: z.array(TokensCollectibleDefinitionsSchema).exactOptional(),
  DecryptedToken: z.string().exactOptional(),
  GameEarnByDate: z.iso.datetime({ offset: true }).exactOptional(),
  HasExistingCode: z.boolean().exactOptional(),
  HasOffer: z.boolean().exactOptional(),
  IsLoyaltyReward: z.boolean().exactOptional(),
  IsOffer: z.boolean().exactOptional(),
  OfferApplied: z.boolean().exactOptional(),
  RecordDefinitions: z
    .array(DestinyDefinitionsRecordsDestinyRecordDefinitionSchema)
    .exactOptional(),
  RedemptionEndDate: z.iso.datetime({ offset: true }).exactOptional(),
  ShopifyEndDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type TokensRewardAvailabilityModelSchema = z.infer<
  typeof TokensRewardAvailabilityModelSchema
>

export const TokensUserRewardAvailabilityModelSchema = z.object({
  AvailabilityModel: TokensRewardAvailabilityModelSchema.exactOptional(),
  IsAvailableForUser: z.boolean().exactOptional(),
  IsUnlockedForUser: z.boolean().exactOptional(),
})

export type TokensUserRewardAvailabilityModelSchema = z.infer<
  typeof TokensUserRewardAvailabilityModelSchema
>

export const TokensBungieRewardDisplaySchema = z.object({
  ObjectiveDisplayProperties: TokensRewardDisplayPropertiesSchema.exactOptional(),
  RewardDisplayProperties: TokensRewardDisplayPropertiesSchema.exactOptional(),
  UserRewardAvailabilityModel: TokensUserRewardAvailabilityModelSchema.exactOptional(),
})

export type TokensBungieRewardDisplaySchema = z.infer<typeof TokensBungieRewardDisplaySchema>

export const TokensPartnerOfferClaimRequestSchema = z.object({
  BungieNetMembershipId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  PartnerOfferId: z.string().exactOptional(),
  TransactionId: z.string().exactOptional(),
})

export type TokensPartnerOfferClaimRequestSchema = z.infer<
  typeof TokensPartnerOfferClaimRequestSchema
>

export const TokensPartnerOfferHistoryResponseSchema = z.object({
  ApplyDate: z.iso.datetime({ offset: true }).exactOptional(),
  IsConsumable: z.boolean().exactOptional(),
  LocalizedDescription: z.string().exactOptional(),
  LocalizedName: z.string().exactOptional(),
  MembershipId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  MembershipType: z
    .union([
      z.literal('0'),
      z.literal('1'),
      z.literal('2'),
      z.literal('3'),
      z.literal('4'),
      z.literal('5'),
      z.literal('6'),
      z.literal('10'),
      z.literal('254'),
      z.literal('-1'),
    ])
    .exactOptional(),
  PartnerOfferKey: z.string().exactOptional(),
  QuantityApplied: z.int32().exactOptional(),
})

export type TokensPartnerOfferHistoryResponseSchema = z.infer<
  typeof TokensPartnerOfferHistoryResponseSchema
>

export const TokensPartnerOfferSkuHistoryResponseSchema = z.object({
  AllOffersApplied: z.boolean().exactOptional(),
  ClaimDate: z.iso.datetime({ offset: true }).exactOptional(),
  LocalizedDescription: z.string().exactOptional(),
  LocalizedName: z.string().exactOptional(),
  SkuIdentifier: z.string().exactOptional(),
  SkuOffers: z.array(TokensPartnerOfferHistoryResponseSchema).exactOptional(),
  TransactionId: z.string().exactOptional(),
})

export type TokensPartnerOfferSkuHistoryResponseSchema = z.infer<
  typeof TokensPartnerOfferSkuHistoryResponseSchema
>

export const TokensTwitchDropHistoryResponseSchema = z.object({
  ClaimState: z.union([z.literal('0'), z.literal('1'), z.literal('2')]).exactOptional(),
  CreatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  Description: z.string().exactOptional(),
  Title: z.string().exactOptional(),
})

export type TokensTwitchDropHistoryResponseSchema = z.infer<
  typeof TokensTwitchDropHistoryResponseSchema
>

export const TokensPartnerRewardHistoryResponseSchema = z.object({
  PartnerOffers: z.array(TokensPartnerOfferSkuHistoryResponseSchema).exactOptional(),
  TwitchDrops: z.array(TokensTwitchDropHistoryResponseSchema).exactOptional(),
})

export type TokensPartnerRewardHistoryResponseSchema = z.infer<
  typeof TokensPartnerRewardHistoryResponseSchema
>

export const TrendingTrendingCategorySchema = z.object({
  categoryId: z.string().exactOptional(),
  categoryName: z.string().exactOptional(),
  entries: SearchResultOfTrendingEntrySchema.exactOptional(),
})

export type TrendingTrendingCategorySchema = z.infer<typeof TrendingTrendingCategorySchema>

export const TrendingTrendingCategoriesSchema = z.object({
  categories: z.array(TrendingTrendingCategorySchema).exactOptional(),
})

export type TrendingTrendingCategoriesSchema = z.infer<typeof TrendingTrendingCategoriesSchema>

export const TrendingTrendingEntryCommunityCreationSchema = z.object({
  author: z.string().exactOptional(),
  authorMembershipId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  body: z.string().exactOptional(),
  media: z.string().exactOptional(),
  postId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  title: z.string().exactOptional(),
  upvotes: z.int32().exactOptional(),
})

export type TrendingTrendingEntryCommunityCreationSchema = z.infer<
  typeof TrendingTrendingEntryCommunityCreationSchema
>

export const TrendingTrendingEntryDestinyActivitySchema = z.object({
  activityHash: z.uint32().exactOptional(),
  status: DestinyActivitiesDestinyPublicActivityStatusSchema.exactOptional(),
})

export type TrendingTrendingEntryDestinyActivitySchema = z.infer<
  typeof TrendingTrendingEntryDestinyActivitySchema
>

export const TrendingTrendingEntryDestinyItemSchema = z.object({
  itemHash: z.uint32().exactOptional(),
})

export type TrendingTrendingEntryDestinyItemSchema = z.infer<
  typeof TrendingTrendingEntryDestinyItemSchema
>

export const TrendingTrendingEntryDestinyRitualSchema = z.object({
  dateEnd: z.iso.datetime({ offset: true }).exactOptional(),
  dateStart: z.iso.datetime({ offset: true }).exactOptional(),
  eventContent: DestinyMilestonesDestinyMilestoneContentSchema.meta({
    description:
      'A destiny event will not necessarily have milestone "custom content", but if it does the details will be here.',
  }).exactOptional(),
  icon: z.string().exactOptional(),
  image: z.string().exactOptional(),
  milestoneDetails: DestinyMilestonesDestinyPublicMilestoneSchema.meta({
    description:
      'A destiny event does not necessarily have a related Milestone, but if it does the details will be returned here.',
  }).exactOptional(),
  subtitle: z.string().exactOptional(),
  title: z.string().exactOptional(),
})

export type TrendingTrendingEntryDestinyRitualSchema = z.infer<
  typeof TrendingTrendingEntryDestinyRitualSchema
>

export const TrendingTrendingEntryNewsSchema = z.object({
  article: ContentContentItemPublicContractSchema.exactOptional(),
})

export type TrendingTrendingEntryNewsSchema = z.infer<typeof TrendingTrendingEntryNewsSchema>

export const TrendingTrendingEntrySupportArticleSchema = z.object({
  article: ContentContentItemPublicContractSchema.exactOptional(),
})

export type TrendingTrendingEntrySupportArticleSchema = z.infer<
  typeof TrendingTrendingEntrySupportArticleSchema
>

export const TrendingTrendingDetailSchema = z.object({
  creation: TrendingTrendingEntryCommunityCreationSchema.exactOptional(),
  destinyActivity: TrendingTrendingEntryDestinyActivitySchema.exactOptional(),
  destinyItem: TrendingTrendingEntryDestinyItemSchema.exactOptional(),
  destinyRitual: TrendingTrendingEntryDestinyRitualSchema.exactOptional(),
  entityType: z.int32().exactOptional(),
  identifier: z.string().exactOptional(),
  news: TrendingTrendingEntryNewsSchema.exactOptional(),
  support: TrendingTrendingEntrySupportArticleSchema.exactOptional(),
})

export type TrendingTrendingDetailSchema = z.infer<typeof TrendingTrendingDetailSchema>

export const TrendingTrendingEntryTypeSchema = Schema109Schema

export type TrendingTrendingEntryTypeSchema = z.infer<typeof TrendingTrendingEntryTypeSchema>

export const UserCrossSaveUserMembershipSchema = z
  .object({
    applicableMembershipTypes: z
      .array(
        z
          .int32()
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      )
      .meta({
        description:
          'The list of Membership Types indicating the platforms on which this Membership can be used.\r\n Not in Cross Save = its original membership type. Cross Save Primary = Any membership types it is overridding, and its original membership type Cross Save Overridden = Empty list',
      })
      .exactOptional(),
    bungieGlobalDisplayName: z
      .string()
      .meta({ description: 'The bungie global display name, if set.' })
      .exactOptional(),
    bungieGlobalDisplayNameCode: z
      .int()
      .meta({ description: 'The bungie global display name code, if set.' })
      .exactOptional(),
    crossSaveOverride: z
      .int32()
      .meta({
        description:
          'If there is a cross save override in effect, this value will tell you the type that is overridding this one.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Display Name the player has chosen for themselves. The display name is optional when the data type is used as input to a platform API.',
      })
      .exactOptional(),
    isPublic: z
      .boolean()
      .meta({ description: 'If True, this is a public user membership.' })
      .exactOptional(),
    membershipId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Membership ID as they user is known in the Accounts service' })
      .exactOptional(),
    membershipType: z
      .int32()
      .meta({ description: 'Type of the membership. Not necessarily the native type.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Very basic info about a user as returned by the Account server, but including CrossSave information. Do NOT use as a request contract.',
  })

export type UserCrossSaveUserMembershipSchema = z.infer<typeof UserCrossSaveUserMembershipSchema>

export const UserExactSearchRequestSchema = z.object({
  displayName: z.string().exactOptional(),
  displayNameCode: z.int().exactOptional(),
})

export type UserExactSearchRequestSchema = z.infer<typeof UserExactSearchRequestSchema>

export const UserHardLinkedUserMembershipSchema = z.object({
  CrossSaveOverriddenMembershipId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  CrossSaveOverriddenType: z.int32().exactOptional(),
  membershipId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  membershipType: z.int32().exactOptional(),
})

export type UserHardLinkedUserMembershipSchema = z.infer<typeof UserHardLinkedUserMembershipSchema>

export const UserModelsGetCredentialTypesForAccountResponseSchema = z.object({
  credentialAsString: z.string().exactOptional(),
  credentialDisplayName: z.string().exactOptional(),
  credentialType: z.int().exactOptional(),
  isPublic: z.boolean().exactOptional(),
})

export type UserModelsGetCredentialTypesForAccountResponseSchema = z.infer<
  typeof UserModelsGetCredentialTypesForAccountResponseSchema
>

export const UserOptInFlagsSchema = Schema116Schema

export type UserOptInFlagsSchema = z.infer<typeof UserOptInFlagsSchema>

export const UserUserMembershipDataSchema = z.object({
  bungieNetUser: UserGeneralUserSchema.exactOptional(),
  destinyMemberships: z
    .array(GroupsV2GroupUserInfoCardSchema)
    .meta({
      description:
        'this allows you to see destiny memberships that are visible and linked to this account (regardless of whether or not they have characters on the world server)',
    })
    .exactOptional(),
  primaryMembershipId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'If this property is populated, it will have the membership ID of the account considered to be "primary" in this user\'s cross save relationship.\r\n If null, this user has no cross save relationship, nor primary account.',
    })
    .exactOptional(),
})

export type UserUserMembershipDataSchema = z.infer<typeof UserUserMembershipDataSchema>

export const UserUserSearchPrefixRequestSchema = z.object({
  displayNamePrefix: z.string().exactOptional(),
})

export type UserUserSearchPrefixRequestSchema = z.infer<typeof UserUserSearchPrefixRequestSchema>

export const UserUserSearchResponseDetailSchema = z.object({
  bungieGlobalDisplayName: z.string().exactOptional(),
  bungieGlobalDisplayNameCode: z.int().exactOptional(),
  bungieNetMembershipId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  destinyMemberships: z.array(UserUserInfoCardSchema).exactOptional(),
})

export type UserUserSearchResponseDetailSchema = z.infer<typeof UserUserSearchResponseDetailSchema>

export const UserUserSearchResponseSchema = z.object({
  hasMore: z.boolean().exactOptional(),
  page: z.int32().exactOptional(),
  searchResults: z.array(UserUserSearchResponseDetailSchema).exactOptional(),
})

export type UserUserSearchResponseSchema = z.infer<typeof UserUserSearchResponseSchema>
