import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AboutSchema,
  ChangeListSchema,
  ChannelSchema,
  CommentListSchema,
  CommentSchema,
  ContentRestrictionSchema,
  DriveListSchema,
  DriveSchema,
  FileListSchema,
  FileSchema,
  GeneratedIdsSchema,
  LabelListSchema,
  LabelModificationSchema,
  LabelSchema,
  ModifyLabelsResponseSchema,
  PermissionListSchema,
  PermissionSchema,
  ReplyListSchema,
  ReplySchema,
  RevisionListSchema,
  RevisionSchema,
  StartPageTokenSchema,
  TeamDriveListSchema,
  TeamDriveSchema,
  UserSchema,
} from './components'

export const contract = {
  getAbout: oc
    .route({
      method: 'GET',
      path: '/about',
      tags: ['about'],
      description: "Gets information about the user, the user's Drive, and system capabilities.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    )
    .output(AboutSchema),
  getChanges: oc
    .route({
      method: 'GET',
      path: '/changes',
      tags: ['changes'],
      description: 'Lists the changes for a user or shared drive.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        pageToken: v.string(),
        driveId: v.optional(v.string()),
        includeCorpusRemovals: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeItemsFromAllDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeLabels: v.optional(v.string()),
        includePermissionsForView: v.optional(v.string()),
        includeRemoved: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeTeamDriveItems: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        restrictToMyDrive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        spaces: v.optional(v.string()),
        supportsAllDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        supportsTeamDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        teamDriveId: v.optional(v.string()),
      }),
    )
    .output(ChangeListSchema),
  getChangesStartPageToken: oc
    .route({
      method: 'GET',
      path: '/changes/startPageToken',
      tags: ['changes'],
      description: 'Gets the starting pageToken for listing future changes.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        driveId: v.optional(v.string()),
        supportsAllDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        supportsTeamDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        teamDriveId: v.optional(v.string()),
      }),
    )
    .output(StartPageTokenSchema),
  postChangesWatch: oc
    .route({
      method: 'POST',
      path: '/changes/watch',
      tags: ['changes'],
      description:
        'Subscribes to changes for a user. To use this method, you must include the pageToken query parameter.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        pageToken: v.string(),
        driveId: v.optional(v.string()),
        includeCorpusRemovals: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeItemsFromAllDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeLabels: v.optional(v.string()),
        includePermissionsForView: v.optional(v.string()),
        includeRemoved: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeTeamDriveItems: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        restrictToMyDrive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        spaces: v.optional(v.string()),
        supportsAllDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        supportsTeamDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        teamDriveId: v.optional(v.string()),
        address: v.optional(
          v.pipe(
            v.string(),
            v.description('The address where notifications are delivered for this channel.'),
          ),
        ),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('A UUID or similar unique string that identifies this channel.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'api#channel'),
            v.description(
              'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(v.string(), v.description('Declares a new parameter by name.')),
            ),
            v.description('Additional parameters controlling delivery channel behavior. Optional.'),
          ),
        ),
        payload: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A Boolean value to indicate whether payload is wanted. Optional.'),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
            ),
          ),
        ),
        resourceUri: v.optional(
          v.pipe(
            v.string(),
            v.description('A version-specific identifier for the watched resource.'),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of delivery mechanism used for this channel. Valid values are "web_hook" (or "webhook"). Both values refer to a channel where Http requests are used to deliver messages.',
            ),
          ),
        ),
      }),
    )
    .output(ChannelSchema),
  postChannelsStop: oc
    .route({
      method: 'POST',
      path: '/channels/stop',
      tags: ['channels'],
      description: 'Stop watching resources through this channel',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        address: v.optional(
          v.pipe(
            v.string(),
            v.description('The address where notifications are delivered for this channel.'),
          ),
        ),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('A UUID or similar unique string that identifies this channel.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'api#channel'),
            v.description(
              'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(v.string(), v.description('Declares a new parameter by name.')),
            ),
            v.description('Additional parameters controlling delivery channel behavior. Optional.'),
          ),
        ),
        payload: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A Boolean value to indicate whether payload is wanted. Optional.'),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
            ),
          ),
        ),
        resourceUri: v.optional(
          v.pipe(
            v.string(),
            v.description('A version-specific identifier for the watched resource.'),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of delivery mechanism used for this channel. Valid values are "web_hook" (or "webhook"). Both values refer to a channel where Http requests are used to deliver messages.',
            ),
          ),
        ),
      }),
    ),
  getDrives: oc
    .route({
      method: 'GET',
      path: '/drives',
      tags: ['drives'],
      description: "Lists the user's shared drives.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        pageToken: v.optional(v.string()),
        q: v.optional(v.string()),
        useDomainAdminAccess: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(DriveListSchema),
  postDrives: oc
    .route({
      method: 'POST',
      path: '/drives',
      tags: ['drives'],
      description: 'Creates a shared drive.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        requestId: v.string(),
        backgroundImageFile: v.optional(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description(
                    'The ID of an image file in Google Drive to use for the background image.',
                  ),
                ),
                width: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'The width of the cropped image in the closed range of 0 to 1. This value represents the width of the cropped image divided by the width of the entire image. The height is computed by applying a width to height aspect ratio of 80 to 9. The resulting image must be at least 1280 pixels wide and 144 pixels high.',
                  ),
                ),
                xCoordinate: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'The X coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the horizontal distance from the left side of the entire image to the left side of the cropping area divided by the width of the entire image.',
                  ),
                ),
                yCoordinate: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'The Y coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the vertical distance from the top side of the entire image to the top side of the cropping area divided by the height of the entire image.',
                  ),
                ),
              }),
            ),
            v.description(
              "An image file and cropping parameters from which a background image for this shared drive is set. This is a write-only field; it can only be set on drive.drives.update requests that don't set themeId. When specified, all fields of the backgroundImageFile must be set.",
            ),
          ),
        ),
        backgroundImageLink: v.optional(
          v.pipe(
            v.string(),
            v.description("A short-lived link to this shared drive's background image."),
          ),
        ),
        capabilities: v.optional(
          v.pipe(
            v.partial(
              v.object({
                canAddChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can add children to folders in this shared drive.',
                  ),
                ),
                canChangeCopyRequiresWriterPermissionRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the copyRequiresWriterPermission restriction of this shared drive.',
                  ),
                ),
                canChangeDomainUsersOnlyRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the domainUsersOnly restriction of this shared drive.',
                  ),
                ),
                canChangeDriveBackground: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the background of this shared drive.',
                  ),
                ),
                canChangeDriveMembersOnlyRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the driveMembersOnly restriction of this shared drive.',
                  ),
                ),
                canChangeSharingFoldersRequiresOrganizerPermissionRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the sharingFoldersRequiresOrganizerPermission restriction of this shared drive.',
                  ),
                ),
                canComment: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can comment on files in this shared drive.',
                  ),
                ),
                canCopy: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can copy files in this shared drive.'),
                ),
                canDeleteChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can delete children from folders in this shared drive.',
                  ),
                ),
                canDeleteDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can delete this shared drive. Attempting to delete the shared drive may still fail if there are untrashed items inside the shared drive.',
                  ),
                ),
                canDownload: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can download files in this shared drive.',
                  ),
                ),
                canEdit: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can edit files in this shared drive'),
                ),
                canListChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can list the children of folders in this shared drive.',
                  ),
                ),
                canManageMembers: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can add members to this shared drive or remove them or change their role.',
                  ),
                ),
                canReadRevisions: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can read the revisions resource of files in this shared drive.',
                  ),
                ),
                canRename: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can rename files or folders in this shared drive.',
                  ),
                ),
                canRenameDrive: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can rename this shared drive.'),
                ),
                canResetDriveRestrictions: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can reset the shared drive restrictions to defaults.',
                  ),
                ),
                canShare: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can share files or folders in this shared drive.',
                  ),
                ),
                canTrashChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can trash children from folders in this shared drive.',
                  ),
                ),
              }),
            ),
            v.description('Capabilities the current user has on this shared drive.'),
          ),
        ),
        colorRgb: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The color of this shared drive as an RGB hex string. It can only be set on drive.drives.update requests that don't set themeId.",
            ),
          ),
        ),
        createdTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the shared drive was created (RFC 3339 date-time).'),
          ),
        ),
        hidden: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the shared drive is hidden from default view.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of this shared drive which is also the ID of the top level folder of this shared drive.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'drive#drive'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "drive#drive".',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of this shared drive.'))),
        orgUnitId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The organizational unit of this shared drive. This field is only populated on drives.list responses when the useDomainAdminAccess parameter is set to true.',
            ),
          ),
        ),
        restrictions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                adminManagedRestrictions: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether administrative privileges on this shared drive are required to modify restrictions.',
                  ),
                ),
                copyRequiresWriterPermission: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the options to copy, print, or download files inside this shared drive, should be disabled for readers and commenters. When this restriction is set to true, it will override the similarly named field to true for any file inside this shared drive.',
                  ),
                ),
                domainUsersOnly: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether access to this shared drive and items inside this shared drive is restricted to users of the domain to which this shared drive belongs. This restriction may be overridden by other sharing policies controlled outside of this shared drive.',
                  ),
                ),
                driveMembersOnly: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether access to items inside this shared drive is restricted to its members.',
                  ),
                ),
                sharingFoldersRequiresOrganizerPermission: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
                  ),
                ),
              }),
            ),
            v.description(
              'A set of restrictions that apply to this shared drive or items inside this shared drive.',
            ),
          ),
        ),
        themeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ID of the theme from which the background image and color are set. The set of possible driveThemes can be retrieved from a drive.about.get response. When not specified on a drive.drives.create request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set colorRgb or backgroundImageFile.",
            ),
          ),
        ),
      }),
    )
    .output(DriveSchema),
  getDrivesDriveId: oc
    .route({
      method: 'GET',
      path: '/drives/{driveId}',
      tags: ['drives'],
      description: "Gets a shared drive's metadata by ID.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        driveId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        useDomainAdminAccess: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(DriveSchema),
  deleteDrivesDriveId: oc
    .route({
      method: 'DELETE',
      path: '/drives/{driveId}',
      tags: ['drives'],
      description:
        'Permanently deletes a shared drive for which the user is an organizer. The shared drive cannot contain any untrashed items.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        driveId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        allowItemDeletion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        useDomainAdminAccess: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  patchDrivesDriveId: oc
    .route({
      method: 'PATCH',
      path: '/drives/{driveId}',
      tags: ['drives'],
      description: 'Updates the metadata for a shared drive.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        driveId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        useDomainAdminAccess: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        backgroundImageFile: v.optional(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description(
                    'The ID of an image file in Google Drive to use for the background image.',
                  ),
                ),
                width: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'The width of the cropped image in the closed range of 0 to 1. This value represents the width of the cropped image divided by the width of the entire image. The height is computed by applying a width to height aspect ratio of 80 to 9. The resulting image must be at least 1280 pixels wide and 144 pixels high.',
                  ),
                ),
                xCoordinate: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'The X coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the horizontal distance from the left side of the entire image to the left side of the cropping area divided by the width of the entire image.',
                  ),
                ),
                yCoordinate: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'The Y coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the vertical distance from the top side of the entire image to the top side of the cropping area divided by the height of the entire image.',
                  ),
                ),
              }),
            ),
            v.description(
              "An image file and cropping parameters from which a background image for this shared drive is set. This is a write-only field; it can only be set on drive.drives.update requests that don't set themeId. When specified, all fields of the backgroundImageFile must be set.",
            ),
          ),
        ),
        backgroundImageLink: v.optional(
          v.pipe(
            v.string(),
            v.description("A short-lived link to this shared drive's background image."),
          ),
        ),
        capabilities: v.optional(
          v.pipe(
            v.partial(
              v.object({
                canAddChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can add children to folders in this shared drive.',
                  ),
                ),
                canChangeCopyRequiresWriterPermissionRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the copyRequiresWriterPermission restriction of this shared drive.',
                  ),
                ),
                canChangeDomainUsersOnlyRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the domainUsersOnly restriction of this shared drive.',
                  ),
                ),
                canChangeDriveBackground: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the background of this shared drive.',
                  ),
                ),
                canChangeDriveMembersOnlyRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the driveMembersOnly restriction of this shared drive.',
                  ),
                ),
                canChangeSharingFoldersRequiresOrganizerPermissionRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the sharingFoldersRequiresOrganizerPermission restriction of this shared drive.',
                  ),
                ),
                canComment: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can comment on files in this shared drive.',
                  ),
                ),
                canCopy: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can copy files in this shared drive.'),
                ),
                canDeleteChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can delete children from folders in this shared drive.',
                  ),
                ),
                canDeleteDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can delete this shared drive. Attempting to delete the shared drive may still fail if there are untrashed items inside the shared drive.',
                  ),
                ),
                canDownload: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can download files in this shared drive.',
                  ),
                ),
                canEdit: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can edit files in this shared drive'),
                ),
                canListChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can list the children of folders in this shared drive.',
                  ),
                ),
                canManageMembers: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can add members to this shared drive or remove them or change their role.',
                  ),
                ),
                canReadRevisions: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can read the revisions resource of files in this shared drive.',
                  ),
                ),
                canRename: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can rename files or folders in this shared drive.',
                  ),
                ),
                canRenameDrive: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can rename this shared drive.'),
                ),
                canResetDriveRestrictions: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can reset the shared drive restrictions to defaults.',
                  ),
                ),
                canShare: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can share files or folders in this shared drive.',
                  ),
                ),
                canTrashChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can trash children from folders in this shared drive.',
                  ),
                ),
              }),
            ),
            v.description('Capabilities the current user has on this shared drive.'),
          ),
        ),
        colorRgb: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The color of this shared drive as an RGB hex string. It can only be set on drive.drives.update requests that don't set themeId.",
            ),
          ),
        ),
        createdTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the shared drive was created (RFC 3339 date-time).'),
          ),
        ),
        hidden: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the shared drive is hidden from default view.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of this shared drive which is also the ID of the top level folder of this shared drive.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'drive#drive'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "drive#drive".',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of this shared drive.'))),
        orgUnitId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The organizational unit of this shared drive. This field is only populated on drives.list responses when the useDomainAdminAccess parameter is set to true.',
            ),
          ),
        ),
        restrictions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                adminManagedRestrictions: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether administrative privileges on this shared drive are required to modify restrictions.',
                  ),
                ),
                copyRequiresWriterPermission: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the options to copy, print, or download files inside this shared drive, should be disabled for readers and commenters. When this restriction is set to true, it will override the similarly named field to true for any file inside this shared drive.',
                  ),
                ),
                domainUsersOnly: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether access to this shared drive and items inside this shared drive is restricted to users of the domain to which this shared drive belongs. This restriction may be overridden by other sharing policies controlled outside of this shared drive.',
                  ),
                ),
                driveMembersOnly: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether access to items inside this shared drive is restricted to its members.',
                  ),
                ),
                sharingFoldersRequiresOrganizerPermission: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
                  ),
                ),
              }),
            ),
            v.description(
              'A set of restrictions that apply to this shared drive or items inside this shared drive.',
            ),
          ),
        ),
        themeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ID of the theme from which the background image and color are set. The set of possible driveThemes can be retrieved from a drive.about.get response. When not specified on a drive.drives.create request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set colorRgb or backgroundImageFile.",
            ),
          ),
        ),
      }),
    )
    .output(DriveSchema),
  postDrivesDriveIdHide: oc
    .route({
      method: 'POST',
      path: '/drives/{driveId}/hide',
      tags: ['drives'],
      description: 'Hides a shared drive from the default view.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        driveId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    )
    .output(DriveSchema),
  postDrivesDriveIdUnhide: oc
    .route({
      method: 'POST',
      path: '/drives/{driveId}/unhide',
      tags: ['drives'],
      description: 'Restores a shared drive to the default view.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        driveId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    )
    .output(DriveSchema),
  getFiles: oc
    .route({
      method: 'GET',
      path: '/files',
      tags: ['files'],
      description: 'Lists or searches files.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        corpora: v.optional(v.string()),
        corpus: v.optional(v.picklist(['domain', 'user'])),
        driveId: v.optional(v.string()),
        includeItemsFromAllDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeLabels: v.optional(v.string()),
        includePermissionsForView: v.optional(v.string()),
        includeTeamDriveItems: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        pageToken: v.optional(v.string()),
        q: v.optional(v.string()),
        spaces: v.optional(v.string()),
        supportsAllDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        supportsTeamDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        teamDriveId: v.optional(v.string()),
      }),
    )
    .output(FileListSchema),
  postFiles: oc
    .route({
      method: 'POST',
      path: '/files',
      tags: ['files'],
      description: 'Creates a file.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        enforceSingleParent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignoreDefaultVisibility: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeLabels: v.optional(v.string()),
        includePermissionsForView: v.optional(v.string()),
        keepRevisionForever: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ocrLanguage: v.optional(v.string()),
        supportsAllDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        supportsTeamDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        useContentAsIndexableText: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(FileSchema),
  getFilesGenerateIds: oc
    .route({
      method: 'GET',
      path: '/files/generateIds',
      tags: ['files'],
      description: 'Generates a set of file IDs which can be provided in create or copy requests.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        space: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(GeneratedIdsSchema),
  deleteFilesTrash: oc
    .route({
      method: 'DELETE',
      path: '/files/trash',
      tags: ['files'],
      description: "Permanently deletes all of the user's trashed files.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        driveId: v.optional(v.string()),
        enforceSingleParent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getFilesFileId: oc
    .route({
      method: 'GET',
      path: '/files/{fileId}',
      tags: ['files'],
      description: "Gets a file's metadata or content by ID.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        acknowledgeAbuse: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeLabels: v.optional(v.string()),
        includePermissionsForView: v.optional(v.string()),
        supportsAllDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        supportsTeamDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(FileSchema),
  deleteFilesFileId: oc
    .route({
      method: 'DELETE',
      path: '/files/{fileId}',
      tags: ['files'],
      description:
        'Permanently deletes a file owned by the user without moving it to the trash. If the file belongs to a shared drive the user must be an organizer on the parent. If the target is a folder, all descendants owned by the user are also deleted.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        enforceSingleParent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        supportsAllDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        supportsTeamDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  patchFilesFileId: oc
    .route({
      method: 'PATCH',
      path: '/files/{fileId}',
      tags: ['files'],
      description:
        "Updates a file's metadata and/or content. When calling this method, only populate fields in the request that you want to modify. When updating fields, some fields might change automatically, such as modifiedDate. This method supports patch semantics.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        addParents: v.optional(v.string()),
        enforceSingleParent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeLabels: v.optional(v.string()),
        includePermissionsForView: v.optional(v.string()),
        keepRevisionForever: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ocrLanguage: v.optional(v.string()),
        removeParents: v.optional(v.string()),
        supportsAllDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        supportsTeamDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        useContentAsIndexableText: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(FileSchema),
  getFilesFileIdComments: oc
    .route({
      method: 'GET',
      path: '/files/{fileId}/comments',
      tags: ['comments'],
      description: "Lists a file's comments.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        includeDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        pageToken: v.optional(v.string()),
        startModifiedTime: v.optional(v.string()),
      }),
    )
    .output(CommentListSchema),
  postFilesFileIdComments: oc
    .route({
      method: 'POST',
      path: '/files/{fileId}/comments',
      tags: ['comments'],
      description: 'Creates a comment on a file.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        anchor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A region of the document represented as a JSON string. For details on defining anchor properties, refer to  Add comments and replies.',
            ),
          ),
        ),
        author: v.optional(UserSchema),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The plain text content of the comment. This field is used for setting the content, while htmlContent should be displayed.',
            ),
          ),
        ),
        createdTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the comment was created (RFC 3339 date-time).'),
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the comment has been deleted. A deleted comment has no content.',
            ),
          ),
        ),
        htmlContent: v.optional(
          v.pipe(v.string(), v.description('The content of the comment with HTML formatting.')),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the comment.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'drive#comment'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "drive#comment".',
            ),
          ),
        ),
        modifiedTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The last time the comment or any of its replies was modified (RFC 3339 date-time).',
            ),
          ),
        ),
        quotedFileContent: v.optional(
          v.pipe(
            v.partial(
              v.object({
                mimeType: v.pipe(v.string(), v.description('The MIME type of the quoted content.')),
                value: v.pipe(
                  v.string(),
                  v.description(
                    'The quoted content itself. This is interpreted as plain text if set through the API.',
                  ),
                ),
              }),
            ),
            v.description(
              'The file content to which the comment refers, typically within the anchor region. For a text file, for example, this would be the text at the location of the comment.',
            ),
          ),
        ),
        replies: v.optional(
          v.pipe(
            v.array(ReplySchema),
            v.description('The full list of replies to the comment in chronological order.'),
          ),
        ),
        resolved: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the comment has been resolved by one of its replies.'),
          ),
        ),
      }),
    )
    .output(CommentSchema),
  getFilesFileIdCommentsCommentId: oc
    .route({
      method: 'GET',
      path: '/files/{fileId}/comments/{commentId}',
      tags: ['comments'],
      description: 'Gets a comment by ID.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        commentId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        includeDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(CommentSchema),
  deleteFilesFileIdCommentsCommentId: oc
    .route({
      method: 'DELETE',
      path: '/files/{fileId}/comments/{commentId}',
      tags: ['comments'],
      description: 'Deletes a comment.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        commentId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    ),
  patchFilesFileIdCommentsCommentId: oc
    .route({
      method: 'PATCH',
      path: '/files/{fileId}/comments/{commentId}',
      tags: ['comments'],
      description: 'Updates a comment with patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        commentId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        anchor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A region of the document represented as a JSON string. For details on defining anchor properties, refer to  Add comments and replies.',
            ),
          ),
        ),
        author: v.optional(UserSchema),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The plain text content of the comment. This field is used for setting the content, while htmlContent should be displayed.',
            ),
          ),
        ),
        createdTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the comment was created (RFC 3339 date-time).'),
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the comment has been deleted. A deleted comment has no content.',
            ),
          ),
        ),
        htmlContent: v.optional(
          v.pipe(v.string(), v.description('The content of the comment with HTML formatting.')),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the comment.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'drive#comment'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "drive#comment".',
            ),
          ),
        ),
        modifiedTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The last time the comment or any of its replies was modified (RFC 3339 date-time).',
            ),
          ),
        ),
        quotedFileContent: v.optional(
          v.pipe(
            v.partial(
              v.object({
                mimeType: v.pipe(v.string(), v.description('The MIME type of the quoted content.')),
                value: v.pipe(
                  v.string(),
                  v.description(
                    'The quoted content itself. This is interpreted as plain text if set through the API.',
                  ),
                ),
              }),
            ),
            v.description(
              'The file content to which the comment refers, typically within the anchor region. For a text file, for example, this would be the text at the location of the comment.',
            ),
          ),
        ),
        replies: v.optional(
          v.pipe(
            v.array(ReplySchema),
            v.description('The full list of replies to the comment in chronological order.'),
          ),
        ),
        resolved: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the comment has been resolved by one of its replies.'),
          ),
        ),
      }),
    )
    .output(CommentSchema),
  getFilesFileIdCommentsCommentIdReplies: oc
    .route({
      method: 'GET',
      path: '/files/{fileId}/comments/{commentId}/replies',
      tags: ['replies'],
      description: "Lists a comment's replies.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        commentId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        includeDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ReplyListSchema),
  postFilesFileIdCommentsCommentIdReplies: oc
    .route({
      method: 'POST',
      path: '/files/{fileId}/comments/{commentId}/replies',
      tags: ['replies'],
      description: 'Creates a reply to a comment.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        commentId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The action the reply performed to the parent comment. Valid values are:  \n- resolve \n- reopen',
            ),
          ),
        ),
        author: v.optional(UserSchema),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The plain text content of the reply. This field is used for setting the content, while htmlContent should be displayed. This is required on creates if no action is specified.',
            ),
          ),
        ),
        createdTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the reply was created (RFC 3339 date-time).'),
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the reply has been deleted. A deleted reply has no content.'),
          ),
        ),
        htmlContent: v.optional(
          v.pipe(v.string(), v.description('The content of the reply with HTML formatting.')),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the reply.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'drive#reply'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "drive#reply".',
            ),
          ),
        ),
        modifiedTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The last time the reply was modified (RFC 3339 date-time).'),
          ),
        ),
      }),
    )
    .output(ReplySchema),
  getFilesFileIdCommentsCommentIdRepliesReplyId: oc
    .route({
      method: 'GET',
      path: '/files/{fileId}/comments/{commentId}/replies/{replyId}',
      tags: ['replies'],
      description: 'Gets a reply by ID.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        commentId: v.string(),
        replyId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        includeDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ReplySchema),
  deleteFilesFileIdCommentsCommentIdRepliesReplyId: oc
    .route({
      method: 'DELETE',
      path: '/files/{fileId}/comments/{commentId}/replies/{replyId}',
      tags: ['replies'],
      description: 'Deletes a reply.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        commentId: v.string(),
        replyId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    ),
  patchFilesFileIdCommentsCommentIdRepliesReplyId: oc
    .route({
      method: 'PATCH',
      path: '/files/{fileId}/comments/{commentId}/replies/{replyId}',
      tags: ['replies'],
      description: 'Updates a reply with patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        commentId: v.string(),
        replyId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The action the reply performed to the parent comment. Valid values are:  \n- resolve \n- reopen',
            ),
          ),
        ),
        author: v.optional(UserSchema),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The plain text content of the reply. This field is used for setting the content, while htmlContent should be displayed. This is required on creates if no action is specified.',
            ),
          ),
        ),
        createdTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the reply was created (RFC 3339 date-time).'),
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the reply has been deleted. A deleted reply has no content.'),
          ),
        ),
        htmlContent: v.optional(
          v.pipe(v.string(), v.description('The content of the reply with HTML formatting.')),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the reply.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'drive#reply'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "drive#reply".',
            ),
          ),
        ),
        modifiedTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The last time the reply was modified (RFC 3339 date-time).'),
          ),
        ),
      }),
    )
    .output(ReplySchema),
  postFilesFileIdCopy: oc
    .route({
      method: 'POST',
      path: '/files/{fileId}/copy',
      tags: ['files'],
      description:
        'Creates a copy of a file and applies any requested updates with patch semantics. Folders cannot be copied.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        enforceSingleParent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignoreDefaultVisibility: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeLabels: v.optional(v.string()),
        includePermissionsForView: v.optional(v.string()),
        keepRevisionForever: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ocrLanguage: v.optional(v.string()),
        supportsAllDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        supportsTeamDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        appProperties: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'A collection of arbitrary key-value pairs that are private to the requesting app.\nEntries with null values are cleared in update and copy requests. These properties can only be retrieved using an authenticated request. An authenticated request uses an access token obtained with an OAuth 2 client ID. You cannot use an API key to retrieve private properties.',
            ),
          ),
        ),
        capabilities: v.optional(
          v.pipe(
            v.partial(
              v.object({
                canAcceptOwnership: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user is the pending owner of the file. Not populated for shared drive files.',
                  ),
                ),
                canAddChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    "Whether the current user can add children to this folder. This is always false when the item isn't a folder.",
                  ),
                ),
                canAddFolderFromAnotherDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    "Whether the current user can add a folder from another drive (different shared drive or My Drive) to this folder. This is false when the item isn't a folder. Only populated for items in shared drives.",
                  ),
                ),
                canAddMyDriveParent: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can add a parent for the item without removing an existing parent in the same request. Not populated for shared drive files.',
                  ),
                ),
                canChangeCopyRequiresWriterPermission: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the copyRequiresWriterPermission restriction of this file.',
                  ),
                ),
                canChangeSecurityUpdateEnabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the securityUpdateEnabled field on link share metadata.',
                  ),
                ),
                canChangeViewersCanCopyContent: v.pipe(v.boolean(), v.description('Deprecated')),
                canComment: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can comment on this file.'),
                ),
                canCopy: v.pipe(
                  v.boolean(),
                  v.description(
                    "Whether the current user can copy this file. For an item in a shared drive, whether the current user can copy non-folder descendants of this item, or this item itself if it's not a folder.",
                  ),
                ),
                canDelete: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can delete this file.'),
                ),
                canDeleteChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    "Whether the current user can delete children of this folder. This is false when the item isn't a folder. Only populated for items in shared drives.",
                  ),
                ),
                canDownload: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can download this file.'),
                ),
                canEdit: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can edit this file. Other factors might limit the type of changes a user can make to a file. For example, see canChangeCopyRequiresWriterPermission or canModifyContent.',
                  ),
                ),
                canListChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    "Whether the current user can list the children of this folder. This is always false when the item isn't a folder.",
                  ),
                ),
                canModifyContent: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can modify the content of this file.'),
                ),
                canModifyContentRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can modify restrictions on content of this file.',
                  ),
                ),
                canModifyLabels: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can modify the labels on this file.'),
                ),
                canMoveChildrenOutOfDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    "Whether the current user can move children of this folder outside of the shared drive. This is false when the item isn't a folder. Only populated for items in shared drives.",
                  ),
                ),
                canMoveChildrenOutOfTeamDrive: v.pipe(
                  v.boolean(),
                  v.description('Deprecated - use canMoveChildrenOutOfDrive instead.'),
                ),
                canMoveChildrenWithinDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    "Whether the current user can move children of this folder within this shared drive or My Drive. This is false when the item isn't a folder. Note that a request to move the child might still fail depending on the current user's access to the child and to the destination folder.",
                  ),
                ),
                canMoveChildrenWithinTeamDrive: v.pipe(
                  v.boolean(),
                  v.description('Deprecated - use canMoveChildrenWithinDrive instead.'),
                ),
                canMoveItemIntoTeamDrive: v.pipe(
                  v.boolean(),
                  v.description('Deprecated - use canMoveItemOutOfDrive instead.'),
                ),
                canMoveItemOutOfDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    "Whether the current user can move this item outside of this shared drive or My Drive by changing its parent. Note that a request to change the parent of the item might still fail depending on the new parent that's being added.",
                  ),
                ),
                canMoveItemOutOfTeamDrive: v.pipe(
                  v.boolean(),
                  v.description('Deprecated - use canMoveItemOutOfDrive instead.'),
                ),
                canMoveItemWithinDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    "Whether the current user can move this item within this shared drive or My Drive. Note that a request to change the parent of the item might still fail depending on the new parent that's being added and the parent that's being removed.",
                  ),
                ),
                canMoveItemWithinTeamDrive: v.pipe(
                  v.boolean(),
                  v.description('Deprecated - use canMoveItemWithinDrive instead.'),
                ),
                canMoveTeamDriveItem: v.pipe(
                  v.boolean(),
                  v.description(
                    'Deprecated - use canMoveItemWithinDrive or canMoveItemOutOfDrive instead.',
                  ),
                ),
                canReadDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can read the shared drive to which this file belongs. Only populated for items in shared drives.',
                  ),
                ),
                canReadLabels: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can read the labels on this file.'),
                ),
                canReadRevisions: v.pipe(
                  v.boolean(),
                  v.description(
                    "Whether the current user can read the revisions resource of this file. For a shared drive item, whether revisions of non-folder descendants of this item, or this item itself if it's not a folder, can be read.",
                  ),
                ),
                canReadTeamDrive: v.pipe(
                  v.boolean(),
                  v.description('Deprecated - use canReadDrive instead.'),
                ),
                canRemoveChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    "Whether the current user can remove children from this folder. This is always false when the item isn't a folder. For a folder in a shared drive, use canDeleteChildren or canTrashChildren instead.",
                  ),
                ),
                canRemoveMyDriveParent: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can remove a parent from the item without adding another parent in the same request. Not populated for shared drive files.',
                  ),
                ),
                canRename: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can rename this file.'),
                ),
                canShare: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can modify the sharing settings for this file.',
                  ),
                ),
                canTrash: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can move this file to trash.'),
                ),
                canTrashChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    "Whether the current user can trash children of this folder. This is false when the item isn't a folder. Only populated for items in shared drives.",
                  ),
                ),
                canUntrash: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can restore this file from trash.'),
                ),
              }),
            ),
            v.description(
              'Capabilities the current user has on this file. Each capability corresponds to a fine-grained action that a user can take.',
            ),
          ),
        ),
        contentHints: v.optional(
          v.pipe(
            v.partial(
              v.object({
                indexableText: v.pipe(
                  v.string(),
                  v.description(
                    'Text to be indexed for the file to improve fullText queries. This is limited to 128 KB in length and might contain HTML elements. For more information, see Manage file metadata.',
                  ),
                ),
                thumbnail: v.pipe(
                  v.partial(
                    v.object({
                      image: v.pipe(
                        v.string(),
                        v.description(
                          'The thumbnail data encoded with URL-safe Base64 (RFC 4648 section 5).',
                        ),
                      ),
                      mimeType: v.pipe(
                        v.string(),
                        v.description('The MIME type of the thumbnail.'),
                      ),
                    }),
                  ),
                  v.description(
                    'A thumbnail for the file. This will only be used if Google Drive cannot generate a standard thumbnail.',
                  ),
                ),
              }),
            ),
            v.description(
              'Additional information about the content of the file. These fields are never populated in responses.',
            ),
          ),
        ),
        contentRestrictions: v.optional(
          v.pipe(
            v.array(ContentRestrictionSchema),
            v.description(
              'Restrictions for accessing the content of the file. Only populated if such a restriction exists.',
            ),
          ),
        ),
        copyRequiresWriterPermission: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the options to copy, print, or download this file, should be disabled for readers and commenters.',
            ),
          ),
        ),
        createdTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the file was created (RFC 3339 date-time).'),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A short description of the file.')),
        ),
        driveId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ID of the shared drive the file resides in. Only populated for items in shared drives.',
            ),
          ),
        ),
        explicitlyTrashed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the file has been explicitly trashed, as opposed to recursively trashed from a parent folder.',
            ),
          ),
        ),
        exportLinks: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(v.string(), v.description('A mapping from export format to URL')),
            ),
            v.description('Links for exporting Docs Editors files to specific formats.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        fileExtension: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The final component of fullFileExtension. This is only available for files with binary content in Google Drive.',
            ),
          ),
        ),
        folderColorRgb: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The color for a folder or shortcut to a folder as an RGB hex string. The supported colors are published in the folderColorPalette field of the About resource.\nIf an unsupported color is specified, the closest color in the palette will be used instead.',
            ),
          ),
        ),
        fullFileExtension: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The full file extension extracted from the name field. Can contain multiple concatenated extensions, such as "tar.gz". This is only available for files with binary content in Google Drive.\nThis is automatically updated when the name field changes, however it\'s not cleared if the new name does not contain a valid extension.',
            ),
          ),
        ),
        hasAugmentedPermissions: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether there are permissions directly on this file. This field is only populated for items in shared drives.',
            ),
          ),
        ),
        hasThumbnail: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this file has a thumbnail. This does not indicate whether the requesting app has access to the thumbnail. To check access, look for the presence of the thumbnailLink field.',
            ),
          ),
        ),
        headRevisionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ID of the file's head revision. This is only available for files with binary content in Google Drive.",
            ),
          ),
        ),
        iconLink: v.optional(
          v.pipe(v.string(), v.description("A static, unauthenticated link to the file's icon.")),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the file.'))),
        imageMediaMetadata: v.optional(
          v.pipe(
            v.partial(
              v.object({
                aperture: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The aperture used to create the photo (f-number).'),
                ),
                cameraMake: v.pipe(
                  v.string(),
                  v.description('The make of the camera used to create the photo.'),
                ),
                cameraModel: v.pipe(
                  v.string(),
                  v.description('The model of the camera used to create the photo.'),
                ),
                colorSpace: v.pipe(v.string(), v.description('The color space of the photo.')),
                exposureBias: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The exposure bias of the photo (APEX value).'),
                ),
                exposureMode: v.pipe(
                  v.string(),
                  v.description('The exposure mode used to create the photo.'),
                ),
                exposureTime: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The length of the exposure, in seconds.'),
                ),
                flashUsed: v.pipe(
                  v.boolean(),
                  v.description('Whether a flash was used to create the photo.'),
                ),
                focalLength: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The focal length used to create the photo, in millimeters.'),
                ),
                height: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('The height of the image in pixels.'),
                ),
                isoSpeed: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('The ISO speed used to create the photo.'),
                ),
                lens: v.pipe(v.string(), v.description('The lens used to create the photo.')),
                location: v.pipe(
                  v.partial(
                    v.object({
                      altitude: v.pipe(
                        v.number(),
                        v.description('The altitude stored in the image.'),
                      ),
                      latitude: v.pipe(
                        v.number(),
                        v.description('The latitude stored in the image.'),
                      ),
                      longitude: v.pipe(
                        v.number(),
                        v.description('The longitude stored in the image.'),
                      ),
                    }),
                  ),
                  v.description('Geographic location information stored in the image.'),
                ),
                maxApertureValue: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'The smallest f-number of the lens at the focal length used to create the photo (APEX value).',
                  ),
                ),
                meteringMode: v.pipe(
                  v.string(),
                  v.description('The metering mode used to create the photo.'),
                ),
                rotation: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    "The number of clockwise 90-degree rotations applied from the image's original orientation.",
                  ),
                ),
                sensor: v.pipe(
                  v.string(),
                  v.description('The type of sensor used to create the photo.'),
                ),
                subjectDistance: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('The distance to the subject of the photo, in meters.'),
                ),
                time: v.pipe(
                  v.string(),
                  v.description('The date and time the photo was taken (EXIF DateTime).'),
                ),
                whiteBalance: v.pipe(
                  v.string(),
                  v.description('The white balance mode used to create the photo.'),
                ),
                width: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('The width of the image in pixels.'),
                ),
              }),
            ),
            v.description('Additional metadata about image media, if available.'),
          ),
        ),
        isAppAuthorized: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the requesting app created or opened the file.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'drive#file'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "drive#file".',
            ),
          ),
        ),
        labelInfo: v.optional(
          v.pipe(
            v.partial(
              v.object({
                labels: v.pipe(
                  v.array(LabelSchema),
                  v.description(
                    'The set of labels on the file as requested by the label IDs in the includeLabels parameter. By default, no labels are returned.',
                  ),
                ),
              }),
            ),
            v.description('An overview of the labels on the file.'),
          ),
        ),
        lastModifyingUser: v.optional(UserSchema),
        linkShareMetadata: v.optional(
          v.pipe(
            v.partial(
              v.object({
                securityUpdateEligible: v.pipe(
                  v.boolean(),
                  v.description('Whether the file is eligible for security update.'),
                ),
                securityUpdateEnabled: v.pipe(
                  v.boolean(),
                  v.description('Whether the security update is enabled for this file.'),
                ),
              }),
            ),
            v.description(
              'Contains details about the link URLs that clients are using to refer to this item.',
            ),
          ),
        ),
        md5Checksum: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The MD5 checksum for the content of the file. This is only applicable to files with binary content in Google Drive.',
            ),
          ),
        ),
        mimeType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The MIME type of the file.\nGoogle Drive will attempt to automatically detect an appropriate value from uploaded content if no value is provided. The value cannot be changed unless a new revision is uploaded.\nIf a file is created with a Google Doc MIME type, the uploaded content will be imported if possible. The supported import formats are published in the About resource.',
            ),
          ),
        ),
        modifiedByMe: v.optional(
          v.pipe(v.boolean(), v.description('Whether this user has modified the file.')),
        ),
        modifiedByMeTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The last time the user modified the file (RFC 3339 date-time).'),
          ),
        ),
        modifiedTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The last time anyone modified the file (RFC 3339 date-time).\nNote that setting modifiedTime will also update modifiedByMeTime for the user.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the file. This isn't necessarily unique within a folder. Note that for immutable items such as the top-level folders of shared drives, My Drive root folder, and Application Data folder the name is constant.",
            ),
          ),
        ),
        originalFilename: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The original filename of the uploaded content if available, or else the original value of the name field. This is only available for files with binary content in Google Drive.',
            ),
          ),
        ),
        ownedByMe: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the user owns the file. Not populated for items in shared drives.',
            ),
          ),
        ),
        owners: v.optional(
          v.pipe(
            v.array(UserSchema),
            v.description(
              "The owner of this file. Only certain legacy files might have more than one owner. This field isn't populated for items in shared drives.",
            ),
          ),
        ),
        parents: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "The IDs of the parent folders that contain the file.\nIf not specified as part of a create request, the file will be placed directly in the user's My Drive folder. If not specified as part of a copy request, the file will inherit any discoverable parents of the source file. Update requests must use the addParents and removeParents parameters to modify the parents list.",
            ),
          ),
        ),
        permissionIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of permission IDs for users with access to this file.'),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.array(PermissionSchema),
            v.description(
              'The full list of permissions for the file. This is only available if the requesting user can share the file. Not populated for items in shared drives.',
            ),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'A collection of arbitrary key-value pairs that are visible to all apps.\nEntries with null values are cleared in update and copy requests.',
            ),
          ),
        ),
        quotaBytesUsed: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of storage quota bytes used by the file. This includes the head revision as well as previous revisions with keepForever enabled.',
            ),
          ),
        ),
        resourceKey: v.optional(
          v.pipe(v.string(), v.description('A key needed to access the item via a shared link.')),
        ),
        sha1Checksum: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The SHA1 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it's not populated for Docs Editors or shortcut files.",
            ),
          ),
        ),
        sha256Checksum: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The SHA256 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it's not populated for Docs Editors or shortcut files.",
            ),
          ),
        ),
        shared: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the file has been shared. Not populated for items in shared drives.',
            ),
          ),
        ),
        sharedWithMeTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The time at which the file was shared with the user, if applicable (RFC 3339 date-time).',
            ),
          ),
        ),
        sharingUser: v.optional(UserSchema),
        shortcutDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                targetId: v.pipe(
                  v.string(),
                  v.description('The ID of the file that this shortcut points to.'),
                ),
                targetMimeType: v.pipe(
                  v.string(),
                  v.description(
                    "The MIME type of the file that this shortcut points to. The value of this field is a snapshot of the target's MIME type, captured when the shortcut is created.",
                  ),
                ),
                targetResourceKey: v.pipe(
                  v.string(),
                  v.description('The ResourceKey for the target file.'),
                ),
              }),
            ),
            v.description(
              'Shortcut file details. Only populated for shortcut files, which have the mimeType field set to application/vnd.google-apps.shortcut.',
            ),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The size of the file's content in bytes. This field is populated for files with binary content stored in Google Drive and for Docs Editors files; it's not populated for shortcuts or folders.",
            ),
          ),
        ),
        spaces: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "The list of spaces that contain the file. The currently supported values are 'drive', 'appDataFolder' and 'photos'.",
            ),
          ),
        ),
        starred: v.optional(
          v.pipe(v.boolean(), v.description('Whether the user has starred the file.')),
        ),
        teamDriveId: v.optional(
          v.pipe(v.string(), v.description('Deprecated - use driveId instead.')),
        ),
        thumbnailLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A short-lived link to the file's thumbnail, if available. Typically lasts on the order of hours. Only populated when the requesting app can access the file's content. If the file isn't shared publicly, the URL returned in Files.thumbnailLink must be fetched using a credentialed request.",
            ),
          ),
        ),
        thumbnailVersion: v.optional(
          v.pipe(
            v.string(),
            v.description('The thumbnail version for use in thumbnail cache invalidation.'),
          ),
        ),
        trashed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the file has been trashed, either explicitly or from a trashed parent folder. Only the owner can trash a file. The trashed item is excluded from all files.list responses returned for any user who does not own the file. However, all users with access to the file can see the trashed item metadata in an API response. All users with access can copy, download, export, and share the file.',
            ),
          ),
        ),
        trashedTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The time that the item was trashed (RFC 3339 date-time). Only populated for items in shared drives.',
            ),
          ),
        ),
        trashingUser: v.optional(UserSchema),
        version: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A monotonically increasing version number for the file. This reflects every change made to the file on the server, even those not visible to the user.',
            ),
          ),
        ),
        videoMediaMetadata: v.optional(
          v.pipe(
            v.partial(
              v.object({
                durationMillis: v.pipe(
                  v.string(),
                  v.description('The duration of the video in milliseconds.'),
                ),
                height: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('The height of the video in pixels.'),
                ),
                width: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('The width of the video in pixels.'),
                ),
              }),
            ),
            v.description(
              'Additional metadata about video media. This might not be available immediately upon upload.',
            ),
          ),
        ),
        viewedByMe: v.optional(
          v.pipe(v.boolean(), v.description('Whether this user has viewed the file.')),
        ),
        viewedByMeTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The last time the user viewed the file (RFC 3339 date-time).'),
          ),
        ),
        viewersCanCopyContent: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated - use copyRequiresWriterPermission instead.'),
          ),
        ),
        webContentLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A link for downloading the content of the file in a browser. This is only available for files with binary content in Google Drive.',
            ),
          ),
        ),
        webViewLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A link for opening the file in a relevant Google editor or viewer in a browser.',
            ),
          ),
        ),
        writersCanShare: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether users with only writer permission can modify the file's permissions. Not populated for items in shared drives.",
            ),
          ),
        ),
      }),
    )
    .output(FileSchema),
  getFilesFileIdExport: oc
    .route({
      method: 'GET',
      path: '/files/{fileId}/export',
      tags: ['files'],
      description:
        'Exports a Google Workspace document to the requested MIME type and returns exported byte content. Note that the exported content is limited to 10MB.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        mimeType: v.string(),
      }),
    ),
  getFilesFileIdListLabels: oc
    .route({
      method: 'GET',
      path: '/files/{fileId}/listLabels',
      tags: ['files'],
      description: 'Lists the labels on a file.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(LabelListSchema),
  postFilesFileIdModifyLabels: oc
    .route({
      method: 'POST',
      path: '/files/{fileId}/modifyLabels',
      tags: ['files'],
      description: 'Modifies the set of labels on a file.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'drive#modifyLabelsRequest'),
            v.description('This is always drive#modifyLabelsRequest'),
          ),
        ),
        labelModifications: v.optional(
          v.pipe(
            v.array(LabelModificationSchema),
            v.description('The list of modifications to apply to the labels on the file.'),
          ),
        ),
      }),
    )
    .output(ModifyLabelsResponseSchema),
  getFilesFileIdPermissions: oc
    .route({
      method: 'GET',
      path: '/files/{fileId}/permissions',
      tags: ['permissions'],
      description: "Lists a file's or shared drive's permissions.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        includePermissionsForView: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        pageToken: v.optional(v.string()),
        supportsAllDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        supportsTeamDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        useDomainAdminAccess: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(PermissionListSchema),
  postFilesFileIdPermissions: oc
    .route({
      method: 'POST',
      path: '/files/{fileId}/permissions',
      tags: ['permissions'],
      description:
        'Creates a permission for a file or shared drive. For more information on creating permissions, see Share files, folders & drives.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        emailMessage: v.optional(v.string()),
        enforceSingleParent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        moveToNewOwnersRoot: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sendNotificationEmail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        supportsAllDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        supportsTeamDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        transferOwnership: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        useDomainAdminAccess: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        allowFileDiscovery: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the permission allows the file to be discovered through search. This is only applicable for permissions of type domain or anyone.',
            ),
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the account associated with this permission has been deleted. This field only pertains to user and group permissions.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The "pretty" name of the value of the permission. The following is a list of examples for each type of permission:  \n- user - User\'s full name, as defined for their Google Account, such as "Joe Smith." \n- group - Name of the Google Group, such as "The Company Administrators." \n- domain - String domain name, such as "your-company.com." \n- anyone - No displayName is present.',
            ),
          ),
        ),
        domain: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The domain to which this permission refers. The following options are currently allowed:  \n- The entire domain, such as "your-company.com." \n- A target audience, such as "ID.audience.googledomains.com."',
            ),
          ),
        ),
        emailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address of the user or group to which this permission refers.',
            ),
          ),
        ),
        expirationTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The time at which this permission will expire (RFC 3339 date-time). Expiration times have the following restrictions:  \n- They cannot be set on shared drive items. \n- They can only be set on user and group permissions. \n- The time must be in the future. \n- The time cannot be more than one year in the future.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of this permission. This is a unique identifier for the grantee, and is published in User resources as permissionId. IDs should be treated as opaque values.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'drive#permission'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "drive#permission".',
            ),
          ),
        ),
        pendingOwner: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the account associated with this permission is a pending owner. Only populated for user type permissions for files that aren't in a shared drive.",
            ),
          ),
        ),
        permissionDetails: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  inherited: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether this permission is inherited. This field is always populated. This is an output-only field.',
                    ),
                  ),
                  inheritedFrom: v.pipe(
                    v.string(),
                    v.description(
                      'The ID of the item from which this permission is inherited. This is an output-only field.',
                    ),
                  ),
                  permissionType: v.pipe(
                    v.string(),
                    v.description(
                      'The permission type for this user. While new values may be added in future, the following are currently allowed:  \n- file \n- member',
                    ),
                  ),
                  role: v.pipe(
                    v.string(),
                    v.description(
                      'The primary role for this user. While new values may be added in the future, the following are currently allowed:  \n- organizer \n- fileOrganizer \n- writer \n- commenter \n- reader',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              "Details of whether the permissions on this shared drive item are inherited or are directly on this item. This is an output-only field that's present only for shared drive items.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        photoLink: v.optional(
          v.pipe(v.string(), v.description("A link to the user's profile photo, if available.")),
        ),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The role granted by this permission. While new values may be supported in the future, the following are currently allowed:  \n- owner \n- organizer \n- fileOrganizer \n- writer \n- commenter \n- reader',
            ),
          ),
        ),
        teamDrivePermissionDetails: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  inherited: v.pipe(
                    v.boolean(),
                    v.description('Deprecated - use permissionDetails/inherited instead.'),
                  ),
                  inheritedFrom: v.pipe(
                    v.string(),
                    v.description('Deprecated - use permissionDetails/inheritedFrom instead.'),
                  ),
                  role: v.pipe(
                    v.string(),
                    v.description('Deprecated - use permissionDetails/role instead.'),
                  ),
                  teamDrivePermissionType: v.pipe(
                    v.string(),
                    v.description('Deprecated - use permissionDetails/permissionType instead.'),
                  ),
                }),
              ),
            ),
            v.description('Deprecated - use permissionDetails instead.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The type of the grantee. Valid values are:  \n- user \n- group \n- domain \n- anyone  When creating a permission, if type is user or group, you must provide an emailAddress for the user or group. When type is domain, you must provide a domain. There isn't extra information required for the anyone type.",
            ),
          ),
        ),
        view: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the view for this permission. Only populated for permissions that belong to a view. published is the only supported value.',
            ),
          ),
        ),
      }),
    )
    .output(PermissionSchema),
  getFilesFileIdPermissionsPermissionId: oc
    .route({
      method: 'GET',
      path: '/files/{fileId}/permissions/{permissionId}',
      tags: ['permissions'],
      description: 'Gets a permission by ID.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        permissionId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        supportsAllDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        supportsTeamDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        useDomainAdminAccess: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(PermissionSchema),
  deleteFilesFileIdPermissionsPermissionId: oc
    .route({
      method: 'DELETE',
      path: '/files/{fileId}/permissions/{permissionId}',
      tags: ['permissions'],
      description: 'Deletes a permission.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        permissionId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        supportsAllDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        supportsTeamDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        useDomainAdminAccess: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  patchFilesFileIdPermissionsPermissionId: oc
    .route({
      method: 'PATCH',
      path: '/files/{fileId}/permissions/{permissionId}',
      tags: ['permissions'],
      description: 'Updates a permission with patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        permissionId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        removeExpiration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        supportsAllDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        supportsTeamDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        transferOwnership: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        useDomainAdminAccess: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        allowFileDiscovery: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the permission allows the file to be discovered through search. This is only applicable for permissions of type domain or anyone.',
            ),
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the account associated with this permission has been deleted. This field only pertains to user and group permissions.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The "pretty" name of the value of the permission. The following is a list of examples for each type of permission:  \n- user - User\'s full name, as defined for their Google Account, such as "Joe Smith." \n- group - Name of the Google Group, such as "The Company Administrators." \n- domain - String domain name, such as "your-company.com." \n- anyone - No displayName is present.',
            ),
          ),
        ),
        domain: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The domain to which this permission refers. The following options are currently allowed:  \n- The entire domain, such as "your-company.com." \n- A target audience, such as "ID.audience.googledomains.com."',
            ),
          ),
        ),
        emailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address of the user or group to which this permission refers.',
            ),
          ),
        ),
        expirationTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The time at which this permission will expire (RFC 3339 date-time). Expiration times have the following restrictions:  \n- They cannot be set on shared drive items. \n- They can only be set on user and group permissions. \n- The time must be in the future. \n- The time cannot be more than one year in the future.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of this permission. This is a unique identifier for the grantee, and is published in User resources as permissionId. IDs should be treated as opaque values.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'drive#permission'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "drive#permission".',
            ),
          ),
        ),
        pendingOwner: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the account associated with this permission is a pending owner. Only populated for user type permissions for files that aren't in a shared drive.",
            ),
          ),
        ),
        permissionDetails: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  inherited: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether this permission is inherited. This field is always populated. This is an output-only field.',
                    ),
                  ),
                  inheritedFrom: v.pipe(
                    v.string(),
                    v.description(
                      'The ID of the item from which this permission is inherited. This is an output-only field.',
                    ),
                  ),
                  permissionType: v.pipe(
                    v.string(),
                    v.description(
                      'The permission type for this user. While new values may be added in future, the following are currently allowed:  \n- file \n- member',
                    ),
                  ),
                  role: v.pipe(
                    v.string(),
                    v.description(
                      'The primary role for this user. While new values may be added in the future, the following are currently allowed:  \n- organizer \n- fileOrganizer \n- writer \n- commenter \n- reader',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              "Details of whether the permissions on this shared drive item are inherited or are directly on this item. This is an output-only field that's present only for shared drive items.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        photoLink: v.optional(
          v.pipe(v.string(), v.description("A link to the user's profile photo, if available.")),
        ),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The role granted by this permission. While new values may be supported in the future, the following are currently allowed:  \n- owner \n- organizer \n- fileOrganizer \n- writer \n- commenter \n- reader',
            ),
          ),
        ),
        teamDrivePermissionDetails: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  inherited: v.pipe(
                    v.boolean(),
                    v.description('Deprecated - use permissionDetails/inherited instead.'),
                  ),
                  inheritedFrom: v.pipe(
                    v.string(),
                    v.description('Deprecated - use permissionDetails/inheritedFrom instead.'),
                  ),
                  role: v.pipe(
                    v.string(),
                    v.description('Deprecated - use permissionDetails/role instead.'),
                  ),
                  teamDrivePermissionType: v.pipe(
                    v.string(),
                    v.description('Deprecated - use permissionDetails/permissionType instead.'),
                  ),
                }),
              ),
            ),
            v.description('Deprecated - use permissionDetails instead.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The type of the grantee. Valid values are:  \n- user \n- group \n- domain \n- anyone  When creating a permission, if type is user or group, you must provide an emailAddress for the user or group. When type is domain, you must provide a domain. There isn't extra information required for the anyone type.",
            ),
          ),
        ),
        view: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the view for this permission. Only populated for permissions that belong to a view. published is the only supported value.',
            ),
          ),
        ),
      }),
    )
    .output(PermissionSchema),
  getFilesFileIdRevisions: oc
    .route({
      method: 'GET',
      path: '/files/{fileId}/revisions',
      tags: ['revisions'],
      description: "Lists a file's revisions.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(RevisionListSchema),
  getFilesFileIdRevisionsRevisionId: oc
    .route({
      method: 'GET',
      path: '/files/{fileId}/revisions/{revisionId}',
      tags: ['revisions'],
      description: "Gets a revision's metadata or content by ID.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        revisionId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        acknowledgeAbuse: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(RevisionSchema),
  deleteFilesFileIdRevisionsRevisionId: oc
    .route({
      method: 'DELETE',
      path: '/files/{fileId}/revisions/{revisionId}',
      tags: ['revisions'],
      description:
        "Permanently deletes a file version. You can only delete revisions for files with binary content in Google Drive, like images or videos. Revisions for other files, like Google Docs or Sheets, and the last remaining file version can't be deleted.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        revisionId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    ),
  patchFilesFileIdRevisionsRevisionId: oc
    .route({
      method: 'PATCH',
      path: '/files/{fileId}/revisions/{revisionId}',
      tags: ['revisions'],
      description: 'Updates a revision with patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        revisionId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        exportLinks: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(v.string(), v.description('A mapping from export format to URL')),
            ),
            v.description('Links for exporting Docs Editors files to specific formats.'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the revision.'))),
        keepForever: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to keep this revision forever, even if it is no longer the head revision. If not set, the revision will be automatically purged 30 days after newer content is uploaded. This can be set on a maximum of 200 revisions for a file.\nThis field is only applicable to files with binary content in Drive.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'drive#revision'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "drive#revision".',
            ),
          ),
        ),
        lastModifyingUser: v.optional(UserSchema),
        md5Checksum: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The MD5 checksum of the revision's content. This is only applicable to files with binary content in Drive.",
            ),
          ),
        ),
        mimeType: v.optional(v.pipe(v.string(), v.description('The MIME type of the revision.'))),
        modifiedTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The last time the revision was modified (RFC 3339 date-time).'),
          ),
        ),
        originalFilename: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The original filename used to create this revision. This is only applicable to files with binary content in Drive.',
            ),
          ),
        ),
        publishAuto: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether subsequent revisions will be automatically republished. This is only applicable to Docs Editors files.',
            ),
          ),
        ),
        published: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this revision is published. This is only applicable to Docs Editors files.',
            ),
          ),
        ),
        publishedLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A link to the published revision. This is only populated for Google Sites files.',
            ),
          ),
        ),
        publishedOutsideDomain: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this revision is published outside the domain. This is only applicable to Docs Editors files.',
            ),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The size of the revision's content in bytes. This is only applicable to files with binary content in Drive.",
            ),
          ),
        ),
      }),
    )
    .output(RevisionSchema),
  postFilesFileIdWatch: oc
    .route({
      method: 'POST',
      path: '/files/{fileId}/watch',
      tags: ['files'],
      description: 'Subscribes to changes to a file.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        fileId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        acknowledgeAbuse: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeLabels: v.optional(v.string()),
        includePermissionsForView: v.optional(v.string()),
        supportsAllDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        supportsTeamDrives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        address: v.optional(
          v.pipe(
            v.string(),
            v.description('The address where notifications are delivered for this channel.'),
          ),
        ),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('A UUID or similar unique string that identifies this channel.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'api#channel'),
            v.description(
              'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(v.string(), v.description('Declares a new parameter by name.')),
            ),
            v.description('Additional parameters controlling delivery channel behavior. Optional.'),
          ),
        ),
        payload: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A Boolean value to indicate whether payload is wanted. Optional.'),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
            ),
          ),
        ),
        resourceUri: v.optional(
          v.pipe(
            v.string(),
            v.description('A version-specific identifier for the watched resource.'),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of delivery mechanism used for this channel. Valid values are "web_hook" (or "webhook"). Both values refer to a channel where Http requests are used to deliver messages.',
            ),
          ),
        ),
      }),
    )
    .output(ChannelSchema),
  getTeamdrives: oc
    .route({
      method: 'GET',
      path: '/teamdrives',
      tags: ['teamdrives'],
      description: 'Deprecated use drives.list instead.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        pageToken: v.optional(v.string()),
        q: v.optional(v.string()),
        useDomainAdminAccess: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(TeamDriveListSchema),
  postTeamdrives: oc
    .route({
      method: 'POST',
      path: '/teamdrives',
      tags: ['teamdrives'],
      description: 'Deprecated use drives.create instead.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        requestId: v.string(),
        backgroundImageFile: v.optional(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description(
                    'The ID of an image file in Drive to use for the background image.',
                  ),
                ),
                width: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'The width of the cropped image in the closed range of 0 to 1. This value represents the width of the cropped image divided by the width of the entire image. The height is computed by applying a width to height aspect ratio of 80 to 9. The resulting image must be at least 1280 pixels wide and 144 pixels high.',
                  ),
                ),
                xCoordinate: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'The X coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the horizontal distance from the left side of the entire image to the left side of the cropping area divided by the width of the entire image.',
                  ),
                ),
                yCoordinate: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'The Y coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the vertical distance from the top side of the entire image to the top side of the cropping area divided by the height of the entire image.',
                  ),
                ),
              }),
            ),
            v.description(
              "An image file and cropping parameters from which a background image for this Team Drive is set. This is a write only field; it can only be set on drive.teamdrives.update requests that don't set themeId. When specified, all fields of the backgroundImageFile must be set.",
            ),
          ),
        ),
        backgroundImageLink: v.optional(
          v.pipe(
            v.string(),
            v.description("A short-lived link to this Team Drive's background image."),
          ),
        ),
        capabilities: v.optional(
          v.pipe(
            v.partial(
              v.object({
                canAddChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can add children to folders in this Team Drive.',
                  ),
                ),
                canChangeCopyRequiresWriterPermissionRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the copyRequiresWriterPermission restriction of this Team Drive.',
                  ),
                ),
                canChangeDomainUsersOnlyRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the domainUsersOnly restriction of this Team Drive.',
                  ),
                ),
                canChangeSharingFoldersRequiresOrganizerPermissionRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the sharingFoldersRequiresOrganizerPermission restriction of this Team Drive.',
                  ),
                ),
                canChangeTeamDriveBackground: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the background of this Team Drive.',
                  ),
                ),
                canChangeTeamMembersOnlyRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the teamMembersOnly restriction of this Team Drive.',
                  ),
                ),
                canComment: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can comment on files in this Team Drive.',
                  ),
                ),
                canCopy: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can copy files in this Team Drive.'),
                ),
                canDeleteChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can delete children from folders in this Team Drive.',
                  ),
                ),
                canDeleteTeamDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can delete this Team Drive. Attempting to delete the Team Drive may still fail if there are untrashed items inside the Team Drive.',
                  ),
                ),
                canDownload: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can download files in this Team Drive.'),
                ),
                canEdit: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can edit files in this Team Drive'),
                ),
                canListChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can list the children of folders in this Team Drive.',
                  ),
                ),
                canManageMembers: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can add members to this Team Drive or remove them or change their role.',
                  ),
                ),
                canReadRevisions: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can read the revisions resource of files in this Team Drive.',
                  ),
                ),
                canRemoveChildren: v.pipe(
                  v.boolean(),
                  v.description('Deprecated - use canDeleteChildren or canTrashChildren instead.'),
                ),
                canRename: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can rename files or folders in this Team Drive.',
                  ),
                ),
                canRenameTeamDrive: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can rename this Team Drive.'),
                ),
                canResetTeamDriveRestrictions: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can reset the Team Drive restrictions to defaults.',
                  ),
                ),
                canShare: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can share files or folders in this Team Drive.',
                  ),
                ),
                canTrashChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can trash children from folders in this Team Drive.',
                  ),
                ),
              }),
            ),
            v.description('Capabilities the current user has on this Team Drive.'),
          ),
        ),
        colorRgb: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The color of this Team Drive as an RGB hex string. It can only be set on a drive.teamdrives.update request that does not set themeId.',
            ),
          ),
        ),
        createdTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the Team Drive was created (RFC 3339 date-time).'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of this Team Drive which is also the ID of the top level folder of this Team Drive.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'drive#teamDrive'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "drive#teamDrive".',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of this Team Drive.'))),
        orgUnitId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The organizational unit of this shared drive. This field is only populated on drives.list responses when the useDomainAdminAccess parameter is set to true.',
            ),
          ),
        ),
        restrictions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                adminManagedRestrictions: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether administrative privileges on this Team Drive are required to modify restrictions.',
                  ),
                ),
                copyRequiresWriterPermission: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the options to copy, print, or download files inside this Team Drive, should be disabled for readers and commenters. When this restriction is set to true, it will override the similarly named field to true for any file inside this Team Drive.',
                  ),
                ),
                domainUsersOnly: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether access to this Team Drive and items inside this Team Drive is restricted to users of the domain to which this Team Drive belongs. This restriction may be overridden by other sharing policies controlled outside of this Team Drive.',
                  ),
                ),
                sharingFoldersRequiresOrganizerPermission: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
                  ),
                ),
                teamMembersOnly: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether access to items inside this Team Drive is restricted to members of this Team Drive.',
                  ),
                ),
              }),
            ),
            v.description(
              'A set of restrictions that apply to this Team Drive or items inside this Team Drive.',
            ),
          ),
        ),
        themeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ID of the theme from which the background image and color will be set. The set of possible teamDriveThemes can be retrieved from a drive.about.get response. When not specified on a drive.teamdrives.create request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set colorRgb or backgroundImageFile.",
            ),
          ),
        ),
      }),
    )
    .output(TeamDriveSchema),
  getTeamdrivesTeamDriveId: oc
    .route({
      method: 'GET',
      path: '/teamdrives/{teamDriveId}',
      tags: ['teamdrives'],
      description: 'Deprecated use drives.get instead.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        teamDriveId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        useDomainAdminAccess: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(TeamDriveSchema),
  deleteTeamdrivesTeamDriveId: oc
    .route({
      method: 'DELETE',
      path: '/teamdrives/{teamDriveId}',
      tags: ['teamdrives'],
      description: 'Deprecated use drives.delete instead.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        teamDriveId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    ),
  patchTeamdrivesTeamDriveId: oc
    .route({
      method: 'PATCH',
      path: '/teamdrives/{teamDriveId}',
      tags: ['teamdrives'],
      description: 'Deprecated use drives.update instead',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        teamDriveId: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        useDomainAdminAccess: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        backgroundImageFile: v.optional(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description(
                    'The ID of an image file in Drive to use for the background image.',
                  ),
                ),
                width: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'The width of the cropped image in the closed range of 0 to 1. This value represents the width of the cropped image divided by the width of the entire image. The height is computed by applying a width to height aspect ratio of 80 to 9. The resulting image must be at least 1280 pixels wide and 144 pixels high.',
                  ),
                ),
                xCoordinate: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'The X coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the horizontal distance from the left side of the entire image to the left side of the cropping area divided by the width of the entire image.',
                  ),
                ),
                yCoordinate: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'The Y coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the vertical distance from the top side of the entire image to the top side of the cropping area divided by the height of the entire image.',
                  ),
                ),
              }),
            ),
            v.description(
              "An image file and cropping parameters from which a background image for this Team Drive is set. This is a write only field; it can only be set on drive.teamdrives.update requests that don't set themeId. When specified, all fields of the backgroundImageFile must be set.",
            ),
          ),
        ),
        backgroundImageLink: v.optional(
          v.pipe(
            v.string(),
            v.description("A short-lived link to this Team Drive's background image."),
          ),
        ),
        capabilities: v.optional(
          v.pipe(
            v.partial(
              v.object({
                canAddChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can add children to folders in this Team Drive.',
                  ),
                ),
                canChangeCopyRequiresWriterPermissionRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the copyRequiresWriterPermission restriction of this Team Drive.',
                  ),
                ),
                canChangeDomainUsersOnlyRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the domainUsersOnly restriction of this Team Drive.',
                  ),
                ),
                canChangeSharingFoldersRequiresOrganizerPermissionRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the sharingFoldersRequiresOrganizerPermission restriction of this Team Drive.',
                  ),
                ),
                canChangeTeamDriveBackground: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the background of this Team Drive.',
                  ),
                ),
                canChangeTeamMembersOnlyRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can change the teamMembersOnly restriction of this Team Drive.',
                  ),
                ),
                canComment: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can comment on files in this Team Drive.',
                  ),
                ),
                canCopy: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can copy files in this Team Drive.'),
                ),
                canDeleteChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can delete children from folders in this Team Drive.',
                  ),
                ),
                canDeleteTeamDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can delete this Team Drive. Attempting to delete the Team Drive may still fail if there are untrashed items inside the Team Drive.',
                  ),
                ),
                canDownload: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can download files in this Team Drive.'),
                ),
                canEdit: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can edit files in this Team Drive'),
                ),
                canListChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can list the children of folders in this Team Drive.',
                  ),
                ),
                canManageMembers: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can add members to this Team Drive or remove them or change their role.',
                  ),
                ),
                canReadRevisions: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can read the revisions resource of files in this Team Drive.',
                  ),
                ),
                canRemoveChildren: v.pipe(
                  v.boolean(),
                  v.description('Deprecated - use canDeleteChildren or canTrashChildren instead.'),
                ),
                canRename: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can rename files or folders in this Team Drive.',
                  ),
                ),
                canRenameTeamDrive: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can rename this Team Drive.'),
                ),
                canResetTeamDriveRestrictions: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can reset the Team Drive restrictions to defaults.',
                  ),
                ),
                canShare: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can share files or folders in this Team Drive.',
                  ),
                ),
                canTrashChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the current user can trash children from folders in this Team Drive.',
                  ),
                ),
              }),
            ),
            v.description('Capabilities the current user has on this Team Drive.'),
          ),
        ),
        colorRgb: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The color of this Team Drive as an RGB hex string. It can only be set on a drive.teamdrives.update request that does not set themeId.',
            ),
          ),
        ),
        createdTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the Team Drive was created (RFC 3339 date-time).'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of this Team Drive which is also the ID of the top level folder of this Team Drive.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'drive#teamDrive'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "drive#teamDrive".',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of this Team Drive.'))),
        orgUnitId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The organizational unit of this shared drive. This field is only populated on drives.list responses when the useDomainAdminAccess parameter is set to true.',
            ),
          ),
        ),
        restrictions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                adminManagedRestrictions: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether administrative privileges on this Team Drive are required to modify restrictions.',
                  ),
                ),
                copyRequiresWriterPermission: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the options to copy, print, or download files inside this Team Drive, should be disabled for readers and commenters. When this restriction is set to true, it will override the similarly named field to true for any file inside this Team Drive.',
                  ),
                ),
                domainUsersOnly: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether access to this Team Drive and items inside this Team Drive is restricted to users of the domain to which this Team Drive belongs. This restriction may be overridden by other sharing policies controlled outside of this Team Drive.',
                  ),
                ),
                sharingFoldersRequiresOrganizerPermission: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
                  ),
                ),
                teamMembersOnly: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether access to items inside this Team Drive is restricted to members of this Team Drive.',
                  ),
                ),
              }),
            ),
            v.description(
              'A set of restrictions that apply to this Team Drive or items inside this Team Drive.',
            ),
          ),
        ),
        themeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ID of the theme from which the background image and color will be set. The set of possible teamDriveThemes can be retrieved from a drive.about.get response. When not specified on a drive.teamdrives.create request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set colorRgb or backgroundImageFile.",
            ),
          ),
        ),
      }),
    )
    .output(TeamDriveSchema),
}
