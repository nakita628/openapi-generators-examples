import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PublicMatchesResponseSchema } from '../components'

const t = initTRPC.create()

export const publicMatchesRouter = t.router({
  getPublicMatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          less_than_match_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          min_rank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          max_rank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PublicMatchesResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
