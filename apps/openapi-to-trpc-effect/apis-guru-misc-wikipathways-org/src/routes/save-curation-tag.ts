import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const saveCurationTagRouter = t.router({
  getSaveCurationTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pwId: Schema.String,
          tagName: Schema.String,
          text: Schema.String,
          revision: Schema.Number.check(Schema.isInt()),
          auth: Schema.String,
          username: Schema.String,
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
