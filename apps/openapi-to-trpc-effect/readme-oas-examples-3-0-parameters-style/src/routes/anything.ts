import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const anythingRouter = t.router({
  getAnythingHeaders: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnythingHeadersSimple: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnythingHeadersSimple: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnythingPathPrimitiveArrayObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Array(Schema.String),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingPathMatrixPrimitiveArrayObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Array(Schema.String),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingPathMatrixPrimitiveArrayObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Array(Schema.String),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingPathLabelPrimitiveArrayObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Array(Schema.String),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingPathLabelPrimitiveArrayObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Array(Schema.String),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingPathSimplePrimitiveArrayObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Array(Schema.String),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingPathSimplePrimitiveArrayObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Array(Schema.String),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(Schema.String),
          array: Schema.optionalKey(Schema.Array(Schema.String)),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingQueryForm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(Schema.String),
          array: Schema.optionalKey(Schema.Array(Schema.String)),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingQueryForm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(Schema.String),
          array: Schema.optionalKey(Schema.Array(Schema.String)),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingQuerySpaceDelimited: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          array: Schema.optionalKey(Schema.Array(Schema.String)),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingQueryPipeDelimited: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          array: Schema.optionalKey(Schema.Array(Schema.String)),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingQueryDeepObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingFormData: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAnythingFormDataForm: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnythingFormDataForm: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnythingFormDataSpaceDelimited: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnythingFormDataPipeDelimited: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnythingFormDataDeepObject: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
