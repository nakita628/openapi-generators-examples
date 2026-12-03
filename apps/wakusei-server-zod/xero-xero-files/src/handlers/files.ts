import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      pagesize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(100),
        )
        .meta({ examples: [50] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .input(
    z.object({ FileId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
  )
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
  .input(
    z.object({ FileId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
  )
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
  .input(
    z.object({ FolderId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
  )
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
  .input(
    z.object({ FileId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
  )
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
  .input(
    z.object({ FileId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
  )
  .output(z.array(AssociationSchema))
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
  .input(
    z.object({
      FileId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ObjectId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
