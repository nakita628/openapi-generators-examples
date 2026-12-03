import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const _20200801Router = t.router({
  get20200801StudiosStudioIdEulaAcceptances: t.procedure
    .input(
      z.object({
        eulaIds: z.array(StringSchema).exactOptional(),
        nextToken: z.string().exactOptional(),
        studioId: z.string(),
      }),
    )
    .output(ListEulaAcceptancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdEulaAcceptances: t.procedure
    .input(
      z.object({
        studioId: z.string(),
        eulaIds: z.array(StringSchema).meta({ description: 'The EULA ID.' }).exactOptional(),
      }),
    )
    .output(AcceptEulasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfiles: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        principalId: z.string().exactOptional(),
        states: z.array(LaunchProfileStateSchema).exactOptional(),
        studioId: z.string(),
      }),
    )
    .output(ListLaunchProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdLaunchProfiles: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingImages: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        studioId: z.string(),
      }),
    )
    .output(ListStreamingImagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStreamingImages: t.procedure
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
            description:
              'The ID of an EC2 machine image with which to create this streaming image.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingSessions: t.procedure
    .input(
      z.object({
        createdBy: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        ownedBy: z.string().exactOptional(),
        sessionIds: z.string().exactOptional(),
        studioId: z.string(),
      }),
    )
    .output(ListStreamingSessionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStreamingSessions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStreamingSessionsSessionIdStreams: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801Studios: t.procedure
    .input(z.object({ nextToken: z.string().exactOptional() }))
    .output(ListStudiosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801Studios: t.procedure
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
                  .meta({
                    description: 'The type of KMS key that is used to encrypt studio data.',
                  }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStudioComponents: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        states: z.array(StudioComponentStateSchema).exactOptional(),
        studioId: z.string(),
        types: z.array(StudioComponentTypeSchema).exactOptional(),
      }),
    )
    .output(ListStudioComponentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStudioComponents: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileId: t.procedure
    .input(z.object({ launchProfileId: z.string(), studioId: z.string() }))
    .output(GetLaunchProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdLaunchProfilesLaunchProfileId: t.procedure
    .input(z.object({ launchProfileId: z.string(), studioId: z.string() }))
    .output(DeleteLaunchProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20200801StudiosStudioIdLaunchProfilesLaunchProfileId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId: t.procedure
    .input(z.object({ launchProfileId: z.string(), principalId: z.string(), studioId: z.string() }))
    .output(GetLaunchProfileMemberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId: t.procedure
    .input(z.object({ launchProfileId: z.string(), principalId: z.string(), studioId: z.string() }))
    .output(DeleteLaunchProfileMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId: t.procedure
    .input(
      z.object({
        launchProfileId: z.string(),
        principalId: z.string(),
        studioId: z.string(),
        persona: z.literal('USER').meta({ description: 'The persona.' }),
      }),
    )
    .output(UpdateLaunchProfileMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingImagesStreamingImageId: t.procedure
    .input(z.object({ streamingImageId: z.string(), studioId: z.string() }))
    .output(GetStreamingImageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdStreamingImagesStreamingImageId: t.procedure
    .input(z.object({ streamingImageId: z.string(), studioId: z.string() }))
    .output(DeleteStreamingImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20200801StudiosStudioIdStreamingImagesStreamingImageId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingSessionsSessionId: t.procedure
    .input(z.object({ sessionId: z.string(), studioId: z.string() }))
    .output(GetStreamingSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdStreamingSessionsSessionId: t.procedure
    .input(z.object({ sessionId: z.string(), studioId: z.string() }))
    .output(DeleteStreamingSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioId: t.procedure
    .input(z.object({ studioId: z.string() }))
    .output(GetStudioResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioId: t.procedure
    .input(z.object({ studioId: z.string() }))
    .output(DeleteStudioResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20200801StudiosStudioId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStudioComponentsStudioComponentId: t.procedure
    .input(z.object({ studioComponentId: z.string(), studioId: z.string() }))
    .output(GetStudioComponentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdStudioComponentsStudioComponentId: t.procedure
    .input(z.object({ studioComponentId: z.string(), studioId: z.string() }))
    .output(DeleteStudioComponentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20200801StudiosStudioIdStudioComponentsStudioComponentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdMembershipPrincipalId: t.procedure
    .input(z.object({ principalId: z.string(), studioId: z.string() }))
    .output(GetStudioMemberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdMembershipPrincipalId: t.procedure
    .input(z.object({ principalId: z.string(), studioId: z.string() }))
    .output(DeleteStudioMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801EulasEulaId: t.procedure
    .input(z.object({ eulaId: z.string() }))
    .output(GetEulaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetails: t.procedure
    .input(z.object({ launchProfileId: z.string(), studioId: z.string() }))
    .output(GetLaunchProfileDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatform:
    t.procedure
      .input(
        z.object({
          launchProfileId: z.string(),
          launchProfileProtocolVersions: z.array(StringSchema),
          launchPurpose: z.string(),
          platform: z.string(),
          studioId: z.string(),
        }),
      )
      .output(GetLaunchProfileInitializationResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  get20200801StudiosStudioIdStreamingSessionBackupsBackupId: t.procedure
    .input(z.object({ backupId: z.string(), studioId: z.string() }))
    .output(GetStreamingSessionBackupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamId: t.procedure
    .input(z.object({ sessionId: z.string(), streamId: z.string(), studioId: z.string() }))
    .output(GetStreamingSessionStreamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801Eulas: t.procedure
    .input(
      z.object({
        eulaIds: z.array(StringSchema).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListEulasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembership: t.procedure
    .input(
      z.object({
        launchProfileId: z.string(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        studioId: z.string(),
      }),
    )
    .output(ListLaunchProfileMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembership: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingSessionBackups: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        ownedBy: z.string().exactOptional(),
        studioId: z.string(),
      }),
    )
    .output(ListStreamingSessionBackupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdMembership: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        studioId: z.string(),
      }),
    )
    .output(ListStudioMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdMembership: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801TagsResourceArn: t.procedure
    .input(z.object({ resourceArn: z.string() }))
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801TagsResourceArn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStreamingSessionsSessionIdStart: t.procedure
    .input(
      z.object({
        sessionId: z.string(),
        studioId: z.string(),
        backupId: z.string().meta({ description: 'The ID of the backup.' }).exactOptional(),
      }),
    )
    .output(StartStreamingSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200801StudiosStudioIdSsoConfiguration: t.procedure
    .input(z.object({ studioId: z.string() }))
    .output(StartStudioSSOConfigurationRepairResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStreamingSessionsSessionIdStop: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801TagsResourceArnTagKeys: t.procedure
    .input(z.object({ resourceArn: z.string(), tagKeys: z.array(StringSchema) }))
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
