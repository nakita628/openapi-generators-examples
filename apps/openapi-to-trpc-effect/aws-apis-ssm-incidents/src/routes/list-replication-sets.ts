import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListReplicationSetsOutputSchema } from '../components'

const t = initTRPC.create()

export const listReplicationSetsRouter = t.router({
  postListReplicationSets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListReplicationSetsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
