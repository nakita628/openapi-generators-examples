import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CounterSchema,
  LabelsMapSchema,
  ParameterConstraintSchema,
  ServiceSchema,
  ServiceViewSchema,
} from '../components'

const t = initTRPC.create()

export const servicesRouter = t.router({
  getServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesCount: t.procedure.output(Schema.toStandardSchemaV1(CounterSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesLabels: t.procedure.output(Schema.toStandardSchemaV1(LabelsMapSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ queryMap: Schema.Record(Schema.String, Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ServiceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, messages: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([ServiceSchema, ServiceViewSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          annotations: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Annotations of attached object',
            }),
          ),
          createdOn: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Creation date of attached object',
          }),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Labels put on attached object',
            }),
          ),
          lastUpdate: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Last update of attached object',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdOperation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          operationName: Schema.String,
          defaultDelay: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Default delay in milliseconds to apply to mock responses on this operation',
            }),
          ),
          dispatcher: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of dispatcher to apply for this operation',
            }),
          ),
          dispatcherRules: Schema.optionalKey(
            Schema.String.annotate({ description: 'Rules of dispatcher for this operation' }),
          ),
          parameterConstraints: Schema.optionalKey(
            Schema.Array(ParameterConstraintSchema).annotate({
              description: 'Constraints that may apply to incoming parameters on this operation',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
