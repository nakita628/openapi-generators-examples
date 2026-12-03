import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AttachmentsSchema,
  CISSettingsSchema,
  ContactSchema,
  ContactsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PaginationSchema,
  ValidationErrorSchema,
} from '../components'

const t = initTRPC.create()

export const ContactsRouter = t.router({
  getContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          IDs: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          includeArchived: Schema.optionalKey(Schema.Boolean),
          summaryOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          searchTerm: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          summarizeErrors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pagination: Schema.optionalKey(PaginationSchema),
          Warnings: Schema.optionalKey(
            Schema.Array(ValidationErrorSchema).annotate({
              description: 'Displays array of warning messages from the API',
            }),
          ),
          Contacts: Schema.optionalKey(Schema.Array(ContactSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          summarizeErrors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pagination: Schema.optionalKey(PaginationSchema),
          Warnings: Schema.optionalKey(
            Schema.Array(ValidationErrorSchema).annotate({
              description: 'Displays array of warning messages from the API',
            }),
          ),
          Contacts: Schema.optionalKey(Schema.Array(ContactSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ContactNumber: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContactsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(ContactsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContactID: Schema.String.check(Schema.isUUID()),
          pagination: Schema.optionalKey(PaginationSchema),
          Warnings: Schema.optionalKey(
            Schema.Array(ValidationErrorSchema).annotate({
              description: 'Displays array of warning messages from the API',
            }),
          ),
          Contacts: Schema.optionalKey(Schema.Array(ContactSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIDAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIDAttachmentsAttachmentID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContactID: Schema.String.check(Schema.isUUID()),
          AttachmentID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsContactIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIDCISSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(CISSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsContactIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContactID: Schema.String.check(Schema.isUUID()),
          HistoryRecords: Schema.optionalKey(Schema.Array(HistoryRecordSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
