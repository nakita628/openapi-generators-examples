import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreditCastSchema, CreditCrewSchema, PersonDetailsSchema } from '../components'

const t = initTRPC.create()

export const personRouter = t.router({
  getPersonPersonId: t.procedure
    .input(
      z.object({
        personId: z.number().meta({ examples: [287] }),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(PersonDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPersonPersonIdCombinedCredits: t.procedure
    .input(
      z.object({
        personId: z.number().meta({ examples: [287] }),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        cast: z.array(CreditCastSchema).exactOptional(),
        crew: z.array(CreditCrewSchema).exactOptional(),
        id: z.number().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
