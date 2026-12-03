import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AttorneySchema, PartyAttorneyAssociationsSchema } from '../components'

const t = initTRPC.create()

export const attorneyRouter = t.router({
  getAttorneyAttorneyId: t.procedure
    .input(z.object({ attorneyId: z.string().length(18) }))
    .output(AttorneySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttorneyAttorneyIdAssociatedParties: t.procedure
    .input(
      z.object({
        attorneyId: z
          .string()
          .length(18)
          .meta({ examples: ['ATTYgu01be2e4de654'] }),
        pageNumber: z.int().exactOptional(),
      }),
    )
    .output(PartyAttorneyAssociationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
