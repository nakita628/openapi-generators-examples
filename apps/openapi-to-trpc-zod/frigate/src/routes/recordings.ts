import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const recordingsRouter = t.router({
  getRecordingsStorage: t.procedure.output(z.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRecordingsSummary: t.procedure
    .input(
      z.object({
        timezone: z.string().default('UTC').exactOptional(),
        cameras: z.union([z.string(), z.null()]).default('all').exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecordingsUnavailable: t.procedure
    .input(
      z.object({
        cameras: z.string().default('all').exactOptional(),
        before: z.number().exactOptional(),
        after: z.number().exactOptional(),
        scale: z.int().min(1).default(30).exactOptional(),
      }),
    )
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecordingsStartStartEndEnd: t.procedure
    .input(
      z.object({
        start: z.number().meta({ description: 'Start timestamp (unix)' }),
        end: z.number().meta({ description: 'End timestamp (unix)' }),
        keep: z.union([z.string(), z.null()]).exactOptional(),
        cameras: z.union([z.string(), z.null()]).default('all').exactOptional(),
      }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
