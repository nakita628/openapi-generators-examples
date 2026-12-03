import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ElasticIpHealthcheckSchema,
  ElasticIpSchema,
  InstanceRefSchema,
  LabelsSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const elasticIpRouter = t.router({
  getElasticIp: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'elastic-ips': Schema.optionalKey(Schema.Array(ElasticIpSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postElasticIp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addressfamily: Schema.optionalKey(
            Schema.Literals(['inet4', 'inet6']).annotate({
              description: 'Elastic IP address family (default: :inet4)',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Elastic IP description' }),
          ),
          healthcheck: Schema.optionalKey(
            ElasticIpHealthcheckSchema.annotate({ description: 'Elastic IP healthcheck' }),
          ),
          labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteElasticIpIdField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          field: Schema.Literal('description'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putElasticIpIdDetach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          instance: InstanceRefSchema.annotate({ description: 'Compute instance' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putElasticIpIdAttach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          instance: InstanceRefSchema.annotate({ description: 'Compute instance' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getElasticIpId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ElasticIpSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putElasticIpId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Elastic IP description' }),
          ),
          healthcheck: Schema.optionalKey(
            ElasticIpHealthcheckSchema.annotate({ description: 'Elastic IP healthcheck' }),
          ),
          labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteElasticIpId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
