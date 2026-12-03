import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateHoursOfOperationResponseSchema,
  DescribeHoursOfOperationResponseSchema,
  HoursOfOperationConfigSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const hoursOfOperationsRouter = t.router({
  putHoursOfOperationsInstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          Name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 127, {
              expected: 'a string of at most 127 characters',
            }),
          ).annotate({ description: 'The name of the hours of operation.' }),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 250, {
                expected: 'a string of at most 250 characters',
              }),
            ).annotate({ description: 'The description of the hours of operation.' }),
          ),
          TimeZone: Schema.String.annotate({
            description: 'The time zone of the hours of operation.',
          }),
          Config: Schema.Array(HoursOfOperationConfigSchema)
            .check(Schema.isMinLength(0), Schema.isMaxLength(100))
            .annotate({
              description:
                'Configuration information for the hours of operation: day, start time, and end time.',
            }),
          Tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateHoursOfOperationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHoursOfOperationsInstanceIdHoursOfOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          HoursOfOperationId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeHoursOfOperationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHoursOfOperationsInstanceIdHoursOfOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          HoursOfOperationId: Schema.String,
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 127, {
                expected: 'a string of at most 127 characters',
              }),
            ).annotate({ description: 'The name of the hours of operation.' }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 250, {
                expected: 'a string of at most 250 characters',
              }),
            ).annotate({ description: 'The description of the hours of operation.' }),
          ),
          TimeZone: Schema.optionalKey(
            Schema.String.annotate({ description: 'The time zone of the hours of operation.' }),
          ),
          Config: Schema.optionalKey(
            Schema.Array(HoursOfOperationConfigSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(100))
              .annotate({ description: 'Configuration information of the hours of operation.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHoursOfOperationsInstanceIdHoursOfOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          HoursOfOperationId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
