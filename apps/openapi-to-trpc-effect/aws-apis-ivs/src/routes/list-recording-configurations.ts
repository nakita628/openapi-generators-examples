import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListRecordingConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListRecordingConfigurationsRouter = t.router({
  postListRecordingConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRecordingConfigurationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
