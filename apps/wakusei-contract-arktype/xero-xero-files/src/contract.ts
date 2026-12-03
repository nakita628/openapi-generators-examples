import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AssociationSchema,
  FileObjectSchema,
  FilesSchema,
  FolderSchema,
  ObjectGroupSchema,
  ObjectTypeSchema,
  UserSchema,
} from './components'

export const contract = {
  getFiles: oc
    .route({
      method: 'GET',
      path: '/Files',
      tags: ['Files'],
      summary: 'Retrieves files',
      successDescription: 'search results matching criteria',
    })
    .input(
      type({
        'pagesize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': type("'Name' | 'Size' | 'CreatedDateUTC'"),
        'direction?': type("'ASC' | 'DESC'"),
      }),
    )
    .output(FilesSchema),
  postFiles: oc
    .route({
      method: 'POST',
      path: '/Files',
      tags: ['Files'],
      summary: 'Uploads a File to the inbox',
      successStatus: 201,
      successDescription: 'A successful request',
    })
    .output(FileObjectSchema),
  getFilesFileId: oc
    .route({
      method: 'GET',
      path: '/Files/{FileId}',
      tags: ['Files'],
      summary: 'Retrieves a file by a unique file ID',
      successDescription: 'search results matching criteria',
    })
    .input(type({ FileId: type('string.uuid') }))
    .output(FileObjectSchema),
  putFilesFileId: oc
    .route({
      method: 'PUT',
      path: '/Files/{FileId}',
      tags: ['Files'],
      summary: 'Update a file',
      description: 'Updates file properties of a single file',
      successDescription: 'A successful request',
    })
    .input(
      type({
        FileId: type('string.uuid'),
        'Name?': type('string').describe('File Name'),
        'MimeType?': type('string').describe(
          'MimeType of the file (image/png, image/jpeg, application/pdf, etc..)',
        ),
        'Size?': type('number.integer').describe('Numeric value in bytes'),
        'CreatedDateUtc?': type('string').describe('Created date in UTC'),
        'UpdatedDateUtc?': type('string').describe('Updated date in UTC'),
        'User?': UserSchema,
        'Id?': type('string.uuid').describe("File object's UUID"),
        'FolderId?': type('string.uuid').describe("Folder relation object's UUID"),
      }),
    )
    .output(FileObjectSchema),
  deleteFilesFileId: oc
    .route({
      method: 'DELETE',
      path: '/Files/{FileId}',
      tags: ['Files'],
      summary: 'Deletes a specific file',
      description: 'Delete a specific file',
      successStatus: 204,
      successDescription: 'Successful deletion - return response 204 no content',
    })
    .input(type({ FileId: type('string.uuid') })),
  postFilesFolderId: oc
    .route({
      method: 'POST',
      path: '/Files/{FolderId}',
      tags: ['Files'],
      summary: 'Uploads a File to a specific folder',
      successStatus: 201,
      successDescription: 'A successful request',
    })
    .input(type({ FolderId: type('string.uuid') }))
    .output(FileObjectSchema),
  getFilesFileIdContent: oc
    .route({
      method: 'GET',
      path: '/Files/{FileId}/Content',
      tags: ['Files'],
      summary: 'Retrieves the content of a specific file',
      description: 'By passing in the appropriate options, retrieve data for specific file',
      successDescription: 'returns the byte array of the specific file based on id',
    })
    .input(type({ FileId: type('string.uuid') })),
  getFilesFileIdAssociations: oc
    .route({
      method: 'GET',
      path: '/Files/{FileId}/Associations',
      tags: ['Files'],
      summary: 'Retrieves a specific file associations',
      description: 'By passing in the appropriate options, \n',
      successDescription: 'search results matching criteria',
    })
    .input(type({ FileId: type('string.uuid') }))
    .output(type(AssociationSchema).array()),
  postFilesFileIdAssociations: oc
    .route({
      method: 'POST',
      path: '/Files/{FileId}/Associations',
      tags: ['Files'],
      summary: 'Creates a new file association',
      description: 'By passing in the appropriate options, you can create a new folder',
      successStatus: 201,
      successDescription: 'A successful request',
    })
    .input(
      type({
        FileId: type('string.uuid'),
        'SendWithObject?': type('boolean').describe(
          'Boolean flag to determines whether the file is sent with the document it is attached to on client facing communications. Note- The SendWithObject element is only returned when using /Associations/{ObjectId} endpoint.',
        ),
        'Name?': type('string').describe(
          'The name of the associated file. Note- The Name element is only returned when using /Associations/{ObjectId} endpoint.',
        ),
        'Size?': type('number.integer').describe(
          'The size of the associated file in bytes. Note- The Size element is only returned when using /Associations/{ObjectId} endpoint.',
        ),
        'CreatedDateUtc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date the file was created (UTC). Note- The CreatedDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
        ),
        'AssociationDateUtc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date the file was associated with the object (UTC). Note- The AssociationDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
        ),
        'ObjectId?': type('string.uuid').describe(
          'The identifier of the object that the file is being associated with (e.g. InvoiceID, BankTransactionID, ContactID)',
        ),
        'ObjectGroup?': ObjectGroupSchema,
        'ObjectType?': ObjectTypeSchema,
      }),
    )
    .output(AssociationSchema),
  deleteFilesFileIdAssociationsObjectId: oc
    .route({
      method: 'DELETE',
      path: '/Files/{FileId}/Associations/{ObjectId}',
      tags: ['Files'],
      summary: 'Deletes an existing file association',
      description: 'By passing in the appropriate options, you can create a new folder',
      successStatus: 204,
      successDescription: 'Successful deletion - return response 204 no content',
    })
    .input(type({ FileId: type('string.uuid'), ObjectId: type('string.uuid') })),
  getAssociationsObjectId: oc
    .route({
      method: 'GET',
      path: '/Associations/{ObjectId}',
      tags: ['Files'],
      summary: 'Retrieves an association object using a unique object ID',
      description: 'By passing in the appropriate options, you can retrieve an association',
      successDescription: 'search results matching criteria',
    })
    .input(
      type({
        ObjectId: type('string.uuid'),
        'pagesize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': type("'Name' | 'Size' | 'CreatedDateUtc' | 'AssociationDateUtc'"),
        'direction?': type("'ASC' | 'DESC'"),
      }),
    )
    .output(type(AssociationSchema).array()),
  getAssociationsCount: oc
    .route({
      method: 'GET',
      path: '/Associations/Count',
      tags: ['Files'],
      summary: 'Retrieves a count of associations for a list of objects.',
      description:
        'By passing in the appropriate options, you can retrieve the association count for objects',
      successDescription: 'A dictionary of the object Ids and associations count',
    })
    .input(
      type({
        ObjectIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      }),
    )
    .output(type({})),
  getFolders: oc
    .route({
      method: 'GET',
      path: '/Folders',
      tags: ['Files'],
      summary: 'Retrieves folders',
      description: 'By passing in the appropriate options, you can search for available folders',
      successDescription: 'search results matching criteria',
    })
    .input(type({ 'sort?': type("'Name' | 'Size' | 'CreatedDateUTC'") }))
    .output(type(FolderSchema).array()),
  postFolders: oc
    .route({
      method: 'POST',
      path: '/Folders',
      tags: ['Files'],
      summary: 'Creates a new folder',
      description: 'By passing in the appropriate properties, you can create a new folder',
      successDescription: 'search results matching criteria',
    })
    .input(FolderSchema)
    .output(FolderSchema),
  getFoldersFolderId: oc
    .route({
      method: 'GET',
      path: '/Folders/{FolderId}',
      tags: ['Files'],
      summary: 'Retrieves specific folder by using a unique folder ID',
      description: 'By passing in the appropriate ID, you can search for specific folder',
      successDescription: 'search results matching criteria',
    })
    .input(type({ FolderId: type('string.uuid') }))
    .output(FolderSchema),
  putFoldersFolderId: oc
    .route({
      method: 'PUT',
      path: '/Folders/{FolderId}',
      tags: ['Files'],
      summary: 'Updates an existing folder',
      description: 'By passing in the appropriate ID and properties, you can update a folder',
      successDescription: 'return the updated object',
    })
    .input(
      type({
        FolderId: type('string.uuid'),
        'Name?': type('string').describe('The name of the folder'),
        'FileCount?': type('number.integer').describe('The number of files in the folder'),
        'Email?': type('string').describe(
          'The email address used to email files to the inbox. Only the inbox will have this element.',
        ),
        'IsInbox?': type('boolean').describe(
          'to indicate if the folder is the Inbox. The Inbox cannot be renamed or deleted.',
        ),
        'Id?': type('string.uuid').describe('Xero unique identifier for a folder  Files'),
      }),
    )
    .output(FolderSchema),
  deleteFoldersFolderId: oc
    .route({
      method: 'DELETE',
      path: '/Folders/{FolderId}',
      tags: ['Files'],
      summary: 'Deletes a folder',
      description: 'By passing in the appropriate ID, you can delete a folder',
      successStatus: 204,
      successDescription: 'Successful deletion - return response 204 no content',
    })
    .input(type({ FolderId: type('string.uuid') })),
  getInbox: oc
    .route({
      method: 'GET',
      path: '/Inbox',
      tags: ['Files'],
      summary: 'Retrieves inbox folder',
      description: 'Search for the user inbox',
      successDescription: 'search results matching criteria',
    })
    .output(FolderSchema),
}
