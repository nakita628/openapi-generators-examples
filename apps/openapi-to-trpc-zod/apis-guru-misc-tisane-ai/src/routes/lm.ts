import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const lmRouter = t.router({
  getLmFamily: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({ examples: ['{family_id}'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        definition: z
          .string()
          .meta({
            examples: [
              'a literary technique that introduces a radical change in the direction or expected outcome of the plot in a work of fiction',
            ],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['plot twist'] })
          .exactOptional(),
        hypernyms: z
          .array(z.array(z.number().meta({ examples: [49398] })).meta({ examples: [[49398, 1]] }))
          .meta({
            examples: [
              [
                [49398, 1],
                [50078, 1],
                [49393, 2],
                [50079, 2],
                [49327, 3],
                [10295, 4],
              ],
            ],
          })
          .exactOptional(),
        permId: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ examples: ['d67becb4-bf42-4ab8-854d-9442d956e43b'] })
          .exactOptional(),
        wikidata: z
          .string()
          .meta({ examples: ['Q1321123'] })
          .exactOptional(),
        wordnet30: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
