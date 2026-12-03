import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.any())
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesTrainNameClassify: t.procedure
    .input(v.object({ name: v.string(), body: v.any() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesNameCreate: t.procedure
    .input(v.object({ name: v.string() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesNameRegister: t.procedure
    .input(v.object({ name: v.string() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesRecognize: t.procedure.output(FaceRecognitionResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFacesNameReclassify: t.procedure
    .input(v.object({ name: v.string(), body: v.any() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesNameDelete: t.procedure
    .input(
      v.object({
        name: v.string(),
        ids: v.pipe(
          v.array(v.string()),
          v.description('List of image filenames to delete from the face folder'),
        ),
      }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFacesOldNameRename: t.procedure
    .input(
      v.object({
        old_name: v.string(),
        new_name: v.pipe(v.string(), v.description('New name for the face')),
      }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
