import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const _20200801Router = t.router({
  get20200801StudiosStudioIdEulaAcceptances: t.procedure
    .input(
      v.object({
        eulaIds: v.optional(v.array(StringSchema)),
        nextToken: v.optional(v.string()),
        studioId: v.string(),
      }),
    )
    .output(ListEulaAcceptancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdEulaAcceptances: t.procedure
    .input(
      v.object({
        studioId: v.string(),
        eulaIds: v.optional(v.pipe(v.array(StringSchema), v.description('The EULA ID.'))),
      }),
    )
    .output(AcceptEulasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfiles: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        nextToken: v.optional(v.string()),
        principalId: v.optional(v.string()),
        states: v.optional(v.array(LaunchProfileStateSchema)),
        studioId: v.string(),
      }),
    )
    .output(ListLaunchProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdLaunchProfiles: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingImages: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        owner: v.optional(v.string()),
        studioId: v.string(),
      }),
    )
    .output(ListStreamingImagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStreamingImages: t.procedure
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
          v.description(
            'The ID of an EC2 machine image with which to create this streaming image.',
          ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingSessions: t.procedure
    .input(
      v.object({
        createdBy: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        ownedBy: v.optional(v.string()),
        sessionIds: v.optional(v.string()),
        studioId: v.string(),
      }),
    )
    .output(ListStreamingSessionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStreamingSessions: t.procedure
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
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]*$/),
              v.minCodePoints(0),
              v.maxCodePoints(22),
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStreamingSessionsSessionIdStreams: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801Studios: t.procedure
    .input(v.partial(v.object({ nextToken: v.string() })))
    .output(ListStudiosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801Studios: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStudioComponents: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        nextToken: v.optional(v.string()),
        states: v.optional(v.array(StudioComponentStateSchema)),
        studioId: v.string(),
        types: v.optional(v.array(StudioComponentTypeSchema)),
      }),
    )
    .output(ListStudioComponentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStudioComponents: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileId: t.procedure
    .input(v.object({ launchProfileId: v.string(), studioId: v.string() }))
    .output(GetLaunchProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdLaunchProfilesLaunchProfileId: t.procedure
    .input(v.object({ launchProfileId: v.string(), studioId: v.string() }))
    .output(DeleteLaunchProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20200801StudiosStudioIdLaunchProfilesLaunchProfileId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId: t.procedure
    .input(v.object({ launchProfileId: v.string(), principalId: v.string(), studioId: v.string() }))
    .output(GetLaunchProfileMemberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId: t.procedure
    .input(v.object({ launchProfileId: v.string(), principalId: v.string(), studioId: v.string() }))
    .output(DeleteLaunchProfileMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId: t.procedure
    .input(
      v.object({
        launchProfileId: v.string(),
        principalId: v.string(),
        studioId: v.string(),
        persona: v.pipe(v.literal('USER'), v.description('The persona.')),
      }),
    )
    .output(UpdateLaunchProfileMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingImagesStreamingImageId: t.procedure
    .input(v.object({ streamingImageId: v.string(), studioId: v.string() }))
    .output(GetStreamingImageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdStreamingImagesStreamingImageId: t.procedure
    .input(v.object({ streamingImageId: v.string(), studioId: v.string() }))
    .output(DeleteStreamingImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20200801StudiosStudioIdStreamingImagesStreamingImageId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingSessionsSessionId: t.procedure
    .input(v.object({ sessionId: v.string(), studioId: v.string() }))
    .output(GetStreamingSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdStreamingSessionsSessionId: t.procedure
    .input(v.object({ sessionId: v.string(), studioId: v.string() }))
    .output(DeleteStreamingSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioId: t.procedure
    .input(v.object({ studioId: v.string() }))
    .output(GetStudioResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioId: t.procedure
    .input(v.object({ studioId: v.string() }))
    .output(DeleteStudioResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20200801StudiosStudioId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStudioComponentsStudioComponentId: t.procedure
    .input(v.object({ studioComponentId: v.string(), studioId: v.string() }))
    .output(GetStudioComponentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdStudioComponentsStudioComponentId: t.procedure
    .input(v.object({ studioComponentId: v.string(), studioId: v.string() }))
    .output(DeleteStudioComponentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20200801StudiosStudioIdStudioComponentsStudioComponentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdMembershipPrincipalId: t.procedure
    .input(v.object({ principalId: v.string(), studioId: v.string() }))
    .output(GetStudioMemberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdMembershipPrincipalId: t.procedure
    .input(v.object({ principalId: v.string(), studioId: v.string() }))
    .output(DeleteStudioMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801EulasEulaId: t.procedure
    .input(v.object({ eulaId: v.string() }))
    .output(GetEulaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetails: t.procedure
    .input(v.object({ launchProfileId: v.string(), studioId: v.string() }))
    .output(GetLaunchProfileDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatform:
    t.procedure
      .input(
        v.object({
          launchProfileId: v.string(),
          launchProfileProtocolVersions: v.array(StringSchema),
          launchPurpose: v.string(),
          platform: v.string(),
          studioId: v.string(),
        }),
      )
      .output(GetLaunchProfileInitializationResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  get20200801StudiosStudioIdStreamingSessionBackupsBackupId: t.procedure
    .input(v.object({ backupId: v.string(), studioId: v.string() }))
    .output(GetStreamingSessionBackupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamId: t.procedure
    .input(v.object({ sessionId: v.string(), streamId: v.string(), studioId: v.string() }))
    .output(GetStreamingSessionStreamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801Eulas: t.procedure
    .input(v.partial(v.object({ eulaIds: v.array(StringSchema), nextToken: v.string() })))
    .output(ListEulasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembership: t.procedure
    .input(
      v.object({
        launchProfileId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        nextToken: v.optional(v.string()),
        studioId: v.string(),
      }),
    )
    .output(ListLaunchProfileMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembership: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingSessionBackups: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        ownedBy: v.optional(v.string()),
        studioId: v.string(),
      }),
    )
    .output(ListStreamingSessionBackupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdMembership: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        nextToken: v.optional(v.string()),
        studioId: v.string(),
      }),
    )
    .output(ListStudioMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdMembership: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801TagsResourceArn: t.procedure
    .input(v.object({ resourceArn: v.string() }))
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801TagsResourceArn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStreamingSessionsSessionIdStart: t.procedure
    .input(
      v.object({
        sessionId: v.string(),
        studioId: v.string(),
        backupId: v.optional(v.pipe(v.string(), v.description('The ID of the backup.'))),
      }),
    )
    .output(StartStreamingSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200801StudiosStudioIdSsoConfiguration: t.procedure
    .input(v.object({ studioId: v.string() }))
    .output(StartStudioSSOConfigurationRepairResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStreamingSessionsSessionIdStop: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801TagsResourceArnTagKeys: t.procedure
    .input(v.object({ resourceArn: v.string(), tagKeys: v.array(StringSchema) }))
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
