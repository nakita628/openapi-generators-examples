import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SequenceFeatureSchema } from '../components'

const t = initTRPC.create()

export const genomeRouter = t.router({
  getGenomeFeaturesWithinBuildReferenceBeginEnd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build: Schema.String,
          reference: Schema.String,
          begin: Schema.String,
          end: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SequenceFeatureSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
