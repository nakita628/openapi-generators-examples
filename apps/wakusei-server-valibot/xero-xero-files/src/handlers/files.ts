import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      pagesize: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 100, examples: [50] }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(100),
          ),
          v.metadata({ examples: [50] }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, examples: [2] }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [2] }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.picklist(['Name', 'Size', 'CreatedDateUTC']),
          v.metadata({ examples: ['CreatedDateUTC'] }),
        ),
      ),
      direction: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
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
    v.object({
      FileId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
    }),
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
    v.object({
      FileId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
      Name: v.optional(
        v.pipe(v.string(), v.description('File Name'), v.metadata({ examples: ['File2.jpg'] })),
      ),
      MimeType: v.optional(
        v.pipe(
          v.string(),
          v.description('MimeType of the file (image/png, image/jpeg, application/pdf, etc..)'),
          v.metadata({ examples: ['image/jpeg'] }),
        ),
      ),
      Size: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Numeric value in bytes'),
          v.metadata({ examples: [3615] }),
        ),
      ),
      CreatedDateUtc: v.optional(
        v.pipe(
          v.string(),
          v.description('Created date in UTC'),
          v.metadata({ examples: ['2020-12-03T19:04:58.6970000'] }),
        ),
      ),
      UpdatedDateUtc: v.optional(
        v.pipe(
          v.string(),
          v.description('Updated date in UTC'),
          v.metadata({ examples: ['2020-12-03T19:04:58.6970000'] }),
        ),
      ),
      User: v.optional(UserSchema),
      Id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description("File object's UUID"),
          v.metadata({ examples: ['d290f1ee-6c54-4b01-90e6-d701748f0851'] }),
        ),
      ),
      FolderId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description("Folder relation object's UUID"),
          v.metadata({ examples: ['0f8ccf21-7267-4268-9167-a1e2c40c84c8'] }),
        ),
      ),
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
    v.object({
      FileId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
    }),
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
    v.object({
      FolderId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
    }),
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
    v.object({
      FileId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
    }),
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
    v.object({
      FileId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
    }),
  )
  .output(v.array(AssociationSchema))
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
    v.object({
      FileId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
      SendWithObject: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Boolean flag to determines whether the file is sent with the document it is attached to on client facing communications. Note- The SendWithObject element is only returned when using /Associations/{ObjectId} endpoint.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      Name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the associated file. Note- The Name element is only returned when using /Associations/{ObjectId} endpoint.',
          ),
          v.metadata({ examples: ['Test.pdf'] }),
        ),
      ),
      Size: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The size of the associated file in bytes. Note- The Size element is only returned when using /Associations/{ObjectId} endpoint.',
          ),
          v.metadata({ examples: [12357] }),
        ),
      ),
      CreatedDateUtc: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date the file was created (UTC). Note- The CreatedDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
          ),
          v.metadata({ examples: ['2020-12-10T01:22:00.0000000'] }),
        ),
      ),
      AssociationDateUtc: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date the file was associated with the object (UTC). Note- The AssociationDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
          ),
          v.metadata({ examples: ['2020-12-10T01:22:00.0000000'] }),
        ),
      ),
      ObjectId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'The identifier of the object that the file is being associated with (e.g. InvoiceID, BankTransactionID, ContactID)',
          ),
        ),
      ),
      ObjectGroup: v.optional(ObjectGroupSchema),
      ObjectType: v.optional(ObjectTypeSchema),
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
    v.object({
      FileId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
      ObjectId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
