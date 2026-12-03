import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDistributionLinksSchema,
  DistributionsResponseSchema,
  RetrieveDistributionLinksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const distributionsRouter = t.router({
  getDistributions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ surveyId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DistributionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDistributions: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDistributionLinksSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistributionsDistributionIdLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ surveyId: Schema.String, DistributionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RetrieveDistributionLinksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
