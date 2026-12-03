import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FaceRecognitionResponseSchema,
  FacesResponseSchema,
  GenericResponseSchema,
} from '../components'

const t = initTRPC.create()

export const facesRouter = t.router({
  getFaces: t.procedure.output(FacesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFacesReprocess: t.procedure
    .input(z.any())
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesTrainNameClassify: t.procedure
    .input(z.object({ name: z.string(), body: z.any() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesNameCreate: t.procedure
    .input(z.object({ name: z.string() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesNameRegister: t.procedure
    .input(z.object({ name: z.string() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesRecognize: t.procedure.output(FaceRecognitionResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFacesNameReclassify: t.procedure
    .input(z.object({ name: z.string(), body: z.any() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesNameDelete: t.procedure
    .input(
      z.object({
        name: z.string(),
        ids: z
          .array(z.string())
          .meta({ description: 'List of image filenames to delete from the face folder' }),
      }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFacesOldNameRename: t.procedure
    .input(
      z.object({
        old_name: z.string(),
        new_name: z.string().meta({ description: 'New name for the face' }),
      }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
