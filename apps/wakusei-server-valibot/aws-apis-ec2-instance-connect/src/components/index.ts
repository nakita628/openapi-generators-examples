import * as v from 'valibot'

export const RequestIdSchema = v.string()

export type RequestIdSchema = v.InferOutput<typeof RequestIdSchema>

export const SuccessSchema = v.boolean()

export type SuccessSchema = v.InferOutput<typeof SuccessSchema>

export const SendSSHPublicKeyResponseSchema = v.pipe(
  v.partial(
    v.object({
      RequestId: v.intersect([
        RequestIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the request. Please provide this ID when contacting AWS Support for assistance.',
          ),
        ),
      ]),
      Success: v.intersect([
        SuccessSchema,
        v.pipe(v.any(), v.description('Is true if the request succeeds and an error otherwise.')),
      ]),
    }),
  ),
  v.metadata({ examples: [{ RequestId: 'abcd1234-abcd-1234-abcd-1234abcd1234', Success: true }] }),
)

export type SendSSHPublicKeyResponseSchema = v.InferOutput<typeof SendSSHPublicKeyResponseSchema>

export const InstanceIdSchema = v.pipe(
  v.string(),
  v.regex(/^i-[a-f0-9]+$/),
  v.minCodePoints(10),
  v.maxCodePoints(32),
)

export type InstanceIdSchema = v.InferOutput<typeof InstanceIdSchema>

export const InstanceOSUserSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z_][A-Za-z0-9\@\._-]{0,30}[A-Za-z0-9\$_-]?$/),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type InstanceOSUserSchema = v.InferOutput<typeof InstanceOSUserSchema>

export const SSHPublicKeySchema = v.pipe(v.string(), v.minCodePoints(80), v.maxCodePoints(4096))

export type SSHPublicKeySchema = v.InferOutput<typeof SSHPublicKeySchema>

export const AvailabilityZoneSchema = v.pipe(
  v.string(),
  v.regex(/^(\w+-){2,3}\d+\w+$/),
  v.minCodePoints(6),
  v.maxCodePoints(32),
)

export type AvailabilityZoneSchema = v.InferOutput<typeof AvailabilityZoneSchema>

export const SendSSHPublicKeyRequestSchema = v.object({
  InstanceId: v.intersect([
    InstanceIdSchema,
    v.pipe(v.any(), v.description('The ID of the EC2 instance.')),
  ]),
  InstanceOSUser: v.intersect([
    InstanceOSUserSchema,
    v.pipe(
      v.any(),
      v.description(
        'The OS user on the EC2 instance for whom the key can be used to authenticate.',
      ),
    ),
  ]),
  SSHPublicKey: v.intersect([
    SSHPublicKeySchema,
    v.pipe(
      v.any(),
      v.description(
        'The public key material. To use the public key, you must have the matching private key.',
      ),
    ),
  ]),
  AvailabilityZone: v.optional(
    v.intersect([
      AvailabilityZoneSchema,
      v.pipe(
        v.any(),
        v.description('The Availability Zone in which the EC2 instance was launched.'),
      ),
    ]),
  ),
})

export type SendSSHPublicKeyRequestSchema = v.InferOutput<typeof SendSSHPublicKeyRequestSchema>

export const AuthExceptionSchema = v.any()

export type AuthExceptionSchema = v.InferOutput<typeof AuthExceptionSchema>

export const InvalidArgsExceptionSchema = v.any()

export type InvalidArgsExceptionSchema = v.InferOutput<typeof InvalidArgsExceptionSchema>

export const ServiceExceptionSchema = v.any()

export type ServiceExceptionSchema = v.InferOutput<typeof ServiceExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingExceptionSchema = v.InferOutput<typeof ThrottlingExceptionSchema>

export const EC2InstanceNotFoundExceptionSchema = v.any()

export type EC2InstanceNotFoundExceptionSchema = v.InferOutput<
  typeof EC2InstanceNotFoundExceptionSchema
>

export const EC2InstanceStateInvalidExceptionSchema = v.any()

export type EC2InstanceStateInvalidExceptionSchema = v.InferOutput<
  typeof EC2InstanceStateInvalidExceptionSchema
>

export const EC2InstanceUnavailableExceptionSchema = v.any()

export type EC2InstanceUnavailableExceptionSchema = v.InferOutput<
  typeof EC2InstanceUnavailableExceptionSchema
>

export const SendSerialConsoleSSHPublicKeyResponseSchema = v.partial(
  v.object({
    RequestId: v.intersect([
      RequestIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the request. Please provide this ID when contacting AWS Support for assistance.',
        ),
      ),
    ]),
    Success: v.intersect([
      SuccessSchema,
      v.pipe(v.any(), v.description('Is true if the request succeeds and an error otherwise.')),
    ]),
  }),
)

export type SendSerialConsoleSSHPublicKeyResponseSchema = v.InferOutput<
  typeof SendSerialConsoleSSHPublicKeyResponseSchema
>

export const SerialPortSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(0))

export type SerialPortSchema = v.InferOutput<typeof SerialPortSchema>

export const SendSerialConsoleSSHPublicKeyRequestSchema = v.object({
  InstanceId: v.intersect([
    InstanceIdSchema,
    v.pipe(v.any(), v.description('The ID of the EC2 instance.')),
  ]),
  SerialPort: v.optional(
    v.intersect([
      SerialPortSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The serial port of the EC2 instance. Currently only port 0 is supported.</p> <p>Default: 0</p>',
        ),
      ),
    ]),
  ),
  SSHPublicKey: v.intersect([
    SSHPublicKeySchema,
    v.pipe(
      v.any(),
      v.description(
        'The public key material. To use the public key, you must have the matching private key. For information about the supported key formats and lengths, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html#how-to-generate-your-own-key-and-import-it-to-aws">Requirements for key pairs</a> in the <i>Amazon EC2 User Guide</i>.',
      ),
    ),
  ]),
})

export type SendSerialConsoleSSHPublicKeyRequestSchema = v.InferOutput<
  typeof SendSerialConsoleSSHPublicKeyRequestSchema
>

export const SerialConsoleAccessDisabledExceptionSchema = v.any()

export type SerialConsoleAccessDisabledExceptionSchema = v.InferOutput<
  typeof SerialConsoleAccessDisabledExceptionSchema
>

export const EC2InstanceTypeInvalidExceptionSchema = v.any()

export type EC2InstanceTypeInvalidExceptionSchema = v.InferOutput<
  typeof EC2InstanceTypeInvalidExceptionSchema
>

export const SerialConsoleSessionLimitExceededExceptionSchema = v.any()

export type SerialConsoleSessionLimitExceededExceptionSchema = v.InferOutput<
  typeof SerialConsoleSessionLimitExceededExceptionSchema
>

export const SerialConsoleSessionUnavailableExceptionSchema = v.any()

export type SerialConsoleSessionUnavailableExceptionSchema = v.InferOutput<
  typeof SerialConsoleSessionUnavailableExceptionSchema
>
