import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const getPathwayAsRouter = t.router({
  getGetPathwayAs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fileType: Schema.String,
          pwId: Schema.String,
          revision: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
