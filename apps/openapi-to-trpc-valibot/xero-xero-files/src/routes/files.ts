import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AssociationSchema,
  FileObjectSchema,
  FilesSchema,
  ObjectGroupSchema,
  ObjectTypeSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const FilesRouter = t.router({
  getFiles: t.procedure
    .input(
      v.partial(
        v.object({
          pagesize: v.pipe(
            v.pipe(v.number(), v.integer(), v.maxValue(100)),
            v.metadata({ examples: [50] }),
          ),
          page: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.metadata({ examples: [2] }),
          ),
          sort: v.pipe(
            v.picklist(['Name', 'Size', 'CreatedDateUTC']),
            v.metadata({ examples: ['CreatedDateUTC'] }),
          ),
          direction: v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] })),
        }),
      ),
    )
    .output(FilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFiles: t.procedure.output(FileObjectSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFilesFileId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileId: t.procedure
    .input(
      v.pipe(
        v.looseObject({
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
        v.check((input) =>
          ['id', 'name', 'manufacturer', 'releaseDate'].every((key) => Object.hasOwn(input, key)),
        ),
      ),
    )
    .output(FileObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFolderId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdContent: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdAssociations: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdAssociations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdAssociationsObjectId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
