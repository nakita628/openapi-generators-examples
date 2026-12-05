import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        pagesize: z
          .int()
          .max(100)
          .meta({ examples: [50] })
          .exactOptional(),
        page: z
          .int()
          .min(1)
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFiles: t.procedure.output(FileObjectSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFilesFileId: t.procedure
    .input(
      z.object({ FileId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
    )
    .output(FileObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileId: t.procedure
    .input(
      z
        .looseObject({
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
        })
        .refine((val) =>
          ['id', 'name', 'manufacturer', 'releaseDate'].every((key) => Object.hasOwn(val, key)),
        ),
    )
    .output(FileObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileId: t.procedure
    .input(
      z.object({ FileId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFolderId: t.procedure
    .input(
      z.object({ FolderId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
    )
    .output(FileObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdContent: t.procedure
    .input(
      z.object({ FileId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdAssociations: t.procedure
    .input(
      z.object({ FileId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
    )
    .output(z.array(AssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdAssociations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdAssociationsObjectId: t.procedure
    .input(
      z.object({
        FileId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ObjectId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
