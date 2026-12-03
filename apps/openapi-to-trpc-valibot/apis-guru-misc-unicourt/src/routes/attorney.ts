import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AttorneySchema, PartyAttorneyAssociationsSchema } from '../components'

const t = initTRPC.create()

export const attorneyRouter = t.router({
  getAttorneyAttorneyId: t.procedure
    .input(v.object({ attorneyId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(AttorneySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttorneyAttorneyIdAssociatedParties: t.procedure
    .input(
      v.object({
        attorneyId: v.pipe(
          v.pipe(v.string(), v.codePoints(18)),
          v.metadata({ examples: ['ATTYgu01be2e4de654'] }),
        ),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PartyAttorneyAssociationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
