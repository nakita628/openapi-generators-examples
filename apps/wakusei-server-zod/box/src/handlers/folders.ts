import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AppItemAssociationsSchema,
  ClassificationSchema,
  CollaborationsSchema,
  FolderFullSchema,
  ItemsSchema,
  MetadataFullSchema,
  MetadatasSchema,
  SharedLinkOtpWritableSchema,
  TrashFolderRestoredSchema,
  TrashFolderSchema,
  WatermarkSchema,
} from '../components'

export const getFoldersFolderId = os
  .route({
    method: 'GET',
    path: '/folders/{folder_id}',
    tags: ['Folders'],
    summary: 'Get folder information',
    description:
      'Retrieves details for a folder, including the first 100 entries\nin the folder.\n\nPassing `sort`, `direction`, `offset`, and `limit`\nparameters in query allows you to manage the\nlist of returned\n[folder items](https://developer.box.com/reference/resources/folder--full#param-item-collection).\n\nTo fetch more items within the folder, use the\n[Get items in a folder](https://developer.box.com/reference/get-folders-id-items) endpoint.',
    successDescription:
      'Returns a folder, including the first 100 entries in the folder.\nIf you used query parameters like\n`sort`, `direction`, `offset`, or `limit`\nthe *folder items list* will be affected accordingly.\n\nTo fetch more items within the folder, use the\n[Get items in a folder](https://developer.box.com/reference/get-folders-id-items)) endpoint.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
  })
  .input(
    z.object({
      folder_id: z.string(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      sort: z.enum(['id', 'name', 'date', 'size']).exactOptional(),
      direction: z.enum(['ASC', 'DESC']).exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(FolderFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFoldersFolderId = os
  .route({
    method: 'POST',
    path: '/folders/{folder_id}',
    tags: ['Trashed folders'],
    summary: 'Restore folder',
    description:
      'Restores a folder that has been moved to the trash.\n\nAn optional new parent ID can be provided to restore the folder to in case the\noriginal folder has been deleted.\n\nDuring this operation, part of the file tree will be locked, mainly\nthe source folder and all of its descendants, as well as the destination\nfolder.\n\nFor the duration of the operation, no other move, copy, delete, or restore\noperation can performed on any of the locked folders.',
    successStatus: 201,
    successDescription: 'Returns a folder object when the folder has been restored.',
  })
  .input(
    z.object({
      folder_id: z.string(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      name: z
        .string()
        .meta({
          description: 'An optional new name for the folder.',
          examples: ['Restored Photos'],
        })
        .exactOptional(),
      parent: z
        .intersection(
          z
            .object({
              id: z
                .string()
                .meta({ description: 'The ID of parent item.', examples: ['123'] })
                .exactOptional(),
            })
            .meta({ description: 'The parent for this item.' }),
          z
            .any()
            .meta({
              description:
                'Specifies an optional ID of a folder to restore the folder\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the folder to if the original location\nhas been deleted.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(TrashFolderRestoredSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFoldersFolderId = os
  .route({
    method: 'PUT',
    path: '/folders/{folder_id}',
    tags: ['Folders'],
    summary: 'Update folder',
    description:
      'Updates a folder. This can be also be used to move the folder,\ncreate shared links, update collaborations, and more.',
    successDescription:
      'Returns a folder object for the updated folder\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.\n\nIf the user is moving folders with a large number of items in all of\ntheir descendants, the call will be run asynchronously. If the\noperation is not completed within 10 minutes, the user will receive\na 200 OK response, and the operation will continue running.',
  })
  .input(
    z.object({
      folder_id: z.string(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The optional new name for this folder.\n\nThe following restrictions to folder names apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.\n\nFolder names must be unique within their parent folder. The name check is case-insensitive,\nso a folder named `New Folder` cannot be created in a parent folder that already contains\na folder named `new folder`.',
          examples: ['New Folder'],
        })
        .exactOptional(),
      description: z
        .string()
        .max(256)
        .meta({
          description: 'The optional description of this folder.',
          examples: ['Legal contracts for the new ACME deal'],
        })
        .exactOptional(),
      sync_state: z
        .enum(['synced', 'not_synced', 'partially_synced'])
        .meta({
          description:
            "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
          examples: ['synced'],
        })
        .exactOptional(),
      can_non_owners_invite: z
        .boolean()
        .meta({
          description:
            'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
          examples: [true],
        })
        .exactOptional(),
      parent: z
        .intersection(
          z
            .object({
              id: z
                .string()
                .meta({ description: 'The ID of parent item.', examples: ['123'] })
                .exactOptional(),
              user_id: z
                .string()
                .meta({
                  description:
                    'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
                  examples: ['12346930'],
                })
                .exactOptional(),
            })
            .meta({ description: 'The parent for this item.' }),
          z
            .any()
            .meta({
              description:
                'The parent folder for this folder. Use this to move\nthe folder or to restore it out of the trash.',
            }),
        )
        .exactOptional(),
      shared_link: z
        .intersection(
          z
            .object({
              access: z
                .enum(['open', 'company', 'collaborators'])
                .meta({
                  description:
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  examples: ['open'],
                })
                .exactOptional(),
              password: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  examples: ['do-n8t-use-this-Password'],
                })
                .exactOptional(),
              vanity_name: z
                .string()
                .meta({
                  description:
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
                  examples: ['my-shared-link'],
                })
                .exactOptional(),
              unshared_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
                  examples: ['2012-12-12T10:53:43-08:00'],
                })
                .exactOptional(),
              permissions: z
                .object({
                  can_download: z
                    .boolean()
                    .meta({
                      description:
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      examples: [true],
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              one_time_passcode: z
                .intersection(
                  SharedLinkOtpWritableSchema,
                  z
                    .any()
                    .meta({ description: 'One-time-passcode (OTP) settings for the shared link.' }),
                )
                .exactOptional(),
            })
            .meta({
              description:
                'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
            }),
          z.any().meta({ description: 'Enables the creation of a shared link for a folder.' }),
        )
        .exactOptional(),
      folder_upload_email: z
        .intersection(
          z
            .object({
              access: z
                .enum(['open', 'collaborators'])
                .meta({
                  description:
                    'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
                  examples: ['open'],
                })
                .exactOptional(),
            })
            .meta({ description: 'The Write Folder Upload Email object.' }),
          z
            .any()
            .meta({
              description:
                'Setting this object enables the upload email address.\n\nThis email address can be used by users to directly\nupload files directly to the folder via email.\n\nSetting the value to `null` will disable the email address.',
            }),
        )
        .nullable()
        .exactOptional(),
      tags: z
        .array(z.string())
        .min(1)
        .max(100)
        .meta({
          description:
            "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
          examples: [['approved']],
        })
        .exactOptional(),
      is_collaboration_restricted_to_enterprise: z
        .boolean()
        .meta({
          description:
            'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
          examples: [true],
        })
        .exactOptional(),
      collections: z
        .array(
          z
            .object({
              id: z
                .string()
                .meta({
                  description: 'The unique identifier for this object.',
                  examples: ['11446498'],
                })
                .exactOptional(),
              type: z
                .string()
                .meta({ description: 'The type for this object.', examples: ['file'] })
                .exactOptional(),
            })
            .meta({ description: 'The bare basic reference for an object.' }),
        )
        .nullable()
        .meta({
          description:
            'An array of collections to make this folder\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe folder from all collections.\n\n[1]: https://developer.box.com/reference/get-collections',
        })
        .exactOptional(),
      can_non_owners_view_collaborators: z
        .boolean()
        .meta({
          description:
            'Restricts collaborators who are not the owner of\nthis folder from viewing other collaborations on\nthis folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.\n\nWhen setting this field to `false`, it is required\nto also set `can_non_owners_invite_collaborators` to\n`false` if it has not already been set.',
          examples: [true],
        })
        .exactOptional(),
    }),
  )
  .output(FolderFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFoldersFolderId = os
  .route({
    method: 'DELETE',
    path: '/folders/{folder_id}',
    tags: ['Folders'],
    summary: 'Delete folder',
    description: 'Deletes a folder, either permanently or by moving it to\nthe trash.',
    successStatus: 204,
    successDescription:
      'Returns an empty response when the folder is successfully deleted\nor moved to the trash.',
  })
  .input(z.object({ folder_id: z.string(), recursive: z.stringbool().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoldersFolderIdAppItemAssociations = os
  .route({
    method: 'GET',
    path: '/folders/{folder_id}/app_item_associations',
    tags: ['App item associations'],
    summary: 'List folder app item associations',
    description:
      '**This is a beta feature, which means that its availability might be limited.**\nReturns all app items the folder is associated with. This includes app items\nassociated with ancestors of the folder. Assuming the context user has access\nto the folder, the type/ids are revealed even if the context user does not\nhave **View** permission on the app item.',
    successDescription:
      'Returns a collection of app item objects. If there are no\napp items on this folder an empty collection will be returned.\nThis list includes app items on ancestors of this folder.',
  })
  .input(
    z.object({
      folder_id: z.string(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      marker: z.string().exactOptional(),
      application_type: z.string().exactOptional(),
    }),
  )
  .output(AppItemAssociationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoldersFolderIdItems = os
  .route({
    method: 'GET',
    path: '/folders/{folder_id}/items',
    tags: ['Folders'],
    summary: 'List items in folder',
    description:
      'Retrieves a page of items in a folder. These items can be files,\nfolders, and web links.\n\nTo request more information about the folder itself, like its size,\nuse the [Get a folder](https://developer.box.com/reference/get-folders-id) endpoint instead.',
    successDescription:
      'Returns a collection of files, folders, and web links contained in a folder.',
  })
  .input(
    z.object({
      folder_id: z.string(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      usemarker: z.stringbool().exactOptional(),
      marker: z.string().exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      sort: z.enum(['id', 'name', 'date', 'size']).exactOptional(),
      direction: z.enum(['ASC', 'DESC']).exactOptional(),
    }),
  )
  .output(ItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFolders = os
  .route({
    method: 'POST',
    path: '/folders',
    tags: ['Folders'],
    summary: 'Create folder',
    description: 'Creates a new empty folder within the specified parent folder.',
    successStatus: 201,
    successDescription:
      'Returns a folder object.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
  })
  .input(
    z.object({
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'The name for the new folder.\n\nThe following restrictions to folder names apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.\n\nFolder names must be unique within their parent folder. The name check is case-insensitive,\nso a folder named `New Folder` cannot be created in a parent folder that already contains\na folder named `new folder`.',
          examples: ['New Folder'],
        }),
      parent: z
        .object({
          id: z.string().meta({ description: 'The ID of parent folder.', examples: ['0'] }),
        })
        .meta({ description: 'The parent folder to create the new folder within.' }),
      folder_upload_email: z
        .intersection(
          z
            .object({
              access: z
                .enum(['open', 'collaborators'])
                .meta({
                  description:
                    'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
                  examples: ['open'],
                })
                .exactOptional(),
            })
            .meta({ description: 'The Write Folder Upload Email object.' }),
          z
            .any()
            .meta({
              description:
                'Setting this object enables the upload email address.\n\nThis email address can be used by users to directly\nupload files directly to the folder via email.',
            }),
        )
        .exactOptional(),
      sync_state: z
        .enum(['synced', 'not_synced', 'partially_synced'])
        .meta({
          description:
            "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
          examples: ['synced'],
        })
        .exactOptional(),
    }),
  )
  .output(FolderFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFoldersFolderIdCopy = os
  .route({
    method: 'POST',
    path: '/folders/{folder_id}/copy',
    tags: ['Folders'],
    summary: 'Copy folder',
    description:
      'Creates a copy of a folder within a destination folder.\n\nThe original folder will not be changed.',
    successStatus: 201,
    successDescription:
      'Returns a new folder object representing the copied folder.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
  })
  .input(
    z.object({
      folder_id: z.string(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'An optional new name for the copied folder.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), as well as names with trailing spaces are\nprohibited.\n\nAdditionally, the names `.` and `..` are\nnot allowed either.',
          examples: ['New Folder'],
        })
        .exactOptional(),
      parent: z
        .object({
          id: z.string().meta({ description: 'The ID of parent folder.', examples: ['0'] }),
        })
        .meta({ description: 'The destination folder to copy the folder to.' }),
    }),
  )
  .output(FolderFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoldersFolderIdCollaborations = os
  .route({
    method: 'GET',
    path: '/folders/{folder_id}/collaborations',
    tags: ['Collaborations (List)'],
    summary: 'List folder collaborations',
    description:
      'Retrieves a list of pending and active collaborations for a\nfolder. This returns all the users that have access to the folder\nor have been invited to the folder.',
    successDescription:
      'Returns a collection of collaboration objects. If there are no\ncollaborations on this folder an empty collection will be returned.\n\nThis list includes pending collaborations, for which the `status`\nis set to `pending`, indicating invitations that have been sent but not\nyet accepted.',
  })
  .input(
    z.object({
      folder_id: z.string(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      marker: z.string().exactOptional(),
    }),
  )
  .output(CollaborationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoldersFolderIdTrash = os
  .route({
    method: 'GET',
    path: '/folders/{folder_id}/trash',
    tags: ['Trashed folders'],
    summary: 'Get trashed folder',
    description:
      'Retrieves a folder that has been moved to the trash.\n\nPlease note that only if the folder itself has been moved to the\ntrash can it be retrieved with this API call. If instead one of\nits parent folders was moved to the trash, only that folder\ncan be inspected using the\n[`GET /folders/:id/trash`](https://developer.box.com/reference/get-folders-id-trash) API.\n\nTo list all items that have been moved to the trash, please\nuse the [`GET /folders/trash/items`](https://developer.box.com/reference/get-folders-trash-items/)\nAPI.',
    successDescription:
      'Returns the folder that was trashed,\nincluding information about when the it\nwas moved to the trash.',
  })
  .input(
    z.object({
      folder_id: z.string(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(TrashFolderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFoldersFolderIdTrash = os
  .route({
    method: 'DELETE',
    path: '/folders/{folder_id}/trash',
    tags: ['Trashed folders'],
    summary: 'Permanently remove folder',
    description:
      'Permanently deletes a folder that is in the trash.\nThis action cannot be undone.',
    successStatus: 204,
    successDescription: 'Returns an empty response when the folder was\npermanently deleted.',
  })
  .input(z.object({ folder_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoldersFolderIdMetadata = os
  .route({
    method: 'GET',
    path: '/folders/{folder_id}/metadata',
    tags: ['Metadata instances (Folders)'],
    summary: 'List metadata instances on folder',
    description:
      'Retrieves all metadata for a given folder. This can not be used on the root\nfolder with ID `0`.',
    successDescription:
      'Returns all the metadata associated with a folder.\n\nThis API does not support pagination and will therefore always return\nall of the metadata associated to the folder.',
  })
  .input(z.object({ folder_id: z.string(), view: z.string().exactOptional() }))
  .output(MetadatasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo = os
  .route({
    method: 'GET',
    path: '/folders/{folder_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    tags: ['Classifications on folders'],
    summary: 'Get classification on folder',
    description:
      'Retrieves the classification metadata instance that\nhas been applied to a folder.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/folders/:id/enterprise_12345/securityClassification-6VMVochwUWo`.',
    successDescription:
      'Returns an instance of the `securityClassification` metadata\ntemplate, which contains a `Box__Security__Classification__Key`\nfield that lists all the classifications available to this\nenterprise.',
  })
  .input(z.object({ folder_id: z.string() }))
  .output(ClassificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo = os
  .route({
    method: 'POST',
    path: '/folders/{folder_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    tags: ['Classifications on folders'],
    summary: 'Add classification to folder',
    description:
      'Adds a classification to a folder by specifying the label of the\nclassification to add.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/folders/:id/enterprise_12345/securityClassification-6VMVochwUWo`.',
    successStatus: 201,
    successDescription:
      'Returns the classification template instance\nthat was applied to the folder.',
  })
  .input(
    z.object({
      folder_id: z.string(),
      Box__Security__Classification__Key: z
        .string()
        .meta({
          description:
            'The name of the classification to apply to this folder.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
          examples: ['Sensitive'],
        })
        .exactOptional(),
    }),
  )
  .output(ClassificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo = os
  .route({
    method: 'PUT',
    path: '/folders/{folder_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    tags: ['Classifications on folders'],
    summary: 'Update classification on folder',
    description:
      'Updates a classification on a folder.\n\nThe classification can only be updated if a classification has already been\napplied to the folder before. When editing classifications, only values are\ndefined for the enterprise will be accepted.',
    successDescription: 'Returns the updated classification metadata template instance.',
  })
  .input(z.object({ folder_id: z.string() }))
  .output(ClassificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo = os
  .route({
    method: 'DELETE',
    path: '/folders/{folder_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    tags: ['Classifications on folders'],
    summary: 'Remove classification from folder',
    description:
      'Removes any classifications from a folder.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/folders/:id/enterprise_12345/securityClassification-6VMVochwUWo`.',
    successStatus: 204,
    successDescription:
      'Returns an empty response when the classification is\nsuccessfully deleted.',
  })
  .input(z.object({ folder_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoldersFolderIdMetadataScopeTemplateKey = os
  .route({
    method: 'GET',
    path: '/folders/{folder_id}/metadata/{scope}/{template_key}',
    tags: ['Metadata instances (Folders)'],
    summary: 'Get metadata instance on folder',
    description:
      'Retrieves the instance of a metadata template that has been applied to a\nfolder. This can not be used on the root folder with ID `0`.',
    successStatus: 201,
    successDescription:
      'An instance of the metadata template that includes\nadditional "key:value" pairs defined by the user or\nan application.',
  })
  .input(
    z.object({
      folder_id: z.string(),
      scope: z.enum(['global', 'enterprise']),
      template_key: z.string(),
    }),
  )
  .output(MetadataFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFoldersFolderIdMetadataScopeTemplateKey = os
  .route({
    method: 'POST',
    path: '/folders/{folder_id}/metadata/{scope}/{template_key}',
    tags: ['Metadata instances (Folders)'],
    summary: 'Create metadata instance on folder',
    description:
      'Applies an instance of a metadata template to a folder.\n\nIn most cases only values that are present in the metadata template\nwill be accepted, except for the `global.properties` template which accepts\nany key-value pair.\n\nTo display the metadata template in the Box web app the enterprise needs to be\nconfigured to enable **Cascading Folder Level Metadata** for the user in the\nadmin console.',
    successStatus: 201,
    successDescription:
      'Returns the instance of the template that was applied to the folder,\nincluding the data that was applied to the template.',
  })
  .input(
    z.object({
      folder_id: z.string(),
      scope: z.enum(['global', 'enterprise']),
      template_key: z.string(),
    }),
  )
  .output(MetadataFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFoldersFolderIdMetadataScopeTemplateKey = os
  .route({
    method: 'PUT',
    path: '/folders/{folder_id}/metadata/{scope}/{template_key}',
    tags: ['Metadata instances (Folders)'],
    summary: 'Update metadata instance on folder',
    description:
      'Updates a piece of metadata on a folder.\n\nThe metadata instance can only be updated if the template has already been\napplied to the folder before. When editing metadata, only values that match\nthe metadata template schema will be accepted.\n\nThe update is applied atomically. If any errors occur during the\napplication of the operations, the metadata instance will not be changed.',
    successDescription:
      'Returns the updated metadata template instance, with the\ncustom template data included.',
  })
  .input(
    z.object({
      folder_id: z.string(),
      scope: z.enum(['global', 'enterprise']),
      template_key: z.string(),
    }),
  )
  .output(MetadataFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFoldersFolderIdMetadataScopeTemplateKey = os
  .route({
    method: 'DELETE',
    path: '/folders/{folder_id}/metadata/{scope}/{template_key}',
    tags: ['Metadata instances (Folders)'],
    summary: 'Remove metadata instance from folder',
    description: 'Deletes a piece of folder metadata.',
    successStatus: 204,
    successDescription: 'Returns an empty response when the metadata is\nsuccessfully deleted.',
  })
  .input(
    z.object({
      folder_id: z.string(),
      scope: z.enum(['global', 'enterprise']),
      template_key: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoldersTrashItems = os
  .route({
    method: 'GET',
    path: '/folders/trash/items',
    tags: ['Trashed items'],
    summary: 'List trashed items',
    description:
      'Retrieves the files and folders that have been moved\nto the trash.\n\nAny attribute in the full files or folders objects can be passed\nin with the `fields` parameter to retrieve those specific\nattributes that are not returned by default.\n\nThis endpoint defaults to use offset-based pagination, yet also supports\nmarker-based pagination using the `marker` parameter.  \n\nThe number of entries returned may be less than `total_count`. For example, if a user deletes items from a shared folder and is later removed as a collaborator, those deleted items will no longer appear in this endpoint’s results, even though they are still included in `total_count`.',
    successDescription: 'Returns a list of items that have been deleted.',
  })
  .input(
    z.object({
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      usemarker: z.stringbool().exactOptional(),
      marker: z.string().exactOptional(),
      direction: z.enum(['ASC', 'DESC']).exactOptional(),
      sort: z.enum(['name', 'date', 'size']).exactOptional(),
    }),
  )
  .output(ItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoldersFolderIdWatermark = os
  .route({
    method: 'GET',
    path: '/folders/{folder_id}/watermark',
    tags: ['Watermarks (Folders)'],
    summary: 'Get watermark for folder',
    description: 'Retrieve the watermark for a folder.',
    successDescription:
      'Returns an object containing information about the\nwatermark associated for to this folder.',
  })
  .input(z.object({ folder_id: z.string() }))
  .output(WatermarkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFoldersFolderIdWatermark = os
  .route({
    method: 'PUT',
    path: '/folders/{folder_id}/watermark',
    tags: ['Watermarks (Folders)'],
    summary: 'Apply watermark to folder',
    description: 'Applies or update a watermark on a folder.',
    successDescription:
      'Returns an updated watermark if a watermark already\nexisted on this folder.',
  })
  .input(
    z.object({
      folder_id: z.string(),
      watermark: z
        .object({
          imprint: z
            .literal('default')
            .meta({
              description: 'The type of watermark to apply.\n\nCurrently only supports one option.',
              examples: ['default'],
            }),
        })
        .meta({ description: 'The watermark to imprint on the folder.' }),
    }),
  )
  .output(WatermarkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFoldersFolderIdWatermark = os
  .route({
    method: 'DELETE',
    path: '/folders/{folder_id}/watermark',
    tags: ['Watermarks (Folders)'],
    summary: 'Remove watermark from folder',
    description: 'Removes the watermark from a folder.',
    successStatus: 204,
    successDescription:
      'An empty response will be returned when the watermark\nwas successfully deleted.',
  })
  .input(z.object({ folder_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoldersFolderIdGetSharedLink = os
  .route({
    method: 'GET',
    path: '/folders/{folder_id}#get_shared_link',
    tags: ['Shared links (Folders)'],
    summary: 'Get shared link for folder',
    description: 'Gets the information for a shared link on a folder.',
    successDescription:
      'Returns the base representation of a folder with the\nadditional shared link information.',
  })
  .input(z.object({ folder_id: z.string(), fields: z.string() }))
  .output(FolderFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFoldersFolderIdAddSharedLink = os
  .route({
    method: 'PUT',
    path: '/folders/{folder_id}#add_shared_link',
    tags: ['Shared links (Folders)'],
    summary: 'Add shared link to folder',
    description: 'Adds a shared link to a folder.',
    successDescription:
      'Returns the base representation of a folder with a new shared\nlink attached.',
  })
  .input(
    z.object({
      folder_id: z.string(),
      fields: z.string(),
      shared_link: z
        .object({
          access: z
            .enum(['open', 'company', 'collaborators'])
            .meta({
              description:
                'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
              examples: ['open'],
            })
            .exactOptional(),
          password: z
            .string()
            .nullable()
            .meta({
              description:
                'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
              examples: ['do-n8t-use-this-Password'],
            })
            .exactOptional(),
          vanity_name: z
            .string()
            .min(12)
            .meta({
              description:
                'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
              examples: ['my-shared-link'],
            })
            .exactOptional(),
          unshared_at: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
              examples: ['2012-12-12T10:53:43-08:00'],
            })
            .exactOptional(),
          permissions: z
            .object({
              can_download: z
                .boolean()
                .meta({
                  description:
                    'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                  examples: [true],
                })
                .exactOptional(),
              can_preview: z
                .boolean()
                .meta({
                  description:
                    'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                  examples: [true],
                })
                .exactOptional(),
              can_edit: z
                .boolean()
                .meta({
                  description:
                    'This value can only be `false` for items\nwith a `type` of `folder`.',
                  examples: [false],
                })
                .exactOptional(),
            })
            .exactOptional(),
          one_time_passcode: z
            .intersection(
              SharedLinkOtpWritableSchema,
              z
                .any()
                .meta({ description: 'One-time-passcode (OTP) settings for the shared link.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The settings for the shared link to create on the folder.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
        })
        .exactOptional(),
    }),
  )
  .output(FolderFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFoldersFolderIdUpdateSharedLink = os
  .route({
    method: 'PUT',
    path: '/folders/{folder_id}#update_shared_link',
    tags: ['Shared links (Folders)'],
    summary: 'Update shared link on folder',
    description: 'Updates a shared link on a folder.',
    successDescription:
      'Returns a basic representation of the folder, with the updated shared\nlink attached.',
  })
  .input(
    z.object({
      folder_id: z.string(),
      fields: z.string(),
      shared_link: z
        .object({
          access: z
            .enum(['open', 'company', 'collaborators'])
            .meta({
              description:
                'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
              examples: ['open'],
            })
            .exactOptional(),
          password: z
            .string()
            .meta({
              description:
                'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
              examples: ['do-n8t-use-this-Password'],
            })
            .exactOptional(),
          vanity_name: z
            .string()
            .min(12)
            .meta({
              description:
                'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
              examples: ['my-shared-link'],
            })
            .exactOptional(),
          unshared_at: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
              examples: ['2012-12-12T10:53:43-08:00'],
            })
            .exactOptional(),
          permissions: z
            .object({
              can_download: z
                .boolean()
                .meta({
                  description:
                    'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                  examples: [true],
                })
                .exactOptional(),
              can_preview: z
                .boolean()
                .meta({
                  description:
                    'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                  examples: [true],
                })
                .exactOptional(),
              can_edit: z
                .boolean()
                .meta({
                  description:
                    'This value can only be `false` for items\nwith a `type` of `folder`.',
                  examples: [false],
                })
                .exactOptional(),
            })
            .exactOptional(),
          one_time_passcode: z
            .intersection(
              SharedLinkOtpWritableSchema,
              z
                .any()
                .meta({ description: 'One-time-passcode (OTP) settings for the shared link.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The settings for the shared link to update.' })
        .exactOptional(),
    }),
  )
  .output(FolderFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFoldersFolderIdRemoveSharedLink = os
  .route({
    method: 'PUT',
    path: '/folders/{folder_id}#remove_shared_link',
    tags: ['Shared links (Folders)'],
    summary: 'Remove shared link from folder',
    description: 'Removes a shared link from a folder.',
    successDescription: 'Returns a basic representation of a folder, with the shared link removed.',
  })
  .input(
    z.object({
      folder_id: z.string(),
      fields: z.string(),
      shared_link: z
        .object({})
        .nullable()
        .meta({
          description:
            'By setting this value to `null`, the shared link\nis removed from the folder.',
          examples: [null],
        })
        .exactOptional(),
    }),
  )
  .output(FolderFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
