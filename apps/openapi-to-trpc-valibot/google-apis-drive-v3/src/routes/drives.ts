import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DriveListSchema, DriveSchema } from '../components'

const t = initTRPC.create()

export const drivesRouter = t.router({
  getDrives: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          pageToken: v.string(),
          q: v.string(),
          useDomainAdminAccess: v.boolean(),
        }),
      ),
    )
    .output(DriveListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrives: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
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
              "An image file and cropping parameters from which a background image for this shared drive is set. This is a write only field; it can only be set on `drive.drives.update` requests that don't set `themeId`. When specified, all fields of the `backgroundImageFile` must be set.",
            ),
          ),
        ),
        backgroundImageLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. A short-lived link to this shared drive's background image.",
            ),
          ),
        ),
        capabilities: v.optional(
          v.pipe(
            v.partial(
              v.object({
                canAddChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can add children to folders in this shared drive.',
                  ),
                ),
                canChangeCopyRequiresWriterPermissionRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can change the `copyRequiresWriterPermission` restriction of this shared drive.',
                  ),
                ),
                canChangeDomainUsersOnlyRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can change the `domainUsersOnly` restriction of this shared drive.',
                  ),
                ),
                canChangeDriveBackground: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can change the background of this shared drive.',
                  ),
                ),
                canChangeDriveMembersOnlyRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can change the `driveMembersOnly` restriction of this shared drive.',
                  ),
                ),
                canChangeSharingFoldersRequiresOrganizerPermissionRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can change the `sharingFoldersRequiresOrganizerPermission` restriction of this shared drive.',
                  ),
                ),
                canComment: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can comment on files in this shared drive.',
                  ),
                ),
                canCopy: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can copy files in this shared drive.',
                  ),
                ),
                canDeleteChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can delete children from folders in this shared drive.',
                  ),
                ),
                canDeleteDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can delete this shared drive. Attempting to delete the shared drive may still fail if there are untrashed items inside the shared drive.',
                  ),
                ),
                canDownload: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can download files in this shared drive.',
                  ),
                ),
                canEdit: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can edit files in this shared drive',
                  ),
                ),
                canListChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can list the children of folders in this shared drive.',
                  ),
                ),
                canManageMembers: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can add members to this shared drive or remove them or change their role.',
                  ),
                ),
                canReadRevisions: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can read the revisions resource of files in this shared drive.',
                  ),
                ),
                canRename: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can rename files or folders in this shared drive.',
                  ),
                ),
                canRenameDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can rename this shared drive.',
                  ),
                ),
                canResetDriveRestrictions: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can reset the shared drive restrictions to defaults.',
                  ),
                ),
                canShare: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can share files or folders in this shared drive.',
                  ),
                ),
                canTrashChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can trash children from folders in this shared drive.',
                  ),
                ),
              }),
            ),
            v.description('Output only. Capabilities the current user has on this shared drive.'),
          ),
        ),
        colorRgb: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The color of this shared drive as an RGB hex string. It can only be set on a `drive.drives.update` request that does not set `themeId`.',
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
              'Output only. The ID of this shared drive which is also the ID of the top level folder of this shared drive.',
            ),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'drive#drive'),
          v.description(
            'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#drive"`.',
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of this shared drive.'))),
        orgUnitId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The organizational unit of this shared drive. This field is only populated on `drives.list` responses when the `useDomainAdminAccess` parameter is set to `true`.',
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
                    'Whether the options to copy, print, or download files inside this shared drive, should be disabled for readers and commenters. When this restriction is set to `true`, it will override the similarly named field to `true` for any file inside this shared drive.',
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
              "A set of restrictions that apply to this shared drive or items inside this shared drive. Note that restrictions can't be set when creating a shared drive. To add a restriction, first create a shared drive and then use `drives.update` to add restrictions.",
            ),
          ),
        ),
        themeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ID of the theme from which the background image and color will be set. The set of possible `driveThemes` can be retrieved from a `drive.about.get` response. When not specified on a `drive.drives.create` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set `colorRgb` or `backgroundImageFile`.",
            ),
          ),
        ),
      }),
    )
    .output(DriveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        driveId: v.string(),
        useDomainAdminAccess: v.optional(v.boolean()),
      }),
    )
    .output(DriveSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        driveId: v.string(),
        allowItemDeletion: v.optional(v.boolean()),
        useDomainAdminAccess: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        driveId: v.string(),
        useDomainAdminAccess: v.optional(v.boolean()),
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
              "An image file and cropping parameters from which a background image for this shared drive is set. This is a write only field; it can only be set on `drive.drives.update` requests that don't set `themeId`. When specified, all fields of the `backgroundImageFile` must be set.",
            ),
          ),
        ),
        backgroundImageLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. A short-lived link to this shared drive's background image.",
            ),
          ),
        ),
        capabilities: v.optional(
          v.pipe(
            v.partial(
              v.object({
                canAddChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can add children to folders in this shared drive.',
                  ),
                ),
                canChangeCopyRequiresWriterPermissionRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can change the `copyRequiresWriterPermission` restriction of this shared drive.',
                  ),
                ),
                canChangeDomainUsersOnlyRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can change the `domainUsersOnly` restriction of this shared drive.',
                  ),
                ),
                canChangeDriveBackground: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can change the background of this shared drive.',
                  ),
                ),
                canChangeDriveMembersOnlyRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can change the `driveMembersOnly` restriction of this shared drive.',
                  ),
                ),
                canChangeSharingFoldersRequiresOrganizerPermissionRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can change the `sharingFoldersRequiresOrganizerPermission` restriction of this shared drive.',
                  ),
                ),
                canComment: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can comment on files in this shared drive.',
                  ),
                ),
                canCopy: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can copy files in this shared drive.',
                  ),
                ),
                canDeleteChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can delete children from folders in this shared drive.',
                  ),
                ),
                canDeleteDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can delete this shared drive. Attempting to delete the shared drive may still fail if there are untrashed items inside the shared drive.',
                  ),
                ),
                canDownload: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can download files in this shared drive.',
                  ),
                ),
                canEdit: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can edit files in this shared drive',
                  ),
                ),
                canListChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can list the children of folders in this shared drive.',
                  ),
                ),
                canManageMembers: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can add members to this shared drive or remove them or change their role.',
                  ),
                ),
                canReadRevisions: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can read the revisions resource of files in this shared drive.',
                  ),
                ),
                canRename: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can rename files or folders in this shared drive.',
                  ),
                ),
                canRenameDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can rename this shared drive.',
                  ),
                ),
                canResetDriveRestrictions: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can reset the shared drive restrictions to defaults.',
                  ),
                ),
                canShare: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can share files or folders in this shared drive.',
                  ),
                ),
                canTrashChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can trash children from folders in this shared drive.',
                  ),
                ),
              }),
            ),
            v.description('Output only. Capabilities the current user has on this shared drive.'),
          ),
        ),
        colorRgb: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The color of this shared drive as an RGB hex string. It can only be set on a `drive.drives.update` request that does not set `themeId`.',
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
              'Output only. The ID of this shared drive which is also the ID of the top level folder of this shared drive.',
            ),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'drive#drive'),
          v.description(
            'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#drive"`.',
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of this shared drive.'))),
        orgUnitId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The organizational unit of this shared drive. This field is only populated on `drives.list` responses when the `useDomainAdminAccess` parameter is set to `true`.',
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
                    'Whether the options to copy, print, or download files inside this shared drive, should be disabled for readers and commenters. When this restriction is set to `true`, it will override the similarly named field to `true` for any file inside this shared drive.',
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
              "A set of restrictions that apply to this shared drive or items inside this shared drive. Note that restrictions can't be set when creating a shared drive. To add a restriction, first create a shared drive and then use `drives.update` to add restrictions.",
            ),
          ),
        ),
        themeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ID of the theme from which the background image and color will be set. The set of possible `driveThemes` can be retrieved from a `drive.about.get` response. When not specified on a `drive.drives.create` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set `colorRgb` or `backgroundImageFile`.",
            ),
          ),
        ),
      }),
    )
    .output(DriveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdHide: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        driveId: v.string(),
      }),
    )
    .output(DriveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdUnhide: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        driveId: v.string(),
      }),
    )
    .output(DriveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
