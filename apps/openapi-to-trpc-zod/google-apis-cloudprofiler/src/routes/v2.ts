import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeploymentSchema, ProfileSchema } from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  patchV2Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        updateMask: z.string().exactOptional(),
        deployment: DeploymentSchema.meta({
          description: 'Deployment this profile corresponds to.',
        }).exactOptional(),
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
    .output(ProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentProfiles: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        deployment: DeploymentSchema.meta({ description: 'Deployment details.' }).exactOptional(),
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
    .output(ProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentProfilesCreateOffline: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        deployment: DeploymentSchema.meta({
          description: 'Deployment this profile corresponds to.',
        }).exactOptional(),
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
    .output(ProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
