import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListConnectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const listConnectorsRouter = t.router({
  postListConnectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListConnectorsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
