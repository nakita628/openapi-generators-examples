import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  FaceRecognitionResponseSchema,
  FacesResponseSchema,
  GenericResponseSchema,
} from '../components'

const t = initTRPC.create()

export const facesRouter = t.router({
  getFaces: t.procedure.output(Schema.toStandardSchemaV1(FacesResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFacesReprocess: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Unknown))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesTrainNameClassify: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, body: Schema.Unknown })))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesNameCreate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesNameRegister: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesRecognize: t.procedure
    .output(Schema.toStandardSchemaV1(FaceRecognitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesNameReclassify: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, body: Schema.Unknown })))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesNameDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          ids: Schema.Array(Schema.String).annotate({
            description: 'List of image filenames to delete from the face folder',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFacesOldNameRename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          old_name: Schema.String,
          new_name: Schema.String.annotate({ description: 'New name for the face' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
