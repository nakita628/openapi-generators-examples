import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  SlideColorMapsSchema,
  SlideGraphicTypesSchema,
  SlideGraphicsSchema,
  SlideGroupElementTypesSchema,
  SlideGroupElementsSchema,
  SlideSlideMastersSchema,
  SlideSlidesDetailsSchema,
  SlideSlidesSchema,
} from '../components'

const t = initTRPC.create()

export const SlidesRouter = t.router({
  getSlidesChildObjectsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.array(ChildObjectsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesColorMapsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SlideColorMapsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesDetailsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SlideSlidesDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesGraphicTypes: t.procedure.output(z.array(SlideGraphicTypesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSlidesGraphicTypesTypeIdTypeId: t.procedure
    .input(z.object({ type_id: z.int32() }))
    .output(SlideGraphicTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesGraphicTypesId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: '' }) }))
    .output(SlideGraphicTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesGraphicsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SlideGraphicsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesGroupElementTypes: t.procedure
    .output(z.array(SlideGroupElementTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesGroupElementTypesTypeIdTypeId: t.procedure
    .input(z.object({ type_id: z.int32() }))
    .output(SlideGroupElementTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesGroupElementTypesId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: '' }) }))
    .output(SlideGroupElementTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesGroupElementsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SlideGroupElementsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesOpenOfficeXmlId: t.procedure
    .input(z.object({ id: z.uuid(), updated: z.boolean().default(true).exactOptional() }))
    .output(OoxmlDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSlidesOpenOfficeXmlId: t.procedure
    .input(
      z.object({
        id: z.string(),
        openOfficeXml: z.string().nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesSlideMastersId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SlideSlideMastersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesSvgId: t.procedure
    .input(z.object({ id: z.uuid(), use_cache: z.boolean().default(false).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesId: t.procedure
    .input(
      z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
    )
    .output(SlideSlidesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
