import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListPlaybackConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const playbackConfigurationsRouter = t.router({
  getPlaybackConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPlaybackConfigurationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
