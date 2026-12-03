import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const createPathwayRouter = t.router({
  postCreatePathway: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gpml: Schema.String,
          auth: Schema.String,
          username: Schema.String,
          format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
