import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AnnotationRequestSchema } from '../components'

const t = initTRPC.create()

export const annotationsRouter = t.router({
  postAnnotations: t.procedure.input(AnnotationRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnnotationsAccIdRgdId: t.procedure.input(z.object({ rgdId: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnnotationsCountAccIdIncludeChildren: t.procedure
    .input(z.object({ accId: z.string(), includeChildren: z.boolean() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildren: t.procedure
    .input(z.object({ accId: z.string(), speciesTypeKey: z.int32(), includeChildren: z.boolean() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectType: t.procedure
    .input(
      z.object({
        accId: z.string(),
        speciesTypeKey: z.int32(),
        includeChildren: z.boolean(),
        objectType: z.int32(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsReferenceRefRgdId: t.procedure
    .input(z.object({ refRgdId: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsRgdIdRgdId: t.procedure.input(z.object({ rgdId: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnnotationsRgdIdRgdIdOntologyPrefix: t.procedure
    .input(z.object({ rgdId: z.int32(), ontologyPrefix: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsAccIdRgdId: t.procedure
    .input(z.object({ accId: z.string(), rgdId: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsAccIdSpeciesTypeKeyIncludeChildren: t.procedure
    .input(z.object({ accId: z.string(), speciesTypeKey: z.int32(), includeChildren: z.boolean() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
