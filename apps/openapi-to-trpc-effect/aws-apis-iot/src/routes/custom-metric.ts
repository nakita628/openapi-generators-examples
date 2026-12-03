import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateCustomMetricResponseSchema,
  DeleteCustomMetricResponseSchema,
  DescribeCustomMetricResponseSchema,
  TagSchema,
  UpdateCustomMetricResponseSchema,
} from '../components'

const t = initTRPC.create()

export const customMetricRouter = t.router({
  getCustomMetricMetricName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metricName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeCustomMetricResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomMetricMetricName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metricName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\p{Graph}\x20]*/u),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description:
                " The friendly name in the console for the custom metric. This name doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. You can update the friendly name after you define it.",
            }),
          ),
          metricType: Schema.Literals([
            'string-list',
            'ip-address-list',
            'number-list',
            'number',
          ]).annotate({
            description:
              '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but when you submit the metrics value in the DeviceMetrics report, you must pass it as an array with a single value.</p> </important>',
          }),
          tags: Schema.optionalKey(
            Schema.Array(TagSchema).annotate({
              description: ' Metadata that can be used to manage the custom metric. ',
            }),
          ),
          clientRequestToken: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9-_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              'Each custom metric must have a unique client request token. If you try to create a new custom metric that already exists with a different token, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateCustomMetricResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomMetricMetricName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metricName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteCustomMetricResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCustomMetricMetricName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metricName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          displayName: Schema.String.check(
            Schema.isPattern(/[\p{Graph}\x20]*/u),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description:
              " Field represents a friendly name in the console for the custom metric, it doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. Can be updated. ",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateCustomMetricResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
