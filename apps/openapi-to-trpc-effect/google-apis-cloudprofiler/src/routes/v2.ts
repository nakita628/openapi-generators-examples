import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeploymentSchema, ProfileSchema } from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  patchV2Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          deployment: Schema.optionalKey(
            DeploymentSchema.annotate({ description: 'Deployment this profile corresponds to.' }),
          ),
          duration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Duration of the profiling session. Input (for the offline mode) or output (for the online mode). The field represents requested profiling duration. It may slightly differ from the effective profiling duration, which is recorded in the profile data, in case the profiling can't be stopped immediately (e.g. in case stopping the profiling is handled asynchronously).",
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Input only. Labels associated to this specific profile. These labels will get merged with the deployment labels for the final data set. See documentation on deployment labels for validation rules and limits.',
            }),
          ),
          profileBytes: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Input only. Profile bytes, as a gzip compressed serialized proto, the format is https://github.com/google/pprof/blob/master/proto/profile.proto.',
            }),
          ),
          profileType: Schema.optionalKey(
            Schema.Literals([
              'PROFILE_TYPE_UNSPECIFIED',
              'CPU',
              'WALL',
              'HEAP',
              'THREADS',
              'CONTENTION',
              'PEAK_HEAP',
              'HEAP_ALLOC',
            ]).annotate({
              description:
                'Type of profile. For offline mode, this must be specified when creating the profile. For online mode it is assigned and returned by the server.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          deployment: Schema.optionalKey(
            DeploymentSchema.annotate({ description: 'Deployment details.' }),
          ),
          profileType: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'PROFILE_TYPE_UNSPECIFIED',
                'CPU',
                'WALL',
                'HEAP',
                'THREADS',
                'CONTENTION',
                'PEAK_HEAP',
                'HEAP_ALLOC',
              ]),
            ).annotate({
              description: 'One or more profile types that the agent is capable of providing.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentProfilesCreateOffline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          deployment: Schema.optionalKey(
            DeploymentSchema.annotate({ description: 'Deployment this profile corresponds to.' }),
          ),
          duration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Duration of the profiling session. Input (for the offline mode) or output (for the online mode). The field represents requested profiling duration. It may slightly differ from the effective profiling duration, which is recorded in the profile data, in case the profiling can't be stopped immediately (e.g. in case stopping the profiling is handled asynchronously).",
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Input only. Labels associated to this specific profile. These labels will get merged with the deployment labels for the final data set. See documentation on deployment labels for validation rules and limits.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Opaque, server-assigned, unique ID for this profile.',
              readOnly: true,
            }),
          ),
          profileBytes: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Input only. Profile bytes, as a gzip compressed serialized proto, the format is https://github.com/google/pprof/blob/master/proto/profile.proto.',
            }),
          ),
          profileType: Schema.optionalKey(
            Schema.Literals([
              'PROFILE_TYPE_UNSPECIFIED',
              'CPU',
              'WALL',
              'HEAP',
              'THREADS',
              'CONTENTION',
              'PEAK_HEAP',
              'HEAP_ALLOC',
            ]).annotate({
              description:
                'Type of profile. For offline mode, this must be specified when creating the profile. For online mode it is assigned and returned by the server.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
