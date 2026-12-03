import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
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
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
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
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      requestId: v.string(),
      backgroundImageFile: v.optional(
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The ID of an image file in Drive to use for the background image.'),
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
            "An image file and cropping parameters from which a background image for this Team Drive is set. This is a write only field; it can only be set on `drive.teamdrives.update` requests that don't set `themeId`. When specified, all fields of the `backgroundImageFile` must be set.",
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
                  'Whether the current user can change the `copyRequiresWriterPermission` restriction of this Team Drive.',
                ),
              ),
              canChangeDomainUsersOnlyRestriction: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the current user can change the `domainUsersOnly` restriction of this Team Drive.',
                ),
              ),
              canChangeSharingFoldersRequiresOrganizerPermissionRestriction: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the current user can change the `sharingFoldersRequiresOrganizerPermission` restriction of this Team Drive.',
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
                  'Whether the current user can change the `teamMembersOnly` restriction of this Team Drive.',
                ),
              ),
              canComment: v.pipe(
                v.boolean(),
                v.description('Whether the current user can comment on files in this Team Drive.'),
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
                v.description('Deprecated: Use `canDeleteChildren` or `canTrashChildren` instead.'),
                v.metadata({ deprecated: true }),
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
            'The color of this Team Drive as an RGB hex string. It can only be set on a `drive.teamdrives.update` request that does not set `themeId`.',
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
            'Identifies what kind of resource this is. Value: the fixed string `"drive#teamDrive"`.',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name of this Team Drive.'))),
      orgUnitId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The organizational unit of this shared drive. This field is only populated on `drives.list` responses when the `useDomainAdminAccess` parameter is set to `true`.',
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
                  'Whether the options to copy, print, or download files inside this Team Drive, should be disabled for readers and commenters. When this restriction is set to `true`, it will override the similarly named field to `true` for any file inside this Team Drive.',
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
            "The ID of the theme from which the background image and color will be set. The set of possible `teamDriveThemes` can be retrieved from a `drive.about.get` response. When not specified on a `drive.teamdrives.create` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set `colorRgb` or `backgroundImageFile`.",
          ),
        ),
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
    v.object({
      teamDriveId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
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
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      useDomainAdminAccess: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      teamDriveId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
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
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      teamDriveId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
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
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
                v.description('The ID of an image file in Drive to use for the background image.'),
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
            "An image file and cropping parameters from which a background image for this Team Drive is set. This is a write only field; it can only be set on `drive.teamdrives.update` requests that don't set `themeId`. When specified, all fields of the `backgroundImageFile` must be set.",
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
                  'Whether the current user can change the `copyRequiresWriterPermission` restriction of this Team Drive.',
                ),
              ),
              canChangeDomainUsersOnlyRestriction: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the current user can change the `domainUsersOnly` restriction of this Team Drive.',
                ),
              ),
              canChangeSharingFoldersRequiresOrganizerPermissionRestriction: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the current user can change the `sharingFoldersRequiresOrganizerPermission` restriction of this Team Drive.',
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
                  'Whether the current user can change the `teamMembersOnly` restriction of this Team Drive.',
                ),
              ),
              canComment: v.pipe(
                v.boolean(),
                v.description('Whether the current user can comment on files in this Team Drive.'),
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
                v.description('Deprecated: Use `canDeleteChildren` or `canTrashChildren` instead.'),
                v.metadata({ deprecated: true }),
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
            'The color of this Team Drive as an RGB hex string. It can only be set on a `drive.teamdrives.update` request that does not set `themeId`.',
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
            'Identifies what kind of resource this is. Value: the fixed string `"drive#teamDrive"`.',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name of this Team Drive.'))),
      orgUnitId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The organizational unit of this shared drive. This field is only populated on `drives.list` responses when the `useDomainAdminAccess` parameter is set to `true`.',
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
                  'Whether the options to copy, print, or download files inside this Team Drive, should be disabled for readers and commenters. When this restriction is set to `true`, it will override the similarly named field to `true` for any file inside this Team Drive.',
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
            "The ID of the theme from which the background image and color will be set. The set of possible `teamDriveThemes` can be retrieved from a `drive.about.get` response. When not specified on a `drive.teamdrives.create` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set `colorRgb` or `backgroundImageFile`.",
          ),
        ),
      ),
    }),
  )
  .output(TeamDriveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
