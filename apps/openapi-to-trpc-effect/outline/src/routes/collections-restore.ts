import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CollectionSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const collectionsRestoreRouter = t.router({
  postCollectionsRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier for the collection.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(CollectionSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
