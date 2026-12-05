import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).annotate({
              jsonSchemaExamples: [50],
            }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              jsonSchemaExamples: [2],
            }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['Name', 'Size', 'CreatedDateUTC']).annotate({
              jsonSchemaExamples: ['CreatedDateUTC'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['ASC'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFiles: t.procedure.output(Schema.toStandardSchemaV1(FileObjectSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FileId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            FileId: Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
            }),
            Name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'File Name',
                jsonSchemaExamples: ['File2.jpg'],
              }),
            ),
            MimeType: Schema.optionalKey(
              Schema.String.annotate({
                description: 'MimeType of the file (image/png, image/jpeg, application/pdf, etc..)',
                jsonSchemaExamples: ['image/jpeg'],
              }),
            ),
            Size: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Numeric value in bytes',
                jsonSchemaExamples: [3615],
              }),
            ),
            CreatedDateUtc: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Created date in UTC',
                jsonSchemaExamples: ['2020-12-03T19:04:58.6970000'],
              }),
            ),
            UpdatedDateUtc: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Updated date in UTC',
                jsonSchemaExamples: ['2020-12-03T19:04:58.6970000'],
              }),
            ),
            User: Schema.optionalKey(UserSchema),
            Id: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: "File object's UUID",
                jsonSchemaExamples: ['d290f1ee-6c54-4b01-90e6-d701748f0851'],
              }),
            ),
            FolderId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: "Folder relation object's UUID",
                jsonSchemaExamples: ['0f8ccf21-7267-4268-9167-a1e2c40c84c8'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            ['id', 'name', 'manufacturer', 'releaseDate'].every((key) => Object.hasOwn(input, key)),
          ),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FileId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FolderId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FileId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FileId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssociationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FileId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          SendWithObject: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean flag to determines whether the file is sent with the document it is attached to on client facing communications. Note- The SendWithObject element is only returned when using /Associations/{ObjectId} endpoint.',
              jsonSchemaExamples: [true],
            }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the associated file. Note- The Name element is only returned when using /Associations/{ObjectId} endpoint.',
              jsonSchemaExamples: ['Test.pdf'],
            }),
          ),
          Size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The size of the associated file in bytes. Note- The Size element is only returned when using /Associations/{ObjectId} endpoint.',
              jsonSchemaExamples: [12357],
            }),
          ),
          CreatedDateUtc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date the file was created (UTC). Note- The CreatedDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
              jsonSchemaExamples: ['2020-12-10T01:22:00.0000000'],
            }),
          ),
          AssociationDateUtc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date the file was associated with the object (UTC). Note- The AssociationDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
              jsonSchemaExamples: ['2020-12-10T01:22:00.0000000'],
            }),
          ),
          ObjectId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'The identifier of the object that the file is being associated with (e.g. InvoiceID, BankTransactionID, ContactID)',
            }),
          ),
          ObjectGroup: Schema.optionalKey(ObjectGroupSchema),
          ObjectType: Schema.optionalKey(ObjectTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdAssociationsObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FileId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          ObjectId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
