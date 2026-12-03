import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TriggerTypeSchema } from '../components'

const t = initTRPC.create()

export const triggerRouter = t.router({
  postTriggerEmbedding: t.procedure
    .input(
      v.object({
        camera_name: v.string(),
        name: v.string(),
        type: TriggerTypeSchema,
        data: v.string(),
        threshold: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 0.5),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTriggerEmbeddingCameraNameName: t.procedure
    .input(
      v.object({
        camera_name: v.string(),
        name: v.string(),
        type: TriggerTypeSchema,
        data: v.string(),
        threshold: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 0.5),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTriggerEmbeddingCameraNameName: t.procedure
    .input(v.object({ camera_name: v.string(), name: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
