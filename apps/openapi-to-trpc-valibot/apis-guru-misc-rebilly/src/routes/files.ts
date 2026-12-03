import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          filter: v.string(),
          q: v.string(),
          expand: v.string(),
          fields: v.string(),
          sort: v.array(v.string()),
        }),
      ),
    )
    .output(v.array(FileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFiles: t.procedure
    .input(v.union([FileCreateFromInlineSchema, FileCreateFromUrlSchema]))
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        _links: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.union([
                  SelfLinkSchema,
                  FileDownloadLinkSchema,
                  SignedLinkLinkSchema,
                  PermalinkLinkSchema,
                ]),
              ),
              v.minLength(3),
            ),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createdTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('The upload date/time.')),
        ),
        description: v.optional(v.pipe(v.string(), v.description('The File description.'))),
        extension: v.optional(v.pipe(v.string(), v.description('The File extension.'))),
        height: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Image height, applicable to images only.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        isPublic: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Is the file available publicly (without authentication). If true, the permalink in the _links section contains the public URL.',
            ),
          ),
        ),
        mime: v.optional(
          v.pipe(
            v.picklist(['image/png', 'image/jpeg', 'image/gif', 'application/pdf', 'audio/mpeg']),
            v.description('The mime type.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Original File name.'))),
        sha1: v.optional(
          v.pipe(
            v.string(),
            v.description('Hash sum of the file.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The File size in bytes.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        tags: v.optional(v.pipe(v.array(v.string()), v.description('The tags list.'))),
        updatedTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('The latest update date/time.')),
        ),
        width: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Image width, applicable to images only.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesIdDownload: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        imageSize: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$/)),
            v.metadata({ examples: ['700x700'] }),
          ),
        ),
      }),
    )
    .output(v.pipe(v.string(), v.metadata({ readOnly: true })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesIdDownloadExtension: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        extension: v.picklist(['.png', '.jpg', '.gif']),
      }),
    )
    .output(v.pipe(v.string(), v.metadata({ readOnly: true })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
