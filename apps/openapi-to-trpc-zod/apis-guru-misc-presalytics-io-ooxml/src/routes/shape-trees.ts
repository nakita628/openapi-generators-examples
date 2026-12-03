import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  SlideShapeTreesDetailsSchema,
  SlideShapeTreesSchema,
} from '../components'

const t = initTRPC.create()

export const ShapeTreesRouter = t.router({
  getShapeTreesChildObjectsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.array(ChildObjectsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShapeTreesDetailsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SlideShapeTreesDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShapeTreesOpenOfficeXmlId: t.procedure
    .input(z.object({ id: z.uuid(), updated: z.boolean().default(true).exactOptional() }))
    .output(OoxmlDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShapeTreesOpenOfficeXmlId: t.procedure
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
  getShapeTreesSvgId: t.procedure
    .input(z.object({ id: z.uuid(), use_cache: z.boolean().default(false).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShapeTreesId: t.procedure
    .input(
      z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
    )
    .output(SlideShapeTreesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
