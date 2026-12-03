import { type } from 'arktype'

export const DeploymentSchema = type({
  'labels?': type({ '[string]': 'string' }).describe(
    'Labels identify the deployment within the user universe and same target. Validation regex for label names: `^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$`. Value for an individual label must be <= 512 bytes, the total size of all label names and values must be <= 1024 bytes. Label named "language" can be used to record the programming language of the profiled deployment. The standard choices for the value include "java", "go", "python", "ruby", "nodejs", "php", "dotnet". For deployments running on Google Cloud Platform, "zone" or "region" label should be present describing the deployment location. An example of a zone is "us-central1-a", an example of a region is "us-central1" or "us-central".',
  ),
  'projectId?': type('string').describe(
    'Project ID is the ID of a cloud project. Validation regex: `^a-z{4,61}[a-z0-9]$`.',
  ),
  'target?': type('string').describe(
    'Target is the service name used to group related deployments: * Service name for App Engine Flex / Standard. * Cluster and container name for GKE. * User-specified string for direct Compute Engine profiling (e.g. Java). * Job name for Dataflow. Validation regex: `^[a-z0-9]([-a-z0-9_.]{0,253}[a-z0-9])?$`.',
  ),
}).describe('Deployment contains the deployment identification information.')

export type DeploymentSchema = typeof DeploymentSchema.infer

export const CreateProfileRequestSchema = type({
  'deployment?': DeploymentSchema.describe('Deployment details.'),
  'profileType?': type(
    "'PROFILE_TYPE_UNSPECIFIED' | 'CPU' | 'WALL' | 'HEAP' | 'THREADS' | 'CONTENTION' | 'PEAK_HEAP' | 'HEAP_ALLOC'",
  )
    .array()
    .describe('One or more profile types that the agent is capable of providing.'),
}).describe(
  'CreateProfileRequest describes a profile resource online creation request. The deployment field must be populated. The profile_type specifies the list of profile types supported by the agent. The creation call will hang until a profile of one of these types needs to be collected. ',
)

export type CreateProfileRequestSchema = typeof CreateProfileRequestSchema.infer

export const ProfileSchema = type({
  'deployment?': DeploymentSchema.describe('Deployment this profile corresponds to.'),
  'duration?': type('string').describe(
    "Duration of the profiling session. Input (for the offline mode) or output (for the online mode). The field represents requested profiling duration. It may slightly differ from the effective profiling duration, which is recorded in the profile data, in case the profiling can't be stopped immediately (e.g. in case stopping the profiling is handled asynchronously).",
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Input only. Labels associated to this specific profile. These labels will get merged with the deployment labels for the final data set. See documentation on deployment labels for validation rules and limits.',
  ),
  'name?': type('string').describe(
    'Output only. Opaque, server-assigned, unique ID for this profile.',
  ),
  'profileBytes?': type('string').describe(
    'Input only. Profile bytes, as a gzip compressed serialized proto, the format is https://github.com/google/pprof/blob/master/proto/profile.proto.',
  ),
  'profileType?': type(
    "'PROFILE_TYPE_UNSPECIFIED' | 'CPU' | 'WALL' | 'HEAP' | 'THREADS' | 'CONTENTION' | 'PEAK_HEAP' | 'HEAP_ALLOC'",
  ).describe(
    'Type of profile. For offline mode, this must be specified when creating the profile. For online mode it is assigned and returned by the server.',
  ),
}).describe('Profile resource.')

export type ProfileSchema = typeof ProfileSchema.infer
