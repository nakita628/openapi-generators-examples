import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchUpdatePresentationResponseSchema,
  PageSchema,
  PresentationSchema,
  RequestSchema,
  SizeSchema,
  ThumbnailSchema,
  WriteControlSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Presentations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          layouts: Schema.optionalKey(
            Schema.Array(PageSchema).annotate({
              description:
                'The layouts in the presentation. A layout is a template that determines how content is arranged and styled on the slides that inherit from that layout.',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The locale of the presentation, as an IETF BCP 47 language tag.',
            }),
          ),
          masters: Schema.optionalKey(
            Schema.Array(PageSchema).annotate({
              description:
                'The slide masters in the presentation. A slide master contains all common page elements and the common properties for a set of layouts. They serve three purposes: - Placeholder shapes on a master contain the default text styles and shape properties of all placeholder shapes on pages that use that master. - The master page properties define the common page properties inherited by its layouts. - Any other shapes on the master slide appear on all slides using that master, regardless of their layout.',
            }),
          ),
          notesMaster: Schema.optionalKey(
            PageSchema.annotate({
              description:
                'The notes master in the presentation. It serves three purposes: - Placeholder shapes on a notes master contain the default text styles and shape properties of all placeholder shapes on notes pages. Specifically, a `SLIDE_IMAGE` placeholder shape contains the slide thumbnail, and a `BODY` placeholder shape contains the speaker notes. - The notes master page properties define the common page properties inherited by all notes pages. - Any other shapes on the notes master appear on all notes pages. The notes master is read-only.',
            }),
          ),
          pageSize: Schema.optionalKey(
            SizeSchema.annotate({ description: 'The size of pages in the presentation.' }),
          ),
          presentationId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the presentation.' }),
          ),
          revisionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The revision ID of the presentation. Can be used in update requests to assert the presentation revision hasn't changed since the last read operation. Only populated if the user has edit access to the presentation. The revision ID is not a sequential number but a nebulous string. The format of the revision ID may change over time, so it should be treated opaquely. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the presentation has not changed. Conversely, a changed ID (for the same presentation and user) usually means the presentation has been updated. However, a changed ID can also be due to internal factors such as ID format changes.",
            }),
          ),
          slides: Schema.optionalKey(
            Schema.Array(PageSchema).annotate({
              description:
                'The slides in the presentation. A slide inherits properties from a slide layout.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'The title of the presentation.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PresentationsPresentationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          presentationId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PresentationsPresentationIdPagesPageObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          presentationId: Schema.String,
          pageObjectId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PresentationsPresentationIdPagesPageObjectIdThumbnail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          presentationId: Schema.String,
          pageObjectId: Schema.String,
          'thumbnailProperties.mimeType': Schema.optionalKey(Schema.Literal('PNG')),
          'thumbnailProperties.thumbnailSize': Schema.optionalKey(
            Schema.Literals(['THUMBNAIL_SIZE_UNSPECIFIED', 'LARGE', 'MEDIUM', 'SMALL']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThumbnailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PresentationsPresentationIdBatchUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          presentationId: Schema.String,
          requests: Schema.optionalKey(
            Schema.Array(RequestSchema).annotate({
              description: 'A list of updates to apply to the presentation.',
            }),
          ),
          writeControl: Schema.optionalKey(
            WriteControlSchema.annotate({
              description: 'Provides control over how write requests are executed.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchUpdatePresentationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
