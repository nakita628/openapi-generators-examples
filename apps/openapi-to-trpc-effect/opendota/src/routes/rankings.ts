import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RankingsResponseSchema } from '../components'

const t = initTRPC.create()

export const rankingsRouter = t.router({
  getRankings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hero_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RankingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
