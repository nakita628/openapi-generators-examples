import { os } from '@orpc/server'
import { type } from 'arktype'
import { TeamDriveListSchema, TeamDriveSchema } from '../components'

export const getTeamdrives = os
  .route({
    method: 'GET',
    path: '/teamdrives',
    tags: ['teamdrives'],
    description: 'Deprecated: Use `drives.list` instead.',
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
  .output(TeamDriveListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamdrives = os
  .route({
    method: 'POST',
    path: '/teamdrives',
    tags: ['teamdrives'],
    description: 'Deprecated: Use `drives.create` instead.',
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
          'The ID of an image file in Drive to use for the background image.',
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
        "An image file and cropping parameters from which a background image for this Team Drive is set. This is a write only field; it can only be set on `drive.teamdrives.update` requests that don't set `themeId`. When specified, all fields of the `backgroundImageFile` must be set.",
      ),
      'backgroundImageLink?': type('string').describe(
        "A short-lived link to this Team Drive's background image.",
      ),
      'capabilities?': type({
        'canAddChildren?': type('boolean').describe(
          'Whether the current user can add children to folders in this Team Drive.',
        ),
        'canChangeCopyRequiresWriterPermissionRestriction?': type('boolean').describe(
          'Whether the current user can change the `copyRequiresWriterPermission` restriction of this Team Drive.',
        ),
        'canChangeDomainUsersOnlyRestriction?': type('boolean').describe(
          'Whether the current user can change the `domainUsersOnly` restriction of this Team Drive.',
        ),
        'canChangeSharingFoldersRequiresOrganizerPermissionRestriction?': type('boolean').describe(
          'Whether the current user can change the `sharingFoldersRequiresOrganizerPermission` restriction of this Team Drive.',
        ),
        'canChangeTeamDriveBackground?': type('boolean').describe(
          'Whether the current user can change the background of this Team Drive.',
        ),
        'canChangeTeamMembersOnlyRestriction?': type('boolean').describe(
          'Whether the current user can change the `teamMembersOnly` restriction of this Team Drive.',
        ),
        'canComment?': type('boolean').describe(
          'Whether the current user can comment on files in this Team Drive.',
        ),
        'canCopy?': type('boolean').describe(
          'Whether the current user can copy files in this Team Drive.',
        ),
        'canDeleteChildren?': type('boolean').describe(
          'Whether the current user can delete children from folders in this Team Drive.',
        ),
        'canDeleteTeamDrive?': type('boolean').describe(
          'Whether the current user can delete this Team Drive. Attempting to delete the Team Drive may still fail if there are untrashed items inside the Team Drive.',
        ),
        'canDownload?': type('boolean').describe(
          'Whether the current user can download files in this Team Drive.',
        ),
        'canEdit?': type('boolean').describe(
          'Whether the current user can edit files in this Team Drive',
        ),
        'canListChildren?': type('boolean').describe(
          'Whether the current user can list the children of folders in this Team Drive.',
        ),
        'canManageMembers?': type('boolean').describe(
          'Whether the current user can add members to this Team Drive or remove them or change their role.',
        ),
        'canReadRevisions?': type('boolean').describe(
          'Whether the current user can read the revisions resource of files in this Team Drive.',
        ),
        'canRemoveChildren?': type('boolean').describe(
          'Deprecated: Use `canDeleteChildren` or `canTrashChildren` instead.',
        ),
        'canRename?': type('boolean').describe(
          'Whether the current user can rename files or folders in this Team Drive.',
        ),
        'canRenameTeamDrive?': type('boolean').describe(
          'Whether the current user can rename this Team Drive.',
        ),
        'canResetTeamDriveRestrictions?': type('boolean').describe(
          'Whether the current user can reset the Team Drive restrictions to defaults.',
        ),
        'canShare?': type('boolean').describe(
          'Whether the current user can share files or folders in this Team Drive.',
        ),
        'canTrashChildren?': type('boolean').describe(
          'Whether the current user can trash children from folders in this Team Drive.',
        ),
      }).describe('Capabilities the current user has on this Team Drive.'),
      'colorRgb?': type('string').describe(
        'The color of this Team Drive as an RGB hex string. It can only be set on a `drive.teamdrives.update` request that does not set `themeId`.',
      ),
      'createdTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time at which the Team Drive was created (RFC 3339 date-time).'),
      'id?': type('string').describe(
        'The ID of this Team Drive which is also the ID of the top level folder of this Team Drive.',
      ),
      'kind?': type('string').describe(
        'Identifies what kind of resource this is. Value: the fixed string `"drive#teamDrive"`.',
      ),
      'name?': type('string').describe('The name of this Team Drive.'),
      'orgUnitId?': type('string').describe(
        'The organizational unit of this shared drive. This field is only populated on `drives.list` responses when the `useDomainAdminAccess` parameter is set to `true`.',
      ),
      'restrictions?': type({
        'adminManagedRestrictions?': type('boolean').describe(
          'Whether administrative privileges on this Team Drive are required to modify restrictions.',
        ),
        'copyRequiresWriterPermission?': type('boolean').describe(
          'Whether the options to copy, print, or download files inside this Team Drive, should be disabled for readers and commenters. When this restriction is set to `true`, it will override the similarly named field to `true` for any file inside this Team Drive.',
        ),
        'domainUsersOnly?': type('boolean').describe(
          'Whether access to this Team Drive and items inside this Team Drive is restricted to users of the domain to which this Team Drive belongs. This restriction may be overridden by other sharing policies controlled outside of this Team Drive.',
        ),
        'sharingFoldersRequiresOrganizerPermission?': type('boolean').describe(
          'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
        ),
        'teamMembersOnly?': type('boolean').describe(
          'Whether access to items inside this Team Drive is restricted to members of this Team Drive.',
        ),
      }).describe(
        'A set of restrictions that apply to this Team Drive or items inside this Team Drive.',
      ),
      'themeId?': type('string').describe(
        "The ID of the theme from which the background image and color will be set. The set of possible `teamDriveThemes` can be retrieved from a `drive.about.get` response. When not specified on a `drive.teamdrives.create` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set `colorRgb` or `backgroundImageFile`.",
      ),
    }),
  )
  .output(TeamDriveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamdrivesTeamDriveId = os
  .route({
    method: 'GET',
    path: '/teamdrives/{teamDriveId}',
    tags: ['teamdrives'],
    description: 'Deprecated: Use `drives.get` instead.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      teamDriveId: type('string'),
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
  .output(TeamDriveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamdrivesTeamDriveId = os
  .route({
    method: 'DELETE',
    path: '/teamdrives/{teamDriveId}',
    tags: ['teamdrives'],
    description: 'Deprecated: Use `drives.delete` instead.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      teamDriveId: type('string'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamdrivesTeamDriveId = os
  .route({
    method: 'PATCH',
    path: '/teamdrives/{teamDriveId}',
    tags: ['teamdrives'],
    description: 'Deprecated: Use `drives.update` instead.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      teamDriveId: type('string'),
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
          'The ID of an image file in Drive to use for the background image.',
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
        "An image file and cropping parameters from which a background image for this Team Drive is set. This is a write only field; it can only be set on `drive.teamdrives.update` requests that don't set `themeId`. When specified, all fields of the `backgroundImageFile` must be set.",
      ),
      'backgroundImageLink?': type('string').describe(
        "A short-lived link to this Team Drive's background image.",
      ),
      'capabilities?': type({
        'canAddChildren?': type('boolean').describe(
          'Whether the current user can add children to folders in this Team Drive.',
        ),
        'canChangeCopyRequiresWriterPermissionRestriction?': type('boolean').describe(
          'Whether the current user can change the `copyRequiresWriterPermission` restriction of this Team Drive.',
        ),
        'canChangeDomainUsersOnlyRestriction?': type('boolean').describe(
          'Whether the current user can change the `domainUsersOnly` restriction of this Team Drive.',
        ),
        'canChangeSharingFoldersRequiresOrganizerPermissionRestriction?': type('boolean').describe(
          'Whether the current user can change the `sharingFoldersRequiresOrganizerPermission` restriction of this Team Drive.',
        ),
        'canChangeTeamDriveBackground?': type('boolean').describe(
          'Whether the current user can change the background of this Team Drive.',
        ),
        'canChangeTeamMembersOnlyRestriction?': type('boolean').describe(
          'Whether the current user can change the `teamMembersOnly` restriction of this Team Drive.',
        ),
        'canComment?': type('boolean').describe(
          'Whether the current user can comment on files in this Team Drive.',
        ),
        'canCopy?': type('boolean').describe(
          'Whether the current user can copy files in this Team Drive.',
        ),
        'canDeleteChildren?': type('boolean').describe(
          'Whether the current user can delete children from folders in this Team Drive.',
        ),
        'canDeleteTeamDrive?': type('boolean').describe(
          'Whether the current user can delete this Team Drive. Attempting to delete the Team Drive may still fail if there are untrashed items inside the Team Drive.',
        ),
        'canDownload?': type('boolean').describe(
          'Whether the current user can download files in this Team Drive.',
        ),
        'canEdit?': type('boolean').describe(
          'Whether the current user can edit files in this Team Drive',
        ),
        'canListChildren?': type('boolean').describe(
          'Whether the current user can list the children of folders in this Team Drive.',
        ),
        'canManageMembers?': type('boolean').describe(
          'Whether the current user can add members to this Team Drive or remove them or change their role.',
        ),
        'canReadRevisions?': type('boolean').describe(
          'Whether the current user can read the revisions resource of files in this Team Drive.',
        ),
        'canRemoveChildren?': type('boolean').describe(
          'Deprecated: Use `canDeleteChildren` or `canTrashChildren` instead.',
        ),
        'canRename?': type('boolean').describe(
          'Whether the current user can rename files or folders in this Team Drive.',
        ),
        'canRenameTeamDrive?': type('boolean').describe(
          'Whether the current user can rename this Team Drive.',
        ),
        'canResetTeamDriveRestrictions?': type('boolean').describe(
          'Whether the current user can reset the Team Drive restrictions to defaults.',
        ),
        'canShare?': type('boolean').describe(
          'Whether the current user can share files or folders in this Team Drive.',
        ),
        'canTrashChildren?': type('boolean').describe(
          'Whether the current user can trash children from folders in this Team Drive.',
        ),
      }).describe('Capabilities the current user has on this Team Drive.'),
      'colorRgb?': type('string').describe(
        'The color of this Team Drive as an RGB hex string. It can only be set on a `drive.teamdrives.update` request that does not set `themeId`.',
      ),
      'createdTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time at which the Team Drive was created (RFC 3339 date-time).'),
      'id?': type('string').describe(
        'The ID of this Team Drive which is also the ID of the top level folder of this Team Drive.',
      ),
      'kind?': type('string').describe(
        'Identifies what kind of resource this is. Value: the fixed string `"drive#teamDrive"`.',
      ),
      'name?': type('string').describe('The name of this Team Drive.'),
      'orgUnitId?': type('string').describe(
        'The organizational unit of this shared drive. This field is only populated on `drives.list` responses when the `useDomainAdminAccess` parameter is set to `true`.',
      ),
      'restrictions?': type({
        'adminManagedRestrictions?': type('boolean').describe(
          'Whether administrative privileges on this Team Drive are required to modify restrictions.',
        ),
        'copyRequiresWriterPermission?': type('boolean').describe(
          'Whether the options to copy, print, or download files inside this Team Drive, should be disabled for readers and commenters. When this restriction is set to `true`, it will override the similarly named field to `true` for any file inside this Team Drive.',
        ),
        'domainUsersOnly?': type('boolean').describe(
          'Whether access to this Team Drive and items inside this Team Drive is restricted to users of the domain to which this Team Drive belongs. This restriction may be overridden by other sharing policies controlled outside of this Team Drive.',
        ),
        'sharingFoldersRequiresOrganizerPermission?': type('boolean').describe(
          'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
        ),
        'teamMembersOnly?': type('boolean').describe(
          'Whether access to items inside this Team Drive is restricted to members of this Team Drive.',
        ),
      }).describe(
        'A set of restrictions that apply to this Team Drive or items inside this Team Drive.',
      ),
      'themeId?': type('string').describe(
        "The ID of the theme from which the background image and color will be set. The set of possible `teamDriveThemes` can be retrieved from a `drive.about.get` response. When not specified on a `drive.teamdrives.create` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set `colorRgb` or `backgroundImageFile`.",
      ),
    }),
  )
  .output(TeamDriveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
