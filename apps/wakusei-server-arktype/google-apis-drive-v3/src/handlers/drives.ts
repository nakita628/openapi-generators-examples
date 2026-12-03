import { os } from '@orpc/server'
import { type } from 'arktype'
import { DriveListSchema, DriveSchema } from '../components'

export const getDrives = os
  .route({
    method: 'GET',
    path: '/drives',
    tags: ['drives'],
    description:
      " Lists the user's shared drives. This method accepts the `q` parameter, which is a search query combining one or more search terms. For more information, see the [Search for shared drives](/drive/api/guides/search-shareddrives) guide.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'pageToken?': type('string'),
      'q?': type('string'),
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(DriveListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDrives = os
  .route({
    method: 'POST',
    path: '/drives',
    tags: ['drives'],
    description: 'Creates a shared drive.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      requestId: type('string'),
      'backgroundImageFile?': type({
        'id?': type('string').describe(
          'The ID of an image file in Google Drive to use for the background image.',
        ),
        'width?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'The width of the cropped image in the closed range of 0 to 1. This value represents the width of the cropped image divided by the width of the entire image. The height is computed by applying a width to height aspect ratio of 80 to 9. The resulting image must be at least 1280 pixels wide and 144 pixels high.',
          ),
        'xCoordinate?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'The X coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the horizontal distance from the left side of the entire image to the left side of the cropping area divided by the width of the entire image.',
          ),
        'yCoordinate?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'The Y coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the vertical distance from the top side of the entire image to the top side of the cropping area divided by the height of the entire image.',
          ),
      }).describe(
        "An image file and cropping parameters from which a background image for this shared drive is set. This is a write only field; it can only be set on `drive.drives.update` requests that don't set `themeId`. When specified, all fields of the `backgroundImageFile` must be set.",
      ),
      'backgroundImageLink?': type('string').describe(
        "Output only. A short-lived link to this shared drive's background image.",
      ),
      'capabilities?': type({
        'canAddChildren?': type('boolean').describe(
          'Output only. Whether the current user can add children to folders in this shared drive.',
        ),
        'canChangeCopyRequiresWriterPermissionRestriction?': type('boolean').describe(
          'Output only. Whether the current user can change the `copyRequiresWriterPermission` restriction of this shared drive.',
        ),
        'canChangeDomainUsersOnlyRestriction?': type('boolean').describe(
          'Output only. Whether the current user can change the `domainUsersOnly` restriction of this shared drive.',
        ),
        'canChangeDriveBackground?': type('boolean').describe(
          'Output only. Whether the current user can change the background of this shared drive.',
        ),
        'canChangeDriveMembersOnlyRestriction?': type('boolean').describe(
          'Output only. Whether the current user can change the `driveMembersOnly` restriction of this shared drive.',
        ),
        'canChangeSharingFoldersRequiresOrganizerPermissionRestriction?': type('boolean').describe(
          'Output only. Whether the current user can change the `sharingFoldersRequiresOrganizerPermission` restriction of this shared drive.',
        ),
        'canComment?': type('boolean').describe(
          'Output only. Whether the current user can comment on files in this shared drive.',
        ),
        'canCopy?': type('boolean').describe(
          'Output only. Whether the current user can copy files in this shared drive.',
        ),
        'canDeleteChildren?': type('boolean').describe(
          'Output only. Whether the current user can delete children from folders in this shared drive.',
        ),
        'canDeleteDrive?': type('boolean').describe(
          'Output only. Whether the current user can delete this shared drive. Attempting to delete the shared drive may still fail if there are untrashed items inside the shared drive.',
        ),
        'canDownload?': type('boolean').describe(
          'Output only. Whether the current user can download files in this shared drive.',
        ),
        'canEdit?': type('boolean').describe(
          'Output only. Whether the current user can edit files in this shared drive',
        ),
        'canListChildren?': type('boolean').describe(
          'Output only. Whether the current user can list the children of folders in this shared drive.',
        ),
        'canManageMembers?': type('boolean').describe(
          'Output only. Whether the current user can add members to this shared drive or remove them or change their role.',
        ),
        'canReadRevisions?': type('boolean').describe(
          'Output only. Whether the current user can read the revisions resource of files in this shared drive.',
        ),
        'canRename?': type('boolean').describe(
          'Output only. Whether the current user can rename files or folders in this shared drive.',
        ),
        'canRenameDrive?': type('boolean').describe(
          'Output only. Whether the current user can rename this shared drive.',
        ),
        'canResetDriveRestrictions?': type('boolean').describe(
          'Output only. Whether the current user can reset the shared drive restrictions to defaults.',
        ),
        'canShare?': type('boolean').describe(
          'Output only. Whether the current user can share files or folders in this shared drive.',
        ),
        'canTrashChildren?': type('boolean').describe(
          'Output only. Whether the current user can trash children from folders in this shared drive.',
        ),
      }).describe('Output only. Capabilities the current user has on this shared drive.'),
      'colorRgb?': type('string').describe(
        'The color of this shared drive as an RGB hex string. It can only be set on a `drive.drives.update` request that does not set `themeId`.',
      ),
      'createdTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time at which the shared drive was created (RFC 3339 date-time).'),
      'hidden?': type('boolean').describe('Whether the shared drive is hidden from default view.'),
      'id?': type('string').describe(
        'Output only. The ID of this shared drive which is also the ID of the top level folder of this shared drive.',
      ),
      'kind?': type('string').describe(
        'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#drive"`.',
      ),
      'name?': type('string').describe('The name of this shared drive.'),
      'orgUnitId?': type('string').describe(
        'Output only. The organizational unit of this shared drive. This field is only populated on `drives.list` responses when the `useDomainAdminAccess` parameter is set to `true`.',
      ),
      'restrictions?': type({
        'adminManagedRestrictions?': type('boolean').describe(
          'Whether administrative privileges on this shared drive are required to modify restrictions.',
        ),
        'copyRequiresWriterPermission?': type('boolean').describe(
          'Whether the options to copy, print, or download files inside this shared drive, should be disabled for readers and commenters. When this restriction is set to `true`, it will override the similarly named field to `true` for any file inside this shared drive.',
        ),
        'domainUsersOnly?': type('boolean').describe(
          'Whether access to this shared drive and items inside this shared drive is restricted to users of the domain to which this shared drive belongs. This restriction may be overridden by other sharing policies controlled outside of this shared drive.',
        ),
        'driveMembersOnly?': type('boolean').describe(
          'Whether access to items inside this shared drive is restricted to its members.',
        ),
        'sharingFoldersRequiresOrganizerPermission?': type('boolean').describe(
          'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
        ),
      }).describe(
        "A set of restrictions that apply to this shared drive or items inside this shared drive. Note that restrictions can't be set when creating a shared drive. To add a restriction, first create a shared drive and then use `drives.update` to add restrictions.",
      ),
      'themeId?': type('string').describe(
        "The ID of the theme from which the background image and color will be set. The set of possible `driveThemes` can be retrieved from a `drive.about.get` response. When not specified on a `drive.drives.create` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set `colorRgb` or `backgroundImageFile`.",
      ),
    }),
  )
  .output(DriveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDrivesDriveId = os
  .route({
    method: 'GET',
    path: '/drives/{driveId}',
    tags: ['drives'],
    description: "Gets a shared drive's metadata by ID.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      driveId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(DriveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDrivesDriveId = os
  .route({
    method: 'DELETE',
    path: '/drives/{driveId}',
    tags: ['drives'],
    description:
      'Permanently deletes a shared drive for which the user is an `organizer`. The shared drive cannot contain any untrashed items.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      driveId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'allowItemDeletion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDrivesDriveId = os
  .route({
    method: 'PATCH',
    path: '/drives/{driveId}',
    tags: ['drives'],
    description: 'Updates the metadate for a shared drive.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      driveId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'backgroundImageFile?': type({
        'id?': type('string').describe(
          'The ID of an image file in Google Drive to use for the background image.',
        ),
        'width?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'The width of the cropped image in the closed range of 0 to 1. This value represents the width of the cropped image divided by the width of the entire image. The height is computed by applying a width to height aspect ratio of 80 to 9. The resulting image must be at least 1280 pixels wide and 144 pixels high.',
          ),
        'xCoordinate?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'The X coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the horizontal distance from the left side of the entire image to the left side of the cropping area divided by the width of the entire image.',
          ),
        'yCoordinate?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'The Y coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the vertical distance from the top side of the entire image to the top side of the cropping area divided by the height of the entire image.',
          ),
      }).describe(
        "An image file and cropping parameters from which a background image for this shared drive is set. This is a write only field; it can only be set on `drive.drives.update` requests that don't set `themeId`. When specified, all fields of the `backgroundImageFile` must be set.",
      ),
      'backgroundImageLink?': type('string').describe(
        "Output only. A short-lived link to this shared drive's background image.",
      ),
      'capabilities?': type({
        'canAddChildren?': type('boolean').describe(
          'Output only. Whether the current user can add children to folders in this shared drive.',
        ),
        'canChangeCopyRequiresWriterPermissionRestriction?': type('boolean').describe(
          'Output only. Whether the current user can change the `copyRequiresWriterPermission` restriction of this shared drive.',
        ),
        'canChangeDomainUsersOnlyRestriction?': type('boolean').describe(
          'Output only. Whether the current user can change the `domainUsersOnly` restriction of this shared drive.',
        ),
        'canChangeDriveBackground?': type('boolean').describe(
          'Output only. Whether the current user can change the background of this shared drive.',
        ),
        'canChangeDriveMembersOnlyRestriction?': type('boolean').describe(
          'Output only. Whether the current user can change the `driveMembersOnly` restriction of this shared drive.',
        ),
        'canChangeSharingFoldersRequiresOrganizerPermissionRestriction?': type('boolean').describe(
          'Output only. Whether the current user can change the `sharingFoldersRequiresOrganizerPermission` restriction of this shared drive.',
        ),
        'canComment?': type('boolean').describe(
          'Output only. Whether the current user can comment on files in this shared drive.',
        ),
        'canCopy?': type('boolean').describe(
          'Output only. Whether the current user can copy files in this shared drive.',
        ),
        'canDeleteChildren?': type('boolean').describe(
          'Output only. Whether the current user can delete children from folders in this shared drive.',
        ),
        'canDeleteDrive?': type('boolean').describe(
          'Output only. Whether the current user can delete this shared drive. Attempting to delete the shared drive may still fail if there are untrashed items inside the shared drive.',
        ),
        'canDownload?': type('boolean').describe(
          'Output only. Whether the current user can download files in this shared drive.',
        ),
        'canEdit?': type('boolean').describe(
          'Output only. Whether the current user can edit files in this shared drive',
        ),
        'canListChildren?': type('boolean').describe(
          'Output only. Whether the current user can list the children of folders in this shared drive.',
        ),
        'canManageMembers?': type('boolean').describe(
          'Output only. Whether the current user can add members to this shared drive or remove them or change their role.',
        ),
        'canReadRevisions?': type('boolean').describe(
          'Output only. Whether the current user can read the revisions resource of files in this shared drive.',
        ),
        'canRename?': type('boolean').describe(
          'Output only. Whether the current user can rename files or folders in this shared drive.',
        ),
        'canRenameDrive?': type('boolean').describe(
          'Output only. Whether the current user can rename this shared drive.',
        ),
        'canResetDriveRestrictions?': type('boolean').describe(
          'Output only. Whether the current user can reset the shared drive restrictions to defaults.',
        ),
        'canShare?': type('boolean').describe(
          'Output only. Whether the current user can share files or folders in this shared drive.',
        ),
        'canTrashChildren?': type('boolean').describe(
          'Output only. Whether the current user can trash children from folders in this shared drive.',
        ),
      }).describe('Output only. Capabilities the current user has on this shared drive.'),
      'colorRgb?': type('string').describe(
        'The color of this shared drive as an RGB hex string. It can only be set on a `drive.drives.update` request that does not set `themeId`.',
      ),
      'createdTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time at which the shared drive was created (RFC 3339 date-time).'),
      'hidden?': type('boolean').describe('Whether the shared drive is hidden from default view.'),
      'id?': type('string').describe(
        'Output only. The ID of this shared drive which is also the ID of the top level folder of this shared drive.',
      ),
      'kind?': type('string').describe(
        'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#drive"`.',
      ),
      'name?': type('string').describe('The name of this shared drive.'),
      'orgUnitId?': type('string').describe(
        'Output only. The organizational unit of this shared drive. This field is only populated on `drives.list` responses when the `useDomainAdminAccess` parameter is set to `true`.',
      ),
      'restrictions?': type({
        'adminManagedRestrictions?': type('boolean').describe(
          'Whether administrative privileges on this shared drive are required to modify restrictions.',
        ),
        'copyRequiresWriterPermission?': type('boolean').describe(
          'Whether the options to copy, print, or download files inside this shared drive, should be disabled for readers and commenters. When this restriction is set to `true`, it will override the similarly named field to `true` for any file inside this shared drive.',
        ),
        'domainUsersOnly?': type('boolean').describe(
          'Whether access to this shared drive and items inside this shared drive is restricted to users of the domain to which this shared drive belongs. This restriction may be overridden by other sharing policies controlled outside of this shared drive.',
        ),
        'driveMembersOnly?': type('boolean').describe(
          'Whether access to items inside this shared drive is restricted to its members.',
        ),
        'sharingFoldersRequiresOrganizerPermission?': type('boolean').describe(
          'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
        ),
      }).describe(
        "A set of restrictions that apply to this shared drive or items inside this shared drive. Note that restrictions can't be set when creating a shared drive. To add a restriction, first create a shared drive and then use `drives.update` to add restrictions.",
      ),
      'themeId?': type('string').describe(
        "The ID of the theme from which the background image and color will be set. The set of possible `driveThemes` can be retrieved from a `drive.about.get` response. When not specified on a `drive.drives.create` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set `colorRgb` or `backgroundImageFile`.",
      ),
    }),
  )
  .output(DriveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDrivesDriveIdHide = os
  .route({
    method: 'POST',
    path: '/drives/{driveId}/hide',
    tags: ['drives'],
    description: 'Hides a shared drive from the default view.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      driveId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(DriveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDrivesDriveIdUnhide = os
  .route({
    method: 'POST',
    path: '/drives/{driveId}/unhide',
    tags: ['drives'],
    description: 'Restores a shared drive to the default view.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      driveId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(DriveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
