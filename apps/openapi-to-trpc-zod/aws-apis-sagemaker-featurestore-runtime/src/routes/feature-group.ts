import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        FeatureGroupName: z
          .string()
          .regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
          .min(1)
          .max(64),
        RecordIdentifierValueAsString: z.string().regex(/.*/).max(358400),
        EventTime: z.string().regex(/.*/).max(358400),
        TargetStores: z.array(TargetStoreSchema).min(1).max(2).exactOptional(),
        DeletionMode: z.enum(['SoftDelete', 'HardDelete']).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeatureGroupFeatureGroupNameRecordIdentifierValueAsString: t.procedure
    .input(
      z.object({
        FeatureGroupName: z
          .string()
          .regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
          .min(1)
          .max(64),
        RecordIdentifierValueAsString: z.string().regex(/.*/).max(358400),
        FeatureName: z.array(FeatureNameSchema).min(1).exactOptional(),
      }),
    )
    .output(GetRecordResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeatureGroupFeatureGroupName: t.procedure
    .input(
      z.object({
        FeatureGroupName: z
          .string()
          .regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
          .min(1)
          .max(64),
        Record: z
          .array(FeatureValueSchema)
          .min(1)
          .meta({
            description:
              '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
          }),
        TargetStores: z
          .array(TargetStoreSchema)
          .min(1)
          .max(2)
          .meta({
            description:
              "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
