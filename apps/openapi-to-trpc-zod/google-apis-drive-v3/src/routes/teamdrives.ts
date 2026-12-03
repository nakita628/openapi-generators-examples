import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TeamDriveListSchema, TeamDriveSchema } from '../components'

const t = initTRPC.create()

export const teamdrivesRouter = t.router({
  getTeamdrives: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z.int().min(1).max(100).exactOptional(),
        pageToken: z.string().exactOptional(),
        q: z.string().exactOptional(),
        useDomainAdminAccess: z.boolean().exactOptional(),
      }),
    )
    .output(TeamDriveListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamdrives: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .output(TeamDriveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamdrivesTeamDriveId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        teamDriveId: z.string(),
        useDomainAdminAccess: z.boolean().exactOptional(),
      }),
    )
    .output(TeamDriveSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamdrivesTeamDriveId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        teamDriveId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamdrivesTeamDriveId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        teamDriveId: z.string(),
        useDomainAdminAccess: z.boolean().exactOptional(),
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
    .output(TeamDriveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
