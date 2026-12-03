import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AssociationSchema,
  FileObjectSchema,
  FilesSchema,
  ObjectGroupSchema,
  ObjectTypeSchema,
  UserSchema,
} from '../components'

export const getFiles = os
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
  .output(FilesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFiles = os
  .route({
    method: 'POST',
    path: '/Files',
    tags: ['Files'],
    summary: 'Uploads a File to the inbox',
    successStatus: 201,
    successDescription: 'A successful request',
  })
  .output(FileObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileId = os
  .route({
    method: 'GET',
    path: '/Files/{FileId}',
    tags: ['Files'],
    summary: 'Retrieves a file by a unique file ID',
    successDescription: 'search results matching criteria',
  })
  .input(type({ FileId: type('string.uuid') }))
  .output(FileObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFilesFileId = os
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
  .output(FileObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesFileId = os
  .route({
    method: 'DELETE',
    path: '/Files/{FileId}',
    tags: ['Files'],
    summary: 'Deletes a specific file',
    description: 'Delete a specific file',
    successStatus: 204,
    successDescription: 'Successful deletion - return response 204 no content',
  })
  .input(type({ FileId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesFolderId = os
  .route({
    method: 'POST',
    path: '/Files/{FolderId}',
    tags: ['Files'],
    summary: 'Uploads a File to a specific folder',
    successStatus: 201,
    successDescription: 'A successful request',
  })
  .input(type({ FolderId: type('string.uuid') }))
  .output(FileObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdContent = os
  .route({
    method: 'GET',
    path: '/Files/{FileId}/Content',
    tags: ['Files'],
    summary: 'Retrieves the content of a specific file',
    description: 'By passing in the appropriate options, retrieve data for specific file',
    successDescription: 'returns the byte array of the specific file based on id',
  })
  .input(type({ FileId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdAssociations = os
  .route({
    method: 'GET',
    path: '/Files/{FileId}/Associations',
    tags: ['Files'],
    summary: 'Retrieves a specific file associations',
    description: 'By passing in the appropriate options, \n',
    successDescription: 'search results matching criteria',
  })
  .input(type({ FileId: type('string.uuid') }))
  .output(type(AssociationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesFileIdAssociations = os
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
  .output(AssociationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesFileIdAssociationsObjectId = os
  .route({
    method: 'DELETE',
    path: '/Files/{FileId}/Associations/{ObjectId}',
    tags: ['Files'],
    summary: 'Deletes an existing file association',
    description: 'By passing in the appropriate options, you can create a new folder',
    successStatus: 204,
    successDescription: 'Successful deletion - return response 204 no content',
  })
  .input(type({ FileId: type('string.uuid'), ObjectId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
