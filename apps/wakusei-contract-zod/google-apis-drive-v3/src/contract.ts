import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AboutSchema,
  AppListSchema,
  AppSchema,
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(AboutSchema),
  getApps: oc
    .route({
      method: 'GET',
      path: '/apps',
      tags: ['apps'],
      description: "Lists a user's installed apps.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appFilterExtensions: z.string().exactOptional(),
        appFilterMimeTypes: z.string().exactOptional(),
        languageCode: z.string().exactOptional(),
      }),
    )
    .output(AppListSchema),
  getAppsAppId: oc
    .route({
      method: 'GET',
      path: '/apps/{appId}',
      tags: ['apps'],
      description: 'Gets a specific app.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        appId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(AppSchema),
  getChanges: oc
    .route({
      method: 'GET',
      path: '/changes',
      tags: ['changes'],
      description: 'Lists the changes for a user or shared drive.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageToken: z.string(),
        driveId: z.string().exactOptional(),
        includeCorpusRemovals: z.stringbool().exactOptional(),
        includeItemsFromAllDrives: z.stringbool().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        includeRemoved: z.stringbool().exactOptional(),
        includeTeamDriveItems: z.stringbool().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        restrictToMyDrive: z.stringbool().exactOptional(),
        spaces: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        teamDriveId: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        driveId: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        teamDriveId: z.string().exactOptional(),
      }),
    )
    .output(StartPageTokenSchema),
  postChangesWatch: oc
    .route({
      method: 'POST',
      path: '/changes/watch',
      tags: ['changes'],
      description: 'Subscribes to changes for a user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageToken: z.string(),
        driveId: z.string().exactOptional(),
        includeCorpusRemovals: z.stringbool().exactOptional(),
        includeItemsFromAllDrives: z.stringbool().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        includeRemoved: z.stringbool().exactOptional(),
        includeTeamDriveItems: z.stringbool().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        restrictToMyDrive: z.stringbool().exactOptional(),
        spaces: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        teamDriveId: z.string().exactOptional(),
        address: z
          .string()
          .meta({ description: 'The address where notifications are delivered for this channel.' })
          .exactOptional(),
        expiration: z
          .string()
          .meta({
            description:
              'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'A UUID or similar unique string that identifies this channel.' })
          .exactOptional(),
        kind: z
          .string()
          .default('api#channel')
          .meta({
            description:
              'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
          })
          .exactOptional(),
        params: z
          .record(z.string(), z.string())
          .meta({
            description: 'Additional parameters controlling delivery channel behavior. Optional.',
          })
          .exactOptional(),
        payload: z
          .boolean()
          .meta({ description: 'A Boolean value to indicate whether payload is wanted. Optional.' })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
          })
          .exactOptional(),
        resourceUri: z
          .string()
          .meta({ description: 'A version-specific identifier for the watched resource.' })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The type of delivery mechanism used for this channel. Valid values are "web_hook" or "webhook".',
          })
          .exactOptional(),
      }),
    )
    .output(ChannelSchema),
  postChannelsStop: oc
    .route({
      method: 'POST',
      path: '/channels/stop',
      tags: ['channels'],
      description: 'Stops watching resources through this channel.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        address: z
          .string()
          .meta({ description: 'The address where notifications are delivered for this channel.' })
          .exactOptional(),
        expiration: z
          .string()
          .meta({
            description:
              'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'A UUID or similar unique string that identifies this channel.' })
          .exactOptional(),
        kind: z
          .string()
          .default('api#channel')
          .meta({
            description:
              'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
          })
          .exactOptional(),
        params: z
          .record(z.string(), z.string())
          .meta({
            description: 'Additional parameters controlling delivery channel behavior. Optional.',
          })
          .exactOptional(),
        payload: z
          .boolean()
          .meta({ description: 'A Boolean value to indicate whether payload is wanted. Optional.' })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
          })
          .exactOptional(),
        resourceUri: z
          .string()
          .meta({ description: 'A version-specific identifier for the watched resource.' })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The type of delivery mechanism used for this channel. Valid values are "web_hook" or "webhook".',
          })
          .exactOptional(),
      }),
    ),
  getDrives: oc
    .route({
      method: 'GET',
      path: '/drives',
      tags: ['drives'],
      description:
        " Lists the user's shared drives. This method accepts the `q` parameter, which is a search query combining one or more search terms. For more information, see the [Search for shared drives](/drive/api/guides/search-shareddrives) guide.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        q: z.string().exactOptional(),
        useDomainAdminAccess: z.stringbool().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        requestId: z.string(),
        backgroundImageFile: z
          .object({
            id: z
              .string()
              .meta({
                description:
                  'The ID of an image file in Google Drive to use for the background image.',
              })
              .exactOptional(),
            width: z
              .float32()
              .meta({
                description:
                  'The width of the cropped image in the closed range of 0 to 1. This value represents the width of the cropped image divided by the width of the entire image. The height is computed by applying a width to height aspect ratio of 80 to 9. The resulting image must be at least 1280 pixels wide and 144 pixels high.',
              })
              .exactOptional(),
            xCoordinate: z
              .float32()
              .meta({
                description:
                  'The X coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the horizontal distance from the left side of the entire image to the left side of the cropping area divided by the width of the entire image.',
              })
              .exactOptional(),
            yCoordinate: z
              .float32()
              .meta({
                description:
                  'The Y coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the vertical distance from the top side of the entire image to the top side of the cropping area divided by the height of the entire image.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "An image file and cropping parameters from which a background image for this shared drive is set. This is a write only field; it can only be set on `drive.drives.update` requests that don't set `themeId`. When specified, all fields of the `backgroundImageFile` must be set.",
          })
          .exactOptional(),
        backgroundImageLink: z
          .string()
          .meta({
            description: "Output only. A short-lived link to this shared drive's background image.",
          })
          .exactOptional(),
        capabilities: z
          .object({
            canAddChildren: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can add children to folders in this shared drive.',
              })
              .exactOptional(),
            canChangeCopyRequiresWriterPermissionRestriction: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can change the `copyRequiresWriterPermission` restriction of this shared drive.',
              })
              .exactOptional(),
            canChangeDomainUsersOnlyRestriction: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can change the `domainUsersOnly` restriction of this shared drive.',
              })
              .exactOptional(),
            canChangeDriveBackground: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can change the background of this shared drive.',
              })
              .exactOptional(),
            canChangeDriveMembersOnlyRestriction: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can change the `driveMembersOnly` restriction of this shared drive.',
              })
              .exactOptional(),
            canChangeSharingFoldersRequiresOrganizerPermissionRestriction: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can change the `sharingFoldersRequiresOrganizerPermission` restriction of this shared drive.',
              })
              .exactOptional(),
            canComment: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can comment on files in this shared drive.',
              })
              .exactOptional(),
            canCopy: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can copy files in this shared drive.',
              })
              .exactOptional(),
            canDeleteChildren: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can delete children from folders in this shared drive.',
              })
              .exactOptional(),
            canDeleteDrive: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can delete this shared drive. Attempting to delete the shared drive may still fail if there are untrashed items inside the shared drive.',
              })
              .exactOptional(),
            canDownload: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can download files in this shared drive.',
              })
              .exactOptional(),
            canEdit: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can edit files in this shared drive',
              })
              .exactOptional(),
            canListChildren: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can list the children of folders in this shared drive.',
              })
              .exactOptional(),
            canManageMembers: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can add members to this shared drive or remove them or change their role.',
              })
              .exactOptional(),
            canReadRevisions: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can read the revisions resource of files in this shared drive.',
              })
              .exactOptional(),
            canRename: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can rename files or folders in this shared drive.',
              })
              .exactOptional(),
            canRenameDrive: z
              .boolean()
              .meta({
                description: 'Output only. Whether the current user can rename this shared drive.',
              })
              .exactOptional(),
            canResetDriveRestrictions: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can reset the shared drive restrictions to defaults.',
              })
              .exactOptional(),
            canShare: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can share files or folders in this shared drive.',
              })
              .exactOptional(),
            canTrashChildren: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can trash children from folders in this shared drive.',
              })
              .exactOptional(),
          })
          .meta({
            description: 'Output only. Capabilities the current user has on this shared drive.',
          })
          .exactOptional(),
        colorRgb: z
          .string()
          .meta({
            description:
              'The color of this shared drive as an RGB hex string. It can only be set on a `drive.drives.update` request that does not set `themeId`.',
          })
          .exactOptional(),
        createdTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The time at which the shared drive was created (RFC 3339 date-time).',
          })
          .exactOptional(),
        hidden: z
          .boolean()
          .meta({ description: 'Whether the shared drive is hidden from default view.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Output only. The ID of this shared drive which is also the ID of the top level folder of this shared drive.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('drive#drive')
          .meta({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#drive"`.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of this shared drive.' }).exactOptional(),
        orgUnitId: z
          .string()
          .meta({
            description:
              'Output only. The organizational unit of this shared drive. This field is only populated on `drives.list` responses when the `useDomainAdminAccess` parameter is set to `true`.',
          })
          .exactOptional(),
        restrictions: z
          .object({
            adminManagedRestrictions: z
              .boolean()
              .meta({
                description:
                  'Whether administrative privileges on this shared drive are required to modify restrictions.',
              })
              .exactOptional(),
            copyRequiresWriterPermission: z
              .boolean()
              .meta({
                description:
                  'Whether the options to copy, print, or download files inside this shared drive, should be disabled for readers and commenters. When this restriction is set to `true`, it will override the similarly named field to `true` for any file inside this shared drive.',
              })
              .exactOptional(),
            domainUsersOnly: z
              .boolean()
              .meta({
                description:
                  'Whether access to this shared drive and items inside this shared drive is restricted to users of the domain to which this shared drive belongs. This restriction may be overridden by other sharing policies controlled outside of this shared drive.',
              })
              .exactOptional(),
            driveMembersOnly: z
              .boolean()
              .meta({
                description:
                  'Whether access to items inside this shared drive is restricted to its members.',
              })
              .exactOptional(),
            sharingFoldersRequiresOrganizerPermission: z
              .boolean()
              .meta({
                description:
                  'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "A set of restrictions that apply to this shared drive or items inside this shared drive. Note that restrictions can't be set when creating a shared drive. To add a restriction, first create a shared drive and then use `drives.update` to add restrictions.",
          })
          .exactOptional(),
        themeId: z
          .string()
          .meta({
            description:
              "The ID of the theme from which the background image and color will be set. The set of possible `driveThemes` can be retrieved from a `drive.about.get` response. When not specified on a `drive.drives.create` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set `colorRgb` or `backgroundImageFile`.",
          })
          .exactOptional(),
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
      z.object({
        driveId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        useDomainAdminAccess: z.stringbool().exactOptional(),
      }),
    )
    .output(DriveSchema),
  deleteDrivesDriveId: oc
    .route({
      method: 'DELETE',
      path: '/drives/{driveId}',
      tags: ['drives'],
      description:
        'Permanently deletes a shared drive for which the user is an `organizer`. The shared drive cannot contain any untrashed items.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        driveId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowItemDeletion: z.stringbool().exactOptional(),
        useDomainAdminAccess: z.stringbool().exactOptional(),
      }),
    ),
  patchDrivesDriveId: oc
    .route({
      method: 'PATCH',
      path: '/drives/{driveId}',
      tags: ['drives'],
      description: 'Updates the metadate for a shared drive.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        driveId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        useDomainAdminAccess: z.stringbool().exactOptional(),
        backgroundImageFile: z
          .object({
            id: z
              .string()
              .meta({
                description:
                  'The ID of an image file in Google Drive to use for the background image.',
              })
              .exactOptional(),
            width: z
              .float32()
              .meta({
                description:
                  'The width of the cropped image in the closed range of 0 to 1. This value represents the width of the cropped image divided by the width of the entire image. The height is computed by applying a width to height aspect ratio of 80 to 9. The resulting image must be at least 1280 pixels wide and 144 pixels high.',
              })
              .exactOptional(),
            xCoordinate: z
              .float32()
              .meta({
                description:
                  'The X coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the horizontal distance from the left side of the entire image to the left side of the cropping area divided by the width of the entire image.',
              })
              .exactOptional(),
            yCoordinate: z
              .float32()
              .meta({
                description:
                  'The Y coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the vertical distance from the top side of the entire image to the top side of the cropping area divided by the height of the entire image.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "An image file and cropping parameters from which a background image for this shared drive is set. This is a write only field; it can only be set on `drive.drives.update` requests that don't set `themeId`. When specified, all fields of the `backgroundImageFile` must be set.",
          })
          .exactOptional(),
        backgroundImageLink: z
          .string()
          .meta({
            description: "Output only. A short-lived link to this shared drive's background image.",
          })
          .exactOptional(),
        capabilities: z
          .object({
            canAddChildren: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can add children to folders in this shared drive.',
              })
              .exactOptional(),
            canChangeCopyRequiresWriterPermissionRestriction: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can change the `copyRequiresWriterPermission` restriction of this shared drive.',
              })
              .exactOptional(),
            canChangeDomainUsersOnlyRestriction: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can change the `domainUsersOnly` restriction of this shared drive.',
              })
              .exactOptional(),
            canChangeDriveBackground: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can change the background of this shared drive.',
              })
              .exactOptional(),
            canChangeDriveMembersOnlyRestriction: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can change the `driveMembersOnly` restriction of this shared drive.',
              })
              .exactOptional(),
            canChangeSharingFoldersRequiresOrganizerPermissionRestriction: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can change the `sharingFoldersRequiresOrganizerPermission` restriction of this shared drive.',
              })
              .exactOptional(),
            canComment: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can comment on files in this shared drive.',
              })
              .exactOptional(),
            canCopy: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can copy files in this shared drive.',
              })
              .exactOptional(),
            canDeleteChildren: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can delete children from folders in this shared drive.',
              })
              .exactOptional(),
            canDeleteDrive: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can delete this shared drive. Attempting to delete the shared drive may still fail if there are untrashed items inside the shared drive.',
              })
              .exactOptional(),
            canDownload: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can download files in this shared drive.',
              })
              .exactOptional(),
            canEdit: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can edit files in this shared drive',
              })
              .exactOptional(),
            canListChildren: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can list the children of folders in this shared drive.',
              })
              .exactOptional(),
            canManageMembers: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can add members to this shared drive or remove them or change their role.',
              })
              .exactOptional(),
            canReadRevisions: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can read the revisions resource of files in this shared drive.',
              })
              .exactOptional(),
            canRename: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can rename files or folders in this shared drive.',
              })
              .exactOptional(),
            canRenameDrive: z
              .boolean()
              .meta({
                description: 'Output only. Whether the current user can rename this shared drive.',
              })
              .exactOptional(),
            canResetDriveRestrictions: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can reset the shared drive restrictions to defaults.',
              })
              .exactOptional(),
            canShare: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can share files or folders in this shared drive.',
              })
              .exactOptional(),
            canTrashChildren: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can trash children from folders in this shared drive.',
              })
              .exactOptional(),
          })
          .meta({
            description: 'Output only. Capabilities the current user has on this shared drive.',
          })
          .exactOptional(),
        colorRgb: z
          .string()
          .meta({
            description:
              'The color of this shared drive as an RGB hex string. It can only be set on a `drive.drives.update` request that does not set `themeId`.',
          })
          .exactOptional(),
        createdTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The time at which the shared drive was created (RFC 3339 date-time).',
          })
          .exactOptional(),
        hidden: z
          .boolean()
          .meta({ description: 'Whether the shared drive is hidden from default view.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Output only. The ID of this shared drive which is also the ID of the top level folder of this shared drive.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('drive#drive')
          .meta({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#drive"`.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of this shared drive.' }).exactOptional(),
        orgUnitId: z
          .string()
          .meta({
            description:
              'Output only. The organizational unit of this shared drive. This field is only populated on `drives.list` responses when the `useDomainAdminAccess` parameter is set to `true`.',
          })
          .exactOptional(),
        restrictions: z
          .object({
            adminManagedRestrictions: z
              .boolean()
              .meta({
                description:
                  'Whether administrative privileges on this shared drive are required to modify restrictions.',
              })
              .exactOptional(),
            copyRequiresWriterPermission: z
              .boolean()
              .meta({
                description:
                  'Whether the options to copy, print, or download files inside this shared drive, should be disabled for readers and commenters. When this restriction is set to `true`, it will override the similarly named field to `true` for any file inside this shared drive.',
              })
              .exactOptional(),
            domainUsersOnly: z
              .boolean()
              .meta({
                description:
                  'Whether access to this shared drive and items inside this shared drive is restricted to users of the domain to which this shared drive belongs. This restriction may be overridden by other sharing policies controlled outside of this shared drive.',
              })
              .exactOptional(),
            driveMembersOnly: z
              .boolean()
              .meta({
                description:
                  'Whether access to items inside this shared drive is restricted to its members.',
              })
              .exactOptional(),
            sharingFoldersRequiresOrganizerPermission: z
              .boolean()
              .meta({
                description:
                  'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "A set of restrictions that apply to this shared drive or items inside this shared drive. Note that restrictions can't be set when creating a shared drive. To add a restriction, first create a shared drive and then use `drives.update` to add restrictions.",
          })
          .exactOptional(),
        themeId: z
          .string()
          .meta({
            description:
              "The ID of the theme from which the background image and color will be set. The set of possible `driveThemes` can be retrieved from a `drive.about.get` response. When not specified on a `drive.drives.create` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set `colorRgb` or `backgroundImageFile`.",
          })
          .exactOptional(),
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
      z.object({
        driveId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        driveId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(DriveSchema),
  getFiles: oc
    .route({
      method: 'GET',
      path: '/files',
      tags: ['files'],
      description:
        " Lists the user's files. This method accepts the `q` parameter, which is a search query combining one or more search terms. For more information, see the [Search for files & folders](/drive/api/guides/search-files) guide. *Note:* This method returns *all* files by default, including trashed files. If you don't want trashed files to appear in the list, use the `trashed=false` query parameter to remove trashed files from the results.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        corpora: z.string().exactOptional(),
        corpus: z.enum(['domain', 'user']).exactOptional(),
        driveId: z.string().exactOptional(),
        includeItemsFromAllDrives: z.stringbool().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        includeTeamDriveItems: z.stringbool().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        q: z.string().exactOptional(),
        spaces: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        teamDriveId: z.string().exactOptional(),
      }),
    )
    .output(FileListSchema),
  postFiles: oc
    .route({
      method: 'POST',
      path: '/files',
      tags: ['files'],
      description:
        ' Creates a new file. This method supports an */upload* URI and accepts uploaded media with the following characteristics: - *Maximum file size:* 5,120 GB - *Accepted Media MIME types:*`*/*` Note: Specify a valid MIME type, rather than the literal `*/*` value. The literal `*/*` is only used to indicate that any valid MIME type can be uploaded. For more information on uploading files, see [Upload file data](/drive/api/guides/manage-uploads). Apps creating shortcuts with `files.create` must specify the MIME type `application/vnd.google-apps.shortcut`. Apps should specify a file extension in the `name` property when inserting files with the API. For example, an operation to insert a JPEG file should specify something like `"name": "cat.jpg"` in the metadata. Subsequent `GET` requests include the read-only `fileExtension` property populated with the extension originally specified in the `title` property. When a Google Drive user requests to download a file, or when the file is downloaded through the sync client, Drive builds a full filename (with extension) based on the title. In cases where the extension is missing, Drive attempts to determine the extension based on the file\'s MIME type.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        enforceSingleParent: z.stringbool().exactOptional(),
        ignoreDefaultVisibility: z.stringbool().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        keepRevisionForever: z.stringbool().exactOptional(),
        ocrLanguage: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        useContentAsIndexableText: z.stringbool().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        space: z.string().exactOptional(),
        type: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        driveId: z.string().exactOptional(),
        enforceSingleParent: z.stringbool().exactOptional(),
      }),
    ),
  getFilesFileId: oc
    .route({
      method: 'GET',
      path: '/files/{fileId}',
      tags: ['files'],
      description:
        " Gets a file's metadata or content by ID. If you provide the URL parameter `alt=media`, then the response includes the file contents in the response body. Downloading content with `alt=media` only works if the file is stored in Drive. To download Google Docs, Sheets, and Slides use [`files.export`](/drive/api/reference/rest/v3/files/export) instead. For more information, see [Download & export files](/drive/api/guides/manage-downloads).",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        fileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        acknowledgeAbuse: z.stringbool().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
      }),
    )
    .output(FileSchema),
  deleteFilesFileId: oc
    .route({
      method: 'DELETE',
      path: '/files/{fileId}',
      tags: ['files'],
      description:
        'Permanently deletes a file owned by the user without moving it to the trash. If the file belongs to a shared drive, the user must be an `organizer` on the parent folder. If the target is a folder, all descendants owned by the user are also deleted.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        fileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        enforceSingleParent: z.stringbool().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
      }),
    ),
  patchFilesFileId: oc
    .route({
      method: 'PATCH',
      path: '/files/{fileId}',
      tags: ['files'],
      description:
        " Updates a file's metadata and/or content. When calling this method, only populate fields in the request that you want to modify. When updating fields, some fields might be changed automatically, such as `modifiedDate`. This method supports patch semantics. This method supports an */upload* URI and accepts uploaded media with the following characteristics: - *Maximum file size:* 5,120 GB - *Accepted Media MIME types:*`*/*` Note: Specify a valid MIME type, rather than the literal `*/*` value. The literal `*/*` is only used to indicate that any valid MIME type can be uploaded. For more information on uploading files, see [Upload file data](/drive/api/guides/manage-uploads).",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        fileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        addParents: z.string().exactOptional(),
        enforceSingleParent: z.stringbool().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        keepRevisionForever: z.stringbool().exactOptional(),
        ocrLanguage: z.string().exactOptional(),
        removeParents: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        useContentAsIndexableText: z.stringbool().exactOptional(),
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
      z.object({
        fileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        includeDeleted: z.stringbool().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        startModifiedTime: z.string().exactOptional(),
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
      z.object({
        fileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        anchor: z
          .string()
          .meta({
            description:
              'A region of the document represented as a JSON string. For details on defining anchor properties, refer to [Manage comments and replies](https://developers.google.com/drive/api/v3/manage-comments).',
          })
          .exactOptional(),
        author: UserSchema.exactOptional(),
        content: z
          .string()
          .meta({
            description:
              'The plain text content of the comment. This field is used for setting the content, while `htmlContent` should be displayed.',
          })
          .exactOptional(),
        createdTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The time at which the comment was created (RFC 3339 date-time).' })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the comment has been deleted. A deleted comment has no content.',
          })
          .exactOptional(),
        htmlContent: z
          .string()
          .meta({ description: 'Output only. The content of the comment with HTML formatting.' })
          .exactOptional(),
        id: z.string().meta({ description: 'Output only. The ID of the comment.' }).exactOptional(),
        kind: z
          .string()
          .default('drive#comment')
          .meta({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#comment"`.',
          })
          .exactOptional(),
        modifiedTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The last time the comment or any of its replies was modified (RFC 3339 date-time).',
          })
          .exactOptional(),
        quotedFileContent: z
          .object({
            mimeType: z
              .string()
              .meta({ description: 'The MIME type of the quoted content.' })
              .exactOptional(),
            value: z
              .string()
              .meta({
                description:
                  'The quoted content itself. This is interpreted as plain text if set through the API.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The file content to which the comment refers, typically within the anchor region. For a text file, for example, this would be the text at the location of the comment.',
          })
          .exactOptional(),
        replies: z
          .array(ReplySchema)
          .meta({
            description:
              'Output only. The full list of replies to the comment in chronological order.',
          })
          .exactOptional(),
        resolved: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the comment has been resolved by one of its replies.',
          })
          .exactOptional(),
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
      z.object({
        fileId: z.string(),
        commentId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        includeDeleted: z.stringbool().exactOptional(),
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
      z.object({
        fileId: z.string(),
        commentId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        fileId: z.string(),
        commentId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        anchor: z
          .string()
          .meta({
            description:
              'A region of the document represented as a JSON string. For details on defining anchor properties, refer to [Manage comments and replies](https://developers.google.com/drive/api/v3/manage-comments).',
          })
          .exactOptional(),
        author: UserSchema.exactOptional(),
        content: z
          .string()
          .meta({
            description:
              'The plain text content of the comment. This field is used for setting the content, while `htmlContent` should be displayed.',
          })
          .exactOptional(),
        createdTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The time at which the comment was created (RFC 3339 date-time).' })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the comment has been deleted. A deleted comment has no content.',
          })
          .exactOptional(),
        htmlContent: z
          .string()
          .meta({ description: 'Output only. The content of the comment with HTML formatting.' })
          .exactOptional(),
        id: z.string().meta({ description: 'Output only. The ID of the comment.' }).exactOptional(),
        kind: z
          .string()
          .default('drive#comment')
          .meta({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#comment"`.',
          })
          .exactOptional(),
        modifiedTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The last time the comment or any of its replies was modified (RFC 3339 date-time).',
          })
          .exactOptional(),
        quotedFileContent: z
          .object({
            mimeType: z
              .string()
              .meta({ description: 'The MIME type of the quoted content.' })
              .exactOptional(),
            value: z
              .string()
              .meta({
                description:
                  'The quoted content itself. This is interpreted as plain text if set through the API.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The file content to which the comment refers, typically within the anchor region. For a text file, for example, this would be the text at the location of the comment.',
          })
          .exactOptional(),
        replies: z
          .array(ReplySchema)
          .meta({
            description:
              'Output only. The full list of replies to the comment in chronological order.',
          })
          .exactOptional(),
        resolved: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the comment has been resolved by one of its replies.',
          })
          .exactOptional(),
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
      z.object({
        fileId: z.string(),
        commentId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        includeDeleted: z.stringbool().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        fileId: z.string(),
        commentId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        action: z
          .string()
          .meta({
            description:
              'The action the reply performed to the parent comment. Valid values are: * `resolve` * `reopen`',
          })
          .exactOptional(),
        author: UserSchema.exactOptional(),
        content: z
          .string()
          .meta({
            description:
              'The plain text content of the reply. This field is used for setting the content, while `htmlContent` should be displayed. This is required on creates if no `action` is specified.',
          })
          .exactOptional(),
        createdTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The time at which the reply was created (RFC 3339 date-time).' })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the reply has been deleted. A deleted reply has no content.',
          })
          .exactOptional(),
        htmlContent: z
          .string()
          .meta({ description: 'Output only. The content of the reply with HTML formatting.' })
          .exactOptional(),
        id: z.string().meta({ description: 'Output only. The ID of the reply.' }).exactOptional(),
        kind: z
          .string()
          .default('drive#reply')
          .meta({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#reply"`.',
          })
          .exactOptional(),
        modifiedTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The last time the reply was modified (RFC 3339 date-time).' })
          .exactOptional(),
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
      z.object({
        fileId: z.string(),
        commentId: z.string(),
        replyId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        includeDeleted: z.stringbool().exactOptional(),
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
      z.object({
        fileId: z.string(),
        commentId: z.string(),
        replyId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        fileId: z.string(),
        commentId: z.string(),
        replyId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        action: z
          .string()
          .meta({
            description:
              'The action the reply performed to the parent comment. Valid values are: * `resolve` * `reopen`',
          })
          .exactOptional(),
        author: UserSchema.exactOptional(),
        content: z
          .string()
          .meta({
            description:
              'The plain text content of the reply. This field is used for setting the content, while `htmlContent` should be displayed. This is required on creates if no `action` is specified.',
          })
          .exactOptional(),
        createdTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The time at which the reply was created (RFC 3339 date-time).' })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the reply has been deleted. A deleted reply has no content.',
          })
          .exactOptional(),
        htmlContent: z
          .string()
          .meta({ description: 'Output only. The content of the reply with HTML formatting.' })
          .exactOptional(),
        id: z.string().meta({ description: 'Output only. The ID of the reply.' }).exactOptional(),
        kind: z
          .string()
          .default('drive#reply')
          .meta({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#reply"`.',
          })
          .exactOptional(),
        modifiedTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The last time the reply was modified (RFC 3339 date-time).' })
          .exactOptional(),
      }),
    )
    .output(ReplySchema),
  postFilesFileIdCopy: oc
    .route({
      method: 'POST',
      path: '/files/{fileId}/copy',
      tags: ['files'],
      description:
        'Creates a copy of a file and applies any requested updates with patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        fileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        enforceSingleParent: z.stringbool().exactOptional(),
        ignoreDefaultVisibility: z.stringbool().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        keepRevisionForever: z.stringbool().exactOptional(),
        ocrLanguage: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        appProperties: z
          .record(z.string(), z.string())
          .meta({
            description:
              'A collection of arbitrary key-value pairs which are private to the requesting app.\nEntries with null values are cleared in update and copy requests. These properties can only be retrieved using an authenticated request. An authenticated request uses an access token obtained with a OAuth 2 client ID. You cannot use an API key to retrieve private properties.',
          })
          .exactOptional(),
        capabilities: z
          .object({
            canAcceptOwnership: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user is the pending owner of the file. Not populated for shared drive files.',
              })
              .exactOptional(),
            canAddChildren: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can add children to this folder. This is always false when the item is not a folder.',
              })
              .exactOptional(),
            canAddFolderFromAnotherDrive: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can add a folder from another drive (different shared drive or My Drive) to this folder. This is false when the item is not a folder. Only populated for items in shared drives.',
              })
              .exactOptional(),
            canAddMyDriveParent: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can add a parent for the item without removing an existing parent in the same request. Not populated for shared drive files.',
              })
              .exactOptional(),
            canChangeCopyRequiresWriterPermission: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can change the `copyRequiresWriterPermission` restriction of this file.',
              })
              .exactOptional(),
            canChangeSecurityUpdateEnabled: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can change the securityUpdateEnabled field on link share metadata.',
              })
              .exactOptional(),
            canChangeViewersCanCopyContent: z
              .boolean()
              .meta({ description: 'Deprecated: Output only.', deprecated: true })
              .exactOptional(),
            canComment: z
              .boolean()
              .meta({
                description: 'Output only. Whether the current user can comment on this file.',
              })
              .exactOptional(),
            canCopy: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can copy this file. For an item in a shared drive, whether the current user can copy non-folder descendants of this item, or this item itself if it is not a folder.',
              })
              .exactOptional(),
            canDelete: z
              .boolean()
              .meta({ description: 'Output only. Whether the current user can delete this file.' })
              .exactOptional(),
            canDeleteChildren: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can delete children of this folder. This is false when the item is not a folder. Only populated for items in shared drives.',
              })
              .exactOptional(),
            canDownload: z
              .boolean()
              .meta({
                description: 'Output only. Whether the current user can download this file.',
              })
              .exactOptional(),
            canEdit: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can edit this file. Other factors may limit the type of changes a user can make to a file. For example, see `canChangeCopyRequiresWriterPermission` or `canModifyContent`.',
              })
              .exactOptional(),
            canListChildren: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can list the children of this folder. This is always false when the item is not a folder.',
              })
              .exactOptional(),
            canModifyContent: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can modify the content of this file.',
              })
              .exactOptional(),
            canModifyContentRestriction: z
              .boolean()
              .meta({
                description:
                  'Deprecated: Output only. Use one of `canModifyEditorContentRestriction`, `canModifyOwnerContentRestriction` or `canRemoveContentRestriction`.',
                deprecated: true,
              })
              .exactOptional(),
            canModifyEditorContentRestriction: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can add or modify content restrictions on the file which are editor restricted.',
              })
              .exactOptional(),
            canModifyLabels: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can modify the labels on the file.',
              })
              .exactOptional(),
            canModifyOwnerContentRestriction: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can add or modify content restrictions which are owner restricted.',
              })
              .exactOptional(),
            canMoveChildrenOutOfDrive: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can move children of this folder outside of the shared drive. This is false when the item is not a folder. Only populated for items in shared drives.',
              })
              .exactOptional(),
            canMoveChildrenOutOfTeamDrive: z
              .boolean()
              .meta({
                description: 'Deprecated: Output only. Use `canMoveChildrenOutOfDrive` instead.',
                deprecated: true,
              })
              .exactOptional(),
            canMoveChildrenWithinDrive: z
              .boolean()
              .meta({
                description:
                  "Output only. Whether the current user can move children of this folder within this drive. This is false when the item is not a folder. Note that a request to move the child may still fail depending on the current user's access to the child and to the destination folder.",
              })
              .exactOptional(),
            canMoveChildrenWithinTeamDrive: z
              .boolean()
              .meta({
                description: 'Deprecated: Output only. Use `canMoveChildrenWithinDrive` instead.',
                deprecated: true,
              })
              .exactOptional(),
            canMoveItemIntoTeamDrive: z
              .boolean()
              .meta({
                description: 'Deprecated: Output only. Use `canMoveItemOutOfDrive` instead.',
                deprecated: true,
              })
              .exactOptional(),
            canMoveItemOutOfDrive: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can move this item outside of this drive by changing its parent. Note that a request to change the parent of the item may still fail depending on the new parent that is being added.',
              })
              .exactOptional(),
            canMoveItemOutOfTeamDrive: z
              .boolean()
              .meta({
                description: 'Deprecated: Output only. Use `canMoveItemOutOfDrive` instead.',
                deprecated: true,
              })
              .exactOptional(),
            canMoveItemWithinDrive: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can move this item within this drive. Note that a request to change the parent of the item may still fail depending on the new parent that is being added and the parent that is being removed.',
              })
              .exactOptional(),
            canMoveItemWithinTeamDrive: z
              .boolean()
              .meta({
                description: 'Deprecated: Output only. Use `canMoveItemWithinDrive` instead.',
                deprecated: true,
              })
              .exactOptional(),
            canMoveTeamDriveItem: z
              .boolean()
              .meta({
                description:
                  'Deprecated: Output only. Use `canMoveItemWithinDrive` or `canMoveItemOutOfDrive` instead.',
                deprecated: true,
              })
              .exactOptional(),
            canReadDrive: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can read the shared drive to which this file belongs. Only populated for items in shared drives.',
              })
              .exactOptional(),
            canReadLabels: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can read the labels on the file.',
              })
              .exactOptional(),
            canReadRevisions: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can read the revisions resource of this file. For a shared drive item, whether revisions of non-folder descendants of this item, or this item itself if it is not a folder, can be read.',
              })
              .exactOptional(),
            canReadTeamDrive: z
              .boolean()
              .meta({
                description: 'Deprecated: Output only. Use `canReadDrive` instead.',
                deprecated: true,
              })
              .exactOptional(),
            canRemoveChildren: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can remove children from this folder. This is always false when the item is not a folder. For a folder in a shared drive, use `canDeleteChildren` or `canTrashChildren` instead.',
              })
              .exactOptional(),
            canRemoveContentRestriction: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether there is a content restriction on the file that can be removed by the current user.',
              })
              .exactOptional(),
            canRemoveMyDriveParent: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can remove a parent from the item without adding another parent in the same request. Not populated for shared drive files.',
              })
              .exactOptional(),
            canRename: z
              .boolean()
              .meta({ description: 'Output only. Whether the current user can rename this file.' })
              .exactOptional(),
            canShare: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can modify the sharing settings for this file.',
              })
              .exactOptional(),
            canTrash: z
              .boolean()
              .meta({
                description: 'Output only. Whether the current user can move this file to trash.',
              })
              .exactOptional(),
            canTrashChildren: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can trash children of this folder. This is false when the item is not a folder. Only populated for items in shared drives.',
              })
              .exactOptional(),
            canUntrash: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can restore this file from trash.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Output only. Capabilities the current user has on this file. Each capability corresponds to a fine-grained action that a user may take.',
          })
          .exactOptional(),
        contentHints: z
          .object({
            indexableText: z
              .string()
              .meta({
                description:
                  'Text to be indexed for the file to improve fullText queries. This is limited to 128KB in length and may contain HTML elements.',
              })
              .exactOptional(),
            thumbnail: z
              .object({
                image: z
                  .string()
                  .meta({
                    description:
                      'The thumbnail data encoded with URL-safe Base64 (RFC 4648 section 5).',
                  })
                  .exactOptional(),
                mimeType: z
                  .string()
                  .meta({ description: 'The MIME type of the thumbnail.' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'A thumbnail for the file. This will only be used if Google Drive cannot generate a standard thumbnail.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Additional information about the content of the file. These fields are never populated in responses.',
          })
          .exactOptional(),
        contentRestrictions: z
          .array(ContentRestrictionSchema)
          .meta({
            description:
              'Restrictions for accessing the content of the file. Only populated if such a restriction exists.',
          })
          .exactOptional(),
        copyRequiresWriterPermission: z
          .boolean()
          .meta({
            description:
              'Whether the options to copy, print, or download this file, should be disabled for readers and commenters.',
          })
          .exactOptional(),
        createdTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The time at which the file was created (RFC 3339 date-time).' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A short description of the file.' })
          .exactOptional(),
        driveId: z
          .string()
          .meta({
            description:
              'Output only. ID of the shared drive the file resides in. Only populated for items in shared drives.',
          })
          .exactOptional(),
        explicitlyTrashed: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the file has been explicitly trashed, as opposed to recursively trashed from a parent folder.',
          })
          .exactOptional(),
        exportLinks: z
          .record(z.string(), z.string())
          .meta({
            description: 'Output only. Links for exporting Docs Editors files to specific formats.',
            readOnly: true,
          })
          .exactOptional(),
        fileExtension: z
          .string()
          .meta({
            description:
              'Output only. The final component of `fullFileExtension`. This is only available for files with binary content in Google Drive.',
          })
          .exactOptional(),
        folderColorRgb: z
          .string()
          .meta({
            description:
              'The color for a folder or a shortcut to a folder as an RGB hex string. The supported colors are published in the `folderColorPalette` field of the About resource. If an unsupported color is specified, the closest color in the palette is used instead.',
          })
          .exactOptional(),
        fullFileExtension: z
          .string()
          .meta({
            description:
              'Output only. The full file extension extracted from the `name` field. May contain multiple concatenated extensions, such as "tar.gz". This is only available for files with binary content in Google Drive. This is automatically updated when the `name` field changes, however it is not cleared if the new name does not contain a valid extension.',
          })
          .exactOptional(),
        hasAugmentedPermissions: z
          .boolean()
          .meta({
            description:
              'Output only. Whether there are permissions directly on this file. This field is only populated for items in shared drives.',
          })
          .exactOptional(),
        hasThumbnail: z
          .boolean()
          .meta({
            description:
              'Output only. Whether this file has a thumbnail. This does not indicate whether the requesting app has access to the thumbnail. To check access, look for the presence of the thumbnailLink field.',
          })
          .exactOptional(),
        headRevisionId: z
          .string()
          .meta({
            description:
              "Output only. The ID of the file's head revision. This is currently only available for files with binary content in Google Drive.",
          })
          .exactOptional(),
        iconLink: z
          .string()
          .meta({ description: "Output only. A static, unauthenticated link to the file's icon." })
          .exactOptional(),
        id: z.string().meta({ description: 'The ID of the file.' }).exactOptional(),
        imageMediaMetadata: z
          .object({
            aperture: z
              .float32()
              .meta({
                description: 'Output only. The aperture used to create the photo (f-number).',
              })
              .exactOptional(),
            cameraMake: z
              .string()
              .meta({
                description: 'Output only. The make of the camera used to create the photo.',
              })
              .exactOptional(),
            cameraModel: z
              .string()
              .meta({
                description: 'Output only. The model of the camera used to create the photo.',
              })
              .exactOptional(),
            colorSpace: z
              .string()
              .meta({ description: 'Output only. The color space of the photo.' })
              .exactOptional(),
            exposureBias: z
              .float32()
              .meta({ description: 'Output only. The exposure bias of the photo (APEX value).' })
              .exactOptional(),
            exposureMode: z
              .string()
              .meta({ description: 'Output only. The exposure mode used to create the photo.' })
              .exactOptional(),
            exposureTime: z
              .float32()
              .meta({ description: 'Output only. The length of the exposure, in seconds.' })
              .exactOptional(),
            flashUsed: z
              .boolean()
              .meta({ description: 'Output only. Whether a flash was used to create the photo.' })
              .exactOptional(),
            focalLength: z
              .float32()
              .meta({
                description:
                  'Output only. The focal length used to create the photo, in millimeters.',
              })
              .exactOptional(),
            height: z
              .int32()
              .meta({ description: 'Output only. The height of the image in pixels.' })
              .exactOptional(),
            isoSpeed: z
              .int32()
              .meta({ description: 'Output only. The ISO speed used to create the photo.' })
              .exactOptional(),
            lens: z
              .string()
              .meta({ description: 'Output only. The lens used to create the photo.' })
              .exactOptional(),
            location: z
              .object({
                altitude: z
                  .number()
                  .meta({ description: 'Output only. The altitude stored in the image.' })
                  .exactOptional(),
                latitude: z
                  .number()
                  .meta({ description: 'Output only. The latitude stored in the image.' })
                  .exactOptional(),
                longitude: z
                  .number()
                  .meta({ description: 'Output only. The longitude stored in the image.' })
                  .exactOptional(),
              })
              .meta({
                description: 'Output only. Geographic location information stored in the image.',
              })
              .exactOptional(),
            maxApertureValue: z
              .float32()
              .meta({
                description:
                  'Output only. The smallest f-number of the lens at the focal length used to create the photo (APEX value).',
              })
              .exactOptional(),
            meteringMode: z
              .string()
              .meta({ description: 'Output only. The metering mode used to create the photo.' })
              .exactOptional(),
            rotation: z
              .int32()
              .meta({
                description:
                  "Output only. The number of clockwise 90 degree rotations applied from the image's original orientation.",
              })
              .exactOptional(),
            sensor: z
              .string()
              .meta({ description: 'Output only. The type of sensor used to create the photo.' })
              .exactOptional(),
            subjectDistance: z
              .int32()
              .meta({
                description: 'Output only. The distance to the subject of the photo, in meters.',
              })
              .exactOptional(),
            time: z
              .string()
              .meta({
                description: 'Output only. The date and time the photo was taken (EXIF DateTime).',
              })
              .exactOptional(),
            whiteBalance: z
              .string()
              .meta({
                description: 'Output only. The white balance mode used to create the photo.',
              })
              .exactOptional(),
            width: z
              .int32()
              .meta({ description: 'Output only. The width of the image in pixels.' })
              .exactOptional(),
          })
          .meta({
            description: 'Output only. Additional metadata about image media, if available.',
          })
          .exactOptional(),
        isAppAuthorized: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the file was created or opened by the requesting app.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('drive#file')
          .meta({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#file"`.',
          })
          .exactOptional(),
        labelInfo: z
          .object({
            labels: z
              .array(LabelSchema)
              .meta({
                description:
                  'Output only. The set of labels on the file as requested by the label IDs in the `includeLabels` parameter. By default, no labels are returned.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Output only. An overview of the labels on the file.' })
          .exactOptional(),
        lastModifyingUser: UserSchema.exactOptional(),
        linkShareMetadata: z
          .object({
            securityUpdateEligible: z
              .boolean()
              .meta({
                description: 'Output only. Whether the file is eligible for security update.',
              })
              .exactOptional(),
            securityUpdateEnabled: z
              .boolean()
              .meta({
                description: 'Output only. Whether the security update is enabled for this file.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Contains details about the link URLs that clients are using to refer to this item.',
          })
          .exactOptional(),
        md5Checksum: z
          .string()
          .meta({
            description:
              'Output only. The MD5 checksum for the content of the file. This is only applicable to files with binary content in Google Drive.',
          })
          .exactOptional(),
        mimeType: z
          .string()
          .meta({
            description:
              'The MIME type of the file. Google Drive attempts to automatically detect an appropriate value from uploaded content, if no value is provided. The value cannot be changed unless a new revision is uploaded. If a file is created with a Google Doc MIME type, the uploaded content is imported, if possible. The supported import formats are published in the About resource.',
          })
          .exactOptional(),
        modifiedByMe: z
          .boolean()
          .meta({ description: 'Output only. Whether the file has been modified by this user.' })
          .exactOptional(),
        modifiedByMeTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The last time the file was modified by the user (RFC 3339 date-time).',
          })
          .exactOptional(),
        modifiedTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'he last time the file was modified by anyone (RFC 3339 date-time). Note that setting modifiedTime will also update modifiedByMeTime for the user.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the file. This is not necessarily unique within a folder. Note that for immutable items such as the top level folders of shared drives, My Drive root folder, and Application Data folder the name is constant.',
          })
          .exactOptional(),
        originalFilename: z
          .string()
          .meta({
            description:
              'The original filename of the uploaded content if available, or else the original value of the `name` field. This is only available for files with binary content in Google Drive.',
          })
          .exactOptional(),
        ownedByMe: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the user owns the file. Not populated for items in shared drives.',
          })
          .exactOptional(),
        owners: z
          .array(UserSchema)
          .meta({
            description:
              "Output only. The owner of this file. Only certain legacy files may have more than one owner. This field isn't populated for items in shared drives.",
          })
          .exactOptional(),
        parents: z
          .array(z.string())
          .meta({
            description:
              "The IDs of the parent folders which contain the file. If not specified as part of a create request, the file is placed directly in the user's My Drive folder. If not specified as part of a copy request, the file inherits any discoverable parents of the source file. Update requests must use the `addParents` and `removeParents` parameters to modify the parents list.",
          })
          .exactOptional(),
        permissionIds: z
          .array(z.string())
          .meta({
            description: 'Output only. List of permission IDs for users with access to this file.',
          })
          .exactOptional(),
        permissions: z
          .array(PermissionSchema)
          .meta({
            description:
              'Output only. The full list of permissions for the file. This is only available if the requesting user can share the file. Not populated for items in shared drives.',
          })
          .exactOptional(),
        properties: z
          .record(z.string(), z.string())
          .meta({
            description:
              'A collection of arbitrary key-value pairs which are visible to all apps.\nEntries with null values are cleared in update and copy requests.',
          })
          .exactOptional(),
        quotaBytesUsed: z
          .string()
          .meta({
            description:
              'Output only. The number of storage quota bytes used by the file. This includes the head revision as well as previous revisions with `keepForever` enabled.',
          })
          .exactOptional(),
        resourceKey: z
          .string()
          .meta({ description: 'Output only. A key needed to access the item via a shared link.' })
          .exactOptional(),
        sha1Checksum: z
          .string()
          .meta({
            description:
              'Output only. The SHA1 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.',
          })
          .exactOptional(),
        sha256Checksum: z
          .string()
          .meta({
            description:
              'Output only. The SHA256 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.',
          })
          .exactOptional(),
        shared: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the file has been shared. Not populated for items in shared drives.',
          })
          .exactOptional(),
        sharedWithMeTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The time at which the file was shared with the user, if applicable (RFC 3339 date-time).',
          })
          .exactOptional(),
        sharingUser: UserSchema.exactOptional(),
        shortcutDetails: z
          .object({
            targetId: z
              .string()
              .meta({ description: 'The ID of the file that this shortcut points to.' })
              .exactOptional(),
            targetMimeType: z
              .string()
              .meta({
                description:
                  "Output only. The MIME type of the file that this shortcut points to. The value of this field is a snapshot of the target's MIME type, captured when the shortcut is created.",
              })
              .exactOptional(),
            targetResourceKey: z
              .string()
              .meta({ description: 'Output only. The ResourceKey for the target file.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Shortcut file details. Only populated for shortcut files, which have the mimeType field set to `application/vnd.google-apps.shortcut`.',
          })
          .exactOptional(),
        size: z
          .string()
          .meta({
            description:
              "Output only. Size in bytes of blobs and first party editor files. Won't be populated for files that have no size, like shortcuts and folders.",
          })
          .exactOptional(),
        spaces: z
          .array(z.string())
          .meta({
            description:
              "Output only. The list of spaces which contain the file. The currently supported values are 'drive', 'appDataFolder' and 'photos'.",
          })
          .exactOptional(),
        starred: z
          .boolean()
          .meta({ description: 'Whether the user has starred the file.' })
          .exactOptional(),
        teamDriveId: z
          .string()
          .meta({
            description: 'Deprecated: Output only. Use `driveId` instead.',
            deprecated: true,
          })
          .exactOptional(),
        thumbnailLink: z
          .string()
          .meta({
            description:
              "Output only. A short-lived link to the file's thumbnail, if available. Typically lasts on the order of hours. Only populated when the requesting app can access the file's content. If the file isn't shared publicly, the URL returned in `Files.thumbnailLink` must be fetched using a credentialed request.",
          })
          .exactOptional(),
        thumbnailVersion: z
          .string()
          .meta({
            description:
              'Output only. The thumbnail version for use in thumbnail cache invalidation.',
          })
          .exactOptional(),
        trashed: z
          .boolean()
          .meta({
            description:
              "Whether the file has been trashed, either explicitly or from a trashed parent folder. Only the owner may trash a file, and other users cannot see files in the owner's trash.",
          })
          .exactOptional(),
        trashedTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The time that the item was trashed (RFC 3339 date-time). Only populated for items in shared drives.',
          })
          .exactOptional(),
        trashingUser: UserSchema.exactOptional(),
        version: z
          .string()
          .meta({
            description:
              'Output only. A monotonically increasing version number for the file. This reflects every change made to the file on the server, even those not visible to the user.',
          })
          .exactOptional(),
        videoMediaMetadata: z
          .object({
            durationMillis: z
              .string()
              .meta({ description: 'Output only. The duration of the video in milliseconds.' })
              .exactOptional(),
            height: z
              .int32()
              .meta({ description: 'Output only. The height of the video in pixels.' })
              .exactOptional(),
            width: z
              .int32()
              .meta({ description: 'Output only. The width of the video in pixels.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Output only. Additional metadata about video media. This may not be available immediately upon upload.',
          })
          .exactOptional(),
        viewedByMe: z
          .boolean()
          .meta({ description: 'Output only. Whether the file has been viewed by this user.' })
          .exactOptional(),
        viewedByMeTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The last time the file was viewed by the user (RFC 3339 date-time).',
          })
          .exactOptional(),
        viewersCanCopyContent: z
          .boolean()
          .meta({
            description: 'Deprecated: Use `copyRequiresWriterPermission` instead.',
            deprecated: true,
          })
          .exactOptional(),
        webContentLink: z
          .string()
          .meta({
            description:
              'Output only. A link for downloading the content of the file in a browser. This is only available for files with binary content in Google Drive.',
          })
          .exactOptional(),
        webViewLink: z
          .string()
          .meta({
            description:
              'Output only. A link for opening the file in a relevant Google editor or viewer in a browser.',
          })
          .exactOptional(),
        writersCanShare: z
          .boolean()
          .meta({
            description:
              "Whether users with only `writer` permission can modify the file's permissions. Not populated for items in shared drives.",
          })
          .exactOptional(),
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
      z.object({
        fileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        mimeType: z.string(),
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
      z.object({
        fileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(LabelListSchema),
  postFilesFileIdModifyLabels: oc
    .route({
      method: 'POST',
      path: '/files/{fileId}/modifyLabels',
      tags: ['files'],
      description:
        'Modifies the set of labels applied to a file. Returns a list of the labels that were added or modified.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        fileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        kind: z
          .string()
          .meta({ description: 'This is always drive#modifyLabelsRequest.' })
          .exactOptional(),
        labelModifications: z
          .array(LabelModificationSchema)
          .meta({ description: 'The list of modifications to apply to the labels on the file.' })
          .exactOptional(),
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
      z.object({
        fileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        useDomainAdminAccess: z.stringbool().exactOptional(),
      }),
    )
    .output(PermissionListSchema),
  postFilesFileIdPermissions: oc
    .route({
      method: 'POST',
      path: '/files/{fileId}/permissions',
      tags: ['permissions'],
      description:
        'Creates a permission for a file or shared drive. **Warning:** Concurrent permissions operations on the same file are not supported; only the last update is applied.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        fileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        emailMessage: z.string().exactOptional(),
        enforceSingleParent: z.stringbool().exactOptional(),
        moveToNewOwnersRoot: z.stringbool().exactOptional(),
        sendNotificationEmail: z.stringbool().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        transferOwnership: z.stringbool().exactOptional(),
        useDomainAdminAccess: z.stringbool().exactOptional(),
        allowFileDiscovery: z
          .boolean()
          .meta({
            description:
              'Whether the permission allows the file to be discovered through search. This is only applicable for permissions of type `domain` or `anyone`.',
          })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the account associated with this permission has been deleted. This field only pertains to user and group permissions.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Output only. The "pretty" name of the value of the permission. The following is a list of examples for each type of permission: * `user` - User\'s full name, as defined for their Google account, such as "Joe Smith." * `group` - Name of the Google Group, such as "The Company Administrators." * `domain` - String domain name, such as "thecompany.com." * `anyone` - No `displayName` is present.',
          })
          .exactOptional(),
        domain: z
          .string()
          .meta({ description: 'The domain to which this permission refers.' })
          .exactOptional(),
        emailAddress: z
          .string()
          .meta({
            description: 'The email address of the user or group to which this permission refers.',
          })
          .exactOptional(),
        expirationTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The time at which this permission will expire (RFC 3339 date-time). Expiration times have the following restrictions: - They can only be set on user and group permissions - The time must be in the future - The time cannot be more than a year in the future',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Output only. The ID of this permission. This is a unique identifier for the grantee, and is published in User resources as `permissionId`. IDs should be treated as opaque values.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('drive#permission')
          .meta({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#permission"`.',
          })
          .exactOptional(),
        pendingOwner: z
          .boolean()
          .meta({
            description:
              'Whether the account associated with this permission is a pending owner. Only populated for `user` type permissions for files that are not in a shared drive.',
          })
          .exactOptional(),
        permissionDetails: z
          .array(
            z.object({
              inherited: z
                .boolean()
                .meta({
                  description:
                    'Output only. Whether this permission is inherited. This field is always populated. This is an output-only field.',
                })
                .exactOptional(),
              inheritedFrom: z
                .string()
                .meta({
                  description:
                    'Output only. The ID of the item from which this permission is inherited. This is an output-only field.',
                })
                .exactOptional(),
              permissionType: z
                .string()
                .meta({
                  description:
                    'Output only. The permission type for this user. While new values may be added in future, the following are currently possible: * `file` * `member`',
                })
                .exactOptional(),
              role: z
                .string()
                .meta({
                  description:
                    'Output only. The primary role for this user. While new values may be added in the future, the following are currently possible: * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader`',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Output only. Details of whether the permissions on this shared drive item are inherited or directly on this item. This is an output-only field which is present only for shared drive items.',
            readOnly: true,
          })
          .exactOptional(),
        photoLink: z
          .string()
          .meta({ description: "Output only. A link to the user's profile photo, if available." })
          .exactOptional(),
        role: z
          .string()
          .meta({
            description:
              'The role granted by this permission. While new values may be supported in the future, the following are currently allowed: * `owner` * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader`',
          })
          .exactOptional(),
        teamDrivePermissionDetails: z
          .array(
            z.object({
              inherited: z
                .boolean()
                .meta({
                  description:
                    'Deprecated: Output only. Use `permissionDetails/inherited` instead.',
                  deprecated: true,
                })
                .exactOptional(),
              inheritedFrom: z
                .string()
                .meta({
                  description:
                    'Deprecated: Output only. Use `permissionDetails/inheritedFrom` instead.',
                  deprecated: true,
                })
                .exactOptional(),
              role: z
                .string()
                .meta({
                  description: 'Deprecated: Output only. Use `permissionDetails/role` instead.',
                  deprecated: true,
                })
                .exactOptional(),
              teamDrivePermissionType: z
                .string()
                .meta({
                  description:
                    'Deprecated: Output only. Use `permissionDetails/permissionType` instead.',
                  deprecated: true,
                })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'Output only. Deprecated: Output only. Use `permissionDetails` instead.',
            deprecated: true,
            readOnly: true,
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              "The type of the grantee. Valid values are: * `user` * `group` * `domain` * `anyone` When creating a permission, if `type` is `user` or `group`, you must provide an `emailAddress` for the user or group. When `type` is `domain`, you must provide a `domain`. There isn't extra information required for an `anyone` type.",
          })
          .exactOptional(),
        view: z
          .string()
          .meta({
            description:
              "Indicates the view for this permission. Only populated for permissions that belong to a view. 'published' is the only supported value.",
          })
          .exactOptional(),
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
      z.object({
        fileId: z.string(),
        permissionId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        useDomainAdminAccess: z.stringbool().exactOptional(),
      }),
    )
    .output(PermissionSchema),
  deleteFilesFileIdPermissionsPermissionId: oc
    .route({
      method: 'DELETE',
      path: '/files/{fileId}/permissions/{permissionId}',
      tags: ['permissions'],
      description:
        'Deletes a permission. **Warning:** Concurrent permissions operations on the same file are not supported; only the last update is applied.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        fileId: z.string(),
        permissionId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        useDomainAdminAccess: z.stringbool().exactOptional(),
      }),
    ),
  patchFilesFileIdPermissionsPermissionId: oc
    .route({
      method: 'PATCH',
      path: '/files/{fileId}/permissions/{permissionId}',
      tags: ['permissions'],
      description:
        'Updates a permission with patch semantics. **Warning:** Concurrent permissions operations on the same file are not supported; only the last update is applied.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        fileId: z.string(),
        permissionId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        removeExpiration: z.stringbool().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        transferOwnership: z.stringbool().exactOptional(),
        useDomainAdminAccess: z.stringbool().exactOptional(),
        allowFileDiscovery: z
          .boolean()
          .meta({
            description:
              'Whether the permission allows the file to be discovered through search. This is only applicable for permissions of type `domain` or `anyone`.',
          })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the account associated with this permission has been deleted. This field only pertains to user and group permissions.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Output only. The "pretty" name of the value of the permission. The following is a list of examples for each type of permission: * `user` - User\'s full name, as defined for their Google account, such as "Joe Smith." * `group` - Name of the Google Group, such as "The Company Administrators." * `domain` - String domain name, such as "thecompany.com." * `anyone` - No `displayName` is present.',
          })
          .exactOptional(),
        domain: z
          .string()
          .meta({ description: 'The domain to which this permission refers.' })
          .exactOptional(),
        emailAddress: z
          .string()
          .meta({
            description: 'The email address of the user or group to which this permission refers.',
          })
          .exactOptional(),
        expirationTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The time at which this permission will expire (RFC 3339 date-time). Expiration times have the following restrictions: - They can only be set on user and group permissions - The time must be in the future - The time cannot be more than a year in the future',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Output only. The ID of this permission. This is a unique identifier for the grantee, and is published in User resources as `permissionId`. IDs should be treated as opaque values.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('drive#permission')
          .meta({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#permission"`.',
          })
          .exactOptional(),
        pendingOwner: z
          .boolean()
          .meta({
            description:
              'Whether the account associated with this permission is a pending owner. Only populated for `user` type permissions for files that are not in a shared drive.',
          })
          .exactOptional(),
        permissionDetails: z
          .array(
            z.object({
              inherited: z
                .boolean()
                .meta({
                  description:
                    'Output only. Whether this permission is inherited. This field is always populated. This is an output-only field.',
                })
                .exactOptional(),
              inheritedFrom: z
                .string()
                .meta({
                  description:
                    'Output only. The ID of the item from which this permission is inherited. This is an output-only field.',
                })
                .exactOptional(),
              permissionType: z
                .string()
                .meta({
                  description:
                    'Output only. The permission type for this user. While new values may be added in future, the following are currently possible: * `file` * `member`',
                })
                .exactOptional(),
              role: z
                .string()
                .meta({
                  description:
                    'Output only. The primary role for this user. While new values may be added in the future, the following are currently possible: * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader`',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Output only. Details of whether the permissions on this shared drive item are inherited or directly on this item. This is an output-only field which is present only for shared drive items.',
            readOnly: true,
          })
          .exactOptional(),
        photoLink: z
          .string()
          .meta({ description: "Output only. A link to the user's profile photo, if available." })
          .exactOptional(),
        role: z
          .string()
          .meta({
            description:
              'The role granted by this permission. While new values may be supported in the future, the following are currently allowed: * `owner` * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader`',
          })
          .exactOptional(),
        teamDrivePermissionDetails: z
          .array(
            z.object({
              inherited: z
                .boolean()
                .meta({
                  description:
                    'Deprecated: Output only. Use `permissionDetails/inherited` instead.',
                  deprecated: true,
                })
                .exactOptional(),
              inheritedFrom: z
                .string()
                .meta({
                  description:
                    'Deprecated: Output only. Use `permissionDetails/inheritedFrom` instead.',
                  deprecated: true,
                })
                .exactOptional(),
              role: z
                .string()
                .meta({
                  description: 'Deprecated: Output only. Use `permissionDetails/role` instead.',
                  deprecated: true,
                })
                .exactOptional(),
              teamDrivePermissionType: z
                .string()
                .meta({
                  description:
                    'Deprecated: Output only. Use `permissionDetails/permissionType` instead.',
                  deprecated: true,
                })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'Output only. Deprecated: Output only. Use `permissionDetails` instead.',
            deprecated: true,
            readOnly: true,
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              "The type of the grantee. Valid values are: * `user` * `group` * `domain` * `anyone` When creating a permission, if `type` is `user` or `group`, you must provide an `emailAddress` for the user or group. When `type` is `domain`, you must provide a `domain`. There isn't extra information required for an `anyone` type.",
          })
          .exactOptional(),
        view: z
          .string()
          .meta({
            description:
              "Indicates the view for this permission. Only populated for permissions that belong to a view. 'published' is the only supported value.",
          })
          .exactOptional(),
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
      z.object({
        fileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        fileId: z.string(),
        revisionId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        acknowledgeAbuse: z.stringbool().exactOptional(),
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
      z.object({
        fileId: z.string(),
        revisionId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        fileId: z.string(),
        revisionId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        exportLinks: z
          .record(z.string(), z.string())
          .meta({
            description: 'Output only. Links for exporting Docs Editors files to specific formats.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Output only. The ID of the revision.' })
          .exactOptional(),
        keepForever: z
          .boolean()
          .meta({
            description:
              'Whether to keep this revision forever, even if it is no longer the head revision. If not set, the revision will be automatically purged 30 days after newer content is uploaded. This can be set on a maximum of 200 revisions for a file. This field is only applicable to files with binary content in Drive.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('drive#revision')
          .meta({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#revision"`.',
          })
          .exactOptional(),
        lastModifyingUser: UserSchema.exactOptional(),
        md5Checksum: z
          .string()
          .meta({
            description:
              "Output only. The MD5 checksum of the revision's content. This is only applicable to files with binary content in Drive.",
          })
          .exactOptional(),
        mimeType: z
          .string()
          .meta({ description: 'Output only. The MIME type of the revision.' })
          .exactOptional(),
        modifiedTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The last time the revision was modified (RFC 3339 date-time).' })
          .exactOptional(),
        originalFilename: z
          .string()
          .meta({
            description:
              'Output only. The original filename used to create this revision. This is only applicable to files with binary content in Drive.',
          })
          .exactOptional(),
        publishAuto: z
          .boolean()
          .meta({
            description:
              'Whether subsequent revisions will be automatically republished. This is only applicable to Docs Editors files.',
          })
          .exactOptional(),
        published: z
          .boolean()
          .meta({
            description:
              'Whether this revision is published. This is only applicable to Docs Editors files.',
          })
          .exactOptional(),
        publishedLink: z
          .string()
          .meta({
            description:
              'Output only. A link to the published revision. This is only populated for Google Sites files.',
          })
          .exactOptional(),
        publishedOutsideDomain: z
          .boolean()
          .meta({
            description:
              'Whether this revision is published outside the domain. This is only applicable to Docs Editors files.',
          })
          .exactOptional(),
        size: z
          .string()
          .meta({
            description:
              "Output only. The size of the revision's content in bytes. This is only applicable to files with binary content in Drive.",
          })
          .exactOptional(),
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
      z.object({
        fileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        acknowledgeAbuse: z.stringbool().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        address: z
          .string()
          .meta({ description: 'The address where notifications are delivered for this channel.' })
          .exactOptional(),
        expiration: z
          .string()
          .meta({
            description:
              'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'A UUID or similar unique string that identifies this channel.' })
          .exactOptional(),
        kind: z
          .string()
          .default('api#channel')
          .meta({
            description:
              'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
          })
          .exactOptional(),
        params: z
          .record(z.string(), z.string())
          .meta({
            description: 'Additional parameters controlling delivery channel behavior. Optional.',
          })
          .exactOptional(),
        payload: z
          .boolean()
          .meta({ description: 'A Boolean value to indicate whether payload is wanted. Optional.' })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
          })
          .exactOptional(),
        resourceUri: z
          .string()
          .meta({ description: 'A version-specific identifier for the watched resource.' })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The type of delivery mechanism used for this channel. Valid values are "web_hook" or "webhook".',
          })
          .exactOptional(),
      }),
    )
    .output(ChannelSchema),
  getTeamdrives: oc
    .route({
      method: 'GET',
      path: '/teamdrives',
      tags: ['teamdrives'],
      description: 'Deprecated: Use `drives.list` instead.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        q: z.string().exactOptional(),
        useDomainAdminAccess: z.stringbool().exactOptional(),
      }),
    )
    .output(TeamDriveListSchema),
  postTeamdrives: oc
    .route({
      method: 'POST',
      path: '/teamdrives',
      tags: ['teamdrives'],
      description: 'Deprecated: Use `drives.create` instead.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        requestId: z.string(),
        backgroundImageFile: z
          .object({
            id: z
              .string()
              .meta({
                description: 'The ID of an image file in Drive to use for the background image.',
              })
              .exactOptional(),
            width: z
              .float32()
              .meta({
                description:
                  'The width of the cropped image in the closed range of 0 to 1. This value represents the width of the cropped image divided by the width of the entire image. The height is computed by applying a width to height aspect ratio of 80 to 9. The resulting image must be at least 1280 pixels wide and 144 pixels high.',
              })
              .exactOptional(),
            xCoordinate: z
              .float32()
              .meta({
                description:
                  'The X coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the horizontal distance from the left side of the entire image to the left side of the cropping area divided by the width of the entire image.',
              })
              .exactOptional(),
            yCoordinate: z
              .float32()
              .meta({
                description:
                  'The Y coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the vertical distance from the top side of the entire image to the top side of the cropping area divided by the height of the entire image.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "An image file and cropping parameters from which a background image for this Team Drive is set. This is a write only field; it can only be set on `drive.teamdrives.update` requests that don't set `themeId`. When specified, all fields of the `backgroundImageFile` must be set.",
          })
          .exactOptional(),
        backgroundImageLink: z
          .string()
          .meta({ description: "A short-lived link to this Team Drive's background image." })
          .exactOptional(),
        capabilities: z
          .object({
            canAddChildren: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can add children to folders in this Team Drive.',
              })
              .exactOptional(),
            canChangeCopyRequiresWriterPermissionRestriction: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can change the `copyRequiresWriterPermission` restriction of this Team Drive.',
              })
              .exactOptional(),
            canChangeDomainUsersOnlyRestriction: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can change the `domainUsersOnly` restriction of this Team Drive.',
              })
              .exactOptional(),
            canChangeSharingFoldersRequiresOrganizerPermissionRestriction: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can change the `sharingFoldersRequiresOrganizerPermission` restriction of this Team Drive.',
              })
              .exactOptional(),
            canChangeTeamDriveBackground: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can change the background of this Team Drive.',
              })
              .exactOptional(),
            canChangeTeamMembersOnlyRestriction: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can change the `teamMembersOnly` restriction of this Team Drive.',
              })
              .exactOptional(),
            canComment: z
              .boolean()
              .meta({
                description: 'Whether the current user can comment on files in this Team Drive.',
              })
              .exactOptional(),
            canCopy: z
              .boolean()
              .meta({ description: 'Whether the current user can copy files in this Team Drive.' })
              .exactOptional(),
            canDeleteChildren: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can delete children from folders in this Team Drive.',
              })
              .exactOptional(),
            canDeleteTeamDrive: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can delete this Team Drive. Attempting to delete the Team Drive may still fail if there are untrashed items inside the Team Drive.',
              })
              .exactOptional(),
            canDownload: z
              .boolean()
              .meta({
                description: 'Whether the current user can download files in this Team Drive.',
              })
              .exactOptional(),
            canEdit: z
              .boolean()
              .meta({ description: 'Whether the current user can edit files in this Team Drive' })
              .exactOptional(),
            canListChildren: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can list the children of folders in this Team Drive.',
              })
              .exactOptional(),
            canManageMembers: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can add members to this Team Drive or remove them or change their role.',
              })
              .exactOptional(),
            canReadRevisions: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can read the revisions resource of files in this Team Drive.',
              })
              .exactOptional(),
            canRemoveChildren: z
              .boolean()
              .meta({
                description: 'Deprecated: Use `canDeleteChildren` or `canTrashChildren` instead.',
                deprecated: true,
              })
              .exactOptional(),
            canRename: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can rename files or folders in this Team Drive.',
              })
              .exactOptional(),
            canRenameTeamDrive: z
              .boolean()
              .meta({ description: 'Whether the current user can rename this Team Drive.' })
              .exactOptional(),
            canResetTeamDriveRestrictions: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can reset the Team Drive restrictions to defaults.',
              })
              .exactOptional(),
            canShare: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can share files or folders in this Team Drive.',
              })
              .exactOptional(),
            canTrashChildren: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can trash children from folders in this Team Drive.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Capabilities the current user has on this Team Drive.' })
          .exactOptional(),
        colorRgb: z
          .string()
          .meta({
            description:
              'The color of this Team Drive as an RGB hex string. It can only be set on a `drive.teamdrives.update` request that does not set `themeId`.',
          })
          .exactOptional(),
        createdTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The time at which the Team Drive was created (RFC 3339 date-time).',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The ID of this Team Drive which is also the ID of the top level folder of this Team Drive.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('drive#teamDrive')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"drive#teamDrive"`.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of this Team Drive.' }).exactOptional(),
        orgUnitId: z
          .string()
          .meta({
            description:
              'The organizational unit of this shared drive. This field is only populated on `drives.list` responses when the `useDomainAdminAccess` parameter is set to `true`.',
          })
          .exactOptional(),
        restrictions: z
          .object({
            adminManagedRestrictions: z
              .boolean()
              .meta({
                description:
                  'Whether administrative privileges on this Team Drive are required to modify restrictions.',
              })
              .exactOptional(),
            copyRequiresWriterPermission: z
              .boolean()
              .meta({
                description:
                  'Whether the options to copy, print, or download files inside this Team Drive, should be disabled for readers and commenters. When this restriction is set to `true`, it will override the similarly named field to `true` for any file inside this Team Drive.',
              })
              .exactOptional(),
            domainUsersOnly: z
              .boolean()
              .meta({
                description:
                  'Whether access to this Team Drive and items inside this Team Drive is restricted to users of the domain to which this Team Drive belongs. This restriction may be overridden by other sharing policies controlled outside of this Team Drive.',
              })
              .exactOptional(),
            sharingFoldersRequiresOrganizerPermission: z
              .boolean()
              .meta({
                description:
                  'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
              })
              .exactOptional(),
            teamMembersOnly: z
              .boolean()
              .meta({
                description:
                  'Whether access to items inside this Team Drive is restricted to members of this Team Drive.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'A set of restrictions that apply to this Team Drive or items inside this Team Drive.',
          })
          .exactOptional(),
        themeId: z
          .string()
          .meta({
            description:
              "The ID of the theme from which the background image and color will be set. The set of possible `teamDriveThemes` can be retrieved from a `drive.about.get` response. When not specified on a `drive.teamdrives.create` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set `colorRgb` or `backgroundImageFile`.",
          })
          .exactOptional(),
      }),
    )
    .output(TeamDriveSchema),
  getTeamdrivesTeamDriveId: oc
    .route({
      method: 'GET',
      path: '/teamdrives/{teamDriveId}',
      tags: ['teamdrives'],
      description: 'Deprecated: Use `drives.get` instead.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        teamDriveId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        useDomainAdminAccess: z.stringbool().exactOptional(),
      }),
    )
    .output(TeamDriveSchema),
  deleteTeamdrivesTeamDriveId: oc
    .route({
      method: 'DELETE',
      path: '/teamdrives/{teamDriveId}',
      tags: ['teamdrives'],
      description: 'Deprecated: Use `drives.delete` instead.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        teamDriveId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  patchTeamdrivesTeamDriveId: oc
    .route({
      method: 'PATCH',
      path: '/teamdrives/{teamDriveId}',
      tags: ['teamdrives'],
      description: 'Deprecated: Use `drives.update` instead.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        teamDriveId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        useDomainAdminAccess: z.stringbool().exactOptional(),
        backgroundImageFile: z
          .object({
            id: z
              .string()
              .meta({
                description: 'The ID of an image file in Drive to use for the background image.',
              })
              .exactOptional(),
            width: z
              .float32()
              .meta({
                description:
                  'The width of the cropped image in the closed range of 0 to 1. This value represents the width of the cropped image divided by the width of the entire image. The height is computed by applying a width to height aspect ratio of 80 to 9. The resulting image must be at least 1280 pixels wide and 144 pixels high.',
              })
              .exactOptional(),
            xCoordinate: z
              .float32()
              .meta({
                description:
                  'The X coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the horizontal distance from the left side of the entire image to the left side of the cropping area divided by the width of the entire image.',
              })
              .exactOptional(),
            yCoordinate: z
              .float32()
              .meta({
                description:
                  'The Y coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the vertical distance from the top side of the entire image to the top side of the cropping area divided by the height of the entire image.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "An image file and cropping parameters from which a background image for this Team Drive is set. This is a write only field; it can only be set on `drive.teamdrives.update` requests that don't set `themeId`. When specified, all fields of the `backgroundImageFile` must be set.",
          })
          .exactOptional(),
        backgroundImageLink: z
          .string()
          .meta({ description: "A short-lived link to this Team Drive's background image." })
          .exactOptional(),
        capabilities: z
          .object({
            canAddChildren: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can add children to folders in this Team Drive.',
              })
              .exactOptional(),
            canChangeCopyRequiresWriterPermissionRestriction: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can change the `copyRequiresWriterPermission` restriction of this Team Drive.',
              })
              .exactOptional(),
            canChangeDomainUsersOnlyRestriction: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can change the `domainUsersOnly` restriction of this Team Drive.',
              })
              .exactOptional(),
            canChangeSharingFoldersRequiresOrganizerPermissionRestriction: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can change the `sharingFoldersRequiresOrganizerPermission` restriction of this Team Drive.',
              })
              .exactOptional(),
            canChangeTeamDriveBackground: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can change the background of this Team Drive.',
              })
              .exactOptional(),
            canChangeTeamMembersOnlyRestriction: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can change the `teamMembersOnly` restriction of this Team Drive.',
              })
              .exactOptional(),
            canComment: z
              .boolean()
              .meta({
                description: 'Whether the current user can comment on files in this Team Drive.',
              })
              .exactOptional(),
            canCopy: z
              .boolean()
              .meta({ description: 'Whether the current user can copy files in this Team Drive.' })
              .exactOptional(),
            canDeleteChildren: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can delete children from folders in this Team Drive.',
              })
              .exactOptional(),
            canDeleteTeamDrive: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can delete this Team Drive. Attempting to delete the Team Drive may still fail if there are untrashed items inside the Team Drive.',
              })
              .exactOptional(),
            canDownload: z
              .boolean()
              .meta({
                description: 'Whether the current user can download files in this Team Drive.',
              })
              .exactOptional(),
            canEdit: z
              .boolean()
              .meta({ description: 'Whether the current user can edit files in this Team Drive' })
              .exactOptional(),
            canListChildren: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can list the children of folders in this Team Drive.',
              })
              .exactOptional(),
            canManageMembers: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can add members to this Team Drive or remove them or change their role.',
              })
              .exactOptional(),
            canReadRevisions: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can read the revisions resource of files in this Team Drive.',
              })
              .exactOptional(),
            canRemoveChildren: z
              .boolean()
              .meta({
                description: 'Deprecated: Use `canDeleteChildren` or `canTrashChildren` instead.',
                deprecated: true,
              })
              .exactOptional(),
            canRename: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can rename files or folders in this Team Drive.',
              })
              .exactOptional(),
            canRenameTeamDrive: z
              .boolean()
              .meta({ description: 'Whether the current user can rename this Team Drive.' })
              .exactOptional(),
            canResetTeamDriveRestrictions: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can reset the Team Drive restrictions to defaults.',
              })
              .exactOptional(),
            canShare: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can share files or folders in this Team Drive.',
              })
              .exactOptional(),
            canTrashChildren: z
              .boolean()
              .meta({
                description:
                  'Whether the current user can trash children from folders in this Team Drive.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Capabilities the current user has on this Team Drive.' })
          .exactOptional(),
        colorRgb: z
          .string()
          .meta({
            description:
              'The color of this Team Drive as an RGB hex string. It can only be set on a `drive.teamdrives.update` request that does not set `themeId`.',
          })
          .exactOptional(),
        createdTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The time at which the Team Drive was created (RFC 3339 date-time).',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The ID of this Team Drive which is also the ID of the top level folder of this Team Drive.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('drive#teamDrive')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"drive#teamDrive"`.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of this Team Drive.' }).exactOptional(),
        orgUnitId: z
          .string()
          .meta({
            description:
              'The organizational unit of this shared drive. This field is only populated on `drives.list` responses when the `useDomainAdminAccess` parameter is set to `true`.',
          })
          .exactOptional(),
        restrictions: z
          .object({
            adminManagedRestrictions: z
              .boolean()
              .meta({
                description:
                  'Whether administrative privileges on this Team Drive are required to modify restrictions.',
              })
              .exactOptional(),
            copyRequiresWriterPermission: z
              .boolean()
              .meta({
                description:
                  'Whether the options to copy, print, or download files inside this Team Drive, should be disabled for readers and commenters. When this restriction is set to `true`, it will override the similarly named field to `true` for any file inside this Team Drive.',
              })
              .exactOptional(),
            domainUsersOnly: z
              .boolean()
              .meta({
                description:
                  'Whether access to this Team Drive and items inside this Team Drive is restricted to users of the domain to which this Team Drive belongs. This restriction may be overridden by other sharing policies controlled outside of this Team Drive.',
              })
              .exactOptional(),
            sharingFoldersRequiresOrganizerPermission: z
              .boolean()
              .meta({
                description:
                  'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
              })
              .exactOptional(),
            teamMembersOnly: z
              .boolean()
              .meta({
                description:
                  'Whether access to items inside this Team Drive is restricted to members of this Team Drive.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'A set of restrictions that apply to this Team Drive or items inside this Team Drive.',
          })
          .exactOptional(),
        themeId: z
          .string()
          .meta({
            description:
              "The ID of the theme from which the background image and color will be set. The set of possible `teamDriveThemes` can be retrieved from a `drive.about.get` response. When not specified on a `drive.teamdrives.create` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set `colorRgb` or `backgroundImageFile`.",
          })
          .exactOptional(),
      }),
    )
    .output(TeamDriveSchema),
}
