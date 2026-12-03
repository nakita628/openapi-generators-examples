import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  SharedPicturesDetailsSchema,
  SharedPicturesSchema,
} from '../components'

const t = initTRPC.create()

export const ImagesRouter = t.router({
  getImagesChildObjectsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.array(ChildObjectsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesDetailsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SharedPicturesDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putImagesGetImageId: t.procedure
    .input(z.object({ Id: z.uuid().meta({ description: 'The Image Id' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesOpenOfficeXmlId: t.procedure
    .input(z.object({ id: z.uuid(), updated: z.boolean().default(true).exactOptional() }))
    .output(OoxmlDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putImagesOpenOfficeXmlId: t.procedure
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
  getImagesSvgId: t.procedure
    .input(z.object({ id: z.uuid(), use_cache: z.boolean().default(false).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesId: t.procedure
    .input(
      z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
    )
    .output(SharedPicturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
