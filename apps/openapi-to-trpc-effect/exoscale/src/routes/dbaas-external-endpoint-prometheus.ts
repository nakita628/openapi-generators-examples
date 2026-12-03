import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DbaasEndpointExternalPrometheusOutputSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointPrometheusRouter = t.router({
  getDbaasExternalEndpointPrometheusEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DbaasEndpointExternalPrometheusOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasExternalEndpointPrometheusEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'endpoint-id': Schema.String.check(Schema.isUUID()),
          settings: Schema.optionalKey(
            Schema.Struct({
              'basic-auth-password': Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 8, {
                    expected: 'a string of at least 8 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 64, {
                    expected: 'a string of at most 64 characters',
                  }),
                ).annotate({ description: 'Prometheus basic authentication password' }),
              ),
              'basic-auth-username': Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-z0-9\-@_]{5,32}$/),
                  Schema.makeFilter((input) => [...input].length >= 5, {
                    expected: 'a string of at least 5 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 32, {
                    expected: 'a string of at most 32 characters',
                  }),
                ).annotate({ description: 'Prometheus basic authentication username' }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasExternalEndpointPrometheusEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasExternalEndpointPrometheusName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          settings: Schema.optionalKey(
            Schema.Struct({
              'basic-auth-password': Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 8, {
                    expected: 'a string of at least 8 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 64, {
                    expected: 'a string of at most 64 characters',
                  }),
                ).annotate({ description: 'Prometheus basic authentication password' }),
              ),
              'basic-auth-username': Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-z0-9\-@_]{5,32}$/),
                  Schema.makeFilter((input) => [...input].length >= 5, {
                    expected: 'a string of at least 5 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 32, {
                    expected: 'a string of at most 32 characters',
                  }),
                ).annotate({ description: 'Prometheus basic authentication username' }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
