import { os } from '@orpc/server'
import * as z from 'zod'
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      q: z.string().exactOptional(),
      useDomainAdminAccess: z.stringbool().exactOptional(),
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
  .output(DriveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
