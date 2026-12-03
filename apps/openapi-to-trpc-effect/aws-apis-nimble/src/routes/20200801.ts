import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eulaIds: Schema.optionalKey(Schema.Array(StringSchema)),
          nextToken: Schema.optionalKey(Schema.String),
          studioId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEulaAcceptancesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdEulaAcceptances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          studioId: Schema.String,
          eulaIds: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({ description: 'The EULA ID.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AcceptEulasResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          principalId: Schema.optionalKey(Schema.String),
          states: Schema.optionalKey(Schema.Array(LaunchProfileStateSchema)),
          studioId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLaunchProfilesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdLaunchProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          studioId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'A human-readable description of the launch profile.' }),
          ),
          ec2SubnetIds: Schema.Array(EC2SubnetIdSchema)
            .check(Schema.isMinLength(0), Schema.isMaxLength(6))
            .annotate({
              description:
                'Specifies the IDs of the EC2 subnets where streaming sessions will be accessible from. These subnets must support the specified instance types. ',
            }),
          launchProfileProtocolVersions: Schema.Array(LaunchProfileProtocolVersionSchema).annotate({
            description:
              'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
          }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'The name for the launch profile.' }),
          streamConfiguration: Schema.Struct({
            automaticTerminationMode: Schema.optionalKey(
              (() => {
                const M0 = AutomaticTerminationModeSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            clipboardMode: Schema.optionalKey(
              (() => {
                const M0 = StreamingClipboardModeSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'Allows or deactivates the use of the system clipboard to copy and paste between the streaming session and streaming client.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            ec2InstanceTypes: Schema.optionalKey(
              (() => {
                const M0 = StreamingInstanceTypeListSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            maxSessionLengthInMinutes: Schema.optionalKey(
              (() => {
                const M0 = StreamConfigurationMaxSessionLengthInMinutesSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The length of time, in minutes, that a streaming session can be active before it is stopped or terminated. After this point, Nimble Studio automatically terminates or stops the session. The default length of time is 690 minutes, and the maximum length of time is 30 days.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            maxStoppedSessionLengthInMinutes: Schema.optionalKey(
              (() => {
                const M0 = StreamConfigurationMaxStoppedSessionLengthInMinutesSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    '<p>Integer that determines if you can start and stop your sessions and how long a session can stay in the <code>STOPPED</code> state. The default value is 0. The maximum value is 5760.</p> <p>This field is allowed only when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code> and <code>automaticTerminationMode</code> is <code>ACTIVATED</code>.</p> <p>If the value is set to 0, your sessions can’t be <code>STOPPED</code>. If you then call <code>StopStreamingSession</code>, the session fails. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be terminated (instead of <code>STOPPED</code>).</p> <p>If the value is set to a positive number, the session can be stopped. You can call <code>StopStreamingSession</code> to stop sessions in the <code>READY</code> state. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be stopped (instead of terminated).</p>',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            sessionBackup: Schema.optionalKey(
              (() => {
                const M0 = StreamConfigurationSessionBackupSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'Configures how streaming sessions are backed up when launched from this launch profile.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            sessionPersistenceMode: Schema.optionalKey(
              (() => {
                const M0 = SessionPersistenceModeSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            sessionStorage: Schema.optionalKey(
              (() => {
                const M0 = StreamConfigurationSessionStorageSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The upload storage for a streaming workstation that is created using this launch profile.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            streamingImageIds: Schema.optionalKey(
              (() => {
                const M0 = StreamingImageIdListSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The streaming images that users can select from when launching a streaming session with this launch profile.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            volumeConfiguration: Schema.optionalKey(
              (() => {
                const M0 = VolumeConfigurationSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description:
              'Configuration for streaming workstations created using this launch profile.',
          }),
          studioComponentIds: Schema.Array(StringSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({
              description:
                'Unique identifiers for a collection of studio components that can be used with this launch profile.',
            }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description:
                'A collection of labels, in the form of key-value pairs, that apply to this resource.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateLaunchProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          studioId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListStreamingImagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStreamingImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          studioId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The description.' }),
          ),
          ec2ImageId: Schema.String.check(Schema.isPattern(/^ami-[0-9A-z]+$/)).annotate({
            description:
              'The ID of an EC2 machine image with which to create this streaming image.',
          }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'A friendly name for a streaming image resource.' }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description:
                'A collection of labels, in the form of key-value pairs, that apply to this resource.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateStreamingImageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          createdBy: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          ownedBy: Schema.optionalKey(Schema.String),
          sessionIds: Schema.optionalKey(Schema.String),
          studioId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListStreamingSessionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStreamingSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          studioId: Schema.String,
          ec2InstanceType: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'The EC2 Instance type used for the streaming session.' }),
          ),
          launchProfileId: Schema.String.annotate({
            description:
              'The ID of the launch profile used to control access from the streaming session.',
          }),
          ownedBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user ID of the user that owns the streaming session. The user that owns the session will be logging into the session and interacting with the virtual workstation.',
            }),
          ),
          streamingImageId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9-_]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 22, {
                expected: 'a string of at most 22 characters',
              }),
            ).annotate({ description: 'The ID of the streaming image.' }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description:
                'A collection of labels, in the form of key-value pairs, that apply to this resource.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateStreamingSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStreamingSessionsSessionIdStreams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String,
          studioId: Schema.String,
          expirationInSeconds: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(60),
              Schema.isLessThanOrEqualTo(3600),
            ).annotate({ description: 'The expiration time in seconds.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateStreamingSessionStreamResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801Studios: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ nextToken: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(ListStudiosResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801Studios: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adminRoleArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description:
              'The IAM role that studio admins will assume when logging in to the Nimble Studio portal.',
          }),
          displayName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'A friendly name for the studio.' }),
          studioEncryptionConfiguration: Schema.optionalKey(
            Schema.Struct({
              keyArn: Schema.optionalKey(
                (() => {
                  const M0 = StudioEncryptionConfigurationKeyArnSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The ARN for a KMS key that is used to encrypt studio data.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              keyType: Schema.optionalKey(
                (() => {
                  const M0 = StudioEncryptionConfigurationKeyTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The type of KMS key that is used to encrypt studio data.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description: 'Configuration of the encryption method that is used for the studio.',
            }),
          ),
          studioName: Schema.String.check(
            Schema.isPattern(/^[a-z0-9]*$/),
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              'The studio name that is used in the URL of the Nimble Studio portal when accessed by Nimble Studio users.',
          }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description:
                'A collection of labels, in the form of key-value pairs, that apply to this resource.',
            }),
          ),
          userRoleArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description:
              'The IAM role that studio users will assume when logging in to the Nimble Studio portal.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateStudioResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStudioComponents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          states: Schema.optionalKey(Schema.Array(StudioComponentStateSchema)),
          studioId: Schema.String,
          types: Schema.optionalKey(Schema.Array(StudioComponentTypeSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListStudioComponentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStudioComponents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          studioId: Schema.String,
          configuration: Schema.optionalKey(
            Schema.Struct({
              activeDirectoryConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = ActiveDirectoryConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              computeFarmConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = ComputeFarmConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The configuration for a render farm that is associated with a studio resource.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              licenseServiceConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = LicenseServiceConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The configuration for a license service that is associated with a studio resource.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              sharedFileSystemConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = SharedFileSystemConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The configuration for a shared file storage system that is associated with a studio resource.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description: 'The configuration of the studio component, based on component type.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The description.' }),
          ),
          ec2SecurityGroupIds: Schema.optionalKey(
            Schema.Array(SecurityGroupIdSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(30))
              .annotate({
                description: 'The EC2 security groups that control access to the studio component.',
              }),
          ),
          initializationScripts: Schema.optionalKey(
            Schema.Array(StudioComponentInitializationScriptSchema).annotate({
              description: 'Initialization scripts for studio components.',
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'The name for the studio component.' }),
          runtimeRoleArn: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
            }),
          ),
          scriptParameters: Schema.optionalKey(
            Schema.Array(ScriptParameterKeyValueSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(30))
              .annotate({ description: 'Parameters for the studio component scripts.' }),
          ),
          secureInitializationRoleArn: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
            }),
          ),
          subtype: Schema.optionalKey(
            Schema.Literals([
              'AWS_MANAGED_MICROSOFT_AD',
              'AMAZON_FSX_FOR_WINDOWS',
              'AMAZON_FSX_FOR_LUSTRE',
              'CUSTOM',
            ]).annotate({ description: 'The specific subtype of a studio component.' }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description:
                'A collection of labels, in the form of key-value pairs, that apply to this resource.',
            }),
          ),
          type: Schema.Literals([
            'ACTIVE_DIRECTORY',
            'SHARED_FILE_SYSTEM',
            'COMPUTE_FARM',
            'LICENSE_SERVICE',
            'CUSTOM',
          ]).annotate({ description: 'The type of the studio component.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateStudioComponentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ launchProfileId: Schema.String, studioId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLaunchProfileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdLaunchProfilesLaunchProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ launchProfileId: Schema.String, studioId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteLaunchProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20200801StudiosStudioIdLaunchProfilesLaunchProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          launchProfileId: Schema.String,
          studioId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'A human-readable description of the launch profile.' }),
          ),
          launchProfileProtocolVersions: Schema.optionalKey(
            Schema.Array(LaunchProfileProtocolVersionSchema).annotate({
              description:
                'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The name for the launch profile.' }),
          ),
          streamConfiguration: Schema.optionalKey(
            Schema.Struct({
              automaticTerminationMode: Schema.optionalKey(
                (() => {
                  const M0 = AutomaticTerminationModeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              clipboardMode: Schema.optionalKey(
                (() => {
                  const M0 = StreamingClipboardModeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Allows or deactivates the use of the system clipboard to copy and paste between the streaming session and streaming client.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              ec2InstanceTypes: Schema.optionalKey(
                (() => {
                  const M0 = StreamingInstanceTypeListSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              maxSessionLengthInMinutes: Schema.optionalKey(
                (() => {
                  const M0 = StreamConfigurationMaxSessionLengthInMinutesSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The length of time, in minutes, that a streaming session can be active before it is stopped or terminated. After this point, Nimble Studio automatically terminates or stops the session. The default length of time is 690 minutes, and the maximum length of time is 30 days.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              maxStoppedSessionLengthInMinutes: Schema.optionalKey(
                (() => {
                  const M0 = StreamConfigurationMaxStoppedSessionLengthInMinutesSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>Integer that determines if you can start and stop your sessions and how long a session can stay in the <code>STOPPED</code> state. The default value is 0. The maximum value is 5760.</p> <p>This field is allowed only when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code> and <code>automaticTerminationMode</code> is <code>ACTIVATED</code>.</p> <p>If the value is set to 0, your sessions can’t be <code>STOPPED</code>. If you then call <code>StopStreamingSession</code>, the session fails. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be terminated (instead of <code>STOPPED</code>).</p> <p>If the value is set to a positive number, the session can be stopped. You can call <code>StopStreamingSession</code> to stop sessions in the <code>READY</code> state. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be stopped (instead of terminated).</p>',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              sessionBackup: Schema.optionalKey(
                (() => {
                  const M0 = StreamConfigurationSessionBackupSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Configures how streaming sessions are backed up when launched from this launch profile.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              sessionPersistenceMode: Schema.optionalKey(
                (() => {
                  const M0 = SessionPersistenceModeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              sessionStorage: Schema.optionalKey(
                (() => {
                  const M0 = StreamConfigurationSessionStorageSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The upload storage for a streaming workstation that is created using this launch profile.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              streamingImageIds: Schema.optionalKey(
                (() => {
                  const M0 = StreamingImageIdListSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The streaming images that users can select from when launching a streaming session with this launch profile.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              volumeConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = VolumeConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Configuration for streaming workstations created using this launch profile.',
            }),
          ),
          studioComponentIds: Schema.optionalKey(
            Schema.Array(StringSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(100))
              .annotate({
                description:
                  'Unique identifiers for a collection of studio components that can be used with this launch profile.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateLaunchProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          launchProfileId: Schema.String,
          principalId: Schema.String,
          studioId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLaunchProfileMemberResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          launchProfileId: Schema.String,
          principalId: Schema.String,
          studioId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteLaunchProfileMemberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          launchProfileId: Schema.String,
          principalId: Schema.String,
          studioId: Schema.String,
          persona: Schema.Literal('USER').annotate({ description: 'The persona.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateLaunchProfileMemberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingImagesStreamingImageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ streamingImageId: Schema.String, studioId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetStreamingImageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdStreamingImagesStreamingImageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ streamingImageId: Schema.String, studioId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteStreamingImageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20200801StudiosStudioIdStreamingImagesStreamingImageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          streamingImageId: Schema.String,
          studioId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The description.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'A friendly name for a streaming image resource.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateStreamingImageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingSessionsSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sessionId: Schema.String, studioId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetStreamingSessionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdStreamingSessionsSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sessionId: Schema.String, studioId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteStreamingSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ studioId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetStudioResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ studioId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteStudioResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20200801StudiosStudioId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          studioId: Schema.String,
          adminRoleArn: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'The IAM role that Studio Admins will assume when logging in to the Nimble Studio portal.',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'A friendly name for the studio.' }),
          ),
          userRoleArn: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'The IAM role that Studio Users will assume when logging in to the Nimble Studio portal.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateStudioResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStudioComponentsStudioComponentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ studioComponentId: Schema.String, studioId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetStudioComponentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdStudioComponentsStudioComponentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ studioComponentId: Schema.String, studioId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteStudioComponentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20200801StudiosStudioIdStudioComponentsStudioComponentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          studioComponentId: Schema.String,
          studioId: Schema.String,
          configuration: Schema.optionalKey(
            Schema.Struct({
              activeDirectoryConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = ActiveDirectoryConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              computeFarmConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = ComputeFarmConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The configuration for a render farm that is associated with a studio resource.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              licenseServiceConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = LicenseServiceConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The configuration for a license service that is associated with a studio resource.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              sharedFileSystemConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = SharedFileSystemConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The configuration for a shared file storage system that is associated with a studio resource.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description: 'The configuration of the studio component, based on component type.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The description.' }),
          ),
          ec2SecurityGroupIds: Schema.optionalKey(
            Schema.Array(SecurityGroupIdSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(30))
              .annotate({
                description: 'The EC2 security groups that control access to the studio component.',
              }),
          ),
          initializationScripts: Schema.optionalKey(
            Schema.Array(StudioComponentInitializationScriptSchema).annotate({
              description: 'Initialization scripts for studio components.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The name for the studio component.' }),
          ),
          runtimeRoleArn: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
            }),
          ),
          scriptParameters: Schema.optionalKey(
            Schema.Array(ScriptParameterKeyValueSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(30))
              .annotate({ description: 'Parameters for the studio component scripts.' }),
          ),
          secureInitializationRoleArn: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
            }),
          ),
          subtype: Schema.optionalKey(
            Schema.Literals([
              'AWS_MANAGED_MICROSOFT_AD',
              'AMAZON_FSX_FOR_WINDOWS',
              'AMAZON_FSX_FOR_LUSTRE',
              'CUSTOM',
            ]).annotate({ description: 'The specific subtype of a studio component.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'ACTIVE_DIRECTORY',
              'SHARED_FILE_SYSTEM',
              'COMPUTE_FARM',
              'LICENSE_SERVICE',
              'CUSTOM',
            ]).annotate({ description: 'The type of the studio component.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateStudioComponentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdMembershipPrincipalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ principalId: Schema.String, studioId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetStudioMemberResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdMembershipPrincipalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ principalId: Schema.String, studioId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteStudioMemberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801EulasEulaId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ eulaId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetEulaResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ launchProfileId: Schema.String, studioId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLaunchProfileDetailsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatform:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            launchProfileId: Schema.String,
            launchProfileProtocolVersions: Schema.Array(StringSchema),
            launchPurpose: Schema.String,
            platform: Schema.String,
            studioId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(GetLaunchProfileInitializationResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  get20200801StudiosStudioIdStreamingSessionBackupsBackupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ backupId: Schema.String, studioId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetStreamingSessionBackupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String,
          streamId: Schema.String,
          studioId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetStreamingSessionStreamResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801Eulas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eulaIds: Schema.optionalKey(Schema.Array(StringSchema)),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEulasResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          launchProfileId: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          studioId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLaunchProfileMembersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          launchProfileId: Schema.String,
          studioId: Schema.String,
          identityStoreId: Schema.String.annotate({ description: 'The ID of the identity store.' }),
          members: Schema.Array(NewLaunchProfileMemberSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(20))
            .annotate({ description: 'A list of members.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutLaunchProfileMembersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingSessionBackups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          ownedBy: Schema.optionalKey(Schema.String),
          studioId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListStreamingSessionBackupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdMembership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          studioId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListStudioMembersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdMembership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          studioId: Schema.String,
          identityStoreId: Schema.String.annotate({ description: 'The ID of the identity store.' }),
          members: Schema.Array(NewStudioMemberSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(20))
            .annotate({ description: 'A list of members.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutStudioMembersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801TagsResourceArn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ resourceArn: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListTagsForResourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801TagsResourceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String,
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description:
                'A collection of labels, in the form of key-value pairs, that apply to this resource.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStreamingSessionsSessionIdStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String,
          studioId: Schema.String,
          backupId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the backup.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartStreamingSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200801StudiosStudioIdSsoConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ studioId: Schema.String })))
    .output(Schema.toStandardSchemaV1(StartStudioSSOConfigurationRepairResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStreamingSessionsSessionIdStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String,
          studioId: Schema.String,
          volumeRetentionMode: Schema.optionalKey(
            Schema.Literals(['RETAIN', 'DELETE']).annotate({
              description:
                'Adds additional instructions to a streaming session stop action to either retain the EBS volumes or delete the EBS volumes.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StopStreamingSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801TagsResourceArnTagKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ resourceArn: Schema.String, tagKeys: Schema.Array(StringSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UntagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
