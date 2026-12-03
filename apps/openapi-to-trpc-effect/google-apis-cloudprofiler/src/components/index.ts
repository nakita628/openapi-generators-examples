import { Schema } from 'effect'

export const DeploymentSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Labels identify the deployment within the user universe and same target. Validation regex for label names: `^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$`. Value for an individual label must be <= 512 bytes, the total size of all label names and values must be <= 1024 bytes. Label named "language" can be used to record the programming language of the profiled deployment. The standard choices for the value include "java", "go", "python", "ruby", "nodejs", "php", "dotnet". For deployments running on Google Cloud Platform, "zone" or "region" label should be present describing the deployment location. An example of a zone is "us-central1-a", an example of a region is "us-central1" or "us-central".',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Project ID is the ID of a cloud project. Validation regex: `^a-z{4,61}[a-z0-9]$`.',
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Target is the service name used to group related deployments: * Service name for App Engine Flex / Standard. * Cluster and container name for GKE. * User-specified string for direct Compute Engine profiling (e.g. Java). * Job name for Dataflow. Validation regex: `^[a-z0-9]([-a-z0-9_.]{0,253}[a-z0-9])?$`.',
    }),
  ),
}).annotate({ description: 'Deployment contains the deployment identification information.' })

export type DeploymentSchema = Schema.Schema.Type<typeof DeploymentSchema>

export const CreateProfileRequestSchema = Schema.Struct({
  deployment: Schema.optionalKey(DeploymentSchema.annotate({ description: 'Deployment details.' })),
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
}).annotate({
  description:
    'CreateProfileRequest describes a profile resource online creation request. The deployment field must be populated. The profile_type specifies the list of profile types supported by the agent. The creation call will hang until a profile of one of these types needs to be collected. ',
})

export type CreateProfileRequestSchema = Schema.Schema.Type<typeof CreateProfileRequestSchema>

export const ProfileSchema = Schema.Struct({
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
}).annotate({ description: 'Profile resource.' })

export type ProfileSchema = Schema.Schema.Type<typeof ProfileSchema>
