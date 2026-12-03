import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        deployment: DeploymentSchema.exactOptional(),
        duration: z
          .string()
          .meta({
            description:
              "Duration of the profiling session. Input (for the offline mode) or output (for the online mode). The field represents requested profiling duration. It may slightly differ from the effective profiling duration, which is recorded in the profile data, in case the profiling can't be stopped immediately (e.g. in case stopping the profiling is handled asynchronously).",
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Input only. Labels associated to this specific profile. These labels will get merged with the deployment labels for the final data set. See documentation on deployment labels for validation rules and limits.',
          })
          .exactOptional(),
        profileBytes: z
          .string()
          .meta({
            description:
              'Input only. Profile bytes, as a gzip compressed serialized proto, the format is https://github.com/google/pprof/blob/master/proto/profile.proto.',
          })
          .exactOptional(),
        profileType: z
          .enum([
            'PROFILE_TYPE_UNSPECIFIED',
            'CPU',
            'WALL',
            'HEAP',
            'THREADS',
            'CONTENTION',
            'PEAK_HEAP',
            'HEAP_ALLOC',
          ])
          .meta({
            description:
              'Type of profile. For offline mode, this must be specified when creating the profile. For online mode it is assigned and returned by the server.',
          })
          .exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        deployment: DeploymentSchema.exactOptional(),
        profileType: z
          .array(
            z.enum([
              'PROFILE_TYPE_UNSPECIFIED',
              'CPU',
              'WALL',
              'HEAP',
              'THREADS',
              'CONTENTION',
              'PEAK_HEAP',
              'HEAP_ALLOC',
            ]),
          )
          .meta({
            description: 'One or more profile types that the agent is capable of providing.',
          })
          .exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        deployment: DeploymentSchema.exactOptional(),
        duration: z
          .string()
          .meta({
            description:
              "Duration of the profiling session. Input (for the offline mode) or output (for the online mode). The field represents requested profiling duration. It may slightly differ from the effective profiling duration, which is recorded in the profile data, in case the profiling can't be stopped immediately (e.g. in case stopping the profiling is handled asynchronously).",
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Input only. Labels associated to this specific profile. These labels will get merged with the deployment labels for the final data set. See documentation on deployment labels for validation rules and limits.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. Opaque, server-assigned, unique ID for this profile.',
            readOnly: true,
          })
          .exactOptional(),
        profileBytes: z
          .string()
          .meta({
            description:
              'Input only. Profile bytes, as a gzip compressed serialized proto, the format is https://github.com/google/pprof/blob/master/proto/profile.proto.',
          })
          .exactOptional(),
        profileType: z
          .enum([
            'PROFILE_TYPE_UNSPECIFIED',
            'CPU',
            'WALL',
            'HEAP',
            'THREADS',
            'CONTENTION',
            'PEAK_HEAP',
            'HEAP_ALLOC',
          ])
          .meta({
            description:
              'Type of profile. For offline mode, this must be specified when creating the profile. For online mode it is assigned and returned by the server.',
          })
          .exactOptional(),
      }),
    )
    .output(ProfileSchema),
}
