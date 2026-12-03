import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImagePredictionSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postProjectIdClassifyIterationsPublishedNameImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          publishedName: Schema.String,
          application: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImagePredictionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdClassifyIterationsPublishedNameImageNostore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          publishedName: Schema.String,
          application: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImagePredictionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdClassifyIterationsPublishedNameUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          publishedName: Schema.String,
          application: Schema.optionalKey(Schema.String),
          url: Schema.String.annotate({ description: 'Url of the image.', readOnly: false }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImagePredictionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdClassifyIterationsPublishedNameUrlNostore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          publishedName: Schema.String,
          application: Schema.optionalKey(Schema.String),
          url: Schema.String.annotate({ description: 'Url of the image.', readOnly: false }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImagePredictionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdDetectIterationsPublishedNameImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          publishedName: Schema.String,
          application: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImagePredictionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdDetectIterationsPublishedNameImageNostore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          publishedName: Schema.String,
          application: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImagePredictionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdDetectIterationsPublishedNameUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          publishedName: Schema.String,
          application: Schema.optionalKey(Schema.String),
          url: Schema.String.annotate({ description: 'Url of the image.', readOnly: false }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImagePredictionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdDetectIterationsPublishedNameUrlNostore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          publishedName: Schema.String,
          application: Schema.optionalKey(Schema.String),
          url: Schema.String.annotate({ description: 'Url of the image.', readOnly: false }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImagePredictionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
