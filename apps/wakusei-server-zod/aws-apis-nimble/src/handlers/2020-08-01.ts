import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AcceptEulasResponseSchema,
  ActiveDirectoryConfigurationSchema,
  AutomaticTerminationModeSchema,
  ComputeFarmConfigurationSchema,
  CreateLaunchProfileResponseSchema,
  CreateStreamingImageResponseSchema,
  CreateStreamingSessionResponseSchema,
  CreateStreamingSessionStreamResponseSchema,
  CreateStudioComponentResponseSchema,
  CreateStudioResponseSchema,
  DeleteLaunchProfileMemberResponseSchema,
  DeleteLaunchProfileResponseSchema,
  DeleteStreamingImageResponseSchema,
  DeleteStreamingSessionResponseSchema,
  DeleteStudioComponentResponseSchema,
  DeleteStudioMemberResponseSchema,
  DeleteStudioResponseSchema,
  EC2SubnetIdSchema,
  GetEulaResponseSchema,
  GetLaunchProfileDetailsResponseSchema,
  GetLaunchProfileInitializationResponseSchema,
  GetLaunchProfileMemberResponseSchema,
  GetLaunchProfileResponseSchema,
  GetStreamingImageResponseSchema,
  GetStreamingSessionBackupResponseSchema,
  GetStreamingSessionResponseSchema,
  GetStreamingSessionStreamResponseSchema,
  GetStudioComponentResponseSchema,
  GetStudioMemberResponseSchema,
  GetStudioResponseSchema,
  LaunchProfileProtocolVersionSchema,
  LaunchProfileStateSchema,
  LicenseServiceConfigurationSchema,
  ListEulaAcceptancesResponseSchema,
  ListEulasResponseSchema,
  ListLaunchProfileMembersResponseSchema,
  ListLaunchProfilesResponseSchema,
  ListStreamingImagesResponseSchema,
  ListStreamingSessionBackupsResponseSchema,
  ListStreamingSessionsResponseSchema,
  ListStudioComponentsResponseSchema,
  ListStudioMembersResponseSchema,
  ListStudiosResponseSchema,
  ListTagsForResourceResponseSchema,
  NewLaunchProfileMemberSchema,
  NewStudioMemberSchema,
  PutLaunchProfileMembersResponseSchema,
  PutStudioMembersResponseSchema,
  ScriptParameterKeyValueSchema,
  SecurityGroupIdSchema,
  SessionPersistenceModeSchema,
  SharedFileSystemConfigurationSchema,
  StartStreamingSessionResponseSchema,
  StartStudioSSOConfigurationRepairResponseSchema,
  StopStreamingSessionResponseSchema,
  StreamConfigurationMaxSessionLengthInMinutesSchema,
  StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
  StreamConfigurationSessionBackupSchema,
  StreamConfigurationSessionStorageSchema,
  StreamingClipboardModeSchema,
  StreamingImageIdListSchema,
  StreamingInstanceTypeListSchema,
  StringSchema,
  StudioComponentInitializationScriptSchema,
  StudioComponentStateSchema,
  StudioComponentTypeSchema,
  StudioEncryptionConfigurationKeyArnSchema,
  StudioEncryptionConfigurationKeyTypeSchema,
  TagResourceResponseSchema,
  UntagResourceResponseSchema,
  UpdateLaunchProfileMemberResponseSchema,
  UpdateLaunchProfileResponseSchema,
  UpdateStreamingImageResponseSchema,
  UpdateStudioComponentResponseSchema,
  UpdateStudioResponseSchema,
  VolumeConfigurationSchema,
} from '../components'

export const get20200801StudiosStudioIdEulaAcceptances = os
  .route({
    method: 'GET',
    path: '/2020-08-01/studios/{studioId}/eula-acceptances',
    description: 'List EULA acceptances.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      studioId: z.string(),
      eulaIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  )
  .output(ListEulaAcceptancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20200801StudiosStudioIdEulaAcceptances = os
  .route({
    method: 'POST',
    path: '/2020-08-01/studios/{studioId}/eula-acceptances',
    description: 'Accept EULAs.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      studioId: z.string(),
      eulaIds: z.array(StringSchema).meta({ description: 'The EULA ID.' }).exactOptional(),
    }),
  )
  .output(AcceptEulasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801StudiosStudioIdLaunchProfiles = os
  .route({
    method: 'GET',
    path: '/2020-08-01/studios/{studioId}/launch-profiles',
    description: 'List all the launch profiles a studio.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      studioId: z.string(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      principalId: z.string().exactOptional(),
      states: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(LaunchProfileStateSchema),
        )
        .exactOptional(),
    }),
  )
  .output(ListLaunchProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20200801StudiosStudioIdLaunchProfiles = os
  .route({
    method: 'POST',
    path: '/2020-08-01/studios/{studioId}/launch-profiles',
    description: 'Create a launch profile.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      studioId: z.string(),
      description: z
        .string()
        .min(0)
        .max(256)
        .meta({ description: 'A human-readable description of the launch profile.' })
        .exactOptional(),
      ec2SubnetIds: z
        .array(EC2SubnetIdSchema)
        .min(0)
        .max(6)
        .meta({
          description:
            'Specifies the IDs of the EC2 subnets where streaming sessions will be accessible from. These subnets must support the specified instance types. ',
        }),
      launchProfileProtocolVersions: z
        .array(LaunchProfileProtocolVersionSchema)
        .meta({
          description:
            'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
        }),
      name: z.string().min(1).max(64).meta({ description: 'The name for the launch profile.' }),
      streamConfiguration: z
        .object({
          automaticTerminationMode: z
            .intersection(
              AutomaticTerminationModeSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
                }),
            )
            .exactOptional(),
          clipboardMode: z
            .intersection(
              StreamingClipboardModeSchema,
              z
                .any()
                .meta({
                  description:
                    'Allows or deactivates the use of the system clipboard to copy and paste between the streaming session and streaming client.',
                }),
            )
            .exactOptional(),
          ec2InstanceTypes: z
            .intersection(
              StreamingInstanceTypeListSchema,
              z
                .any()
                .meta({
                  description:
                    'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
                }),
            )
            .exactOptional(),
          maxSessionLengthInMinutes: z
            .intersection(
              StreamConfigurationMaxSessionLengthInMinutesSchema,
              z
                .any()
                .meta({
                  description:
                    'The length of time, in minutes, that a streaming session can be active before it is stopped or terminated. After this point, Nimble Studio automatically terminates or stops the session. The default length of time is 690 minutes, and the maximum length of time is 30 days.',
                }),
            )
            .exactOptional(),
          maxStoppedSessionLengthInMinutes: z
            .intersection(
              StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>Integer that determines if you can start and stop your sessions and how long a session can stay in the <code>STOPPED</code> state. The default value is 0. The maximum value is 5760.</p> <p>This field is allowed only when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code> and <code>automaticTerminationMode</code> is <code>ACTIVATED</code>.</p> <p>If the value is set to 0, your sessions can’t be <code>STOPPED</code>. If you then call <code>StopStreamingSession</code>, the session fails. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be terminated (instead of <code>STOPPED</code>).</p> <p>If the value is set to a positive number, the session can be stopped. You can call <code>StopStreamingSession</code> to stop sessions in the <code>READY</code> state. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be stopped (instead of terminated).</p>',
                }),
            )
            .exactOptional(),
          sessionBackup: z
            .intersection(
              StreamConfigurationSessionBackupSchema,
              z
                .any()
                .meta({
                  description:
                    'Configures how streaming sessions are backed up when launched from this launch profile.',
                }),
            )
            .exactOptional(),
          sessionPersistenceMode: z
            .intersection(
              SessionPersistenceModeSchema,
              z
                .any()
                .meta({
                  description:
                    'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
                }),
            )
            .exactOptional(),
          sessionStorage: z
            .intersection(
              StreamConfigurationSessionStorageSchema,
              z
                .any()
                .meta({
                  description:
                    'The upload storage for a streaming workstation that is created using this launch profile.',
                }),
            )
            .exactOptional(),
          streamingImageIds: z
            .intersection(
              StreamingImageIdListSchema,
              z
                .any()
                .meta({
                  description:
                    'The streaming images that users can select from when launching a streaming session with this launch profile.',
                }),
            )
            .exactOptional(),
          volumeConfiguration: z
            .intersection(
              VolumeConfigurationSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Configuration for streaming workstations created using this launch profile.',
        }),
      studioComponentIds: z
        .array(StringSchema)
        .min(1)
        .max(100)
        .meta({
          description:
            'Unique identifiers for a collection of studio components that can be used with this launch profile.',
        }),
      tags: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateLaunchProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801StudiosStudioIdStreamingImages = os
  .route({
    method: 'GET',
    path: '/2020-08-01/studios/{studioId}/streaming-images',
    description:
      '<p>List the streaming image resources available to this studio.</p> <p>This list will contain both images provided by Amazon Web Services, as well as streaming images that you have created in your studio.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      studioId: z.string(),
      nextToken: z.string().exactOptional(),
      owner: z.string().exactOptional(),
    }),
  )
  .output(ListStreamingImagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20200801StudiosStudioIdStreamingImages = os
  .route({
    method: 'POST',
    path: '/2020-08-01/studios/{studioId}/streaming-images',
    description: 'Creates a streaming image resource in a studio.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      studioId: z.string(),
      description: z
        .string()
        .min(0)
        .max(256)
        .meta({ description: 'The description.' })
        .exactOptional(),
      ec2ImageId: z
        .string()
        .regex(/^ami-[0-9A-z]+$/)
        .meta({
          description: 'The ID of an EC2 machine image with which to create this streaming image.',
        }),
      name: z
        .string()
        .min(0)
        .max(64)
        .meta({ description: 'A friendly name for a streaming image resource.' }),
      tags: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateStreamingImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801StudiosStudioIdStreamingSessions = os
  .route({
    method: 'GET',
    path: '/2020-08-01/studios/{studioId}/streaming-sessions',
    description: 'Lists the streaming sessions in a studio.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      studioId: z.string(),
      createdBy: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      ownedBy: z.string().exactOptional(),
      sessionIds: z.string().exactOptional(),
    }),
  )
  .output(ListStreamingSessionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20200801StudiosStudioIdStreamingSessions = os
  .route({
    method: 'POST',
    path: '/2020-08-01/studios/{studioId}/streaming-sessions',
    description:
      '<p>Creates a streaming session in a studio.</p> <p>After invoking this operation, you must poll GetStreamingSession until the streaming session is in the <code>READY</code> state.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      studioId: z.string(),
      ec2InstanceType: z
        .enum([
          'g4dn.xlarge',
          'g4dn.2xlarge',
          'g4dn.4xlarge',
          'g4dn.8xlarge',
          'g4dn.12xlarge',
          'g4dn.16xlarge',
          'g3.4xlarge',
          'g3s.xlarge',
          'g5.xlarge',
          'g5.2xlarge',
          'g5.4xlarge',
          'g5.8xlarge',
          'g5.16xlarge',
        ])
        .meta({ description: 'The EC2 Instance type used for the streaming session.' })
        .exactOptional(),
      launchProfileId: z
        .string()
        .meta({
          description:
            'The ID of the launch profile used to control access from the streaming session.',
        }),
      ownedBy: z
        .string()
        .meta({
          description:
            'The user ID of the user that owns the streaming session. The user that owns the session will be logging into the session and interacting with the virtual workstation.',
        })
        .exactOptional(),
      streamingImageId: z
        .string()
        .regex(/^[a-zA-Z0-9-_]*$/)
        .min(0)
        .max(22)
        .meta({ description: 'The ID of the streaming image.' })
        .exactOptional(),
      tags: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateStreamingSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20200801StudiosStudioIdStreamingSessionsSessionIdStreams = os
  .route({
    method: 'POST',
    path: '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}/streams',
    description:
      '<p>Creates a streaming session stream for a streaming session.</p> <p>After invoking this API, invoke GetStreamingSessionStream with the returned streamId to poll the resource until it is in the <code>READY</code> state.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      sessionId: z.string(),
      studioId: z.string(),
      expirationInSeconds: z
        .int()
        .min(60)
        .max(3600)
        .meta({ description: 'The expiration time in seconds.' })
        .exactOptional(),
    }),
  )
  .output(CreateStreamingSessionStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801Studios = os
  .route({
    method: 'GET',
    path: '/2020-08-01/studios',
    description:
      'List studios in your Amazon Web Services accounts in the requested Amazon Web Services Region.',
    successDescription: 'Success',
  })
  .input(z.object({ nextToken: z.string().exactOptional() }))
  .output(ListStudiosResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20200801Studios = os
  .route({
    method: 'POST',
    path: '/2020-08-01/studios',
    description:
      '<p>Create a new studio.</p> <p>When creating a studio, two IAM roles must be provided: the admin role and the user role. These roles are assumed by your users when they log in to the Nimble Studio portal.</p> <p>The user role must have the <code>AmazonNimbleStudio-StudioUser</code> managed policy attached for the portal to function properly.</p> <p>The admin role must have the <code>AmazonNimbleStudio-StudioAdmin</code> managed policy attached for the portal to function properly.</p> <p>You may optionally specify a KMS key in the <code>StudioEncryptionConfiguration</code>.</p> <p>In Nimble Studio, resource names, descriptions, initialization scripts, and other data you provide are always encrypted at rest using an KMS key. By default, this key is owned by Amazon Web Services and managed on your behalf. You may provide your own KMS key when calling <code>CreateStudio</code> to encrypt this data using a key you own and manage.</p> <p>When providing an KMS key during studio creation, Nimble Studio creates KMS grants in your account to provide your studio user and admin roles access to these KMS keys.</p> <p>If you delete this grant, the studio will no longer be accessible to your portal users.</p> <p>If you delete the studio KMS key, your studio will no longer be accessible.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      adminRoleArn: z
        .string()
        .min(0)
        .max(2048)
        .meta({
          description:
            'The IAM role that studio admins will assume when logging in to the Nimble Studio portal.',
        }),
      displayName: z
        .string()
        .min(0)
        .max(64)
        .meta({ description: 'A friendly name for the studio.' }),
      studioEncryptionConfiguration: z
        .object({
          keyArn: z
            .intersection(
              StudioEncryptionConfigurationKeyArnSchema,
              z
                .any()
                .meta({
                  description: 'The ARN for a KMS key that is used to encrypt studio data.',
                }),
            )
            .exactOptional(),
          keyType: z
            .intersection(
              StudioEncryptionConfigurationKeyTypeSchema,
              z
                .any()
                .meta({ description: 'The type of KMS key that is used to encrypt studio data.' }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Configuration of the encryption method that is used for the studio.',
        })
        .exactOptional(),
      studioName: z
        .string()
        .regex(/^[a-z0-9]*$/)
        .min(3)
        .max(64)
        .meta({
          description:
            'The studio name that is used in the URL of the Nimble Studio portal when accessed by Nimble Studio users.',
        }),
      tags: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        })
        .exactOptional(),
      userRoleArn: z
        .string()
        .min(0)
        .max(2048)
        .meta({
          description:
            'The IAM role that studio users will assume when logging in to the Nimble Studio portal.',
        }),
    }),
  )
  .output(CreateStudioResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801StudiosStudioIdStudioComponents = os
  .route({
    method: 'GET',
    path: '/2020-08-01/studios/{studioId}/studio-components',
    description: 'Lists the <code>StudioComponents</code> in a studio.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      studioId: z.string(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      states: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StudioComponentStateSchema),
        )
        .exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StudioComponentTypeSchema),
        )
        .exactOptional(),
    }),
  )
  .output(ListStudioComponentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20200801StudiosStudioIdStudioComponents = os
  .route({
    method: 'POST',
    path: '/2020-08-01/studios/{studioId}/studio-components',
    description: 'Creates a studio component resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      studioId: z.string(),
      configuration: z
        .object({
          activeDirectoryConfiguration: z
            .intersection(
              ActiveDirectoryConfigurationSchema,
              z
                .any()
                .meta({
                  description:
                    'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
                }),
            )
            .exactOptional(),
          computeFarmConfiguration: z
            .intersection(
              ComputeFarmConfigurationSchema,
              z
                .any()
                .meta({
                  description:
                    'The configuration for a render farm that is associated with a studio resource.',
                }),
            )
            .exactOptional(),
          licenseServiceConfiguration: z
            .intersection(
              LicenseServiceConfigurationSchema,
              z
                .any()
                .meta({
                  description:
                    'The configuration for a license service that is associated with a studio resource.',
                }),
            )
            .exactOptional(),
          sharedFileSystemConfiguration: z
            .intersection(
              SharedFileSystemConfigurationSchema,
              z
                .any()
                .meta({
                  description:
                    'The configuration for a shared file storage system that is associated with a studio resource.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'The configuration of the studio component, based on component type.',
        })
        .exactOptional(),
      description: z
        .string()
        .min(0)
        .max(256)
        .meta({ description: 'The description.' })
        .exactOptional(),
      ec2SecurityGroupIds: z
        .array(SecurityGroupIdSchema)
        .min(0)
        .max(30)
        .meta({
          description: 'The EC2 security groups that control access to the studio component.',
        })
        .exactOptional(),
      initializationScripts: z
        .array(StudioComponentInitializationScriptSchema)
        .meta({ description: 'Initialization scripts for studio components.' })
        .exactOptional(),
      name: z.string().min(0).max(64).meta({ description: 'The name for the studio component.' }),
      runtimeRoleArn: z
        .string()
        .min(0)
        .max(2048)
        .meta({
          description:
            'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
        })
        .exactOptional(),
      scriptParameters: z
        .array(ScriptParameterKeyValueSchema)
        .min(0)
        .max(30)
        .meta({ description: 'Parameters for the studio component scripts.' })
        .exactOptional(),
      secureInitializationRoleArn: z
        .string()
        .min(0)
        .max(2048)
        .meta({
          description:
            'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
        })
        .exactOptional(),
      subtype: z
        .enum([
          'AWS_MANAGED_MICROSOFT_AD',
          'AMAZON_FSX_FOR_WINDOWS',
          'AMAZON_FSX_FOR_LUSTRE',
          'CUSTOM',
        ])
        .meta({ description: 'The specific subtype of a studio component.' })
        .exactOptional(),
      tags: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        })
        .exactOptional(),
      type: z
        .enum([
          'ACTIVE_DIRECTORY',
          'SHARED_FILE_SYSTEM',
          'COMPUTE_FARM',
          'LICENSE_SERVICE',
          'CUSTOM',
        ])
        .meta({ description: 'The type of the studio component.' }),
    }),
  )
  .output(CreateStudioComponentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801StudiosStudioIdLaunchProfilesLaunchProfileId = os
  .route({
    method: 'GET',
    path: '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}',
    description: 'Get a launch profile.',
    successDescription: 'Success',
  })
  .input(z.object({ launchProfileId: z.string(), studioId: z.string() }))
  .output(GetLaunchProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20200801StudiosStudioIdLaunchProfilesLaunchProfileId = os
  .route({
    method: 'DELETE',
    path: '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}',
    description: 'Permanently delete a launch profile.',
    successDescription: 'Success',
  })
  .input(z.object({ launchProfileId: z.string(), studioId: z.string() }))
  .output(DeleteLaunchProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patch20200801StudiosStudioIdLaunchProfilesLaunchProfileId = os
  .route({
    method: 'PATCH',
    path: '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}',
    description: 'Update a launch profile.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      launchProfileId: z.string(),
      studioId: z.string(),
      description: z
        .string()
        .min(0)
        .max(256)
        .meta({ description: 'A human-readable description of the launch profile.' })
        .exactOptional(),
      launchProfileProtocolVersions: z
        .array(LaunchProfileProtocolVersionSchema)
        .meta({
          description:
            'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
        })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({ description: 'The name for the launch profile.' })
        .exactOptional(),
      streamConfiguration: z
        .object({
          automaticTerminationMode: z
            .intersection(
              AutomaticTerminationModeSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
                }),
            )
            .exactOptional(),
          clipboardMode: z
            .intersection(
              StreamingClipboardModeSchema,
              z
                .any()
                .meta({
                  description:
                    'Allows or deactivates the use of the system clipboard to copy and paste between the streaming session and streaming client.',
                }),
            )
            .exactOptional(),
          ec2InstanceTypes: z
            .intersection(
              StreamingInstanceTypeListSchema,
              z
                .any()
                .meta({
                  description:
                    'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
                }),
            )
            .exactOptional(),
          maxSessionLengthInMinutes: z
            .intersection(
              StreamConfigurationMaxSessionLengthInMinutesSchema,
              z
                .any()
                .meta({
                  description:
                    'The length of time, in minutes, that a streaming session can be active before it is stopped or terminated. After this point, Nimble Studio automatically terminates or stops the session. The default length of time is 690 minutes, and the maximum length of time is 30 days.',
                }),
            )
            .exactOptional(),
          maxStoppedSessionLengthInMinutes: z
            .intersection(
              StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>Integer that determines if you can start and stop your sessions and how long a session can stay in the <code>STOPPED</code> state. The default value is 0. The maximum value is 5760.</p> <p>This field is allowed only when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code> and <code>automaticTerminationMode</code> is <code>ACTIVATED</code>.</p> <p>If the value is set to 0, your sessions can’t be <code>STOPPED</code>. If you then call <code>StopStreamingSession</code>, the session fails. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be terminated (instead of <code>STOPPED</code>).</p> <p>If the value is set to a positive number, the session can be stopped. You can call <code>StopStreamingSession</code> to stop sessions in the <code>READY</code> state. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be stopped (instead of terminated).</p>',
                }),
            )
            .exactOptional(),
          sessionBackup: z
            .intersection(
              StreamConfigurationSessionBackupSchema,
              z
                .any()
                .meta({
                  description:
                    'Configures how streaming sessions are backed up when launched from this launch profile.',
                }),
            )
            .exactOptional(),
          sessionPersistenceMode: z
            .intersection(
              SessionPersistenceModeSchema,
              z
                .any()
                .meta({
                  description:
                    'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
                }),
            )
            .exactOptional(),
          sessionStorage: z
            .intersection(
              StreamConfigurationSessionStorageSchema,
              z
                .any()
                .meta({
                  description:
                    'The upload storage for a streaming workstation that is created using this launch profile.',
                }),
            )
            .exactOptional(),
          streamingImageIds: z
            .intersection(
              StreamingImageIdListSchema,
              z
                .any()
                .meta({
                  description:
                    'The streaming images that users can select from when launching a streaming session with this launch profile.',
                }),
            )
            .exactOptional(),
          volumeConfiguration: z
            .intersection(
              VolumeConfigurationSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Configuration for streaming workstations created using this launch profile.',
        })
        .exactOptional(),
      studioComponentIds: z
        .array(StringSchema)
        .min(1)
        .max(100)
        .meta({
          description:
            'Unique identifiers for a collection of studio components that can be used with this launch profile.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateLaunchProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId = os
  .route({
    method: 'GET',
    path: '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership/{principalId}',
    description: 'Get a user persona in launch profile membership.',
    successDescription: 'Success',
  })
  .input(z.object({ launchProfileId: z.string(), principalId: z.string(), studioId: z.string() }))
  .output(GetLaunchProfileMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId = os
  .route({
    method: 'DELETE',
    path: '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership/{principalId}',
    description: 'Delete a user from launch profile membership.',
    successDescription: 'Success',
  })
  .input(z.object({ launchProfileId: z.string(), principalId: z.string(), studioId: z.string() }))
  .output(DeleteLaunchProfileMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId = os
  .route({
    method: 'PATCH',
    path: '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership/{principalId}',
    description: 'Update a user persona in launch profile membership.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      launchProfileId: z.string(),
      principalId: z.string(),
      studioId: z.string(),
      persona: z.literal('USER').meta({ description: 'The persona.' }),
    }),
  )
  .output(UpdateLaunchProfileMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801StudiosStudioIdStreamingImagesStreamingImageId = os
  .route({
    method: 'GET',
    path: '/2020-08-01/studios/{studioId}/streaming-images/{streamingImageId}',
    description: 'Get streaming image.',
    successDescription: 'Success',
  })
  .input(z.object({ streamingImageId: z.string(), studioId: z.string() }))
  .output(GetStreamingImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20200801StudiosStudioIdStreamingImagesStreamingImageId = os
  .route({
    method: 'DELETE',
    path: '/2020-08-01/studios/{studioId}/streaming-images/{streamingImageId}',
    description: 'Delete streaming image.',
    successDescription: 'Success',
  })
  .input(z.object({ streamingImageId: z.string(), studioId: z.string() }))
  .output(DeleteStreamingImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patch20200801StudiosStudioIdStreamingImagesStreamingImageId = os
  .route({
    method: 'PATCH',
    path: '/2020-08-01/studios/{studioId}/streaming-images/{streamingImageId}',
    description: 'Update streaming image.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      streamingImageId: z.string(),
      studioId: z.string(),
      description: z
        .string()
        .min(0)
        .max(256)
        .meta({ description: 'The description.' })
        .exactOptional(),
      name: z
        .string()
        .min(0)
        .max(64)
        .meta({ description: 'A friendly name for a streaming image resource.' })
        .exactOptional(),
    }),
  )
  .output(UpdateStreamingImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801StudiosStudioIdStreamingSessionsSessionId = os
  .route({
    method: 'GET',
    path: '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}',
    description:
      '<p>Gets StreamingSession resource.</p> <p>Invoke this operation to poll for a streaming session state while creating or deleting a session.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ sessionId: z.string(), studioId: z.string() }))
  .output(GetStreamingSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20200801StudiosStudioIdStreamingSessionsSessionId = os
  .route({
    method: 'DELETE',
    path: '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}',
    description:
      '<p>Deletes streaming session resource.</p> <p>After invoking this operation, use GetStreamingSession to poll the resource until it transitions to a <code>DELETED</code> state.</p> <p>A streaming session will count against your streaming session quota until it is marked <code>DELETED</code>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ sessionId: z.string(), studioId: z.string() }))
  .output(DeleteStreamingSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801StudiosStudioId = os
  .route({
    method: 'GET',
    path: '/2020-08-01/studios/{studioId}',
    description: 'Get a studio resource.',
    successDescription: 'Success',
  })
  .input(z.object({ studioId: z.string() }))
  .output(GetStudioResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20200801StudiosStudioId = os
  .route({
    method: 'DELETE',
    path: '/2020-08-01/studios/{studioId}',
    description: 'Delete a studio resource.',
    successDescription: 'Success',
  })
  .input(z.object({ studioId: z.string() }))
  .output(DeleteStudioResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patch20200801StudiosStudioId = os
  .route({
    method: 'PATCH',
    path: '/2020-08-01/studios/{studioId}',
    description:
      '<p>Update a Studio resource.</p> <p>Currently, this operation only supports updating the displayName of your studio.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      studioId: z.string(),
      adminRoleArn: z
        .string()
        .min(0)
        .max(2048)
        .meta({
          description:
            'The IAM role that Studio Admins will assume when logging in to the Nimble Studio portal.',
        })
        .exactOptional(),
      displayName: z
        .string()
        .min(0)
        .max(64)
        .meta({ description: 'A friendly name for the studio.' })
        .exactOptional(),
      userRoleArn: z
        .string()
        .min(0)
        .max(2048)
        .meta({
          description:
            'The IAM role that Studio Users will assume when logging in to the Nimble Studio portal.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateStudioResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801StudiosStudioIdStudioComponentsStudioComponentId = os
  .route({
    method: 'GET',
    path: '/2020-08-01/studios/{studioId}/studio-components/{studioComponentId}',
    description: 'Gets a studio component resource.',
    successDescription: 'Success',
  })
  .input(z.object({ studioComponentId: z.string(), studioId: z.string() }))
  .output(GetStudioComponentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20200801StudiosStudioIdStudioComponentsStudioComponentId = os
  .route({
    method: 'DELETE',
    path: '/2020-08-01/studios/{studioId}/studio-components/{studioComponentId}',
    description: 'Deletes a studio component resource.',
    successDescription: 'Success',
  })
  .input(z.object({ studioComponentId: z.string(), studioId: z.string() }))
  .output(DeleteStudioComponentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patch20200801StudiosStudioIdStudioComponentsStudioComponentId = os
  .route({
    method: 'PATCH',
    path: '/2020-08-01/studios/{studioId}/studio-components/{studioComponentId}',
    description: 'Updates a studio component resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      studioComponentId: z.string(),
      studioId: z.string(),
      configuration: z
        .object({
          activeDirectoryConfiguration: z
            .intersection(
              ActiveDirectoryConfigurationSchema,
              z
                .any()
                .meta({
                  description:
                    'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
                }),
            )
            .exactOptional(),
          computeFarmConfiguration: z
            .intersection(
              ComputeFarmConfigurationSchema,
              z
                .any()
                .meta({
                  description:
                    'The configuration for a render farm that is associated with a studio resource.',
                }),
            )
            .exactOptional(),
          licenseServiceConfiguration: z
            .intersection(
              LicenseServiceConfigurationSchema,
              z
                .any()
                .meta({
                  description:
                    'The configuration for a license service that is associated with a studio resource.',
                }),
            )
            .exactOptional(),
          sharedFileSystemConfiguration: z
            .intersection(
              SharedFileSystemConfigurationSchema,
              z
                .any()
                .meta({
                  description:
                    'The configuration for a shared file storage system that is associated with a studio resource.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'The configuration of the studio component, based on component type.',
        })
        .exactOptional(),
      description: z
        .string()
        .min(0)
        .max(256)
        .meta({ description: 'The description.' })
        .exactOptional(),
      ec2SecurityGroupIds: z
        .array(SecurityGroupIdSchema)
        .min(0)
        .max(30)
        .meta({
          description: 'The EC2 security groups that control access to the studio component.',
        })
        .exactOptional(),
      initializationScripts: z
        .array(StudioComponentInitializationScriptSchema)
        .meta({ description: 'Initialization scripts for studio components.' })
        .exactOptional(),
      name: z
        .string()
        .min(0)
        .max(64)
        .meta({ description: 'The name for the studio component.' })
        .exactOptional(),
      runtimeRoleArn: z
        .string()
        .min(0)
        .max(2048)
        .meta({
          description:
            'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
        })
        .exactOptional(),
      scriptParameters: z
        .array(ScriptParameterKeyValueSchema)
        .min(0)
        .max(30)
        .meta({ description: 'Parameters for the studio component scripts.' })
        .exactOptional(),
      secureInitializationRoleArn: z
        .string()
        .min(0)
        .max(2048)
        .meta({
          description:
            'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
        })
        .exactOptional(),
      subtype: z
        .enum([
          'AWS_MANAGED_MICROSOFT_AD',
          'AMAZON_FSX_FOR_WINDOWS',
          'AMAZON_FSX_FOR_LUSTRE',
          'CUSTOM',
        ])
        .meta({ description: 'The specific subtype of a studio component.' })
        .exactOptional(),
      type: z
        .enum([
          'ACTIVE_DIRECTORY',
          'SHARED_FILE_SYSTEM',
          'COMPUTE_FARM',
          'LICENSE_SERVICE',
          'CUSTOM',
        ])
        .meta({ description: 'The type of the studio component.' })
        .exactOptional(),
    }),
  )
  .output(UpdateStudioComponentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801StudiosStudioIdMembershipPrincipalId = os
  .route({
    method: 'GET',
    path: '/2020-08-01/studios/{studioId}/membership/{principalId}',
    description: "Get a user's membership in a studio.",
    successDescription: 'Success',
  })
  .input(z.object({ principalId: z.string(), studioId: z.string() }))
  .output(GetStudioMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20200801StudiosStudioIdMembershipPrincipalId = os
  .route({
    method: 'DELETE',
    path: '/2020-08-01/studios/{studioId}/membership/{principalId}',
    description: 'Delete a user from studio membership.',
    successDescription: 'Success',
  })
  .input(z.object({ principalId: z.string(), studioId: z.string() }))
  .output(DeleteStudioMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801EulasEulaId = os
  .route({
    method: 'GET',
    path: '/2020-08-01/eulas/{eulaId}',
    description: 'Get EULA.',
    successDescription: 'Success',
  })
  .input(z.object({ eulaId: z.string() }))
  .output(GetEulaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetails = os
  .route({
    method: 'GET',
    path: '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/details',
    description:
      'Launch profile details include the launch profile resource and summary information of resources that are used by, or available to, the launch profile. This includes the name and description of all studio components used by the launch profiles, and the name and description of streaming images that can be used with this launch profile.',
    successDescription: 'Success',
  })
  .input(z.object({ launchProfileId: z.string(), studioId: z.string() }))
  .output(GetLaunchProfileDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatform =
  os
    .route({
      method: 'GET',
      path: '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/init#launchProfileProtocolVersions&launchPurpose&platform',
      description: 'Get a launch profile initialization.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        launchProfileId: z.string(),
        studioId: z.string(),
        launchProfileProtocolVersions: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        ),
        launchPurpose: z.string(),
        platform: z.string(),
      }),
    )
    .output(GetLaunchProfileInitializationResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801StudiosStudioIdStreamingSessionBackupsBackupId = os
  .route({
    method: 'GET',
    path: '/2020-08-01/studios/{studioId}/streaming-session-backups/{backupId}',
    description:
      '<p>Gets <code>StreamingSessionBackup</code> resource.</p> <p>Invoke this operation to poll for a streaming session backup while stopping a streaming session.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ backupId: z.string(), studioId: z.string() }))
  .output(GetStreamingSessionBackupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamId = os
  .route({
    method: 'GET',
    path: '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}/streams/{streamId}',
    description:
      '<p>Gets a StreamingSessionStream for a streaming session.</p> <p>Invoke this operation to poll the resource after invoking <code>CreateStreamingSessionStream</code>.</p> <p>After the <code>StreamingSessionStream</code> changes to the <code>READY</code> state, the url property will contain a stream to be used with the DCV streaming client.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ sessionId: z.string(), streamId: z.string(), studioId: z.string() }))
  .output(GetStreamingSessionStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801Eulas = os
  .route({
    method: 'GET',
    path: '/2020-08-01/eulas',
    description: 'List EULAs.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      eulaIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  )
  .output(ListEulasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembership = os
  .route({
    method: 'GET',
    path: '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership',
    description: 'Get all users in a given launch profile membership.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      launchProfileId: z.string(),
      studioId: z.string(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  )
  .output(ListLaunchProfileMembersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembership = os
  .route({
    method: 'POST',
    path: '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership',
    description: 'Add/update users with given persona to launch profile membership.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      launchProfileId: z.string(),
      studioId: z.string(),
      identityStoreId: z.string().meta({ description: 'The ID of the identity store.' }),
      members: z
        .array(NewLaunchProfileMemberSchema)
        .min(1)
        .max(20)
        .meta({ description: 'A list of members.' }),
    }),
  )
  .output(PutLaunchProfileMembersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801StudiosStudioIdStreamingSessionBackups = os
  .route({
    method: 'GET',
    path: '/2020-08-01/studios/{studioId}/streaming-session-backups',
    description: 'Lists the backups of a streaming session in a studio.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      studioId: z.string(),
      nextToken: z.string().exactOptional(),
      ownedBy: z.string().exactOptional(),
    }),
  )
  .output(ListStreamingSessionBackupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801StudiosStudioIdMembership = os
  .route({
    method: 'GET',
    path: '/2020-08-01/studios/{studioId}/membership',
    description:
      '<p>Get all users in a given studio membership.</p> <note> <p> <code>ListStudioMembers</code> only returns admin members.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      studioId: z.string(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  )
  .output(ListStudioMembersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20200801StudiosStudioIdMembership = os
  .route({
    method: 'POST',
    path: '/2020-08-01/studios/{studioId}/membership',
    description: 'Add/update users with given persona to studio membership.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      studioId: z.string(),
      identityStoreId: z.string().meta({ description: 'The ID of the identity store.' }),
      members: z
        .array(NewStudioMemberSchema)
        .min(1)
        .max(20)
        .meta({ description: 'A list of members.' }),
    }),
  )
  .output(PutStudioMembersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801TagsResourceArn = os
  .route({
    method: 'GET',
    path: '/2020-08-01/tags/{resourceArn}',
    description:
      '<p>Gets the tags for a resource, given its Amazon Resource Names (ARN).</p> <p>This operation supports ARNs for all resource types in Nimble Studio that support tags, including studio, studio component, launch profile, streaming image, and streaming session. All resources that can be tagged will contain an ARN property, so you do not have to create this ARN yourself.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ resourceArn: z.string() }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20200801TagsResourceArn = os
  .route({
    method: 'POST',
    path: '/2020-08-01/tags/{resourceArn}',
    description: 'Creates tags for a resource, given its ARN.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z.string(),
      tags: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        })
        .exactOptional(),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20200801StudiosStudioIdStreamingSessionsSessionIdStart = os
  .route({
    method: 'POST',
    path: '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}/start',
    description:
      'Transitions sessions from the <code>STOPPED</code> state into the <code>READY</code> state. The <code>START_IN_PROGRESS</code> state is the intermediate state between the <code>STOPPED</code> and <code>READY</code> states.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      sessionId: z.string(),
      studioId: z.string(),
      backupId: z.string().meta({ description: 'The ID of the backup.' }).exactOptional(),
    }),
  )
  .output(StartStreamingSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const put20200801StudiosStudioIdSsoConfiguration = os
  .route({
    method: 'PUT',
    path: '/2020-08-01/studios/{studioId}/sso-configuration',
    description:
      '<p>Repairs the IAM Identity Center configuration for a given studio.</p> <p>If the studio has a valid IAM Identity Center configuration currently associated with it, this operation will fail with a validation error.</p> <p>If the studio does not have a valid IAM Identity Center configuration currently associated with it, then a new IAM Identity Center application is created for the studio and the studio is changed to the <code>READY</code> state.</p> <p>After the IAM Identity Center application is repaired, you must use the Amazon Nimble Studio console to add administrators and users to your studio.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ studioId: z.string() }))
  .output(StartStudioSSOConfigurationRepairResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20200801StudiosStudioIdStreamingSessionsSessionIdStop = os
  .route({
    method: 'POST',
    path: '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}/stop',
    description:
      'Transitions sessions from the <code>READY</code> state into the <code>STOPPED</code> state. The <code>STOP_IN_PROGRESS</code> state is the intermediate state between the <code>READY</code> and <code>STOPPED</code> states.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      sessionId: z.string(),
      studioId: z.string(),
      volumeRetentionMode: z
        .enum(['RETAIN', 'DELETE'])
        .meta({
          description:
            'Adds additional instructions to a streaming session stop action to either retain the EBS volumes or delete the EBS volumes.',
        })
        .exactOptional(),
    }),
  )
  .output(StopStreamingSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20200801TagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/2020-08-01/tags/{resourceArn}#tagKeys',
    description: 'Deletes the tags for a resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z.string(),
      tagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
