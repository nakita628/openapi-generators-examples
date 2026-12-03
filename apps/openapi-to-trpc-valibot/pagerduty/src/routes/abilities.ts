import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const abilitiesRouter = t.router({
  getAbilities: t.procedure
    .output(
      v.object({
        abilities: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description('A single ability, as a name.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          v.description('The set of abilities your account has.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAbilitiesId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
