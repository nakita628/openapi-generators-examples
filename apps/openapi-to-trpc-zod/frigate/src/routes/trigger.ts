import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TriggerTypeSchema } from '../components'

const t = initTRPC.create()

export const triggerRouter = t.router({
  postTriggerEmbedding: t.procedure
    .input(
      z.object({
        camera_name: z.string(),
        name: z.string(),
        type: TriggerTypeSchema,
        data: z.string(),
        threshold: z.number().min(0).max(1).default(0.5).exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTriggerEmbeddingCameraNameName: t.procedure
    .input(
      z.object({
        camera_name: z.string(),
        name: z.string(),
        type: TriggerTypeSchema,
        data: z.string(),
        threshold: z.number().min(0).max(1).default(0.5).exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTriggerEmbeddingCameraNameName: t.procedure
    .input(z.object({ camera_name: z.string(), name: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
