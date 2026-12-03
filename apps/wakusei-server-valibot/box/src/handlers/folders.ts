import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      folder_id: v.string(),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      sort: v.optional(v.picklist(['id', 'name', 'date', 'size'])),
      direction: v.optional(v.picklist(['ASC', 'DESC'])),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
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
    v.object({
      folder_id: v.string(),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('An optional new name for the folder.'),
          v.metadata({ examples: ['Restored Photos'] }),
        ),
      ),
      parent: v.optional(
        v.intersect([
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The ID of parent item.'),
                  v.metadata({ examples: ['123'] }),
                ),
              }),
            ),
            v.description('The parent for this item.'),
          ),
          v.pipe(
            v.any(),
            v.description(
              'Specifies an optional ID of a folder to restore the folder\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the folder to if the original location\nhas been deleted.',
            ),
          ),
        ]),
      ),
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
    v.object({
      folder_id: v.string(),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The optional new name for this folder.\n\nThe following restrictions to folder names apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.\n\nFolder names must be unique within their parent folder. The name check is case-insensitive,\nso a folder named `New Folder` cannot be created in a parent folder that already contains\na folder named `new folder`.',
          ),
          v.metadata({ examples: ['New Folder'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The optional description of this folder.'),
          v.metadata({ examples: ['Legal contracts for the new ACME deal'] }),
        ),
      ),
      sync_state: v.optional(
        v.pipe(
          v.picklist(['synced', 'not_synced', 'partially_synced']),
          v.description(
            "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
          ),
          v.metadata({ examples: ['synced'] }),
        ),
      ),
      can_non_owners_invite: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      parent: v.optional(
        v.intersect([
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The ID of parent item.'),
                  v.metadata({ examples: ['123'] }),
                ),
                user_id: v.pipe(
                  v.string(),
                  v.description(
                    'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
                  ),
                  v.metadata({ examples: ['12346930'] }),
                ),
              }),
            ),
            v.description('The parent for this item.'),
          ),
          v.pipe(
            v.any(),
            v.description(
              'The parent folder for this folder. Use this to move\nthe folder or to restore it out of the trash.',
            ),
          ),
        ]),
      ),
      shared_link: v.optional(
        v.intersect([
          v.pipe(
            v.partial(
              v.object({
                access: v.pipe(
                  v.picklist(['open', 'company', 'collaborators']),
                  v.description(
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  ),
                  v.metadata({ examples: ['open'] }),
                ),
                password: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  ),
                  v.metadata({ examples: ['do-n8t-use-this-Password'] }),
                ),
                vanity_name: v.pipe(
                  v.string(),
                  v.description(
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
                  ),
                  v.metadata({ examples: ['my-shared-link'] }),
                ),
                unshared_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
                  ),
                  v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                ),
                permissions: v.partial(
                  v.object({
                    can_download: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                  }),
                ),
                one_time_passcode: v.intersect([
                  SharedLinkOtpWritableSchema,
                  v.pipe(
                    v.any(),
                    v.description('One-time-passcode (OTP) settings for the shared link.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
            ),
          ),
          v.pipe(v.any(), v.description('Enables the creation of a shared link for a folder.')),
        ]),
      ),
      folder_upload_email: v.optional(
        v.nullable(
          v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  access: v.pipe(
                    v.picklist(['open', 'collaborators']),
                    v.description(
                      'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
                    ),
                    v.metadata({ examples: ['open'] }),
                  ),
                }),
              ),
              v.description('The Write Folder Upload Email object.'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'Setting this object enables the upload email address.\n\nThis email address can be used by users to directly\nupload files directly to the folder via email.\n\nSetting the value to `null` will disable the email address.',
              ),
            ),
          ]),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
          v.description(
            "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
          ),
          v.metadata({ examples: [['approved']] }),
        ),
      ),
      is_collaboration_restricted_to_enterprise: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      collections: v.optional(
        v.pipe(
          v.nullable(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('The unique identifier for this object.'),
                      v.metadata({ examples: ['11446498'] }),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description('The type for this object.'),
                      v.metadata({ examples: ['file'] }),
                    ),
                  }),
                ),
                v.description('The bare basic reference for an object.'),
              ),
            ),
          ),
          v.description(
            'An array of collections to make this folder\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe folder from all collections.\n\n[1]: https://developer.box.com/reference/get-collections',
          ),
        ),
      ),
      can_non_owners_view_collaborators: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Restricts collaborators who are not the owner of\nthis folder from viewing other collaborations on\nthis folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.\n\nWhen setting this field to `false`, it is required\nto also set `can_non_owners_invite_collaborators` to\n`false` if it has not already been set.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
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
  .input(
    v.object({
      folder_id: v.string(),
      recursive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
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
    v.object({
      folder_id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
      marker: v.optional(v.string()),
      application_type: v.optional(v.string()),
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
    v.object({
      folder_id: v.string(),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      usemarker: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      marker: v.optional(v.string()),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
      sort: v.optional(v.picklist(['id', 'name', 'date', 'size'])),
      direction: v.optional(v.picklist(['ASC', 'DESC'])),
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
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The name for the new folder.\n\nThe following restrictions to folder names apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.\n\nFolder names must be unique within their parent folder. The name check is case-insensitive,\nso a folder named `New Folder` cannot be created in a parent folder that already contains\na folder named `new folder`.',
        ),
        v.metadata({ examples: ['New Folder'] }),
      ),
      parent: v.pipe(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The ID of parent folder.'),
            v.metadata({ examples: ['0'] }),
          ),
        }),
        v.description('The parent folder to create the new folder within.'),
      ),
      folder_upload_email: v.optional(
        v.intersect([
          v.pipe(
            v.partial(
              v.object({
                access: v.pipe(
                  v.picklist(['open', 'collaborators']),
                  v.description(
                    'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
                  ),
                  v.metadata({ examples: ['open'] }),
                ),
              }),
            ),
            v.description('The Write Folder Upload Email object.'),
          ),
          v.pipe(
            v.any(),
            v.description(
              'Setting this object enables the upload email address.\n\nThis email address can be used by users to directly\nupload files directly to the folder via email.',
            ),
          ),
        ]),
      ),
      sync_state: v.optional(
        v.pipe(
          v.picklist(['synced', 'not_synced', 'partially_synced']),
          v.description(
            "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
          ),
          v.metadata({ examples: ['synced'] }),
        ),
      ),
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
    v.object({
      folder_id: v.string(),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'An optional new name for the copied folder.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), as well as names with trailing spaces are\nprohibited.\n\nAdditionally, the names `.` and `..` are\nnot allowed either.',
          ),
          v.metadata({ examples: ['New Folder'] }),
        ),
      ),
      parent: v.pipe(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The ID of parent folder.'),
            v.metadata({ examples: ['0'] }),
          ),
        }),
        v.description('The destination folder to copy the folder to.'),
      ),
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
    v.object({
      folder_id: v.string(),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
      marker: v.optional(v.string()),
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
    v.object({
      folder_id: v.string(),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(v.object({ folder_id: v.string() }))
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
  .input(v.object({ folder_id: v.string(), view: v.optional(v.string()) }))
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
  .input(v.object({ folder_id: v.string() }))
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
    v.object({
      folder_id: v.string(),
      Box__Security__Classification__Key: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the classification to apply to this folder.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
          ),
          v.metadata({ examples: ['Sensitive'] }),
        ),
      ),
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
  .input(v.object({ folder_id: v.string() }))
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
  .input(v.object({ folder_id: v.string() }))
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
    v.object({
      folder_id: v.string(),
      scope: v.picklist(['global', 'enterprise']),
      template_key: v.string(),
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
    v.object({
      folder_id: v.string(),
      scope: v.picklist(['global', 'enterprise']),
      template_key: v.string(),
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
    v.object({
      folder_id: v.string(),
      scope: v.picklist(['global', 'enterprise']),
      template_key: v.string(),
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
    v.object({
      folder_id: v.string(),
      scope: v.picklist(['global', 'enterprise']),
      template_key: v.string(),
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
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
      usemarker: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      marker: v.optional(v.string()),
      direction: v.optional(v.picklist(['ASC', 'DESC'])),
      sort: v.optional(v.picklist(['name', 'date', 'size'])),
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
  .input(v.object({ folder_id: v.string() }))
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
    v.object({
      folder_id: v.string(),
      watermark: v.pipe(
        v.object({
          imprint: v.pipe(
            v.literal('default'),
            v.description('The type of watermark to apply.\n\nCurrently only supports one option.'),
            v.metadata({ examples: ['default'] }),
          ),
        }),
        v.description('The watermark to imprint on the folder.'),
      ),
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
  .input(v.object({ folder_id: v.string() }))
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
  .input(v.object({ folder_id: v.string(), fields: v.string() }))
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
    v.object({
      folder_id: v.string(),
      fields: v.string(),
      shared_link: v.optional(
        v.pipe(
          v.partial(
            v.object({
              access: v.pipe(
                v.picklist(['open', 'company', 'collaborators']),
                v.description(
                  'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                ),
                v.metadata({ examples: ['open'] }),
              ),
              password: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                ),
                v.metadata({ examples: ['do-n8t-use-this-Password'] }),
              ),
              vanity_name: v.pipe(
                v.pipe(v.string(), v.minCodePoints(12)),
                v.description(
                  'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                ),
                v.metadata({ examples: ['my-shared-link'] }),
              ),
              unshared_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                ),
                v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
              ),
              permissions: v.partial(
                v.object({
                  can_download: v.pipe(
                    v.boolean(),
                    v.description(
                      'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  can_preview: v.pipe(
                    v.boolean(),
                    v.description(
                      'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  can_edit: v.pipe(
                    v.boolean(),
                    v.description(
                      'This value can only be `false` for items\nwith a `type` of `folder`.',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                }),
              ),
              one_time_passcode: v.intersect([
                SharedLinkOtpWritableSchema,
                v.pipe(
                  v.any(),
                  v.description('One-time-passcode (OTP) settings for the shared link.'),
                ),
              ]),
            }),
          ),
          v.description(
            'The settings for the shared link to create on the folder.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
          ),
        ),
      ),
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
    v.object({
      folder_id: v.string(),
      fields: v.string(),
      shared_link: v.optional(
        v.pipe(
          v.partial(
            v.object({
              access: v.pipe(
                v.picklist(['open', 'company', 'collaborators']),
                v.description(
                  'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                ),
                v.metadata({ examples: ['open'] }),
              ),
              password: v.pipe(
                v.string(),
                v.description(
                  'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                ),
                v.metadata({ examples: ['do-n8t-use-this-Password'] }),
              ),
              vanity_name: v.pipe(
                v.pipe(v.string(), v.minCodePoints(12)),
                v.description(
                  'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                ),
                v.metadata({ examples: ['my-shared-link'] }),
              ),
              unshared_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                ),
                v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
              ),
              permissions: v.partial(
                v.object({
                  can_download: v.pipe(
                    v.boolean(),
                    v.description(
                      'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  can_preview: v.pipe(
                    v.boolean(),
                    v.description(
                      'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  can_edit: v.pipe(
                    v.boolean(),
                    v.description(
                      'This value can only be `false` for items\nwith a `type` of `folder`.',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                }),
              ),
              one_time_passcode: v.intersect([
                SharedLinkOtpWritableSchema,
                v.pipe(
                  v.any(),
                  v.description('One-time-passcode (OTP) settings for the shared link.'),
                ),
              ]),
            }),
          ),
          v.description('The settings for the shared link to update.'),
        ),
      ),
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
    v.object({
      folder_id: v.string(),
      fields: v.string(),
      shared_link: v.optional(
        v.pipe(
          v.nullable(v.object({})),
          v.description(
            'By setting this value to `null`, the shared link\nis removed from the folder.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(FolderFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
