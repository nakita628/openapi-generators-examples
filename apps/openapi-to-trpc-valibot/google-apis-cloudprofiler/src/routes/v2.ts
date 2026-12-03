import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeploymentSchema, ProfileSchema } from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  patchV2Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        updateMask: v.optional(v.string()),
        deployment: v.optional(
          v.pipe(DeploymentSchema, v.description('Deployment this profile corresponds to.')),
        ),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Duration of the profiling session. Input (for the offline mode) or output (for the online mode). The field represents requested profiling duration. It may slightly differ from the effective profiling duration, which is recorded in the profile data, in case the profiling can't be stopped immediately (e.g. in case stopping the profiling is handled asynchronously).",
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Input only. Labels associated to this specific profile. These labels will get merged with the deployment labels for the final data set. See documentation on deployment labels for validation rules and limits.',
            ),
          ),
        ),
        profileBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Input only. Profile bytes, as a gzip compressed serialized proto, the format is https://github.com/google/pprof/blob/master/proto/profile.proto.',
            ),
          ),
        ),
        profileType: v.optional(
          v.pipe(
            v.picklist([
              'PROFILE_TYPE_UNSPECIFIED',
              'CPU',
              'WALL',
              'HEAP',
              'THREADS',
              'CONTENTION',
              'PEAK_HEAP',
              'HEAP_ALLOC',
            ]),
            v.description(
              'Type of profile. For offline mode, this must be specified when creating the profile. For online mode it is assigned and returned by the server.',
            ),
          ),
        ),
      }),
    )
    .output(ProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentProfiles: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        deployment: v.optional(v.pipe(DeploymentSchema, v.description('Deployment details.'))),
        profileType: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'PROFILE_TYPE_UNSPECIFIED',
                'CPU',
                'WALL',
                'HEAP',
                'THREADS',
                'CONTENTION',
                'PEAK_HEAP',
                'HEAP_ALLOC',
              ]),
            ),
            v.description('One or more profile types that the agent is capable of providing.'),
          ),
        ),
      }),
    )
    .output(ProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentProfilesCreateOffline: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        deployment: v.optional(
          v.pipe(DeploymentSchema, v.description('Deployment this profile corresponds to.')),
        ),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Duration of the profiling session. Input (for the offline mode) or output (for the online mode). The field represents requested profiling duration. It may slightly differ from the effective profiling duration, which is recorded in the profile data, in case the profiling can't be stopped immediately (e.g. in case stopping the profiling is handled asynchronously).",
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Input only. Labels associated to this specific profile. These labels will get merged with the deployment labels for the final data set. See documentation on deployment labels for validation rules and limits.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Opaque, server-assigned, unique ID for this profile.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        profileBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Input only. Profile bytes, as a gzip compressed serialized proto, the format is https://github.com/google/pprof/blob/master/proto/profile.proto.',
            ),
          ),
        ),
        profileType: v.optional(
          v.pipe(
            v.picklist([
              'PROFILE_TYPE_UNSPECIFIED',
              'CPU',
              'WALL',
              'HEAP',
              'THREADS',
              'CONTENTION',
              'PEAK_HEAP',
              'HEAP_ALLOC',
            ]),
            v.description(
              'Type of profile. For offline mode, this must be specified when creating the profile. For online mode it is assigned and returned by the server.',
            ),
          ),
        ),
      }),
    )
    .output(ProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
