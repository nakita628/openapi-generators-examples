import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AnnotationRequestSchema } from '../components'

const t = initTRPC.create()

export const annotationsRouter = t.router({
  postAnnotations: t.procedure
    .input(Schema.toStandardSchemaV1(AnnotationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsAccIdRgdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ rgdId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsCountAccIdIncludeChildren: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accId: Schema.String, includeChildren: Schema.Boolean }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildren: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accId: Schema.String,
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          includeChildren: Schema.Boolean,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accId: Schema.String,
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          includeChildren: Schema.Boolean,
          objectType: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsReferenceRefRgdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ refRgdId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsRgdIdRgdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ rgdId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsRgdIdRgdIdOntologyPrefix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rgdId: Schema.Number.check(Schema.isInt32()),
          ontologyPrefix: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsAccIdRgdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accId: Schema.String, rgdId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsAccIdSpeciesTypeKeyIncludeChildren: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accId: Schema.String,
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
          includeChildren: Schema.Boolean,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
