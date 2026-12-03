import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateFineTuneRequestSchema,
  FineTuneSchema,
  ListFineTuneEventsResponseSchema,
  ListFineTunesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const fineTunesRouter = t.router({
  getFineTunes: t.procedure.output(ListFineTunesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFineTunes: t.procedure
    .input(CreateFineTuneRequestSchema)
    .output(FineTuneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFineTunesFineTuneId: t.procedure
    .input(
      z.object({ fine_tune_id: z.string().meta({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] }) }),
    )
    .output(FineTuneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFineTunesFineTuneIdCancel: t.procedure
    .input(
      z.object({ fine_tune_id: z.string().meta({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] }) }),
    )
    .output(FineTuneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFineTunesFineTuneIdEvents: t.procedure
    .input(
      z.object({
        fine_tune_id: z.string().meta({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] }),
        stream: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ListFineTuneEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
