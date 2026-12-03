import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const getCurationTagHistoryRouter = t.router({
  getGetCurationTagHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pwId: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
