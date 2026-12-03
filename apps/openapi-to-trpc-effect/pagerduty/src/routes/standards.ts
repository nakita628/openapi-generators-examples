import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StandardAppliedSchema,
  StandardInclusionExclusionSchema,
  StandardSchema,
} from '../components'

const t = initTRPC.create()

export const standardsRouter = t.router({
  getStandards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(Schema.Boolean),
          resource_type: Schema.optionalKey(Schema.Literal('technical_service')),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ standards: Schema.optionalKey(Schema.Array(StandardSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStandardsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          body: Schema.Struct({
            active: Schema.optionalKey(Schema.Boolean),
            values: Schema.optionalKey(Schema.Struct({ regex: Schema.optionalKey(Schema.String) })),
            description: Schema.optionalKey(Schema.String),
            inclusions: Schema.optionalKey(Schema.Array(StandardInclusionExclusionSchema)),
            exclusions: Schema.optionalKey(Schema.Array(StandardInclusionExclusionSchema)),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StandardSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStandardsScoresResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(Schema.String),
          resource_type: Schema.Literal('technical_services'),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ resources: Schema.optionalKey(Schema.Array(StandardAppliedSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStandardsScoresResourceTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, resource_type: Schema.Literal('technical_services') }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StandardAppliedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
