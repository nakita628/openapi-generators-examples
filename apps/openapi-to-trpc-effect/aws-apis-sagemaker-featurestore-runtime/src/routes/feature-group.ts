import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  FeatureNameSchema,
  FeatureValueSchema,
  GetRecordResponseSchema,
  TargetStoreSchema,
} from '../components'

const t = initTRPC.create()

export const FeatureGroupRouter = t.router({
  deleteFeatureGroupFeatureGroupNameRecordIdentifierValueAsStringEventTime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FeatureGroupName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          RecordIdentifierValueAsString: Schema.String.check(
            Schema.isPattern(/.*/),
            Schema.makeFilter((input) => [...input].length <= 358400, {
              expected: 'a string of at most 358400 characters',
            }),
          ),
          EventTime: Schema.String.check(
            Schema.isPattern(/.*/),
            Schema.makeFilter((input) => [...input].length <= 358400, {
              expected: 'a string of at most 358400 characters',
            }),
          ),
          TargetStores: Schema.optionalKey(
            Schema.Array(TargetStoreSchema).check(Schema.isMinLength(1), Schema.isMaxLength(2)),
          ),
          DeletionMode: Schema.optionalKey(Schema.Literals(['SoftDelete', 'HardDelete'])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeatureGroupFeatureGroupNameRecordIdentifierValueAsString: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FeatureGroupName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          RecordIdentifierValueAsString: Schema.String.check(
            Schema.isPattern(/.*/),
            Schema.makeFilter((input) => [...input].length <= 358400, {
              expected: 'a string of at most 358400 characters',
            }),
          ),
          FeatureName: Schema.optionalKey(
            Schema.Array(FeatureNameSchema).check(Schema.isMinLength(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetRecordResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeatureGroupFeatureGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FeatureGroupName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          Record: Schema.Array(FeatureValueSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
            }),
          TargetStores: Schema.optionalKey(
            Schema.Array(TargetStoreSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(2))
              .annotate({
                description:
                  "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
