import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AnnotationRequestSchema } from '../components'

const t = initTRPC.create()

export const annotationsRouter = t.router({
  postAnnotations: t.procedure.input(AnnotationRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnnotationsAccIdRgdId: t.procedure
    .input(
      v.object({
        rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsCountAccIdIncludeChildren: t.procedure
    .input(v.object({ accId: v.string(), includeChildren: v.boolean() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildren: t.procedure
    .input(
      v.object({
        accId: v.string(),
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        includeChildren: v.boolean(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectType: t.procedure
    .input(
      v.object({
        accId: v.string(),
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        includeChildren: v.boolean(),
        objectType: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsReferenceRefRgdId: t.procedure
    .input(
      v.object({
        refRgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsRgdIdRgdId: t.procedure
    .input(
      v.object({
        rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsRgdIdRgdIdOntologyPrefix: t.procedure
    .input(
      v.object({
        rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ontologyPrefix: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsAccIdRgdId: t.procedure
    .input(
      v.object({
        accId: v.string(),
        rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsAccIdSpeciesTypeKeyIncludeChildren: t.procedure
    .input(
      v.object({
        accId: v.string(),
        speciesTypeKey: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        includeChildren: v.boolean(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
