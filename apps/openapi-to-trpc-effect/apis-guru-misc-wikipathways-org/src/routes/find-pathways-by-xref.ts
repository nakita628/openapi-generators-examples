import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const findPathwaysByXrefRouter = t.router({
  getFindPathwaysByXref: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(Schema.Unknown),
          codes: Schema.optionalKey(Schema.Array(Schema.Unknown)),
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
