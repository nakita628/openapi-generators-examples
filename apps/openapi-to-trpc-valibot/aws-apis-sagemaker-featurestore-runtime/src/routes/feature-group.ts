import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        FeatureGroupName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        RecordIdentifierValueAsString: v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(358400)),
        EventTime: v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(358400)),
        TargetStores: v.optional(
          v.pipe(v.array(TargetStoreSchema), v.minLength(1), v.maxLength(2)),
        ),
        DeletionMode: v.optional(v.picklist(['SoftDelete', 'HardDelete'])),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeatureGroupFeatureGroupNameRecordIdentifierValueAsString: t.procedure
    .input(
      v.object({
        FeatureGroupName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        RecordIdentifierValueAsString: v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(358400)),
        FeatureName: v.optional(v.pipe(v.array(FeatureNameSchema), v.minLength(1))),
      }),
    )
    .output(GetRecordResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeatureGroupFeatureGroupName: t.procedure
    .input(
      v.object({
        FeatureGroupName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        Record: v.pipe(
          v.pipe(v.array(FeatureValueSchema), v.minLength(1)),
          v.description(
            '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
          ),
        ),
        TargetStores: v.optional(
          v.pipe(
            v.pipe(v.array(TargetStoreSchema), v.minLength(1), v.maxLength(2)),
            v.description(
              "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
