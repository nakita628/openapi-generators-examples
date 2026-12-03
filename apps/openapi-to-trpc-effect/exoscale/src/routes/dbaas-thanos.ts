import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DbaasServiceNameSchema,
  DbaasServiceThanosSchema,
  DbaasUserThanosSecretsSchema,
  DbaasUserUsernameSchema,
  JsonSchemaThanosSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const dbaasThanosRouter = t.router({
  putDbaasThanosNameMaintenanceStart: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasThanosServiceNameUserUsernamePasswordReveal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DbaasUserThanosSecretsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasThanosName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })))
    .output(Schema.toStandardSchemaV1(DbaasServiceThanosSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasThanosName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: DbaasServiceNameSchema,
          maintenance: Schema.optionalKey(
            Schema.Struct({
              dow: Schema.Literals([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ]).annotate({ description: 'Day of week for installing updates' }),
              time: Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 8, {
                  expected: 'a string of 8 characters',
                }),
              ).annotate({ description: 'Time for installing updates, UTC' }),
            }).annotate({ description: 'Automatic maintenance settings' }),
          ),
          plan: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Subscription plan' }),
          ),
          'termination-protection': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'ip-filter': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Allowed CIDR address blocks for incoming connections',
            }),
          ),
          'thanos-settings': Schema.optionalKey(
            JsonSchemaThanosSchema.annotate({ description: 'Thanos specific settings' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasThanosName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: DbaasServiceNameSchema,
          maintenance: Schema.optionalKey(
            Schema.Struct({
              dow: Schema.Literals([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ]).annotate({ description: 'Day of week for installing updates' }),
              time: Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 8, {
                  expected: 'a string of 8 characters',
                }),
              ).annotate({ description: 'Time for installing updates, UTC' }),
            }).annotate({ description: 'Automatic maintenance settings' }),
          ),
          plan: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Subscription plan' }),
          'termination-protection': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'ip-filter': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Allowed CIDR address blocks for incoming connections',
            }),
          ),
          'thanos-settings': Schema.optionalKey(
            JsonSchemaThanosSchema.annotate({ description: 'Thanos specific settings' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasThanosName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
