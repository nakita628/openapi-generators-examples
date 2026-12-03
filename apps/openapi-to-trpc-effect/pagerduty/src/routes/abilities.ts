import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const abilitiesRouter = t.router({
  getAbilities: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          abilities: Schema.Array(
            Schema.String.annotate({ description: 'A single ability, as a name.', readOnly: true }),
          ).annotate({ description: 'The set of abilities your account has.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAbilitiesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
