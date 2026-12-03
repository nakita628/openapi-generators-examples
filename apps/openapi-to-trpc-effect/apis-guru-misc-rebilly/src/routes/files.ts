import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  FileCreateFromInlineSchema,
  FileCreateFromUrlSchema,
  FileDownloadLinkSchema,
  FileSchema,
  PermalinkLinkSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  SignedLinkLinkSchema,
} from '../components'

const t = initTRPC.create()

export const filesRouter = t.router({
  getFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          filter: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FileSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([FileCreateFromInlineSchema, FileCreateFromUrlSchema]),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          _links: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                SelfLinkSchema,
                FileDownloadLinkSchema,
                SignedLinkLinkSchema,
                PermalinkLinkSchema,
              ]),
            )
              .check(Schema.isMinLength(3))
              .annotate({ description: 'The links related to resource.', readOnly: true }),
          ),
          createdTime: Schema.optionalKey(
            ServerTimestampSchema.annotate({ description: 'The upload date/time.' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The File description.' }),
          ),
          extension: Schema.optionalKey(
            Schema.String.annotate({ description: 'The File extension.' }),
          ),
          height: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Image height, applicable to images only.',
              readOnly: true,
            }),
          ),
          isPublic: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Is the file available publicly (without authentication). If true, the permalink in the _links section contains the public URL.',
            }),
          ),
          mime: Schema.optionalKey(
            Schema.Literals([
              'image/png',
              'image/jpeg',
              'image/gif',
              'application/pdf',
              'audio/mpeg',
            ]).annotate({ description: 'The mime type.', readOnly: true }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Original File name.' })),
          sha1: Schema.optionalKey(
            Schema.String.annotate({ description: 'Hash sum of the file.', readOnly: true }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The File size in bytes.',
              readOnly: true,
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'The tags list.' }),
          ),
          updatedTime: Schema.optionalKey(
            ServerTimestampSchema.annotate({ description: 'The latest update date/time.' }),
          ),
          width: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Image width, applicable to images only.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          imageSize: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$/),
            ).annotate({ jsonSchemaExamples: ['700x700'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String.annotate({ readOnly: true })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesIdDownloadExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          extension: Schema.Literals(['.png', '.jpg', '.gif']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String.annotate({ readOnly: true })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
