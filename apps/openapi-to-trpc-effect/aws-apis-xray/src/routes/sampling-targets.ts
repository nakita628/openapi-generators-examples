import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSamplingTargetsResultSchema, SamplingStatisticsDocumentSchema } from '../components'

const t = initTRPC.create()

export const SamplingTargetsRouter = t.router({
  postSamplingTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SamplingStatisticsDocuments: Schema.Array(SamplingStatisticsDocumentSchema)
            .check(Schema.isMaxLength(25))
            .annotate({
              description: 'Information about rules that the service is using to sample requests.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSamplingTargetsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
