import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreditCastSchema, CreditCrewSchema, PersonDetailsSchema } from '../components'

const t = initTRPC.create()

export const personRouter = t.router({
  getPersonPersonId: t.procedure
    .input(
      v.object({
        personId: v.pipe(v.number(), v.metadata({ examples: [287] })),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      }),
    )
    .output(PersonDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPersonPersonIdCombinedCredits: t.procedure
    .input(
      v.object({
        personId: v.pipe(v.number(), v.metadata({ examples: [287] })),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          cast: v.array(CreditCastSchema),
          crew: v.array(CreditCrewSchema),
          id: v.number(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
