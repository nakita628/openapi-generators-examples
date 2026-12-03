import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListPlaybackKeyPairsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListPlaybackKeyPairsRouter = t.router({
  postListPlaybackKeyPairs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPlaybackKeyPairsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
