import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { DeploymentSchema, ProfileSchema } from './components'

export const contract = {
  patchV2Name: oc
    .route({
      method: 'PATCH',
      path: '/v2/{name}',
      tags: ['projects'],
      description:
        'UpdateProfile updates the profile bytes and labels on the profile resource created in the online mode. Updating the bytes for profiles created in the offline mode is currently not supported: the profile content must be provided at the time of the profile creation.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        deployment: v.optional(DeploymentSchema),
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
    .output(ProfileSchema),
  postV2ParentProfiles: oc
    .route({
      method: 'POST',
      path: '/v2/{parent}/profiles',
      tags: ['projects'],
      description:
        'CreateProfile creates a new profile resource in the online mode. The server ensures that the new profiles are created at a constant rate per deployment, so the creation request may hang for some time until the next profile session is available. The request may fail with ABORTED error if the creation is not available within ~1m, the response will indicate the duration of the backoff the client should take before attempting creating a profile again. The backoff duration is returned in google.rpc.RetryInfo extension on the response status. To a gRPC client, the extension will be return as a binary-serialized proto in the trailing metadata item named "google.rpc.retryinfo-bin". ',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        deployment: v.optional(DeploymentSchema),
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
    .output(ProfileSchema),
  postV2ParentProfilesCreateOffline: oc
    .route({
      method: 'POST',
      path: '/v2/{parent}/profiles:createOffline',
      tags: ['projects'],
      description:
        'CreateOfflineProfile creates a new profile resource in the offline mode. The client provides the profile to create along with the profile bytes, the server records it.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        deployment: v.optional(DeploymentSchema),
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
    .output(ProfileSchema),
}
