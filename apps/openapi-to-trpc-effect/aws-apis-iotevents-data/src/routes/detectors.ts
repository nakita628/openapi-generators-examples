import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchDeleteDetectorResponseSchema,
  BatchUpdateDetectorResponseSchema,
  DeleteDetectorRequestSchema,
  DescribeDetectorResponseSchema,
  ListDetectorsResponseSchema,
  UpdateDetectorRequestSchema,
} from '../components'

const t = initTRPC.create()

export const detectorsRouter = t.router({
  postDetectorsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detectors: Schema.Array(DeleteDetectorRequestSchema)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'The list of one or more detectors to be deleted.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchDeleteDetectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detectors: Schema.Array(UpdateDetectorRequestSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'The list of detectors (instances) to update, along with the values to update.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchUpdateDetectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorsDetectorModelNameKeyValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detectorModelName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9_-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          keyValue: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9\-_:]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeDetectorResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorsDetectorModelName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detectorModelName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9_-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          stateName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDetectorsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
