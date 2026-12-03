import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const getColoredPathwayRouter = t.router({
  getGetColoredPathway: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pwId: Schema.String,
          revision: Schema.String,
          graphId: Schema.Array(Schema.Unknown),
          color: Schema.Array(Schema.Unknown),
          fileType: Schema.String,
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
