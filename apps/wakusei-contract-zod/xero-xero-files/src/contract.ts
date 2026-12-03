import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .meta({ examples: [50] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [2] })
          .exactOptional(),
        sort: z
          .enum(['Name', 'Size', 'CreatedDateUTC'])
          .meta({ examples: ['CreatedDateUTC'] })
          .exactOptional(),
        direction: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['ASC'] })
          .exactOptional(),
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
    .input(
      z.object({ FileId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
    )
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
      z.object({
        FileId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        Name: z
          .string()
          .meta({ description: 'File Name', examples: ['File2.jpg'] })
          .exactOptional(),
        MimeType: z
          .string()
          .meta({
            description: 'MimeType of the file (image/png, image/jpeg, application/pdf, etc..)',
            examples: ['image/jpeg'],
          })
          .exactOptional(),
        Size: z
          .int()
          .meta({ description: 'Numeric value in bytes', examples: [3615] })
          .exactOptional(),
        CreatedDateUtc: z
          .string()
          .meta({ description: 'Created date in UTC', examples: ['2020-12-03T19:04:58.6970000'] })
          .exactOptional(),
        UpdatedDateUtc: z
          .string()
          .meta({ description: 'Updated date in UTC', examples: ['2020-12-03T19:04:58.6970000'] })
          .exactOptional(),
        User: UserSchema.exactOptional(),
        Id: z
          .uuid()
          .meta({
            description: "File object's UUID",
            examples: ['d290f1ee-6c54-4b01-90e6-d701748f0851'],
          })
          .exactOptional(),
        FolderId: z
          .uuid()
          .meta({
            description: "Folder relation object's UUID",
            examples: ['0f8ccf21-7267-4268-9167-a1e2c40c84c8'],
          })
          .exactOptional(),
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
    .input(
      z.object({ FileId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
    ),
  postFilesFolderId: oc
    .route({
      method: 'POST',
      path: '/Files/{FolderId}',
      tags: ['Files'],
      summary: 'Uploads a File to a specific folder',
      successStatus: 201,
      successDescription: 'A successful request',
    })
    .input(
      z.object({ FolderId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
    )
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
    .input(
      z.object({ FileId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
    ),
  getFilesFileIdAssociations: oc
    .route({
      method: 'GET',
      path: '/Files/{FileId}/Associations',
      tags: ['Files'],
      summary: 'Retrieves a specific file associations',
      description: 'By passing in the appropriate options, \n',
      successDescription: 'search results matching criteria',
    })
    .input(
      z.object({ FileId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
    )
    .output(z.array(AssociationSchema)),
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
      z.object({
        FileId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        SendWithObject: z
          .boolean()
          .meta({
            description:
              'Boolean flag to determines whether the file is sent with the document it is attached to on client facing communications. Note- The SendWithObject element is only returned when using /Associations/{ObjectId} endpoint.',
            examples: [true],
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({
            description:
              'The name of the associated file. Note- The Name element is only returned when using /Associations/{ObjectId} endpoint.',
            examples: ['Test.pdf'],
          })
          .exactOptional(),
        Size: z
          .int()
          .meta({
            description:
              'The size of the associated file in bytes. Note- The Size element is only returned when using /Associations/{ObjectId} endpoint.',
            examples: [12357],
          })
          .exactOptional(),
        CreatedDateUtc: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date the file was created (UTC). Note- The CreatedDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
            examples: ['2020-12-10T01:22:00.0000000'],
          })
          .exactOptional(),
        AssociationDateUtc: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date the file was associated with the object (UTC). Note- The AssociationDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
            examples: ['2020-12-10T01:22:00.0000000'],
          })
          .exactOptional(),
        ObjectId: z
          .uuid()
          .meta({
            description:
              'The identifier of the object that the file is being associated with (e.g. InvoiceID, BankTransactionID, ContactID)',
          })
          .exactOptional(),
        ObjectGroup: ObjectGroupSchema.exactOptional(),
        ObjectType: ObjectTypeSchema.exactOptional(),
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
    .input(
      z.object({
        FileId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ObjectId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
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
      z.object({
        ObjectId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .meta({ examples: [50] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [2] })
          .exactOptional(),
        sort: z
          .enum(['Name', 'Size', 'CreatedDateUtc', 'AssociationDateUtc'])
          .default('CreatedDateUtc')
          .meta({ examples: ['Associations/{ObjectId}?sort=CreatedDateUtc'] })
          .exactOptional(),
        direction: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['Associations/{ObjectId}?sort=CreatedDateUtc&direction=DESC'] })
          .exactOptional(),
      }),
    )
    .output(z.array(AssociationSchema)),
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
      z.object({
        ObjectIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid().meta({ examples: ['1270bf7c-5d18-473a-9231-1e36c4bd33ed'] })),
        ),
      }),
    )
    .output(
      z
        .object({})
        .meta({
          examples: [
            '{ "19d4fc59-e799-410f-912b-03d4ab294d73": 2, "82195976-5175-45d4-926e-807ff10892e7": 1, "a8547af2-2900-4879-98b8-f1a780c78feb": 0}',
          ],
        }),
    ),
  getFolders: oc
    .route({
      method: 'GET',
      path: '/Folders',
      tags: ['Files'],
      summary: 'Retrieves folders',
      description: 'By passing in the appropriate options, you can search for available folders',
      successDescription: 'search results matching criteria',
    })
    .input(
      z.object({
        sort: z
          .enum(['Name', 'Size', 'CreatedDateUTC'])
          .meta({ examples: ['CreatedDateUTC DESC'] })
          .exactOptional(),
      }),
    )
    .output(z.array(FolderSchema)),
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
    .input(
      z.object({ FolderId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
    )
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
      z.object({
        FolderId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        Name: z
          .string()
          .meta({ description: 'The name of the folder', examples: ['assets'] })
          .exactOptional(),
        FileCount: z
          .int()
          .meta({ description: 'The number of files in the folder', examples: [5] })
          .exactOptional(),
        Email: z
          .string()
          .meta({
            description:
              'The email address used to email files to the inbox. Only the inbox will have this element.',
            examples: ['foo@bar.com'],
          })
          .exactOptional(),
        IsInbox: z
          .boolean()
          .meta({
            description:
              'to indicate if the folder is the Inbox. The Inbox cannot be renamed or deleted.',
            examples: [true],
          })
          .exactOptional(),
        Id: z
          .uuid()
          .meta({
            description: 'Xero unique identifier for a folder  Files',
            examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          })
          .exactOptional(),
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
    .input(
      z.object({ FolderId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
    ),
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
