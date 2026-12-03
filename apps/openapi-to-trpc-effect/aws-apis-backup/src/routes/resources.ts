import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeProtectedResourceOutputSchema,
  ListProtectedResourcesOutputSchema,
  ListRecoveryPointsByResourceOutputSchema,
} from '../components'

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResourcesResourceArn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ resourceArn: Schema.String })))
    .output(Schema.toStandardSchemaV1(DescribeProtectedResourceOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListProtectedResourcesOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesResourceArnRecoveryPoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String,
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRecoveryPointsByResourceOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
