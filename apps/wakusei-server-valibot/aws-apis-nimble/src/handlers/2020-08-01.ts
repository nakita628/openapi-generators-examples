import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      studioId: v.string(),
      eulaIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      ),
      nextToken: v.optional(v.string()),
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
    v.object({
      studioId: v.string(),
      eulaIds: v.optional(v.pipe(v.array(StringSchema), v.description('The EULA ID.'))),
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
    v.object({
      studioId: v.string(),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      nextToken: v.optional(v.string()),
      principalId: v.optional(v.string()),
      states: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(LaunchProfileStateSchema),
        ),
      ),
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
    v.object({
      studioId: v.string(),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('A human-readable description of the launch profile.'),
        ),
      ),
      ec2SubnetIds: v.pipe(
        v.pipe(v.array(EC2SubnetIdSchema), v.minLength(0), v.maxLength(6)),
        v.description(
          'Specifies the IDs of the EC2 subnets where streaming sessions will be accessible from. These subnets must support the specified instance types. ',
        ),
      ),
      launchProfileProtocolVersions: v.pipe(
        v.array(LaunchProfileProtocolVersionSchema),
        v.description(
          'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The name for the launch profile.'),
      ),
      streamConfiguration: v.pipe(
        v.partial(
          v.object({
            automaticTerminationMode: v.intersect([
              AutomaticTerminationModeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
                ),
              ),
            ]),
            clipboardMode: v.intersect([
              StreamingClipboardModeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Allows or deactivates the use of the system clipboard to copy and paste between the streaming session and streaming client.',
                ),
              ),
            ]),
            ec2InstanceTypes: v.intersect([
              StreamingInstanceTypeListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
                ),
              ),
            ]),
            maxSessionLengthInMinutes: v.intersect([
              StreamConfigurationMaxSessionLengthInMinutesSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The length of time, in minutes, that a streaming session can be active before it is stopped or terminated. After this point, Nimble Studio automatically terminates or stops the session. The default length of time is 690 minutes, and the maximum length of time is 30 days.',
                ),
              ),
            ]),
            maxStoppedSessionLengthInMinutes: v.intersect([
              StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Integer that determines if you can start and stop your sessions and how long a session can stay in the <code>STOPPED</code> state. The default value is 0. The maximum value is 5760.</p> <p>This field is allowed only when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code> and <code>automaticTerminationMode</code> is <code>ACTIVATED</code>.</p> <p>If the value is set to 0, your sessions can’t be <code>STOPPED</code>. If you then call <code>StopStreamingSession</code>, the session fails. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be terminated (instead of <code>STOPPED</code>).</p> <p>If the value is set to a positive number, the session can be stopped. You can call <code>StopStreamingSession</code> to stop sessions in the <code>READY</code> state. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be stopped (instead of terminated).</p>',
                ),
              ),
            ]),
            sessionBackup: v.intersect([
              StreamConfigurationSessionBackupSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Configures how streaming sessions are backed up when launched from this launch profile.',
                ),
              ),
            ]),
            sessionPersistenceMode: v.intersect([
              SessionPersistenceModeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
                ),
              ),
            ]),
            sessionStorage: v.intersect([
              StreamConfigurationSessionStorageSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The upload storage for a streaming workstation that is created using this launch profile.',
                ),
              ),
            ]),
            streamingImageIds: v.intersect([
              StreamingImageIdListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The streaming images that users can select from when launching a streaming session with this launch profile.',
                ),
              ),
            ]),
            volumeConfiguration: v.intersect([
              VolumeConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Configuration for streaming workstations created using this launch profile.',
        ),
      ),
      studioComponentIds: v.pipe(
        v.pipe(v.array(StringSchema), v.minLength(1), v.maxLength(100)),
        v.description(
          'Unique identifiers for a collection of studio components that can be used with this launch profile.',
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          ),
        ),
      ),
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
    v.object({
      studioId: v.string(),
      nextToken: v.optional(v.string()),
      owner: v.optional(v.string()),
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
    v.object({
      studioId: v.string(),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('The description.'),
        ),
      ),
      ec2ImageId: v.pipe(
        v.pipe(v.string(), v.regex(/^ami-[0-9A-z]+$/)),
        v.description('The ID of an EC2 machine image with which to create this streaming image.'),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
        v.description('A friendly name for a streaming image resource.'),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          ),
        ),
      ),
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
    v.object({
      studioId: v.string(),
      createdBy: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      ownedBy: v.optional(v.string()),
      sessionIds: v.optional(v.string()),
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
    v.object({
      studioId: v.string(),
      ec2InstanceType: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('The EC2 Instance type used for the streaming session.'),
        ),
      ),
      launchProfileId: v.pipe(
        v.string(),
        v.description(
          'The ID of the launch profile used to control access from the streaming session.',
        ),
      ),
      ownedBy: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The user ID of the user that owns the streaming session. The user that owns the session will be logging into the session and interacting with the virtual workstation.',
          ),
        ),
      ),
      streamingImageId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]*$/), v.minCodePoints(0), v.maxCodePoints(22)),
          v.description('The ID of the streaming image.'),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          ),
        ),
      ),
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
    v.object({
      sessionId: v.string(),
      studioId: v.string(),
      expirationInSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(3600)),
          v.description('The expiration time in seconds.'),
        ),
      ),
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
  .input(v.object({ nextToken: v.optional(v.string()) }))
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
    v.object({
      adminRoleArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
        v.description(
          'The IAM role that studio admins will assume when logging in to the Nimble Studio portal.',
        ),
      ),
      displayName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
        v.description('A friendly name for the studio.'),
      ),
      studioEncryptionConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              keyArn: v.intersect([
                StudioEncryptionConfigurationKeyArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The ARN for a KMS key that is used to encrypt studio data.'),
                ),
              ]),
              keyType: v.intersect([
                StudioEncryptionConfigurationKeyTypeSchema,
                v.pipe(
                  v.any(),
                  v.description('The type of KMS key that is used to encrypt studio data.'),
                ),
              ]),
            }),
          ),
          v.description('Configuration of the encryption method that is used for the studio.'),
        ),
      ),
      studioName: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9]*$/), v.minCodePoints(3), v.maxCodePoints(64)),
        v.description(
          'The studio name that is used in the URL of the Nimble Studio portal when accessed by Nimble Studio users.',
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          ),
        ),
      ),
      userRoleArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
        v.description(
          'The IAM role that studio users will assume when logging in to the Nimble Studio portal.',
        ),
      ),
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
    v.object({
      studioId: v.string(),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      nextToken: v.optional(v.string()),
      states: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StudioComponentStateSchema),
        ),
      ),
      types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StudioComponentTypeSchema),
        ),
      ),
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
    v.object({
      studioId: v.string(),
      configuration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              activeDirectoryConfiguration: v.intersect([
                ActiveDirectoryConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
                  ),
                ),
              ]),
              computeFarmConfiguration: v.intersect([
                ComputeFarmConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The configuration for a render farm that is associated with a studio resource.',
                  ),
                ),
              ]),
              licenseServiceConfiguration: v.intersect([
                LicenseServiceConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The configuration for a license service that is associated with a studio resource.',
                  ),
                ),
              ]),
              sharedFileSystemConfiguration: v.intersect([
                SharedFileSystemConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The configuration for a shared file storage system that is associated with a studio resource.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The configuration of the studio component, based on component type.'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('The description.'),
        ),
      ),
      ec2SecurityGroupIds: v.optional(
        v.pipe(
          v.pipe(v.array(SecurityGroupIdSchema), v.minLength(0), v.maxLength(30)),
          v.description('The EC2 security groups that control access to the studio component.'),
        ),
      ),
      initializationScripts: v.optional(
        v.pipe(
          v.array(StudioComponentInitializationScriptSchema),
          v.description('Initialization scripts for studio components.'),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
        v.description('The name for the studio component.'),
      ),
      runtimeRoleArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
          v.description(
            'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
          ),
        ),
      ),
      scriptParameters: v.optional(
        v.pipe(
          v.pipe(v.array(ScriptParameterKeyValueSchema), v.minLength(0), v.maxLength(30)),
          v.description('Parameters for the studio component scripts.'),
        ),
      ),
      secureInitializationRoleArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
          v.description(
            'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
          ),
        ),
      ),
      subtype: v.optional(
        v.pipe(
          v.picklist([
            'AWS_MANAGED_MICROSOFT_AD',
            'AMAZON_FSX_FOR_WINDOWS',
            'AMAZON_FSX_FOR_LUSTRE',
            'CUSTOM',
          ]),
          v.description('The specific subtype of a studio component.'),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          ),
        ),
      ),
      type: v.pipe(
        v.picklist([
          'ACTIVE_DIRECTORY',
          'SHARED_FILE_SYSTEM',
          'COMPUTE_FARM',
          'LICENSE_SERVICE',
          'CUSTOM',
        ]),
        v.description('The type of the studio component.'),
      ),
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
  .input(v.object({ launchProfileId: v.string(), studioId: v.string() }))
  .output(GetLaunchProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20200801StudiosStudioIdLaunchProfilesLaunchProfileId = os
  .route({
    method: 'DELETE',
    path: '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}',
    description: 'Permanently delete a launch profile.',
    successDescription: 'Success',
  })
  .input(v.object({ launchProfileId: v.string(), studioId: v.string() }))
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
    v.object({
      launchProfileId: v.string(),
      studioId: v.string(),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('A human-readable description of the launch profile.'),
        ),
      ),
      launchProfileProtocolVersions: v.optional(
        v.pipe(
          v.array(LaunchProfileProtocolVersionSchema),
          v.description(
            'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The name for the launch profile.'),
        ),
      ),
      streamConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              automaticTerminationMode: v.intersect([
                AutomaticTerminationModeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
                  ),
                ),
              ]),
              clipboardMode: v.intersect([
                StreamingClipboardModeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Allows or deactivates the use of the system clipboard to copy and paste between the streaming session and streaming client.',
                  ),
                ),
              ]),
              ec2InstanceTypes: v.intersect([
                StreamingInstanceTypeListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
                  ),
                ),
              ]),
              maxSessionLengthInMinutes: v.intersect([
                StreamConfigurationMaxSessionLengthInMinutesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The length of time, in minutes, that a streaming session can be active before it is stopped or terminated. After this point, Nimble Studio automatically terminates or stops the session. The default length of time is 690 minutes, and the maximum length of time is 30 days.',
                  ),
                ),
              ]),
              maxStoppedSessionLengthInMinutes: v.intersect([
                StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Integer that determines if you can start and stop your sessions and how long a session can stay in the <code>STOPPED</code> state. The default value is 0. The maximum value is 5760.</p> <p>This field is allowed only when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code> and <code>automaticTerminationMode</code> is <code>ACTIVATED</code>.</p> <p>If the value is set to 0, your sessions can’t be <code>STOPPED</code>. If you then call <code>StopStreamingSession</code>, the session fails. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be terminated (instead of <code>STOPPED</code>).</p> <p>If the value is set to a positive number, the session can be stopped. You can call <code>StopStreamingSession</code> to stop sessions in the <code>READY</code> state. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be stopped (instead of terminated).</p>',
                  ),
                ),
              ]),
              sessionBackup: v.intersect([
                StreamConfigurationSessionBackupSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Configures how streaming sessions are backed up when launched from this launch profile.',
                  ),
                ),
              ]),
              sessionPersistenceMode: v.intersect([
                SessionPersistenceModeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
                  ),
                ),
              ]),
              sessionStorage: v.intersect([
                StreamConfigurationSessionStorageSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The upload storage for a streaming workstation that is created using this launch profile.',
                  ),
                ),
              ]),
              streamingImageIds: v.intersect([
                StreamingImageIdListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The streaming images that users can select from when launching a streaming session with this launch profile.',
                  ),
                ),
              ]),
              volumeConfiguration: v.intersect([
                VolumeConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Configuration for streaming workstations created using this launch profile.',
          ),
        ),
      ),
      studioComponentIds: v.optional(
        v.pipe(
          v.pipe(v.array(StringSchema), v.minLength(1), v.maxLength(100)),
          v.description(
            'Unique identifiers for a collection of studio components that can be used with this launch profile.',
          ),
        ),
      ),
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
  .input(v.object({ launchProfileId: v.string(), principalId: v.string(), studioId: v.string() }))
  .output(GetLaunchProfileMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId = os
  .route({
    method: 'DELETE',
    path: '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership/{principalId}',
    description: 'Delete a user from launch profile membership.',
    successDescription: 'Success',
  })
  .input(v.object({ launchProfileId: v.string(), principalId: v.string(), studioId: v.string() }))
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
    v.object({
      launchProfileId: v.string(),
      principalId: v.string(),
      studioId: v.string(),
      persona: v.pipe(v.literal('USER'), v.description('The persona.')),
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
  .input(v.object({ streamingImageId: v.string(), studioId: v.string() }))
  .output(GetStreamingImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20200801StudiosStudioIdStreamingImagesStreamingImageId = os
  .route({
    method: 'DELETE',
    path: '/2020-08-01/studios/{studioId}/streaming-images/{streamingImageId}',
    description: 'Delete streaming image.',
    successDescription: 'Success',
  })
  .input(v.object({ streamingImageId: v.string(), studioId: v.string() }))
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
    v.object({
      streamingImageId: v.string(),
      studioId: v.string(),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('The description.'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
          v.description('A friendly name for a streaming image resource.'),
        ),
      ),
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
  .input(v.object({ sessionId: v.string(), studioId: v.string() }))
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
  .input(v.object({ sessionId: v.string(), studioId: v.string() }))
  .output(DeleteStreamingSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801StudiosStudioId = os
  .route({
    method: 'GET',
    path: '/2020-08-01/studios/{studioId}',
    description: 'Get a studio resource.',
    successDescription: 'Success',
  })
  .input(v.object({ studioId: v.string() }))
  .output(GetStudioResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20200801StudiosStudioId = os
  .route({
    method: 'DELETE',
    path: '/2020-08-01/studios/{studioId}',
    description: 'Delete a studio resource.',
    successDescription: 'Success',
  })
  .input(v.object({ studioId: v.string() }))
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
    v.object({
      studioId: v.string(),
      adminRoleArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
          v.description(
            'The IAM role that Studio Admins will assume when logging in to the Nimble Studio portal.',
          ),
        ),
      ),
      displayName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
          v.description('A friendly name for the studio.'),
        ),
      ),
      userRoleArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
          v.description(
            'The IAM role that Studio Users will assume when logging in to the Nimble Studio portal.',
          ),
        ),
      ),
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
  .input(v.object({ studioComponentId: v.string(), studioId: v.string() }))
  .output(GetStudioComponentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20200801StudiosStudioIdStudioComponentsStudioComponentId = os
  .route({
    method: 'DELETE',
    path: '/2020-08-01/studios/{studioId}/studio-components/{studioComponentId}',
    description: 'Deletes a studio component resource.',
    successDescription: 'Success',
  })
  .input(v.object({ studioComponentId: v.string(), studioId: v.string() }))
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
    v.object({
      studioComponentId: v.string(),
      studioId: v.string(),
      configuration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              activeDirectoryConfiguration: v.intersect([
                ActiveDirectoryConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
                  ),
                ),
              ]),
              computeFarmConfiguration: v.intersect([
                ComputeFarmConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The configuration for a render farm that is associated with a studio resource.',
                  ),
                ),
              ]),
              licenseServiceConfiguration: v.intersect([
                LicenseServiceConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The configuration for a license service that is associated with a studio resource.',
                  ),
                ),
              ]),
              sharedFileSystemConfiguration: v.intersect([
                SharedFileSystemConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The configuration for a shared file storage system that is associated with a studio resource.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The configuration of the studio component, based on component type.'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('The description.'),
        ),
      ),
      ec2SecurityGroupIds: v.optional(
        v.pipe(
          v.pipe(v.array(SecurityGroupIdSchema), v.minLength(0), v.maxLength(30)),
          v.description('The EC2 security groups that control access to the studio component.'),
        ),
      ),
      initializationScripts: v.optional(
        v.pipe(
          v.array(StudioComponentInitializationScriptSchema),
          v.description('Initialization scripts for studio components.'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
          v.description('The name for the studio component.'),
        ),
      ),
      runtimeRoleArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
          v.description(
            'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
          ),
        ),
      ),
      scriptParameters: v.optional(
        v.pipe(
          v.pipe(v.array(ScriptParameterKeyValueSchema), v.minLength(0), v.maxLength(30)),
          v.description('Parameters for the studio component scripts.'),
        ),
      ),
      secureInitializationRoleArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
          v.description(
            'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
          ),
        ),
      ),
      subtype: v.optional(
        v.pipe(
          v.picklist([
            'AWS_MANAGED_MICROSOFT_AD',
            'AMAZON_FSX_FOR_WINDOWS',
            'AMAZON_FSX_FOR_LUSTRE',
            'CUSTOM',
          ]),
          v.description('The specific subtype of a studio component.'),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.picklist([
            'ACTIVE_DIRECTORY',
            'SHARED_FILE_SYSTEM',
            'COMPUTE_FARM',
            'LICENSE_SERVICE',
            'CUSTOM',
          ]),
          v.description('The type of the studio component.'),
        ),
      ),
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
  .input(v.object({ principalId: v.string(), studioId: v.string() }))
  .output(GetStudioMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20200801StudiosStudioIdMembershipPrincipalId = os
  .route({
    method: 'DELETE',
    path: '/2020-08-01/studios/{studioId}/membership/{principalId}',
    description: 'Delete a user from studio membership.',
    successDescription: 'Success',
  })
  .input(v.object({ principalId: v.string(), studioId: v.string() }))
  .output(DeleteStudioMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200801EulasEulaId = os
  .route({
    method: 'GET',
    path: '/2020-08-01/eulas/{eulaId}',
    description: 'Get EULA.',
    successDescription: 'Success',
  })
  .input(v.object({ eulaId: v.string() }))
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
  .input(v.object({ launchProfileId: v.string(), studioId: v.string() }))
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
      v.object({
        launchProfileId: v.string(),
        studioId: v.string(),
        launchProfileProtocolVersions: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
        launchPurpose: v.string(),
        platform: v.string(),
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
  .input(v.object({ backupId: v.string(), studioId: v.string() }))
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
  .input(v.object({ sessionId: v.string(), streamId: v.string(), studioId: v.string() }))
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
    v.object({
      eulaIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      ),
      nextToken: v.optional(v.string()),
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
    v.object({
      launchProfileId: v.string(),
      studioId: v.string(),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      nextToken: v.optional(v.string()),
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
    v.object({
      launchProfileId: v.string(),
      studioId: v.string(),
      identityStoreId: v.pipe(v.string(), v.description('The ID of the identity store.')),
      members: v.pipe(
        v.pipe(v.array(NewLaunchProfileMemberSchema), v.minLength(1), v.maxLength(20)),
        v.description('A list of members.'),
      ),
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
    v.object({
      studioId: v.string(),
      nextToken: v.optional(v.string()),
      ownedBy: v.optional(v.string()),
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
    v.object({
      studioId: v.string(),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      nextToken: v.optional(v.string()),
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
    v.object({
      studioId: v.string(),
      identityStoreId: v.pipe(v.string(), v.description('The ID of the identity store.')),
      members: v.pipe(
        v.pipe(v.array(NewStudioMemberSchema), v.minLength(1), v.maxLength(20)),
        v.description('A list of members.'),
      ),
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
  .input(v.object({ resourceArn: v.string() }))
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
    v.object({
      resourceArn: v.string(),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          ),
        ),
      ),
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
    v.object({
      sessionId: v.string(),
      studioId: v.string(),
      backupId: v.optional(v.pipe(v.string(), v.description('The ID of the backup.'))),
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
  .input(v.object({ studioId: v.string() }))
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
    v.object({
      sessionId: v.string(),
      studioId: v.string(),
      volumeRetentionMode: v.optional(
        v.pipe(
          v.picklist(['RETAIN', 'DELETE']),
          v.description(
            'Adds additional instructions to a streaming session stop action to either retain the EBS volumes or delete the EBS volumes.',
          ),
        ),
      ),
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
    v.object({
      resourceArn: v.string(),
      tagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
