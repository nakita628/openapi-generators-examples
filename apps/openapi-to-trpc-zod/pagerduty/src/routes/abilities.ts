import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const abilitiesRouter = t.router({
  getAbilities: t.procedure
    .output(
      z.object({
        abilities: z
          .array(z.string().meta({ description: 'A single ability, as a name.', readOnly: true }))
          .meta({ description: 'The set of abilities your account has.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAbilitiesId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
