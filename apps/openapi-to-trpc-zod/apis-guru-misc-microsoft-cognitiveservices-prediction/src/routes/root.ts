import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ImagePredictionSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postProjectIdClassifyIterationsPublishedNameImage: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        publishedName: z.string(),
        application: z.string().exactOptional(),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdClassifyIterationsPublishedNameImageNostore: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        publishedName: z.string(),
        application: z.string().exactOptional(),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdClassifyIterationsPublishedNameUrl: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        publishedName: z.string(),
        application: z.string().exactOptional(),
        url: z.string().meta({ description: 'Url of the image.', readOnly: false }),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdClassifyIterationsPublishedNameUrlNostore: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        publishedName: z.string(),
        application: z.string().exactOptional(),
        url: z.string().meta({ description: 'Url of the image.', readOnly: false }),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdDetectIterationsPublishedNameImage: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        publishedName: z.string(),
        application: z.string().exactOptional(),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdDetectIterationsPublishedNameImageNostore: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        publishedName: z.string(),
        application: z.string().exactOptional(),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdDetectIterationsPublishedNameUrl: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        publishedName: z.string(),
        application: z.string().exactOptional(),
        url: z.string().meta({ description: 'Url of the image.', readOnly: false }),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdDetectIterationsPublishedNameUrlNostore: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        publishedName: z.string(),
        application: z.string().exactOptional(),
        url: z.string().meta({ description: 'Url of the image.', readOnly: false }),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
