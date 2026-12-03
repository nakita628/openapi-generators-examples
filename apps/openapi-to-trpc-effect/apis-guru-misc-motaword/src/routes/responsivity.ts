import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ResponsivityListSchema } from '../components'

const t = initTRPC.create()

export const responsivityRouter = t.router({
  getResponsivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          period: Schema.Literals(['monthly', 'weekly']).pipe(
            Schema.withDecodingDefault(Effect.succeed('monthly')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResponsivityListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
