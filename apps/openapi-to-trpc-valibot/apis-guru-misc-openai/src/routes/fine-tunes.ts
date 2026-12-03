import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        fine_tune_id: v.pipe(v.string(), v.metadata({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] })),
      }),
    )
    .output(FineTuneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFineTunesFineTuneIdCancel: t.procedure
    .input(
      v.object({
        fine_tune_id: v.pipe(v.string(), v.metadata({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] })),
      }),
    )
    .output(FineTuneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFineTunesFineTuneIdEvents: t.procedure
    .input(
      v.object({
        fine_tune_id: v.pipe(v.string(), v.metadata({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] })),
        stream: v.optional(v.boolean(), false),
      }),
    )
    .output(ListFineTuneEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
