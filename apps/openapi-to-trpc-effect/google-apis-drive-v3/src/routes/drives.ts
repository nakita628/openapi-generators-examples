import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DriveListSchema, DriveSchema } from '../components'

const t = initTRPC.create()

export const drivesRouter = t.router({
  getDrives: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          useDomainAdminAccess: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DriveListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrives: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          requestId: Schema.String,
          backgroundImageFile: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of an image file in Google Drive to use for the background image.',
                }),
              ),
              width: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'The width of the cropped image in the closed range of 0 to 1. This value represents the width of the cropped image divided by the width of the entire image. The height is computed by applying a width to height aspect ratio of 80 to 9. The resulting image must be at least 1280 pixels wide and 144 pixels high.',
                }),
              ),
              xCoordinate: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'The X coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the horizontal distance from the left side of the entire image to the left side of the cropping area divided by the width of the entire image.',
                }),
              ),
              yCoordinate: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'The Y coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the vertical distance from the top side of the entire image to the top side of the cropping area divided by the height of the entire image.',
                }),
              ),
            }).annotate({
              description:
                "An image file and cropping parameters from which a background image for this shared drive is set. This is a write only field; it can only be set on `drive.drives.update` requests that don't set `themeId`. When specified, all fields of the `backgroundImageFile` must be set.",
            }),
          ),
          backgroundImageLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. A short-lived link to this shared drive's background image.",
            }),
          ),
          capabilities: Schema.optionalKey(
            Schema.Struct({
              canAddChildren: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can add children to folders in this shared drive.',
                }),
              ),
              canChangeCopyRequiresWriterPermissionRestriction: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can change the `copyRequiresWriterPermission` restriction of this shared drive.',
                }),
              ),
              canChangeDomainUsersOnlyRestriction: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can change the `domainUsersOnly` restriction of this shared drive.',
                }),
              ),
              canChangeDriveBackground: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can change the background of this shared drive.',
                }),
              ),
              canChangeDriveMembersOnlyRestriction: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can change the `driveMembersOnly` restriction of this shared drive.',
                }),
              ),
              canChangeSharingFoldersRequiresOrganizerPermissionRestriction: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can change the `sharingFoldersRequiresOrganizerPermission` restriction of this shared drive.',
                }),
              ),
              canComment: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can comment on files in this shared drive.',
                }),
              ),
              canCopy: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can copy files in this shared drive.',
                }),
              ),
              canDeleteChildren: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can delete children from folders in this shared drive.',
                }),
              ),
              canDeleteDrive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can delete this shared drive. Attempting to delete the shared drive may still fail if there are untrashed items inside the shared drive.',
                }),
              ),
              canDownload: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can download files in this shared drive.',
                }),
              ),
              canEdit: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can edit files in this shared drive',
                }),
              ),
              canListChildren: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can list the children of folders in this shared drive.',
                }),
              ),
              canManageMembers: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can add members to this shared drive or remove them or change their role.',
                }),
              ),
              canReadRevisions: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can read the revisions resource of files in this shared drive.',
                }),
              ),
              canRename: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can rename files or folders in this shared drive.',
                }),
              ),
              canRenameDrive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can rename this shared drive.',
                }),
              ),
              canResetDriveRestrictions: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can reset the shared drive restrictions to defaults.',
                }),
              ),
              canShare: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can share files or folders in this shared drive.',
                }),
              ),
              canTrashChildren: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can trash children from folders in this shared drive.',
                }),
              ),
            }).annotate({
              description: 'Output only. Capabilities the current user has on this shared drive.',
            }),
          ),
          colorRgb: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The color of this shared drive as an RGB hex string. It can only be set on a `drive.drives.update` request that does not set `themeId`.',
            }),
          ),
          createdTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The time at which the shared drive was created (RFC 3339 date-time).',
            }),
          ),
          hidden: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the shared drive is hidden from default view.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The ID of this shared drive which is also the ID of the top level folder of this shared drive.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('drive#drive')),
          ).annotate({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#drive"`.',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of this shared drive.' }),
          ),
          orgUnitId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The organizational unit of this shared drive. This field is only populated on `drives.list` responses when the `useDomainAdminAccess` parameter is set to `true`.',
            }),
          ),
          restrictions: Schema.optionalKey(
            Schema.Struct({
              adminManagedRestrictions: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether administrative privileges on this shared drive are required to modify restrictions.',
                }),
              ),
              copyRequiresWriterPermission: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the options to copy, print, or download files inside this shared drive, should be disabled for readers and commenters. When this restriction is set to `true`, it will override the similarly named field to `true` for any file inside this shared drive.',
                }),
              ),
              domainUsersOnly: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether access to this shared drive and items inside this shared drive is restricted to users of the domain to which this shared drive belongs. This restriction may be overridden by other sharing policies controlled outside of this shared drive.',
                }),
              ),
              driveMembersOnly: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether access to items inside this shared drive is restricted to its members.',
                }),
              ),
              sharingFoldersRequiresOrganizerPermission: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
                }),
              ),
            }).annotate({
              description:
                "A set of restrictions that apply to this shared drive or items inside this shared drive. Note that restrictions can't be set when creating a shared drive. To add a restriction, first create a shared drive and then use `drives.update` to add restrictions.",
            }),
          ),
          themeId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of the theme from which the background image and color will be set. The set of possible `driveThemes` can be retrieved from a `drive.about.get` response. When not specified on a `drive.drives.create` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set `colorRgb` or `backgroundImageFile`.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DriveSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          driveId: Schema.String,
          useDomainAdminAccess: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DriveSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          driveId: Schema.String,
          allowItemDeletion: Schema.optionalKey(Schema.Boolean),
          useDomainAdminAccess: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          driveId: Schema.String,
          useDomainAdminAccess: Schema.optionalKey(Schema.Boolean),
          backgroundImageFile: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of an image file in Google Drive to use for the background image.',
                }),
              ),
              width: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'The width of the cropped image in the closed range of 0 to 1. This value represents the width of the cropped image divided by the width of the entire image. The height is computed by applying a width to height aspect ratio of 80 to 9. The resulting image must be at least 1280 pixels wide and 144 pixels high.',
                }),
              ),
              xCoordinate: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'The X coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the horizontal distance from the left side of the entire image to the left side of the cropping area divided by the width of the entire image.',
                }),
              ),
              yCoordinate: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'The Y coordinate of the upper left corner of the cropping area in the background image. This is a value in the closed range of 0 to 1. This value represents the vertical distance from the top side of the entire image to the top side of the cropping area divided by the height of the entire image.',
                }),
              ),
            }).annotate({
              description:
                "An image file and cropping parameters from which a background image for this shared drive is set. This is a write only field; it can only be set on `drive.drives.update` requests that don't set `themeId`. When specified, all fields of the `backgroundImageFile` must be set.",
            }),
          ),
          backgroundImageLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. A short-lived link to this shared drive's background image.",
            }),
          ),
          capabilities: Schema.optionalKey(
            Schema.Struct({
              canAddChildren: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can add children to folders in this shared drive.',
                }),
              ),
              canChangeCopyRequiresWriterPermissionRestriction: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can change the `copyRequiresWriterPermission` restriction of this shared drive.',
                }),
              ),
              canChangeDomainUsersOnlyRestriction: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can change the `domainUsersOnly` restriction of this shared drive.',
                }),
              ),
              canChangeDriveBackground: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can change the background of this shared drive.',
                }),
              ),
              canChangeDriveMembersOnlyRestriction: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can change the `driveMembersOnly` restriction of this shared drive.',
                }),
              ),
              canChangeSharingFoldersRequiresOrganizerPermissionRestriction: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can change the `sharingFoldersRequiresOrganizerPermission` restriction of this shared drive.',
                }),
              ),
              canComment: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can comment on files in this shared drive.',
                }),
              ),
              canCopy: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can copy files in this shared drive.',
                }),
              ),
              canDeleteChildren: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can delete children from folders in this shared drive.',
                }),
              ),
              canDeleteDrive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can delete this shared drive. Attempting to delete the shared drive may still fail if there are untrashed items inside the shared drive.',
                }),
              ),
              canDownload: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can download files in this shared drive.',
                }),
              ),
              canEdit: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can edit files in this shared drive',
                }),
              ),
              canListChildren: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can list the children of folders in this shared drive.',
                }),
              ),
              canManageMembers: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can add members to this shared drive or remove them or change their role.',
                }),
              ),
              canReadRevisions: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can read the revisions resource of files in this shared drive.',
                }),
              ),
              canRename: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can rename files or folders in this shared drive.',
                }),
              ),
              canRenameDrive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can rename this shared drive.',
                }),
              ),
              canResetDriveRestrictions: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can reset the shared drive restrictions to defaults.',
                }),
              ),
              canShare: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can share files or folders in this shared drive.',
                }),
              ),
              canTrashChildren: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can trash children from folders in this shared drive.',
                }),
              ),
            }).annotate({
              description: 'Output only. Capabilities the current user has on this shared drive.',
            }),
          ),
          colorRgb: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The color of this shared drive as an RGB hex string. It can only be set on a `drive.drives.update` request that does not set `themeId`.',
            }),
          ),
          createdTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The time at which the shared drive was created (RFC 3339 date-time).',
            }),
          ),
          hidden: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the shared drive is hidden from default view.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The ID of this shared drive which is also the ID of the top level folder of this shared drive.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('drive#drive')),
          ).annotate({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#drive"`.',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of this shared drive.' }),
          ),
          orgUnitId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The organizational unit of this shared drive. This field is only populated on `drives.list` responses when the `useDomainAdminAccess` parameter is set to `true`.',
            }),
          ),
          restrictions: Schema.optionalKey(
            Schema.Struct({
              adminManagedRestrictions: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether administrative privileges on this shared drive are required to modify restrictions.',
                }),
              ),
              copyRequiresWriterPermission: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the options to copy, print, or download files inside this shared drive, should be disabled for readers and commenters. When this restriction is set to `true`, it will override the similarly named field to `true` for any file inside this shared drive.',
                }),
              ),
              domainUsersOnly: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether access to this shared drive and items inside this shared drive is restricted to users of the domain to which this shared drive belongs. This restriction may be overridden by other sharing policies controlled outside of this shared drive.',
                }),
              ),
              driveMembersOnly: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether access to items inside this shared drive is restricted to its members.',
                }),
              ),
              sharingFoldersRequiresOrganizerPermission: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, only users with the organizer role can share folders. If false, users with either the organizer role or the file organizer role can share folders.',
                }),
              ),
            }).annotate({
              description:
                "A set of restrictions that apply to this shared drive or items inside this shared drive. Note that restrictions can't be set when creating a shared drive. To add a restriction, first create a shared drive and then use `drives.update` to add restrictions.",
            }),
          ),
          themeId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of the theme from which the background image and color will be set. The set of possible `driveThemes` can be retrieved from a `drive.about.get` response. When not specified on a `drive.drives.create` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set `colorRgb` or `backgroundImageFile`.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DriveSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdHide: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          driveId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DriveSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdUnhide: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          driveId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DriveSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
