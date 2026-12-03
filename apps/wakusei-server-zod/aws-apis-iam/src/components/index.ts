import * as z from 'zod'

export const InvalidInputExceptionSchema = z.any()

export type InvalidInputExceptionSchema = z.infer<typeof InvalidInputExceptionSchema>

export const NoSuchEntityExceptionSchema = z.any()

export type NoSuchEntityExceptionSchema = z.infer<typeof NoSuchEntityExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededExceptionSchema = z.infer<typeof LimitExceededExceptionSchema>

export const ServiceFailureExceptionSchema = z.any()

export type ServiceFailureExceptionSchema = z.infer<typeof ServiceFailureExceptionSchema>

export const EntityAlreadyExistsExceptionSchema = z.any()

export type EntityAlreadyExistsExceptionSchema = z.infer<typeof EntityAlreadyExistsExceptionSchema>

export const UnmodifiableEntityExceptionSchema = z.any()

export type UnmodifiableEntityExceptionSchema = z.infer<typeof UnmodifiableEntityExceptionSchema>

export const PolicyNotAttachableExceptionSchema = z.any()

export type PolicyNotAttachableExceptionSchema = z.infer<typeof PolicyNotAttachableExceptionSchema>

export const InvalidUserTypeExceptionSchema = z.any()

export type InvalidUserTypeExceptionSchema = z.infer<typeof InvalidUserTypeExceptionSchema>

export const EntityTemporarilyUnmodifiableExceptionSchema = z.any()

export type EntityTemporarilyUnmodifiableExceptionSchema = z.infer<
  typeof EntityTemporarilyUnmodifiableExceptionSchema
>

export const PasswordPolicyViolationExceptionSchema = z.any()

export type PasswordPolicyViolationExceptionSchema = z.infer<
  typeof PasswordPolicyViolationExceptionSchema
>

export const UserNameTypeSchema = z
  .string()
  .regex(/[\w+=,.@-]+/)
  .min(1)
  .max(64)

export type UserNameTypeSchema = z.infer<typeof UserNameTypeSchema>

export const AccessKeyIdTypeSchema = z.string().regex(/[\w]+/).min(16).max(128)

export type AccessKeyIdTypeSchema = z.infer<typeof AccessKeyIdTypeSchema>

export const StatusTypeSchema = z.enum(['Active', 'Inactive'])

export type StatusTypeSchema = z.infer<typeof StatusTypeSchema>

export const AccessKeySecretTypeSchema = z.string()

export type AccessKeySecretTypeSchema = z.infer<typeof AccessKeySecretTypeSchema>

export const DateTypeSchema = z.iso.datetime({ offset: true })

export type DateTypeSchema = z.infer<typeof DateTypeSchema>

export const AccessKeySchema = z
  .object({
    UserName: z.intersection(
      UserNameTypeSchema,
      z
        .any()
        .meta({ description: 'The name of the IAM user that the access key is associated with.' }),
    ),
    AccessKeyId: z.intersection(
      AccessKeyIdTypeSchema,
      z.any().meta({ description: 'The ID for this access key.' }),
    ),
    Status: z.intersection(
      StatusTypeSchema,
      z
        .any()
        .meta({
          description:
            'The status of the access key. <code>Active</code> means that the key is valid for API calls, while <code>Inactive</code> means it is not. ',
        }),
    ),
    SecretAccessKey: z.intersection(
      AccessKeySecretTypeSchema,
      z.any().meta({ description: 'The secret key used to sign requests.' }),
    ),
    CreateDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date when the access key was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about an Amazon Web Services access key.</p> <p> This data type is used as a response element in the <a>CreateAccessKey</a> and <a>ListAccessKeys</a> operations. </p> <note> <p>The <code>SecretAccessKey</code> value is returned only in response to <a>CreateAccessKey</a>. You can get a secret access key only when you first create an access key; you cannot recover the secret access key later. If you lose a secret access key, you must create a new access key.</p> </note>',
  })

export type AccessKeySchema = z.infer<typeof AccessKeySchema>

export const CreateAccessKeyResponseSchema = z
  .object({
    AccessKey: z.intersection(
      AccessKeySchema,
      z.any().meta({ description: 'A structure with details about the access key.' }),
    ),
  })
  .meta({
    description: 'Contains the response to a successful <a>CreateAccessKey</a> request. ',
    examples: [
      {
        AccessKey: {
          AccessKeyId: 'AKIAIOSFODNN7EXAMPLE',
          CreateDate: '2015-03-09T18:39:23.411Z',
          SecretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYzEXAMPLEKEY',
          Status: 'Active',
          UserName: 'Bob',
        },
      },
    ],
  })

export type CreateAccessKeyResponseSchema = z.infer<typeof CreateAccessKeyResponseSchema>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationExceptionSchema = z.infer<
  typeof ConcurrentModificationExceptionSchema
>

export const PathTypeSchema = z
  .string()
  .regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
  .min(1)
  .max(512)

export type PathTypeSchema = z.infer<typeof PathTypeSchema>

export const GroupNameTypeSchema = z
  .string()
  .regex(/[\w+=,.@-]+/)
  .min(1)
  .max(128)

export type GroupNameTypeSchema = z.infer<typeof GroupNameTypeSchema>

export const IdTypeSchema = z.string().regex(/[\w]+/).min(16).max(128)

export type IdTypeSchema = z.infer<typeof IdTypeSchema>

export const ArnTypeSchema = z
  .string()
  .min(20)
  .max(2048)
  .meta({
    description:
      '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
  })

export type ArnTypeSchema = z.infer<typeof ArnTypeSchema>

export const GroupSchema = z
  .object({
    Path: z.intersection(
      PathTypeSchema,
      z
        .any()
        .meta({
          description:
            'The path to the group. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        }),
    ),
    GroupName: z.intersection(
      GroupNameTypeSchema,
      z.any().meta({ description: 'The friendly name that identifies the group.' }),
    ),
    GroupId: z.intersection(
      IdTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The stable and unique string identifying the group. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        }),
    ),
    Arn: z.intersection(
      ArnTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Resource Name (ARN) specifying the group. For more information about ARNs and how to use them in policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        }),
    ),
    CreateDate: z.intersection(
      DateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the group was created.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Contains information about an IAM group entity.</p> <p>This data type is used as a response element in the following operations:</p> <ul> <li> <p> <a>CreateGroup</a> </p> </li> <li> <p> <a>GetGroup</a> </p> </li> <li> <p> <a>ListGroups</a> </p> </li> </ul>',
  })

export type GroupSchema = z.infer<typeof GroupSchema>

export const CreateGroupResponseSchema = z
  .object({
    Group: z.intersection(
      GroupSchema,
      z.any().meta({ description: 'A structure containing details about the new group.' }),
    ),
  })
  .meta({
    description: 'Contains the response to a successful <a>CreateGroup</a> request. ',
    examples: [
      {
        Group: {
          Arn: 'arn:aws:iam::123456789012:group/Admins',
          CreateDate: '2015-03-09T20:30:24.940Z',
          GroupId: 'AIDGPMS9RO4H3FEXAMPLE',
          GroupName: 'Admins',
          Path: '/',
        },
      },
    ],
  })

export type CreateGroupResponseSchema = z.infer<typeof CreateGroupResponseSchema>

export const InstanceProfileNameTypeSchema = z
  .string()
  .regex(/[\w+=,.@-]+/)
  .min(1)
  .max(128)

export type InstanceProfileNameTypeSchema = z.infer<typeof InstanceProfileNameTypeSchema>

export const RoleNameTypeSchema = z
  .string()
  .regex(/[\w+=,.@-]+/)
  .min(1)
  .max(64)

export type RoleNameTypeSchema = z.infer<typeof RoleNameTypeSchema>

export const PolicyDocumentTypeSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .min(1)
  .max(131072)

export type PolicyDocumentTypeSchema = z.infer<typeof PolicyDocumentTypeSchema>

export const RoleDescriptionTypeSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/)
  .max(1000)

export type RoleDescriptionTypeSchema = z.infer<typeof RoleDescriptionTypeSchema>

export const RoleMaxSessionDurationTypeSchema = z.int().min(3600).max(43200)

export type RoleMaxSessionDurationTypeSchema = z.infer<typeof RoleMaxSessionDurationTypeSchema>

export const PermissionsBoundaryAttachmentTypeSchema = z.literal('PermissionsBoundaryPolicy')

export type PermissionsBoundaryAttachmentTypeSchema = z.infer<
  typeof PermissionsBoundaryAttachmentTypeSchema
>

export const AttachedPermissionsBoundarySchema = z
  .object({
    PermissionsBoundaryType: z
      .intersection(
        PermissionsBoundaryAttachmentTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The permissions boundary usage type that indicates what type of IAM resource is used as the permissions boundary for an entity. This data type can only have a value of <code>Policy</code>.',
          }),
      )
      .exactOptional(),
    PermissionsBoundaryArn: z
      .intersection(
        ArnTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The ARN of the policy used to set the permissions boundary for the user or role.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about an attached permissions boundary.</p> <p>An attached permissions boundary is a managed policy that has been attached to a user or role to set the permissions boundary.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
  })

export type AttachedPermissionsBoundarySchema = z.infer<typeof AttachedPermissionsBoundarySchema>

export const TagKeyTypeSchema = z
  .string()
  .regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]+/u)
  .min(1)
  .max(128)

export type TagKeyTypeSchema = z.infer<typeof TagKeyTypeSchema>

export const TagValueTypeSchema = z
  .string()
  .regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u)
  .min(0)
  .max(256)

export type TagValueTypeSchema = z.infer<typeof TagValueTypeSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeyTypeSchema,
      z
        .any()
        .meta({
          description:
            'The key name that can be used to look up or retrieve the associated value. For example, <code>Department</code> or <code>Cost Center</code> are common choices.',
        }),
    ),
    Value: z.intersection(
      TagValueTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The value associated with this tag. For example, tags with a key name of <code>Department</code> could have values such as <code>Human Resources</code>, <code>Accounting</code>, and <code>Support</code>. Tags with a key name of <code>Cost Center</code> might have values that consist of the number associated with the different cost centers in your company. Typically, many resources have tags with the same key name but with different values.</p> <note> <p>Amazon Web Services always interprets the tag <code>Value</code> as a single string. If you need to store an array, you can store comma-separated values in the string. However, you must interpret the value in your code.</p> </note>',
        }),
    ),
  })
  .meta({
    description:
      'A structure that represents user-provided metadata that can be associated with an IAM resource. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
  })

export type TagSchema = z.infer<typeof TagSchema>

export const TagListTypeSchema = z.array(TagSchema).max(50)

export type TagListTypeSchema = z.infer<typeof TagListTypeSchema>

export const StringTypeSchema = z.string()

export type StringTypeSchema = z.infer<typeof StringTypeSchema>

export const RoleLastUsedSchema = z
  .object({
    LastUsedDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a> that the role was last used.</p> <p>This field is null if the role has not been used within the IAM tracking period. For more information about the tracking period, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#access-advisor_tracking-period">Regions where data is tracked</a> in the <i>IAM User Guide</i>. </p>',
          }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon Web Services Region in which the role was last used.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about the last time that an IAM role was used. This includes the date and time and the Region in which the role was last used. Activity is only reported for the trailing 400 days. This period can be shorter if your Region began supporting these features within the last year. The role might have been used more than 400 days ago. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#access-advisor_tracking-period">Regions where data is tracked</a> in the <i>IAM user Guide</i>.</p> <p>This data type is returned as a response element in the <a>GetRole</a> and <a>GetAccountAuthorizationDetails</a> operations.</p>',
  })

export type RoleLastUsedSchema = z.infer<typeof RoleLastUsedSchema>

export const RoleSchema = z
  .object({
    Path: z.intersection(
      PathTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The path to the role. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        }),
    ),
    RoleName: z.intersection(
      RoleNameTypeSchema,
      z.any().meta({ description: 'The friendly name that identifies the role.' }),
    ),
    RoleId: z.intersection(
      IdTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The stable and unique string identifying the role. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        }),
    ),
    Arn: z.intersection(
      ArnTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Resource Name (ARN) specifying the role. For more information about ARNs and how to use them in policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i> guide. ',
        }),
    ),
    CreateDate: z.intersection(
      DateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the role was created.',
        }),
    ),
    AssumeRolePolicyDocument: z
      .intersection(
        PolicyDocumentTypeSchema,
        z
          .any()
          .meta({ description: 'The policy that grants an entity permission to assume the role.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        RoleDescriptionTypeSchema,
        z.any().meta({ description: 'A description of the role that you provide.' }),
      )
      .exactOptional(),
    MaxSessionDuration: z
      .intersection(
        RoleMaxSessionDurationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The maximum session duration (in seconds) for the specified role. Anyone who uses the CLI, or API to assume the role can specify the duration using the optional <code>DurationSeconds</code> API parameter or <code>duration-seconds</code> CLI parameter.',
          }),
      )
      .exactOptional(),
    PermissionsBoundary: z
      .intersection(
        AttachedPermissionsBoundarySchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN of the policy used to set the permissions boundary for the role.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags that are attached to the role. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
    RoleLastUsed: z
      .intersection(
        RoleLastUsedSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the last time that an IAM role was used. This includes the date and time and the Region in which the role was last used. Activity is only reported for the trailing 400 days. This period can be shorter if your Region began supporting these features within the last year. The role might have been used more than 400 days ago. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#access-advisor_tracking-period">Regions where data is tracked</a> in the <i>IAM user Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about an IAM role. This structure is returned as a response element in several API operations that interact with roles.',
  })

export type RoleSchema = z.infer<typeof RoleSchema>

export const RoleListTypeSchema = z
  .array(RoleSchema)
  .meta({
    description:
      '<p>Contains a list of IAM roles.</p> <p>This data type is used as a response element in the <a>ListRoles</a> operation.</p>',
  })

export type RoleListTypeSchema = z.infer<typeof RoleListTypeSchema>

export const InstanceProfileSchema = z
  .object({
    Path: z.intersection(
      PathTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The path to the instance profile. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        }),
    ),
    InstanceProfileName: z.intersection(
      InstanceProfileNameTypeSchema,
      z.any().meta({ description: 'The name identifying the instance profile.' }),
    ),
    InstanceProfileId: z.intersection(
      IdTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The stable and unique string identifying the instance profile. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        }),
    ),
    Arn: z.intersection(
      ArnTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Resource Name (ARN) specifying the instance profile. For more information about ARNs and how to use them in policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        }),
    ),
    CreateDate: z.intersection(
      DateTypeSchema,
      z.any().meta({ description: 'The date when the instance profile was created.' }),
    ),
    Roles: z.intersection(
      RoleListTypeSchema,
      z.any().meta({ description: 'The role associated with the instance profile.' }),
    ),
    Tags: z
      .intersection(
        TagListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags that are attached to the instance profile. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about an instance profile.</p> <p>This data type is used as a response element in the following operations:</p> <ul> <li> <p> <a>CreateInstanceProfile</a> </p> </li> <li> <p> <a>GetInstanceProfile</a> </p> </li> <li> <p> <a>ListInstanceProfiles</a> </p> </li> <li> <p> <a>ListInstanceProfilesForRole</a> </p> </li> </ul>',
  })

export type InstanceProfileSchema = z.infer<typeof InstanceProfileSchema>

export const CreateInstanceProfileResponseSchema = z
  .object({
    InstanceProfile: z.intersection(
      InstanceProfileSchema,
      z
        .any()
        .meta({ description: 'A structure containing details about the new instance profile.' }),
    ),
  })
  .meta({
    description: 'Contains the response to a successful <a>CreateInstanceProfile</a> request. ',
    examples: [
      {
        InstanceProfile: {
          Arn: 'arn:aws:iam::123456789012:instance-profile/Webserver',
          CreateDate: '2015-03-09T20:33:19.626Z',
          InstanceProfileId: 'AIPAJMBYC7DLSPEXAMPLE',
          InstanceProfileName: 'Webserver',
          Path: '/',
          Roles: [],
        },
      },
    ],
  })

export type CreateInstanceProfileResponseSchema = z.infer<
  typeof CreateInstanceProfileResponseSchema
>

export const BooleanTypeSchema = z.boolean()

export type BooleanTypeSchema = z.infer<typeof BooleanTypeSchema>

export const LoginProfileSchema = z
  .object({
    UserName: z.intersection(
      UserNameTypeSchema,
      z
        .any()
        .meta({
          description:
            'The name of the user, which can be used for signing in to the Amazon Web Services Management Console.',
        }),
    ),
    CreateDate: z.intersection(
      DateTypeSchema,
      z.any().meta({ description: 'The date when the password for the user was created.' }),
    ),
    PasswordResetRequired: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the user is required to set a new password on next sign-in.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the user name and password create date for a user.</p> <p> This data type is used as a response element in the <a>CreateLoginProfile</a> and <a>GetLoginProfile</a> operations. </p>',
  })

export type LoginProfileSchema = z.infer<typeof LoginProfileSchema>

export const CreateLoginProfileResponseSchema = z
  .object({
    LoginProfile: z.intersection(
      LoginProfileSchema,
      z
        .any()
        .meta({ description: 'A structure containing the user name and password create date.' }),
    ),
  })
  .meta({
    description: 'Contains the response to a successful <a>CreateLoginProfile</a> request. ',
    examples: [
      {
        LoginProfile: {
          CreateDate: '2015-03-10T20:55:40.274Z',
          PasswordResetRequired: true,
          UserName: 'Bob',
        },
      },
    ],
  })

export type CreateLoginProfileResponseSchema = z.infer<typeof CreateLoginProfileResponseSchema>

export const CreateOpenIDConnectProviderResponseSchema = z
  .object({
    OpenIDConnectProviderArn: z
      .intersection(
        ArnTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the new IAM OpenID Connect provider that is created. For more information, see <a>OpenIDConnectProviderListEntry</a>. ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags that are attached to the new IAM OIDC provider. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the response to a successful <a>CreateOpenIDConnectProvider</a> request. ',
    examples: [
      { OpenIDConnectProviderArn: 'arn:aws:iam::123456789012:oidc-provider/server.example.com' },
    ],
  })

export type CreateOpenIDConnectProviderResponseSchema = z.infer<
  typeof CreateOpenIDConnectProviderResponseSchema
>

export const ClientIDTypeSchema = z.string().min(1).max(255)

export type ClientIDTypeSchema = z.infer<typeof ClientIDTypeSchema>

export const ThumbprintTypeSchema = z
  .string()
  .length(40)
  .meta({
    description:
      "<p>Contains a thumbprint for an identity provider's server certificate.</p> <p>The identity provider's server certificate thumbprint is the hex-encoded SHA-1 hash value of the self-signed X.509 certificate. This thumbprint is used by the domain where the OpenID Connect provider makes its keys available. The thumbprint is always a 40-character string.</p>",
  })

export type ThumbprintTypeSchema = z.infer<typeof ThumbprintTypeSchema>

export const PolicyNameTypeSchema = z
  .string()
  .regex(/[\w+=,.@-]+/)
  .min(1)
  .max(128)

export type PolicyNameTypeSchema = z.infer<typeof PolicyNameTypeSchema>

export const PolicyPathTypeSchema = z
  .string()
  .regex(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//)
  .min(1)
  .max(512)

export type PolicyPathTypeSchema = z.infer<typeof PolicyPathTypeSchema>

export const PolicyVersionIdTypeSchema = z.string().regex(/v[1-9][0-9]*(\.[A-Za-z0-9-]*)?/)

export type PolicyVersionIdTypeSchema = z.infer<typeof PolicyVersionIdTypeSchema>

export const AttachmentCountTypeSchema = z.int()

export type AttachmentCountTypeSchema = z.infer<typeof AttachmentCountTypeSchema>

export const PolicyDescriptionTypeSchema = z.string().max(1000)

export type PolicyDescriptionTypeSchema = z.infer<typeof PolicyDescriptionTypeSchema>

export const PolicySchema = z
  .object({
    PolicyName: z
      .intersection(
        PolicyNameTypeSchema,
        z.any().meta({ description: 'The friendly name (not ARN) identifying the policy.' }),
      )
      .exactOptional(),
    PolicyId: z
      .intersection(
        IdTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The stable and unique string identifying the policy.</p> <p>For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Arn: ArnTypeSchema.exactOptional(),
    Path: z
      .intersection(
        PolicyPathTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The path to the policy.</p> <p>For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    DefaultVersionId: z
      .intersection(
        PolicyVersionIdTypeSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the version of the policy that is set as the default version.',
          }),
      )
      .exactOptional(),
    AttachmentCount: z
      .intersection(
        AttachmentCountTypeSchema,
        z
          .any()
          .meta({
            description:
              'The number of entities (users, groups, and roles) that the policy is attached to.',
          }),
      )
      .exactOptional(),
    PermissionsBoundaryUsageCount: z
      .intersection(
        AttachmentCountTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of entities (users and roles) for which the policy is used to set the permissions boundary. </p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    IsAttachable: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the policy can be attached to an IAM user, group, or role.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        PolicyDescriptionTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>A friendly description of the policy.</p> <p>This element is included in the response to the <a>GetPolicy</a> operation. It is not included in the response to the <a>ListPolicies</a> operation. </p>',
          }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the policy was created.',
          }),
      )
      .exactOptional(),
    UpdateDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the policy was last updated.</p> <p>When a policy has only one version, this field contains the date and time when the policy was created. When a policy has more than one version, this field contains the date and time when the most recent policy version was created.</p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags that are attached to the instance profile. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about a managed policy.</p> <p>This data type is used as a response element in the <a>CreatePolicy</a>, <a>GetPolicy</a>, and <a>ListPolicies</a> operations. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  })

export type PolicySchema = z.infer<typeof PolicySchema>

export const CreatePolicyResponseSchema = z
  .object({
    Policy: z
      .intersection(
        PolicySchema,
        z.any().meta({ description: 'A structure containing details about the new policy.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a successful <a>CreatePolicy</a> request. ' })

export type CreatePolicyResponseSchema = z.infer<typeof CreatePolicyResponseSchema>

export const MalformedPolicyDocumentExceptionSchema = z.any()

export type MalformedPolicyDocumentExceptionSchema = z.infer<
  typeof MalformedPolicyDocumentExceptionSchema
>

export const PolicyVersionSchema = z
  .object({
    Document: z
      .intersection(
        PolicyDocumentTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The policy document.</p> <p>The policy document is returned in the response to the <a>GetPolicyVersion</a> and <a>GetAccountAuthorizationDetails</a> operations. It is not returned in the response to the <a>CreatePolicyVersion</a> or <a>ListPolicyVersions</a> operations. </p> <p>The policy document returned in this structure is URL-encoded compliant with <a href="https://tools.ietf.org/html/rfc3986">RFC 3986</a>. You can use a URL decoding method to convert the policy back to plain JSON text. For example, if you use Java, you can use the <code>decode</code> method of the <code>java.net.URLDecoder</code> utility class in the Java SDK. Other languages and SDKs provide similar functionality.</p>',
          }),
      )
      .exactOptional(),
    VersionId: z
      .intersection(
        PolicyVersionIdTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identifier for the policy version.</p> <p>Policy version identifiers always begin with <code>v</code> (always lowercase). When a policy is created, the first policy version is <code>v1</code>. </p>',
          }),
      )
      .exactOptional(),
    IsDefaultVersion: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether the policy version is set as the policy's default version.",
          }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the policy version was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about a version of a managed policy.</p> <p>This data type is used as a response element in the <a>CreatePolicyVersion</a>, <a>GetPolicyVersion</a>, <a>ListPolicyVersions</a>, and <a>GetAccountAuthorizationDetails</a> operations. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  })

export type PolicyVersionSchema = z.infer<typeof PolicyVersionSchema>

export const CreatePolicyVersionResponseSchema = z
  .object({
    PolicyVersion: z
      .intersection(
        PolicyVersionSchema,
        z
          .any()
          .meta({ description: 'A structure containing details about the new policy version.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>CreatePolicyVersion</a> request. ',
  })

export type CreatePolicyVersionResponseSchema = z.infer<typeof CreatePolicyVersionResponseSchema>

export const CreateRoleResponseSchema = z
  .object({
    Role: z.intersection(
      RoleSchema,
      z.any().meta({ description: 'A structure containing details about the new role.' }),
    ),
  })
  .meta({
    description: 'Contains the response to a successful <a>CreateRole</a> request. ',
    examples: [
      {
        Role: {
          Arn: 'arn:aws:iam::123456789012:role/Test-Role',
          AssumeRolePolicyDocument: '<URL-encoded-JSON>',
          CreateDate: '2013-06-07T20:43:32.821Z',
          Path: '/',
          RoleId: 'AKIAIOSFODNN7EXAMPLE',
          RoleName: 'Test-Role',
        },
      },
    ],
  })

export type CreateRoleResponseSchema = z.infer<typeof CreateRoleResponseSchema>

export const CreateSAMLProviderResponseSchema = z
  .object({
    SAMLProviderArn: z
      .intersection(
        ArnTypeSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the new SAML provider resource in IAM.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags that are attached to the new IAM SAML provider. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>CreateSAMLProvider</a> request. ',
  })

export type CreateSAMLProviderResponseSchema = z.infer<typeof CreateSAMLProviderResponseSchema>

export const CreateServiceLinkedRoleResponseSchema = z.object({
  Role: z
    .intersection(
      RoleSchema,
      z
        .any()
        .meta({
          description: 'A <a>Role</a> object that contains details about the newly created role.',
        }),
    )
    .exactOptional(),
})

export type CreateServiceLinkedRoleResponseSchema = z.infer<
  typeof CreateServiceLinkedRoleResponseSchema
>

export const ServiceNameSchema = z.string()

export type ServiceNameSchema = z.infer<typeof ServiceNameSchema>

export const ServiceUserNameSchema = z
  .string()
  .regex(/[\w+=,.@-]+/)
  .min(17)
  .max(200)

export type ServiceUserNameSchema = z.infer<typeof ServiceUserNameSchema>

export const ServicePasswordSchema = z.string()

export type ServicePasswordSchema = z.infer<typeof ServicePasswordSchema>

export const ServiceSpecificCredentialIdSchema = z.string().regex(/[\w]+/).min(20).max(128)

export type ServiceSpecificCredentialIdSchema = z.infer<typeof ServiceSpecificCredentialIdSchema>

export const ServiceSpecificCredentialSchema = z
  .object({
    CreateDate: z.intersection(
      DateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the service-specific credential were created.',
        }),
    ),
    ServiceName: z.intersection(
      ServiceNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the service associated with the service-specific credential.',
        }),
    ),
    ServiceUserName: z.intersection(
      ServiceUserNameSchema,
      z
        .any()
        .meta({
          description:
            "The generated user name for the service-specific credential. This value is generated by combining the IAM user's name combined with the ID number of the Amazon Web Services account, as in <code>jane-at-123456789012</code>, for example. This value cannot be configured by the user.",
        }),
    ),
    ServicePassword: z.intersection(
      ServicePasswordSchema,
      z.any().meta({ description: 'The generated password for the service-specific credential.' }),
    ),
    ServiceSpecificCredentialId: z.intersection(
      ServiceSpecificCredentialIdSchema,
      z.any().meta({ description: 'The unique identifier for the service-specific credential.' }),
    ),
    UserName: z.intersection(
      UserNameTypeSchema,
      z
        .any()
        .meta({
          description: 'The name of the IAM user associated with the service-specific credential.',
        }),
    ),
    Status: z.intersection(
      StatusTypeSchema,
      z
        .any()
        .meta({
          description:
            'The status of the service-specific credential. <code>Active</code> means that the key is valid for API calls, while <code>Inactive</code> means it is not.',
        }),
    ),
  })
  .meta({ description: 'Contains the details of a service-specific credential.' })

export type ServiceSpecificCredentialSchema = z.infer<typeof ServiceSpecificCredentialSchema>

export const CreateServiceSpecificCredentialResponseSchema = z.object({
  ServiceSpecificCredential: z
    .intersection(
      ServiceSpecificCredentialSchema,
      z
        .any()
        .meta({
          description:
            '<p>A structure that contains information about the newly created service-specific credential.</p> <important> <p>This is the only time that the password for this credential set is available. It cannot be recovered later. Instead, you must reset the password with <a>ResetServiceSpecificCredential</a>.</p> </important>',
        }),
    )
    .exactOptional(),
})

export type CreateServiceSpecificCredentialResponseSchema = z.infer<
  typeof CreateServiceSpecificCredentialResponseSchema
>

export const ServiceNotSupportedExceptionSchema = z.any()

export type ServiceNotSupportedExceptionSchema = z.infer<typeof ServiceNotSupportedExceptionSchema>

export const UserSchema = z
  .object({
    Path: z.intersection(
      PathTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The path to the user. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>The ARN of the policy used to set the permissions boundary for the user.</p>',
        }),
    ),
    UserName: z.intersection(
      UserNameTypeSchema,
      z.any().meta({ description: 'The friendly name identifying the user.' }),
    ),
    UserId: z.intersection(
      IdTypeSchema,
      z
        .any()
        .meta({
          description:
            'The stable and unique string identifying the user. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
        }),
    ),
    Arn: z.intersection(
      ArnTypeSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) that identifies the user. For more information about ARNs and how to use ARNs in policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>. ',
        }),
    ),
    CreateDate: z.intersection(
      DateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the user was created.',
        }),
    ),
    PasswordLastUsed: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the user\'s password was last used to sign in to an Amazon Web Services website. For a list of Amazon Web Services websites that capture a user\'s last sign-in time, see the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/credential-reports.html">Credential reports</a> topic in the <i>IAM User Guide</i>. If a password is used more than once in a five-minute span, only the first use is returned in this field. If the field is null (no value), then it indicates that they never signed in with a password. This can be because:</p> <ul> <li> <p>The user never had a password.</p> </li> <li> <p>A password exists but has not been used since IAM started tracking this information on October 20, 2014.</p> </li> </ul> <p>A null value does not mean that the user <i>never</i> had a password. Also, if the user does not currently have a password but had one in the past, then this field contains the date and time the most recent password was used.</p> <p>This value is returned only in the <a>GetUser</a> and <a>ListUsers</a> operations. </p>',
          }),
      )
      .exactOptional(),
    PermissionsBoundary: z
      .intersection(
        AttachedPermissionsBoundarySchema,
        z
          .any()
          .meta({
            description:
              'For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags that are associated with the user. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about an IAM user entity.</p> <p>This data type is used as a response element in the following operations:</p> <ul> <li> <p> <a>CreateUser</a> </p> </li> <li> <p> <a>GetUser</a> </p> </li> <li> <p> <a>ListUsers</a> </p> </li> </ul>',
  })

export type UserSchema = z.infer<typeof UserSchema>

export const CreateUserResponseSchema = z
  .object({
    User: z
      .intersection(
        UserSchema,
        z.any().meta({ description: 'A structure with details about the new IAM user.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>CreateUser</a> request. ',
    examples: [
      {
        User: {
          Arn: 'arn:aws:iam::123456789012:user/Bob',
          CreateDate: '2013-06-08T03:20:41.270Z',
          Path: '/',
          UserId: 'AKIAIOSFODNN7EXAMPLE',
          UserName: 'Bob',
        },
      },
    ],
  })

export type CreateUserResponseSchema = z.infer<typeof CreateUserResponseSchema>

export const SerialNumberTypeSchema = z
  .string()
  .regex(/[\w+=\/:,.@-]+/)
  .min(9)
  .max(256)

export type SerialNumberTypeSchema = z.infer<typeof SerialNumberTypeSchema>

export const BootstrapDatumSchema = z.string()

export type BootstrapDatumSchema = z.infer<typeof BootstrapDatumSchema>

export const VirtualMFADeviceSchema = z
  .object({
    SerialNumber: z.intersection(
      SerialNumberTypeSchema,
      z
        .any()
        .meta({ description: 'The serial number associated with <code>VirtualMFADevice</code>.' }),
    ),
    Base32StringSeed: z
      .intersection(
        BootstrapDatumSchema,
        z
          .any()
          .meta({
            description:
              ' The base32 seed defined as specified in <a href="https://tools.ietf.org/html/rfc3548.txt">RFC3548</a>. The <code>Base32StringSeed</code> is base32-encoded. ',
          }),
      )
      .exactOptional(),
    QRCodePNG: z
      .intersection(
        BootstrapDatumSchema,
        z
          .any()
          .meta({
            description:
              ' A QR code PNG image that encodes <code>otpauth://totp/$virtualMFADeviceName@$AccountName?secret=$Base32String</code> where <code>$virtualMFADeviceName</code> is one of the create call arguments. <code>AccountName</code> is the user name if set (otherwise, the account ID otherwise), and <code>Base32String</code> is the seed in base32 format. The <code>Base32String</code> value is base64-encoded. ',
          }),
      )
      .exactOptional(),
    User: z
      .intersection(
        UserSchema,
        z.any().meta({ description: 'The IAM user associated with this virtual MFA device.' }),
      )
      .exactOptional(),
    EnableDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({ description: 'The date and time on which the virtual MFA device was enabled.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags that are attached to the virtual MFA device. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a virtual MFA device.' })

export type VirtualMFADeviceSchema = z.infer<typeof VirtualMFADeviceSchema>

export const CreateVirtualMFADeviceResponseSchema = z
  .object({
    VirtualMFADevice: z.intersection(
      VirtualMFADeviceSchema,
      z
        .any()
        .meta({ description: 'A structure containing details about the new virtual MFA device.' }),
    ),
  })
  .meta({
    description: 'Contains the response to a successful <a>CreateVirtualMFADevice</a> request. ',
  })

export type CreateVirtualMFADeviceResponseSchema = z.infer<
  typeof CreateVirtualMFADeviceResponseSchema
>

export const DeleteConflictExceptionSchema = z.any()

export type DeleteConflictExceptionSchema = z.infer<typeof DeleteConflictExceptionSchema>

export const DeletionTaskIdTypeSchema = z.string().min(1).max(1000)

export type DeletionTaskIdTypeSchema = z.infer<typeof DeletionTaskIdTypeSchema>

export const DeleteServiceLinkedRoleResponseSchema = z.object({
  DeletionTaskId: z.intersection(
    DeletionTaskIdTypeSchema,
    z
      .any()
      .meta({
        description:
          'The deletion task identifier that you can use to check the status of the deletion. This identifier is returned in the format <code>task/aws-service-role/&lt;service-principal-name&gt;/&lt;role-name&gt;/&lt;task-uuid&gt;</code>.',
      }),
  ),
})

export type DeleteServiceLinkedRoleResponseSchema = z.infer<
  typeof DeleteServiceLinkedRoleResponseSchema
>

export const InvalidAuthenticationCodeExceptionSchema = z.any()

export type InvalidAuthenticationCodeExceptionSchema = z.infer<
  typeof InvalidAuthenticationCodeExceptionSchema
>

export const ReportStateTypeSchema = z.enum(['STARTED', 'INPROGRESS', 'COMPLETE'])

export type ReportStateTypeSchema = z.infer<typeof ReportStateTypeSchema>

export const ReportStateDescriptionTypeSchema = z.string()

export type ReportStateDescriptionTypeSchema = z.infer<typeof ReportStateDescriptionTypeSchema>

export const GenerateCredentialReportResponseSchema = z
  .object({
    State: z
      .intersection(
        ReportStateTypeSchema,
        z.any().meta({ description: 'Information about the state of the credential report.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ReportStateDescriptionTypeSchema,
        z.any().meta({ description: 'Information about the credential report.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>GenerateCredentialReport</a> request. ',
  })

export type GenerateCredentialReportResponseSchema = z.infer<
  typeof GenerateCredentialReportResponseSchema
>

export const JobIDTypeSchema = z.string().length(36)

export type JobIDTypeSchema = z.infer<typeof JobIDTypeSchema>

export const GenerateOrganizationsAccessReportResponseSchema = z
  .object({
    JobId: z
      .intersection(
        JobIDTypeSchema,
        z
          .any()
          .meta({
            description:
              'The job identifier that you can use in the <a>GetOrganizationsAccessReport</a> operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ JobId: 'examplea-1234-b567-cde8-90fg123abcd4' }] })

export type GenerateOrganizationsAccessReportResponseSchema = z.infer<
  typeof GenerateOrganizationsAccessReportResponseSchema
>

export const ReportGenerationLimitExceededExceptionSchema = z.any()

export type ReportGenerationLimitExceededExceptionSchema = z.infer<
  typeof ReportGenerationLimitExceededExceptionSchema
>

export const GenerateServiceLastAccessedDetailsResponseSchema = z
  .object({
    JobId: z
      .intersection(
        JobIDTypeSchema,
        z
          .any()
          .meta({
            description:
              'The <code>JobId</code> that you can use in the <a>GetServiceLastAccessedDetails</a> or <a>GetServiceLastAccessedDetailsWithEntities</a> operations. The <code>JobId</code> returned by <code>GenerateServiceLastAccessedDetail</code> must be used by the same role within a session, or by the same user when used to call <code>GetServiceLastAccessedDetail</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ JobId: 'examplef-1305-c245-eba4-71fe298bcda7' }] })

export type GenerateServiceLastAccessedDetailsResponseSchema = z.infer<
  typeof GenerateServiceLastAccessedDetailsResponseSchema
>

export const ExistingUserNameTypeSchema = z
  .string()
  .regex(/[\w+=,.@-]+/)
  .min(1)
  .max(128)

export type ExistingUserNameTypeSchema = z.infer<typeof ExistingUserNameTypeSchema>

export const AccessKeyLastUsedSchema = z
  .object({
    LastUsedDate: z.intersection(
      DateTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the access key was most recently used. This field is null in the following situations:</p> <ul> <li> <p>The user does not have an access key.</p> </li> <li> <p>An access key exists but has not been used since IAM began tracking this information.</p> </li> <li> <p>There is no sign-in data associated with the user.</p> </li> </ul>',
        }),
    ),
    ServiceName: z.intersection(
      StringTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the Amazon Web Services service with which this access key was most recently used. The value of this field is "N/A" in the following situations:</p> <ul> <li> <p>The user does not have an access key.</p> </li> <li> <p>An access key exists but has not been used since IAM started tracking this information.</p> </li> <li> <p>There is no sign-in data associated with the user.</p> </li> </ul>',
        }),
    ),
    Region: z.intersection(
      StringTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Web Services Region where this access key was most recently used. The value for this field is "N/A" in the following situations:</p> <ul> <li> <p>The user does not have an access key.</p> </li> <li> <p>An access key exists but has not been used since IAM began tracking this information.</p> </li> <li> <p>There is no sign-in data associated with the user.</p> </li> </ul> <p>For more information about Amazon Web Services Regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and endpoints</a> in the Amazon Web Services General Reference.</p>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Contains information about the last time an Amazon Web Services access key was used since IAM began tracking this information on April 22, 2015.</p> <p>This data type is used as a response element in the <a>GetAccessKeyLastUsed</a> operation.</p>',
  })

export type AccessKeyLastUsedSchema = z.infer<typeof AccessKeyLastUsedSchema>

export const GetAccessKeyLastUsedResponseSchema = z
  .object({
    UserName: z
      .intersection(
        ExistingUserNameTypeSchema,
        z
          .any()
          .meta({ description: '<p>The name of the IAM user that owns this access key.</p> <p/>' }),
      )
      .exactOptional(),
    AccessKeyLastUsed: z
      .intersection(
        AccessKeyLastUsedSchema,
        z
          .any()
          .meta({
            description: 'Contains information about the last time the access key was used.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the response to a successful <a>GetAccessKeyLastUsed</a> request. It is also returned as a member of the <a>AccessKeyMetaData</a> structure returned by the <a>ListAccessKeys</a> action.',
  })

export type GetAccessKeyLastUsedResponseSchema = z.infer<typeof GetAccessKeyLastUsedResponseSchema>

export const PolicyDetailSchema = z
  .object({
    PolicyName: z
      .intersection(PolicyNameTypeSchema, z.any().meta({ description: 'The name of the policy.' }))
      .exactOptional(),
    PolicyDocument: z
      .intersection(PolicyDocumentTypeSchema, z.any().meta({ description: 'The policy document.' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about an IAM policy, including the policy document.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p>',
  })

export type PolicyDetailSchema = z.infer<typeof PolicyDetailSchema>

export const PolicyDetailListTypeSchema = z.array(PolicyDetailSchema)

export type PolicyDetailListTypeSchema = z.infer<typeof PolicyDetailListTypeSchema>

export const GroupNameListTypeSchema = z.array(GroupNameTypeSchema)

export type GroupNameListTypeSchema = z.infer<typeof GroupNameListTypeSchema>

export const AttachedPolicySchema = z
  .object({
    PolicyName: z
      .intersection(
        PolicyNameTypeSchema,
        z.any().meta({ description: 'The friendly name of the attached policy.' }),
      )
      .exactOptional(),
    PolicyArn: ArnTypeSchema.exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about an attached policy.</p> <p>An attached policy is a managed policy that has been attached to a user, group, or role. This data type is used as a response element in the <a>ListAttachedGroupPolicies</a>, <a>ListAttachedRolePolicies</a>, <a>ListAttachedUserPolicies</a>, and <a>GetAccountAuthorizationDetails</a> operations. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  })

export type AttachedPolicySchema = z.infer<typeof AttachedPolicySchema>

export const AttachedPoliciesListTypeSchema = z.array(AttachedPolicySchema)

export type AttachedPoliciesListTypeSchema = z.infer<typeof AttachedPoliciesListTypeSchema>

export const UserDetailSchema = z
  .object({
    Path: z
      .intersection(
        PathTypeSchema,
        z
          .any()
          .meta({
            description:
              'The path to the user. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
    UserName: z
      .intersection(
        UserNameTypeSchema,
        z.any().meta({ description: 'The friendly name identifying the user.' }),
      )
      .exactOptional(),
    UserId: z
      .intersection(
        IdTypeSchema,
        z
          .any()
          .meta({
            description:
              'The stable and unique string identifying the user. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
    Arn: ArnTypeSchema.exactOptional(),
    CreateDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the user was created.',
          }),
      )
      .exactOptional(),
    UserPolicyList: z
      .intersection(
        PolicyDetailListTypeSchema,
        z.any().meta({ description: 'A list of the inline policies embedded in the user.' }),
      )
      .exactOptional(),
    GroupList: z
      .intersection(
        GroupNameListTypeSchema,
        z.any().meta({ description: 'A list of IAM groups that the user is in.' }),
      )
      .exactOptional(),
    AttachedManagedPolicies: z
      .intersection(
        AttachedPoliciesListTypeSchema,
        z.any().meta({ description: 'A list of the managed policies attached to the user.' }),
      )
      .exactOptional(),
    PermissionsBoundary: z
      .intersection(
        AttachedPermissionsBoundarySchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN of the policy used to set the permissions boundary for the user.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags that are associated with the user. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Contains information about an IAM user, including all the user's policies and all the IAM groups the user is in.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p>",
  })

export type UserDetailSchema = z.infer<typeof UserDetailSchema>

export const UserDetailListTypeSchema = z.array(UserDetailSchema)

export type UserDetailListTypeSchema = z.infer<typeof UserDetailListTypeSchema>

export const GroupDetailSchema = z
  .object({
    Path: z
      .intersection(
        PathTypeSchema,
        z
          .any()
          .meta({
            description:
              'The path to the group. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
    GroupName: z
      .intersection(
        GroupNameTypeSchema,
        z.any().meta({ description: 'The friendly name that identifies the group.' }),
      )
      .exactOptional(),
    GroupId: z
      .intersection(
        IdTypeSchema,
        z
          .any()
          .meta({
            description:
              'The stable and unique string identifying the group. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
    Arn: ArnTypeSchema.exactOptional(),
    CreateDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the group was created.',
          }),
      )
      .exactOptional(),
    GroupPolicyList: z
      .intersection(
        PolicyDetailListTypeSchema,
        z.any().meta({ description: 'A list of the inline policies embedded in the group.' }),
      )
      .exactOptional(),
    AttachedManagedPolicies: z
      .intersection(
        AttachedPoliciesListTypeSchema,
        z.any().meta({ description: 'A list of the managed policies attached to the group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Contains information about an IAM group, including all of the group's policies.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p>",
  })

export type GroupDetailSchema = z.infer<typeof GroupDetailSchema>

export const GroupDetailListTypeSchema = z.array(GroupDetailSchema)

export type GroupDetailListTypeSchema = z.infer<typeof GroupDetailListTypeSchema>

export const InstanceProfileListTypeSchema = z
  .array(InstanceProfileSchema)
  .meta({ description: 'Contains a list of instance profiles.' })

export type InstanceProfileListTypeSchema = z.infer<typeof InstanceProfileListTypeSchema>

export const RoleDetailSchema = z
  .object({
    Path: z
      .intersection(
        PathTypeSchema,
        z
          .any()
          .meta({
            description:
              'The path to the role. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
    RoleName: z
      .intersection(
        RoleNameTypeSchema,
        z.any().meta({ description: 'The friendly name that identifies the role.' }),
      )
      .exactOptional(),
    RoleId: z
      .intersection(
        IdTypeSchema,
        z
          .any()
          .meta({
            description:
              'The stable and unique string identifying the role. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
    Arn: ArnTypeSchema.exactOptional(),
    CreateDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the role was created.',
          }),
      )
      .exactOptional(),
    AssumeRolePolicyDocument: z
      .intersection(
        PolicyDocumentTypeSchema,
        z
          .any()
          .meta({ description: 'The trust policy that grants permission to assume the role.' }),
      )
      .exactOptional(),
    InstanceProfileList: z
      .intersection(
        InstanceProfileListTypeSchema,
        z.any().meta({ description: 'A list of instance profiles that contain this role.' }),
      )
      .exactOptional(),
    RolePolicyList: z
      .intersection(
        PolicyDetailListTypeSchema,
        z
          .any()
          .meta({
            description:
              "A list of inline policies embedded in the role. These policies are the role's access (permissions) policies.",
          }),
      )
      .exactOptional(),
    AttachedManagedPolicies: z
      .intersection(
        AttachedPoliciesListTypeSchema,
        z
          .any()
          .meta({
            description:
              "A list of managed policies attached to the role. These policies are the role's access (permissions) policies.",
          }),
      )
      .exactOptional(),
    PermissionsBoundary: z
      .intersection(
        AttachedPermissionsBoundarySchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN of the policy used to set the permissions boundary for the role.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags that are attached to the role. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
    RoleLastUsed: z
      .intersection(
        RoleLastUsedSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the last time that an IAM role was used. This includes the date and time and the Region in which the role was last used. Activity is only reported for the trailing 400 days. This period can be shorter if your Region began supporting these features within the last year. The role might have been used more than 400 days ago. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#access-advisor_tracking-period">Regions where data is tracked</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Contains information about an IAM role, including all of the role's policies.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p>",
  })

export type RoleDetailSchema = z.infer<typeof RoleDetailSchema>

export const RoleDetailListTypeSchema = z.array(RoleDetailSchema)

export type RoleDetailListTypeSchema = z.infer<typeof RoleDetailListTypeSchema>

export const PolicyDocumentVersionListTypeSchema = z.array(PolicyVersionSchema)

export type PolicyDocumentVersionListTypeSchema = z.infer<
  typeof PolicyDocumentVersionListTypeSchema
>

export const ManagedPolicyDetailSchema = z
  .object({
    PolicyName: z
      .intersection(
        PolicyNameTypeSchema,
        z.any().meta({ description: 'The friendly name (not ARN) identifying the policy.' }),
      )
      .exactOptional(),
    PolicyId: z
      .intersection(
        IdTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The stable and unique string identifying the policy.</p> <p>For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Arn: ArnTypeSchema.exactOptional(),
    Path: z
      .intersection(
        PolicyPathTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The path to the policy.</p> <p>For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    DefaultVersionId: z
      .intersection(
        PolicyVersionIdTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identifier for the version of the policy that is set as the default (operative) version.</p> <p>For more information about policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>. </p>',
          }),
      )
      .exactOptional(),
    AttachmentCount: z
      .intersection(
        AttachmentCountTypeSchema,
        z
          .any()
          .meta({
            description:
              'The number of principal entities (users, groups, and roles) that the policy is attached to.',
          }),
      )
      .exactOptional(),
    PermissionsBoundaryUsageCount: z
      .intersection(
        AttachmentCountTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of entities (users and roles) for which the policy is used as the permissions boundary. </p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    IsAttachable: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the policy can be attached to an IAM user, group, or role.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        PolicyDescriptionTypeSchema,
        z.any().meta({ description: 'A friendly description of the policy.' }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the policy was created.',
          }),
      )
      .exactOptional(),
    UpdateDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the policy was last updated.</p> <p>When a policy has only one version, this field contains the date and time when the policy was created. When a policy has more than one version, this field contains the date and time when the most recent policy version was created.</p>',
          }),
      )
      .exactOptional(),
    PolicyVersionList: z
      .intersection(
        PolicyDocumentVersionListTypeSchema,
        z
          .any()
          .meta({ description: 'A list containing information about the versions of the policy.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about a managed policy, including the policy\'s ARN, versions, and the number of principal entities (users, groups, and roles) that the policy is attached to.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p> <p>For more information about managed policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  })

export type ManagedPolicyDetailSchema = z.infer<typeof ManagedPolicyDetailSchema>

export const ManagedPolicyDetailListTypeSchema = z.array(ManagedPolicyDetailSchema)

export type ManagedPolicyDetailListTypeSchema = z.infer<typeof ManagedPolicyDetailListTypeSchema>

export const ResponseMarkerTypeSchema = z.string()

export type ResponseMarkerTypeSchema = z.infer<typeof ResponseMarkerTypeSchema>

export const GetAccountAuthorizationDetailsResponseSchema = z
  .object({
    UserDetailList: z
      .intersection(
        UserDetailListTypeSchema,
        z.any().meta({ description: 'A list containing information about IAM users.' }),
      )
      .exactOptional(),
    GroupDetailList: z
      .intersection(
        GroupDetailListTypeSchema,
        z.any().meta({ description: 'A list containing information about IAM groups.' }),
      )
      .exactOptional(),
    RoleDetailList: z
      .intersection(
        RoleDetailListTypeSchema,
        z.any().meta({ description: 'A list containing information about IAM roles.' }),
      )
      .exactOptional(),
    Policies: z
      .intersection(
        ManagedPolicyDetailListTypeSchema,
        z.any().meta({ description: 'A list containing information about managed policies.' }),
      )
      .exactOptional(),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the response to a successful <a>GetAccountAuthorizationDetails</a> request. ',
  })

export type GetAccountAuthorizationDetailsResponseSchema = z.infer<
  typeof GetAccountAuthorizationDetailsResponseSchema
>

export const EntityTypeSchema = z.enum([
  'User',
  'Role',
  'Group',
  'LocalManagedPolicy',
  'AWSManagedPolicy',
])

export type EntityTypeSchema = z.infer<typeof EntityTypeSchema>

export const MinimumPasswordLengthTypeSchema = z.int().min(6).max(128)

export type MinimumPasswordLengthTypeSchema = z.infer<typeof MinimumPasswordLengthTypeSchema>

export const MaxPasswordAgeTypeSchema = z.int().min(1).max(1095)

export type MaxPasswordAgeTypeSchema = z.infer<typeof MaxPasswordAgeTypeSchema>

export const PasswordReusePreventionTypeSchema = z.int().min(1).max(24)

export type PasswordReusePreventionTypeSchema = z.infer<typeof PasswordReusePreventionTypeSchema>

export const BooleanObjectTypeSchema = z.boolean()

export type BooleanObjectTypeSchema = z.infer<typeof BooleanObjectTypeSchema>

export const PasswordPolicySchema = z
  .object({
    MinimumPasswordLength: z
      .intersection(
        MinimumPasswordLengthTypeSchema,
        z.any().meta({ description: 'Minimum length to require for IAM user passwords.' }),
      )
      .exactOptional(),
    RequireSymbols: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether IAM user passwords must contain at least one of the following symbols:</p> <p>! @ # $ % ^ &amp; * ( ) _ + - = [ ] { } | '</p>",
          }),
      )
      .exactOptional(),
    RequireNumbers: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether IAM user passwords must contain at least one numeric character (0 to 9).',
          }),
      )
      .exactOptional(),
    RequireUppercaseCharacters: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether IAM user passwords must contain at least one uppercase character (A to Z).',
          }),
      )
      .exactOptional(),
    RequireLowercaseCharacters: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether IAM user passwords must contain at least one lowercase character (a to z).',
          }),
      )
      .exactOptional(),
    AllowUsersToChangePassword: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether IAM users are allowed to change their own password. Gives IAM users permissions to <code>iam:ChangePassword</code> for only their user and to the <code>iam:GetAccountPasswordPolicy</code> action. This option does not attach a permissions policy to each user, rather the permissions are applied at the account-level for all users by IAM.',
          }),
      )
      .exactOptional(),
    ExpirePasswords: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether passwords in the account expire. Returns true if <code>MaxPasswordAge</code> contains a value greater than 0. Returns false if MaxPasswordAge is 0 or not present.',
          }),
      )
      .exactOptional(),
    MaxPasswordAge: z
      .intersection(
        MaxPasswordAgeTypeSchema,
        z.any().meta({ description: 'The number of days that an IAM user password is valid.' }),
      )
      .exactOptional(),
    PasswordReusePrevention: z
      .intersection(
        PasswordReusePreventionTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the number of previous passwords that IAM users are prevented from reusing.',
          }),
      )
      .exactOptional(),
    HardExpiry: z
      .intersection(
        BooleanObjectTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether IAM users are prevented from setting a new password via the Amazon Web Services Management Console after their password has expired. The IAM user cannot access the console until an administrator resets the password. IAM users with <code>iam:ChangePassword</code> permission and active access keys can reset their own expired console password using the CLI or API.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about the account password policy.</p> <p> This data type is used as a response element in the <a>GetAccountPasswordPolicy</a> operation. </p>',
  })

export type PasswordPolicySchema = z.infer<typeof PasswordPolicySchema>

export const GetAccountPasswordPolicyResponseSchema = z
  .object({
    PasswordPolicy: z.intersection(
      PasswordPolicySchema,
      z
        .any()
        .meta({
          description: "A structure that contains details about the account's password policy.",
        }),
    ),
  })
  .meta({
    description: 'Contains the response to a successful <a>GetAccountPasswordPolicy</a> request. ',
    examples: [
      {
        PasswordPolicy: {
          AllowUsersToChangePassword: false,
          ExpirePasswords: false,
          HardExpiry: false,
          MaxPasswordAge: 90,
          MinimumPasswordLength: 8,
          PasswordReusePrevention: 12,
          RequireLowercaseCharacters: false,
          RequireNumbers: true,
          RequireSymbols: true,
          RequireUppercaseCharacters: false,
        },
      },
    ],
  })

export type GetAccountPasswordPolicyResponseSchema = z.infer<
  typeof GetAccountPasswordPolicyResponseSchema
>

export const SummaryValueTypeSchema = z.int()

export type SummaryValueTypeSchema = z.infer<typeof SummaryValueTypeSchema>

export const SummaryMapTypeSchema = z.record(z.string(), SummaryValueTypeSchema)

export type SummaryMapTypeSchema = z.infer<typeof SummaryMapTypeSchema>

export const GetAccountSummaryResponseSchema = z
  .object({
    SummaryMap: z
      .intersection(
        SummaryMapTypeSchema,
        z
          .any()
          .meta({
            description:
              'A set of key–value pairs containing information about IAM entity usage and IAM quotas.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>GetAccountSummary</a> request. ',
    examples: [
      {
        SummaryMap: {
          AccessKeysPerUserQuota: 2,
          AccountAccessKeysPresent: 1,
          AccountMFAEnabled: 0,
          AccountSigningCertificatesPresent: 0,
          AttachedPoliciesPerGroupQuota: 10,
          AttachedPoliciesPerRoleQuota: 10,
          AttachedPoliciesPerUserQuota: 10,
          GlobalEndpointTokenVersion: 2,
          GroupPolicySizeQuota: 5120,
          Groups: 15,
          GroupsPerUserQuota: 10,
          GroupsQuota: 100,
          MFADevices: 6,
          MFADevicesInUse: 3,
          Policies: 8,
          PoliciesQuota: 1000,
          PolicySizeQuota: 5120,
          PolicyVersionsInUse: 22,
          PolicyVersionsInUseQuota: 10000,
          ServerCertificates: 1,
          ServerCertificatesQuota: 20,
          SigningCertificatesPerUserQuota: 2,
          UserPolicySizeQuota: 2048,
          Users: 27,
          UsersQuota: 5000,
          VersionsPerPolicyQuota: 5,
        },
      },
    ],
  })

export type GetAccountSummaryResponseSchema = z.infer<typeof GetAccountSummaryResponseSchema>

export const ContextKeyNameTypeSchema = z.string().min(5).max(256)

export type ContextKeyNameTypeSchema = z.infer<typeof ContextKeyNameTypeSchema>

export const ContextKeyNamesResultListTypeSchema = z.array(ContextKeyNameTypeSchema)

export type ContextKeyNamesResultListTypeSchema = z.infer<
  typeof ContextKeyNamesResultListTypeSchema
>

export const GetContextKeysForPolicyResponseSchema = z
  .object({
    ContextKeyNames: z
      .intersection(
        ContextKeyNamesResultListTypeSchema,
        z
          .any()
          .meta({
            description: 'The list of context keys that are referenced in the input policies.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the response to a successful <a>GetContextKeysForPrincipalPolicy</a> or <a>GetContextKeysForCustomPolicy</a> request. ',
  })

export type GetContextKeysForPolicyResponseSchema = z.infer<
  typeof GetContextKeysForPolicyResponseSchema
>

export const ReportContentTypeSchema = z.string()

export type ReportContentTypeSchema = z.infer<typeof ReportContentTypeSchema>

export const ReportFormatTypeSchema = z.literal('text/csv')

export type ReportFormatTypeSchema = z.infer<typeof ReportFormatTypeSchema>

export const GetCredentialReportResponseSchema = z
  .object({
    Content: z
      .intersection(
        ReportContentTypeSchema,
        z
          .any()
          .meta({ description: 'Contains the credential report. The report is Base64-encoded.' }),
      )
      .exactOptional(),
    ReportFormat: z
      .intersection(
        ReportFormatTypeSchema,
        z.any().meta({ description: 'The format (MIME type) of the credential report.' }),
      )
      .exactOptional(),
    GeneratedTime: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The date and time when the credential report was created, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>GetCredentialReport</a> request. ',
  })

export type GetCredentialReportResponseSchema = z.infer<typeof GetCredentialReportResponseSchema>

export const CredentialReportNotPresentExceptionSchema = z.any()

export type CredentialReportNotPresentExceptionSchema = z.infer<
  typeof CredentialReportNotPresentExceptionSchema
>

export const CredentialReportExpiredExceptionSchema = z.any()

export type CredentialReportExpiredExceptionSchema = z.infer<
  typeof CredentialReportExpiredExceptionSchema
>

export const CredentialReportNotReadyExceptionSchema = z.any()

export type CredentialReportNotReadyExceptionSchema = z.infer<
  typeof CredentialReportNotReadyExceptionSchema
>

export const UserListTypeSchema = z
  .array(UserSchema)
  .meta({
    description:
      '<p>Contains a list of users.</p> <p>This data type is used as a response element in the <a>GetGroup</a> and <a>ListUsers</a> operations. </p>',
  })

export type UserListTypeSchema = z.infer<typeof UserListTypeSchema>

export const GetGroupResponseSchema = z
  .object({
    Group: z.intersection(
      GroupSchema,
      z.any().meta({ description: 'A structure that contains details about the group.' }),
    ),
    Users: z.intersection(
      UserListTypeSchema,
      z.any().meta({ description: 'A list of users in the group.' }),
    ),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a successful <a>GetGroup</a> request. ' })

export type GetGroupResponseSchema = z.infer<typeof GetGroupResponseSchema>

export const GetGroupPolicyResponseSchema = z
  .object({
    GroupName: z.intersection(
      GroupNameTypeSchema,
      z.any().meta({ description: 'The group the policy is associated with.' }),
    ),
    PolicyName: z.intersection(
      PolicyNameTypeSchema,
      z.any().meta({ description: 'The name of the policy.' }),
    ),
    PolicyDocument: z.intersection(
      PolicyDocumentTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The policy document.</p> <p>IAM stores policies in JSON format. However, resources that were created using CloudFormation templates can be formatted in YAML. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p>',
        }),
    ),
  })
  .meta({ description: 'Contains the response to a successful <a>GetGroupPolicy</a> request. ' })

export type GetGroupPolicyResponseSchema = z.infer<typeof GetGroupPolicyResponseSchema>

export const GetInstanceProfileResponseSchema = z
  .object({
    InstanceProfile: z.intersection(
      InstanceProfileSchema,
      z.any().meta({ description: 'A structure containing details about the instance profile.' }),
    ),
  })
  .meta({
    description: 'Contains the response to a successful <a>GetInstanceProfile</a> request. ',
    examples: [
      {
        InstanceProfile: {
          Arn: 'arn:aws:iam::336924118301:instance-profile/ExampleInstanceProfile',
          CreateDate: '2013-06-12T23:52:02Z',
          InstanceProfileId: 'AID2MAB8DPLSRHEXAMPLE',
          InstanceProfileName: 'ExampleInstanceProfile',
          Path: '/',
          Roles: [
            {
              Arn: 'arn:aws:iam::336924118301:role/Test-Role',
              AssumeRolePolicyDocument: '<URL-encoded-JSON>',
              CreateDate: '2013-01-09T06:33:26Z',
              Path: '/',
              RoleId: 'AIDGPMS9RO4H3FEXAMPLE',
              RoleName: 'Test-Role',
            },
          ],
        },
      },
    ],
  })

export type GetInstanceProfileResponseSchema = z.infer<typeof GetInstanceProfileResponseSchema>

export const GetLoginProfileResponseSchema = z
  .object({
    LoginProfile: z.intersection(
      LoginProfileSchema,
      z
        .any()
        .meta({
          description:
            'A structure containing the user name and the profile creation date for the user.',
        }),
    ),
  })
  .meta({
    description: 'Contains the response to a successful <a>GetLoginProfile</a> request. ',
    examples: [{ LoginProfile: { CreateDate: '2012-09-21T23:03:39Z', UserName: 'Anika' } }],
  })

export type GetLoginProfileResponseSchema = z.infer<typeof GetLoginProfileResponseSchema>

export const CertificationValueTypeSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(1)
  .max(32)

export type CertificationValueTypeSchema = z.infer<typeof CertificationValueTypeSchema>

export const CertificationMapTypeSchema = z.record(z.string(), CertificationValueTypeSchema)

export type CertificationMapTypeSchema = z.infer<typeof CertificationMapTypeSchema>

export const GetMFADeviceResponseSchema = z.object({
  UserName: z
    .intersection(
      UserNameTypeSchema,
      z.any().meta({ description: 'The friendly name identifying the user.' }),
    )
    .exactOptional(),
  SerialNumber: z.intersection(
    SerialNumberTypeSchema,
    z
      .any()
      .meta({
        description:
          'Serial number that uniquely identifies the MFA device. For this API, we only accept FIDO security key <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference-arns.html">ARNs</a>.',
      }),
  ),
  EnableDate: z
    .intersection(
      DateTypeSchema,
      z
        .any()
        .meta({ description: "The date that a specified user's MFA device was first enabled." }),
    )
    .exactOptional(),
  Certifications: z
    .intersection(
      CertificationMapTypeSchema,
      z
        .any()
        .meta({
          description:
            'The certifications of a specified user\'s MFA device. We currently provide FIPS-140-2, FIPS-140-3, and FIDO certification levels obtained from <a href="https://fidoalliance.org/metadata/"> FIDO Alliance Metadata Service (MDS)</a>.',
        }),
    )
    .exactOptional(),
})

export type GetMFADeviceResponseSchema = z.infer<typeof GetMFADeviceResponseSchema>

export const OpenIDConnectProviderUrlTypeSchema = z
  .string()
  .min(1)
  .max(255)
  .meta({
    description: 'Contains a URL that specifies the endpoint for an OpenID Connect provider.',
  })

export type OpenIDConnectProviderUrlTypeSchema = z.infer<typeof OpenIDConnectProviderUrlTypeSchema>

export const ClientIDListTypeSchema = z.array(ClientIDTypeSchema)

export type ClientIDListTypeSchema = z.infer<typeof ClientIDListTypeSchema>

export const ThumbprintListTypeSchema = z
  .array(ThumbprintTypeSchema)
  .meta({ description: 'Contains a list of thumbprints of identity provider server certificates.' })

export type ThumbprintListTypeSchema = z.infer<typeof ThumbprintListTypeSchema>

export const GetOpenIDConnectProviderResponseSchema = z
  .object({
    Url: z
      .intersection(
        OpenIDConnectProviderUrlTypeSchema,
        z
          .any()
          .meta({
            description:
              'The URL that the IAM OIDC provider resource object is associated with. For more information, see <a>CreateOpenIDConnectProvider</a>.',
          }),
      )
      .exactOptional(),
    ClientIDList: z
      .intersection(
        ClientIDListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of client IDs (also known as audiences) that are associated with the specified IAM OIDC provider resource object. For more information, see <a>CreateOpenIDConnectProvider</a>.',
          }),
      )
      .exactOptional(),
    ThumbprintList: z
      .intersection(
        ThumbprintListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of certificate thumbprints that are associated with the specified IAM OIDC provider resource object. For more information, see <a>CreateOpenIDConnectProvider</a>. ',
          }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the IAM OIDC provider resource object was created in the Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags that are attached to the specified IAM OIDC provider. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>GetOpenIDConnectProvider</a> request. ',
  })

export type GetOpenIDConnectProviderResponseSchema = z.infer<
  typeof GetOpenIDConnectProviderResponseSchema
>

export const JobStatusTypeSchema = z.enum(['IN_PROGRESS', 'COMPLETED', 'FAILED'])

export type JobStatusTypeSchema = z.infer<typeof JobStatusTypeSchema>

export const IntegerTypeSchema = z.int()

export type IntegerTypeSchema = z.infer<typeof IntegerTypeSchema>

export const ServiceNameTypeSchema = z.string()

export type ServiceNameTypeSchema = z.infer<typeof ServiceNameTypeSchema>

export const ServiceNamespaceTypeSchema = z
  .string()
  .regex(/[\w-]*/)
  .min(1)
  .max(64)

export type ServiceNamespaceTypeSchema = z.infer<typeof ServiceNamespaceTypeSchema>

export const OrganizationsEntityPathTypeSchema = z
  .string()
  .regex(/^o-[0-9a-z]{10,32}\/r-[0-9a-z]{4,32}[0-9a-z-\/]*/)
  .min(19)
  .max(427)

export type OrganizationsEntityPathTypeSchema = z.infer<typeof OrganizationsEntityPathTypeSchema>

export const AccessDetailSchema = z
  .object({
    ServiceName: z.intersection(
      ServiceNameTypeSchema,
      z.any().meta({ description: 'The name of the service in which access was attempted.' }),
    ),
    ServiceNamespace: z.intersection(
      ServiceNamespaceTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The namespace of the service in which access was attempted.</p> <p>To learn the service namespace of a service, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Service Authorization Reference</i>. Choose the name of the service to view details for that service. In the first paragraph, find the service prefix. For example, <code>(service prefix: a4b)</code>. For more information about service namespaces, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services service namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
        }),
    ),
    Region: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Region where the last service access attempt occurred.</p> <p>This field is null if no principals in the reported Organizations entity attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
          }),
      )
      .exactOptional(),
    EntityPath: z
      .intersection(
        OrganizationsEntityPathTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The path of the Organizations entity (root, organizational unit, or account) from which an authenticated principal last attempted to access the service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no principals (IAM users, IAM roles, or root user) in the reported Organizations entity attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
          }),
      )
      .exactOptional(),
    LastAuthenticatedTime: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when an authenticated principal most recently attempted to access the service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no principals in the reported Organizations entity attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
          }),
      )
      .exactOptional(),
    TotalAuthenticatedEntities: z
      .intersection(
        IntegerTypeSchema,
        z
          .any()
          .meta({
            description:
              'The number of accounts with authenticated principals (root user, IAM users, and IAM roles) that attempted to access the service in the tracking period.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An object that contains details about when a principal in the reported Organizations entity last attempted to access an Amazon Web Services service. A principal can be an IAM user, an IAM role, or the Amazon Web Services account root user within the reported Organizations entity.</p> <p>This data type is a response element in the <a>GetOrganizationsAccessReport</a> operation.</p>',
  })

export type AccessDetailSchema = z.infer<typeof AccessDetailSchema>

export const AccessDetailsSchema = z.array(AccessDetailSchema)

export type AccessDetailsSchema = z.infer<typeof AccessDetailsSchema>

export const MarkerTypeSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(1)
  .max(320)

export type MarkerTypeSchema = z.infer<typeof MarkerTypeSchema>

export const ErrorDetailsSchema = z
  .object({
    Message: z.intersection(
      StringTypeSchema,
      z
        .any()
        .meta({ description: 'Detailed information about the reason that the operation failed.' }),
    ),
    Code: z.intersection(
      StringTypeSchema,
      z.any().meta({ description: 'The error code associated with the operation failure.' }),
    ),
  })
  .meta({
    description:
      '<p>Contains information about the reason that the operation failed.</p> <p>This data type is used as a response element in the <a>GetOrganizationsAccessReport</a>, <a>GetServiceLastAccessedDetails</a>, and <a>GetServiceLastAccessedDetailsWithEntities</a> operations.</p>',
  })

export type ErrorDetailsSchema = z.infer<typeof ErrorDetailsSchema>

export const GetOrganizationsAccessReportResponseSchema = z
  .object({
    JobStatus: z.intersection(
      JobStatusTypeSchema,
      z.any().meta({ description: 'The status of the job.' }),
    ),
    JobCreationDate: z.intersection(
      DateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the report job was created.',
        }),
    ),
    JobCompletionDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the generated report job was completed or failed.</p> <p>This field is null if the job is still in progress, as indicated by a job status value of <code>IN_PROGRESS</code>.</p>',
          }),
      )
      .exactOptional(),
    NumberOfServicesAccessible: z
      .intersection(
        IntegerTypeSchema,
        z
          .any()
          .meta({
            description:
              'The number of services that the applicable SCPs allow account principals to access.',
          }),
      )
      .exactOptional(),
    NumberOfServicesNotAccessed: z
      .intersection(
        IntegerTypeSchema,
        z
          .any()
          .meta({
            description:
              'The number of services that account principals are allowed but did not attempt to access.',
          }),
      )
      .exactOptional(),
    AccessDetails: z
      .intersection(
        AccessDetailsSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains details about the most recent attempt to access the service.',
          }),
      )
      .exactOptional(),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
    ErrorDetails: ErrorDetailsSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        AccessDetails: [
          {
            EntityPath: 'o-a1b2c3d4e5/r-f6g7h8i9j0example/ou-1a2b3c-k9l8m7n6o5example/111122223333',
            LastAuthenticatedTime: '2019-05-25T16:29:52Z',
            Region: 'us-east-1',
            ServiceName: 'Amazon DynamoDB',
            ServiceNamespace: 'dynamodb',
            TotalAuthenticatedEntities: 2,
          },
          {
            EntityPath: 'o-a1b2c3d4e5/r-f6g7h8i9j0example/ou-1a2b3c-k9l8m7n6o5example/123456789012',
            LastAuthenticatedTime: '2019-06-15T13:12:06Z',
            Region: 'us-east-1',
            ServiceName: 'AWS Identity and Access Management',
            ServiceNamespace: 'iam',
            TotalAuthenticatedEntities: 4,
          },
          {
            ServiceName: 'Amazon Simple Storage Service',
            ServiceNamespace: 's3',
            TotalAuthenticatedEntities: 0,
          },
        ],
        IsTruncated: false,
        JobCompletionDate: '2019-06-18T19:47:35.241Z',
        JobCreationDate: '2019-06-18T19:47:31.466Z',
        JobStatus: 'COMPLETED',
        NumberOfServicesAccessible: 3,
        NumberOfServicesNotAccessed: 1,
      },
    ],
  })

export type GetOrganizationsAccessReportResponseSchema = z.infer<
  typeof GetOrganizationsAccessReportResponseSchema
>

export const GetPolicyResponseSchema = z
  .object({
    Policy: z
      .intersection(
        PolicySchema,
        z.any().meta({ description: 'A structure containing details about the policy.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a successful <a>GetPolicy</a> request. ' })

export type GetPolicyResponseSchema = z.infer<typeof GetPolicyResponseSchema>

export const GetPolicyVersionResponseSchema = z
  .object({
    PolicyVersion: z
      .intersection(
        PolicyVersionSchema,
        z.any().meta({ description: 'A structure containing details about the policy version.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a successful <a>GetPolicyVersion</a> request. ' })

export type GetPolicyVersionResponseSchema = z.infer<typeof GetPolicyVersionResponseSchema>

export const GetRoleResponseSchema = z
  .object({
    Role: z.intersection(
      RoleSchema,
      z.any().meta({ description: 'A structure containing details about the IAM role.' }),
    ),
  })
  .meta({
    description: 'Contains the response to a successful <a>GetRole</a> request. ',
    examples: [
      {
        Role: {
          Arn: 'arn:aws:iam::123456789012:role/Test-Role',
          AssumeRolePolicyDocument: '<URL-encoded-JSON>',
          CreateDate: '2013-04-18T05:01:58Z',
          MaxSessionDuration: 3600,
          Path: '/',
          RoleId: 'AROADBQP57FF2AEXAMPLE',
          RoleLastUsed: { LastUsedDate: '2019-11-18T05:01:58Z', Region: 'us-east-1' },
          RoleName: 'Test-Role',
        },
      },
    ],
  })

export type GetRoleResponseSchema = z.infer<typeof GetRoleResponseSchema>

export const GetRolePolicyResponseSchema = z
  .object({
    RoleName: z.intersection(
      RoleNameTypeSchema,
      z.any().meta({ description: 'The role the policy is associated with.' }),
    ),
    PolicyName: z.intersection(
      PolicyNameTypeSchema,
      z.any().meta({ description: 'The name of the policy.' }),
    ),
    PolicyDocument: z.intersection(
      PolicyDocumentTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The policy document.</p> <p>IAM stores policies in JSON format. However, resources that were created using CloudFormation templates can be formatted in YAML. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p>',
        }),
    ),
  })
  .meta({ description: 'Contains the response to a successful <a>GetRolePolicy</a> request. ' })

export type GetRolePolicyResponseSchema = z.infer<typeof GetRolePolicyResponseSchema>

export const SAMLMetadataDocumentTypeSchema = z.string().min(1000).max(10000000)

export type SAMLMetadataDocumentTypeSchema = z.infer<typeof SAMLMetadataDocumentTypeSchema>

export const GetSAMLProviderResponseSchema = z
  .object({
    SAMLMetadataDocument: z
      .intersection(
        SAMLMetadataDocumentTypeSchema,
        z
          .any()
          .meta({
            description:
              'The XML metadata document that includes information about an identity provider.',
          }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date and time when the SAML provider was created.' }),
      )
      .exactOptional(),
    ValidUntil: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The expiration date and time for the SAML provider.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags that are attached to the specified IAM SAML provider. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a successful <a>GetSAMLProvider</a> request. ' })

export type GetSAMLProviderResponseSchema = z.infer<typeof GetSAMLProviderResponseSchema>

export const PublicKeyIdTypeSchema = z.string().regex(/[\w]+/).min(20).max(128)

export type PublicKeyIdTypeSchema = z.infer<typeof PublicKeyIdTypeSchema>

export const PublicKeyFingerprintTypeSchema = z
  .string()
  .regex(/[:\w]+/)
  .length(48)

export type PublicKeyFingerprintTypeSchema = z.infer<typeof PublicKeyFingerprintTypeSchema>

export const PublicKeyMaterialTypeSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .min(1)
  .max(16384)

export type PublicKeyMaterialTypeSchema = z.infer<typeof PublicKeyMaterialTypeSchema>

export const SSHPublicKeySchema = z
  .object({
    UserName: z.intersection(
      UserNameTypeSchema,
      z.any().meta({ description: 'The name of the IAM user associated with the SSH public key.' }),
    ),
    SSHPublicKeyId: z.intersection(
      PublicKeyIdTypeSchema,
      z.any().meta({ description: 'The unique identifier for the SSH public key.' }),
    ),
    Fingerprint: z.intersection(
      PublicKeyFingerprintTypeSchema,
      z.any().meta({ description: 'The MD5 message digest of the SSH public key.' }),
    ),
    SSHPublicKeyBody: z.intersection(
      PublicKeyMaterialTypeSchema,
      z.any().meta({ description: 'The SSH public key.' }),
    ),
    Status: z.intersection(
      StatusTypeSchema,
      z
        .any()
        .meta({
          description:
            'The status of the SSH public key. <code>Active</code> means that the key can be used for authentication with an CodeCommit repository. <code>Inactive</code> means that the key cannot be used.',
        }),
    ),
    UploadDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the SSH public key was uploaded.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about an SSH public key.</p> <p>This data type is used as a response element in the <a>GetSSHPublicKey</a> and <a>UploadSSHPublicKey</a> operations. </p>',
  })

export type SSHPublicKeySchema = z.infer<typeof SSHPublicKeySchema>

export const GetSSHPublicKeyResponseSchema = z
  .object({
    SSHPublicKey: z
      .intersection(
        SSHPublicKeySchema,
        z.any().meta({ description: 'A structure containing details about the SSH public key.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a successful <a>GetSSHPublicKey</a> request.' })

export type GetSSHPublicKeyResponseSchema = z.infer<typeof GetSSHPublicKeyResponseSchema>

export const UnrecognizedPublicKeyEncodingExceptionSchema = z.any()

export type UnrecognizedPublicKeyEncodingExceptionSchema = z.infer<
  typeof UnrecognizedPublicKeyEncodingExceptionSchema
>

export const ServerCertificateNameTypeSchema = z
  .string()
  .regex(/[\w+=,.@-]+/)
  .min(1)
  .max(128)

export type ServerCertificateNameTypeSchema = z.infer<typeof ServerCertificateNameTypeSchema>

export const ServerCertificateMetadataSchema = z
  .object({
    Path: z.intersection(
      PathTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The path to the server certificate. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        }),
    ),
    ServerCertificateName: z.intersection(
      ServerCertificateNameTypeSchema,
      z.any().meta({ description: 'The name that identifies the server certificate.' }),
    ),
    ServerCertificateId: z.intersection(
      IdTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The stable and unique string identifying the server certificate. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        }),
    ),
    Arn: z.intersection(
      ArnTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Resource Name (ARN) specifying the server certificate. For more information about ARNs and how to use them in policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        }),
    ),
    UploadDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date when the server certificate was uploaded.' }),
      )
      .exactOptional(),
    Expiration: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date on which the certificate is set to expire.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about a server certificate without its certificate body, certificate chain, and private key.</p> <p> This data type is used as a response element in the <a>UploadServerCertificate</a> and <a>ListServerCertificates</a> operations. </p>',
  })

export type ServerCertificateMetadataSchema = z.infer<typeof ServerCertificateMetadataSchema>

export const CertificateBodyTypeSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .min(1)
  .max(16384)

export type CertificateBodyTypeSchema = z.infer<typeof CertificateBodyTypeSchema>

export const CertificateChainTypeSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .min(1)
  .max(2097152)

export type CertificateChainTypeSchema = z.infer<typeof CertificateChainTypeSchema>

export const ServerCertificateSchema = z
  .object({
    ServerCertificateMetadata: z.intersection(
      ServerCertificateMetadataSchema,
      z
        .any()
        .meta({
          description:
            'The meta information of the server certificate, such as its name, path, ID, and ARN.',
        }),
    ),
    CertificateBody: z.intersection(
      CertificateBodyTypeSchema,
      z.any().meta({ description: 'The contents of the public key certificate.' }),
    ),
    CertificateChain: z
      .intersection(
        CertificateChainTypeSchema,
        z.any().meta({ description: 'The contents of the public key certificate chain.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags that are attached to the server certificate. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about a server certificate.</p> <p> This data type is used as a response element in the <a>GetServerCertificate</a> operation. </p>',
  })

export type ServerCertificateSchema = z.infer<typeof ServerCertificateSchema>

export const GetServerCertificateResponseSchema = z
  .object({
    ServerCertificate: z.intersection(
      ServerCertificateSchema,
      z.any().meta({ description: 'A structure containing details about the server certificate.' }),
    ),
  })
  .meta({
    description: 'Contains the response to a successful <a>GetServerCertificate</a> request. ',
  })

export type GetServerCertificateResponseSchema = z.infer<typeof GetServerCertificateResponseSchema>

export const AccessAdvisorUsageGranularityTypeSchema = z.enum(['SERVICE_LEVEL', 'ACTION_LEVEL'])

export type AccessAdvisorUsageGranularityTypeSchema = z.infer<
  typeof AccessAdvisorUsageGranularityTypeSchema
>

export const TrackedActionLastAccessedSchema = z
  .object({
    ActionName: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              'The name of the tracked action to which access was attempted. Tracked actions are actions that report activity to IAM.',
          }),
      )
      .exactOptional(),
    LastAccessedEntity: ArnTypeSchema.exactOptional(),
    LastAccessedTime: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when an authenticated entity most recently attempted to access the tracked service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
          }),
      )
      .exactOptional(),
    LastAccessedRegion: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Region from which the authenticated entity (user or role) last attempted to access the tracked action. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains details about the most recent attempt to access an action within the service.</p> <p>This data type is used as a response element in the <a>GetServiceLastAccessedDetails</a> operation.</p>',
  })

export type TrackedActionLastAccessedSchema = z.infer<typeof TrackedActionLastAccessedSchema>

export const TrackedActionsLastAccessedSchema = z.array(TrackedActionLastAccessedSchema)

export type TrackedActionsLastAccessedSchema = z.infer<typeof TrackedActionsLastAccessedSchema>

export const ServiceLastAccessedSchema = z
  .object({
    ServiceName: z.intersection(
      ServiceNameTypeSchema,
      z.any().meta({ description: 'The name of the service in which access was attempted.' }),
    ),
    LastAuthenticated: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when an authenticated entity most recently attempted to access the service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
          }),
      )
      .exactOptional(),
    ServiceNamespace: z.intersection(
      ServiceNamespaceTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The namespace of the service in which access was attempted.</p> <p>To learn the service namespace of a service, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Service Authorization Reference</i>. Choose the name of the service to view details for that service. In the first paragraph, find the service prefix. For example, <code>(service prefix: a4b)</code>. For more information about service namespaces, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services Service Namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
        }),
    ),
    LastAuthenticatedEntity: z
      .intersection(
        ArnTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN of the authenticated entity (user or role) that last attempted to access the service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
          }),
      )
      .exactOptional(),
    LastAuthenticatedRegion: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Region from which the authenticated entity (user or role) last attempted to access the service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
          }),
      )
      .exactOptional(),
    TotalAuthenticatedEntities: z
      .intersection(
        IntegerTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The total number of authenticated principals (root user, IAM users, or IAM roles) that have attempted to access the service.</p> <p>This field is null if no principals attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
          }),
      )
      .exactOptional(),
    TrackedActionsLastAccessed: z
      .intersection(
        TrackedActionsLastAccessedSchema,
        z
          .any()
          .meta({
            description:
              '<p>An object that contains details about the most recent attempt to access a tracked action within the service.</p> <p>This field is null if there no tracked actions or if the principal did not use the tracked actions within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>. This field is also null if the report was generated at the service level and not the action level. For more information, see the <code>Granularity</code> field in <a>GenerateServiceLastAccessedDetails</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains details about the most recent attempt to access the service.</p> <p>This data type is used as a response element in the <a>GetServiceLastAccessedDetails</a> operation.</p>',
  })

export type ServiceLastAccessedSchema = z.infer<typeof ServiceLastAccessedSchema>

export const ServicesLastAccessedSchema = z.array(ServiceLastAccessedSchema)

export type ServicesLastAccessedSchema = z.infer<typeof ServicesLastAccessedSchema>

export const GetServiceLastAccessedDetailsResponseSchema = z
  .object({
    JobStatus: z.intersection(
      JobStatusTypeSchema,
      z.any().meta({ description: 'The status of the job.' }),
    ),
    JobType: z
      .intersection(
        AccessAdvisorUsageGranularityTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of job. Service jobs return information about when each service was last accessed. Action jobs also include information about when tracked actions within the service were last accessed.',
          }),
      )
      .exactOptional(),
    JobCreationDate: z.intersection(
      DateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the report job was created.',
        }),
    ),
    ServicesLastAccessed: z.intersection(
      ServicesLastAccessedSchema,
      z
        .any()
        .meta({
          description:
            ' A <code>ServiceLastAccessed</code> object that contains details about the most recent attempt to access the service.',
        }),
    ),
    JobCompletionDate: z.intersection(
      DateTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the generated report job was completed or failed.</p> <p>This field is null if the job is still in progress, as indicated by a job status value of <code>IN_PROGRESS</code>.</p>',
        }),
    ),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        ErrorDetailsSchema,
        z
          .any()
          .meta({
            description: 'An object that contains details about the reason the operation failed.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        IsTruncated: false,
        JobCompletionDate: '2018-10-24T19:47:35.241Z',
        JobCreationDate: '2018-10-24T19:47:31.466Z',
        JobStatus: 'COMPLETED',
        ServicesLastAccessed: [
          {
            LastAuthenticated: '2018-10-24T19:11:00Z',
            LastAuthenticatedEntity: 'arn:aws:iam::123456789012:user/AWSExampleUser01',
            ServiceName: 'AWS Identity and Access Management',
            ServiceNamespace: 'iam',
            TotalAuthenticatedEntities: 2,
          },
          {
            ServiceName: 'Amazon Simple Storage Service',
            ServiceNamespace: 's3',
            TotalAuthenticatedEntities: 0,
          },
        ],
      },
    ],
  })

export type GetServiceLastAccessedDetailsResponseSchema = z.infer<
  typeof GetServiceLastAccessedDetailsResponseSchema
>

export const PolicyOwnerEntityTypeSchema = z.enum(['USER', 'ROLE', 'GROUP'])

export type PolicyOwnerEntityTypeSchema = z.infer<typeof PolicyOwnerEntityTypeSchema>

export const EntityInfoSchema = z
  .object({
    Arn: ArnTypeSchema,
    Name: z.intersection(
      UserNameTypeSchema,
      z.any().meta({ description: 'The name of the entity (user or role).' }),
    ),
    Type: z.intersection(
      PolicyOwnerEntityTypeSchema,
      z.any().meta({ description: 'The type of entity (user or role).' }),
    ),
    Id: z.intersection(
      IdTypeSchema,
      z.any().meta({ description: 'The identifier of the entity (user or role).' }),
    ),
    Path: z
      .intersection(
        PathTypeSchema,
        z
          .any()
          .meta({
            description:
              'The path to the entity (user or role). For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains details about the specified entity (user or role).</p> <p>This data type is an element of the <a>EntityDetails</a> object.</p>',
  })

export type EntityInfoSchema = z.infer<typeof EntityInfoSchema>

export const EntityDetailsSchema = z
  .object({
    EntityInfo: z.intersection(
      EntityInfoSchema,
      z
        .any()
        .meta({
          description:
            'The <code>EntityInfo</code> object that contains details about the entity (user or role).',
        }),
    ),
    LastAuthenticated: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the authenticated entity last attempted to access Amazon Web Services. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An object that contains details about when the IAM entities (users or roles) were last used in an attempt to access the specified Amazon Web Services service.</p> <p>This data type is a response element in the <a>GetServiceLastAccessedDetailsWithEntities</a> operation.</p>',
  })

export type EntityDetailsSchema = z.infer<typeof EntityDetailsSchema>

export const EntityDetailsListTypeSchema = z.array(EntityDetailsSchema)

export type EntityDetailsListTypeSchema = z.infer<typeof EntityDetailsListTypeSchema>

export const GetServiceLastAccessedDetailsWithEntitiesResponseSchema = z
  .object({
    JobStatus: z.intersection(
      JobStatusTypeSchema,
      z.any().meta({ description: 'The status of the job.' }),
    ),
    JobCreationDate: z.intersection(
      DateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the report job was created.',
        }),
    ),
    JobCompletionDate: z.intersection(
      DateTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the generated report job was completed or failed.</p> <p>This field is null if the job is still in progress, as indicated by a job status value of <code>IN_PROGRESS</code>.</p>',
        }),
    ),
    EntityDetailsList: z.intersection(
      EntityDetailsListTypeSchema,
      z
        .any()
        .meta({
          description:
            'An <code>EntityDetailsList</code> object that contains details about when an IAM entity (user or role) used group or policy permissions in an attempt to access the specified Amazon Web Services service.',
        }),
    ),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        ErrorDetailsSchema,
        z
          .any()
          .meta({
            description: 'An object that contains details about the reason the operation failed.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        EntityDetailsList: [
          {
            EntityInfo: {
              Arn: 'arn:aws:iam::123456789012:user/AWSExampleUser01',
              Id: 'AIDAEX2EXAMPLEB6IGCDC',
              Name: 'AWSExampleUser01',
              Path: '/',
              Type: 'USER',
            },
            LastAuthenticated: '2018-10-24T19:10:00Z',
          },
          {
            EntityInfo: {
              Arn: 'arn:aws:iam::123456789012:role/AWSExampleRole01',
              Id: 'AROAEAEXAMPLEIANXSIU4',
              Name: 'AWSExampleRole01',
              Path: '/',
              Type: 'ROLE',
            },
          },
        ],
        IsTruncated: false,
        JobCompletionDate: '2018-10-24T19:47:35.241Z',
        JobCreationDate: '2018-10-24T19:47:31.466Z',
        JobStatus: 'COMPLETED',
      },
    ],
  })

export type GetServiceLastAccessedDetailsWithEntitiesResponseSchema = z.infer<
  typeof GetServiceLastAccessedDetailsWithEntitiesResponseSchema
>

export const DeletionTaskStatusTypeSchema = z.enum([
  'SUCCEEDED',
  'IN_PROGRESS',
  'FAILED',
  'NOT_STARTED',
])

export type DeletionTaskStatusTypeSchema = z.infer<typeof DeletionTaskStatusTypeSchema>

export const ReasonTypeSchema = z.string().max(1000)

export type ReasonTypeSchema = z.infer<typeof ReasonTypeSchema>

export const RegionNameTypeSchema = z.string().min(1).max(100)

export type RegionNameTypeSchema = z.infer<typeof RegionNameTypeSchema>

export const ArnListTypeSchema = z.array(ArnTypeSchema)

export type ArnListTypeSchema = z.infer<typeof ArnListTypeSchema>

export const RoleUsageTypeSchema = z
  .object({
    Region: z
      .intersection(
        RegionNameTypeSchema,
        z
          .any()
          .meta({
            description: 'The name of the Region where the service-linked role is being used.',
          }),
      )
      .exactOptional(),
    Resources: z
      .intersection(
        ArnListTypeSchema,
        z
          .any()
          .meta({ description: 'The name of the resource that is using the service-linked role.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An object that contains details about how a service-linked role is used, if that information is returned by the service.</p> <p>This data type is used as a response element in the <a>GetServiceLinkedRoleDeletionStatus</a> operation.</p>',
  })

export type RoleUsageTypeSchema = z.infer<typeof RoleUsageTypeSchema>

export const RoleUsageListTypeSchema = z.array(RoleUsageTypeSchema)

export type RoleUsageListTypeSchema = z.infer<typeof RoleUsageListTypeSchema>

export const DeletionTaskFailureReasonTypeSchema = z
  .object({
    Reason: z
      .intersection(
        ReasonTypeSchema,
        z
          .any()
          .meta({
            description:
              'A short description of the reason that the service-linked role deletion failed.',
          }),
      )
      .exactOptional(),
    RoleUsageList: z
      .intersection(
        RoleUsageListTypeSchema,
        z
          .any()
          .meta({
            description:
              "A list of objects that contains details about the service-linked role deletion failure, if that information is returned by the service. If the service-linked role has active sessions or if any resources that were used by the role have not been deleted from the linked service, the role can't be deleted. This parameter includes a list of the resources that are associated with the role and the Region in which the resources are being used.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The reason that the service-linked role deletion failed.</p> <p>This data type is used as a response element in the <a>GetServiceLinkedRoleDeletionStatus</a> operation.</p>',
  })

export type DeletionTaskFailureReasonTypeSchema = z.infer<
  typeof DeletionTaskFailureReasonTypeSchema
>

export const GetServiceLinkedRoleDeletionStatusResponseSchema = z.object({
  Status: z.intersection(
    DeletionTaskStatusTypeSchema,
    z.any().meta({ description: 'The status of the deletion.' }),
  ),
  Reason: z
    .intersection(
      DeletionTaskFailureReasonTypeSchema,
      z
        .any()
        .meta({
          description: 'An object that contains details about the reason the deletion failed.',
        }),
    )
    .exactOptional(),
})

export type GetServiceLinkedRoleDeletionStatusResponseSchema = z.infer<
  typeof GetServiceLinkedRoleDeletionStatusResponseSchema
>

export const GetUserResponseSchema = z
  .object({
    User: z.intersection(
      UserSchema,
      z
        .any()
        .meta({
          description:
            '<p>A structure containing details about the IAM user.</p> <important> <p>Due to a service issue, password last used data does not include password use from May 3, 2018 22:50 PDT to May 23, 2018 14:08 PDT. This affects <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_finding-unused.html">last sign-in</a> dates shown in the IAM console and password last used dates in the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_getting-report.html">IAM credential report</a>, and returned by this operation. If users signed in during the affected time, the password last used date that is returned is the date the user last signed in before May 3, 2018. For users that signed in after May 23, 2018 14:08 PDT, the returned password last used date is accurate.</p> <p>You can use password last used information to identify unused credentials for deletion. For example, you might delete users who did not sign in to Amazon Web Services in the last 90 days. In cases like this, we recommend that you adjust your evaluation window to include dates after May 23, 2018. Alternatively, if your users use access keys to access Amazon Web Services programmatically you can refer to access key last used information because it is accurate for all dates. </p> </important>',
        }),
    ),
  })
  .meta({
    description: 'Contains the response to a successful <a>GetUser</a> request. ',
    examples: [
      {
        User: {
          Arn: 'arn:aws:iam::123456789012:user/Bob',
          CreateDate: '2012-09-21T23:03:13Z',
          Path: '/',
          UserId: 'AKIAIOSFODNN7EXAMPLE',
          UserName: 'Bob',
        },
      },
    ],
  })

export type GetUserResponseSchema = z.infer<typeof GetUserResponseSchema>

export const GetUserPolicyResponseSchema = z
  .object({
    UserName: z.intersection(
      ExistingUserNameTypeSchema,
      z.any().meta({ description: 'The user the policy is associated with.' }),
    ),
    PolicyName: z.intersection(
      PolicyNameTypeSchema,
      z.any().meta({ description: 'The name of the policy.' }),
    ),
    PolicyDocument: z.intersection(
      PolicyDocumentTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The policy document.</p> <p>IAM stores policies in JSON format. However, resources that were created using CloudFormation templates can be formatted in YAML. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p>',
        }),
    ),
  })
  .meta({ description: 'Contains the response to a successful <a>GetUserPolicy</a> request. ' })

export type GetUserPolicyResponseSchema = z.infer<typeof GetUserPolicyResponseSchema>

export const AccessKeyMetadataSchema = z
  .object({
    UserName: z
      .intersection(
        UserNameTypeSchema,
        z.any().meta({ description: 'The name of the IAM user that the key is associated with.' }),
      )
      .exactOptional(),
    AccessKeyId: z
      .intersection(
        AccessKeyIdTypeSchema,
        z.any().meta({ description: 'The ID for this access key.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusTypeSchema,
        z
          .any()
          .meta({
            description:
              'The status of the access key. <code>Active</code> means that the key is valid for API calls; <code>Inactive</code> means it is not.',
          }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date when the access key was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about an Amazon Web Services access key, without its secret key.</p> <p>This data type is used as a response element in the <a>ListAccessKeys</a> operation.</p>',
  })

export type AccessKeyMetadataSchema = z.infer<typeof AccessKeyMetadataSchema>

export const AccessKeyMetadataListTypeSchema = z
  .array(AccessKeyMetadataSchema)
  .meta({
    description:
      '<p>Contains a list of access key metadata.</p> <p>This data type is used as a response element in the <a>ListAccessKeys</a> operation.</p>',
  })

export type AccessKeyMetadataListTypeSchema = z.infer<typeof AccessKeyMetadataListTypeSchema>

export const ListAccessKeysResponseSchema = z
  .object({
    AccessKeyMetadata: z.intersection(
      AccessKeyMetadataListTypeSchema,
      z.any().meta({ description: 'A list of objects containing metadata about the access keys.' }),
    ),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>ListAccessKeys</a> request. ',
    examples: [
      {
        AccessKeyMetadata: [
          {
            AccessKeyId: 'AKIA111111111EXAMPLE',
            CreateDate: '2016-12-01T22:19:58Z',
            Status: 'Active',
            UserName: 'Alice',
          },
          {
            AccessKeyId: 'AKIA222222222EXAMPLE',
            CreateDate: '2016-12-01T22:20:01Z',
            Status: 'Active',
            UserName: 'Alice',
          },
        ],
      },
    ],
  })

export type ListAccessKeysResponseSchema = z.infer<typeof ListAccessKeysResponseSchema>

export const AccountAliasTypeSchema = z
  .string()
  .regex(/^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$/)
  .min(3)
  .max(63)

export type AccountAliasTypeSchema = z.infer<typeof AccountAliasTypeSchema>

export const AccountAliasListTypeSchema = z.array(AccountAliasTypeSchema)

export type AccountAliasListTypeSchema = z.infer<typeof AccountAliasListTypeSchema>

export const ListAccountAliasesResponseSchema = z
  .object({
    AccountAliases: z.intersection(
      AccountAliasListTypeSchema,
      z
        .any()
        .meta({
          description:
            'A list of aliases associated with the account. Amazon Web Services supports only one alias per account.',
        }),
    ),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>ListAccountAliases</a> request. ',
    examples: [{ AccountAliases: ['exmaple-corporation'] }],
  })

export type ListAccountAliasesResponseSchema = z.infer<typeof ListAccountAliasesResponseSchema>

export const ListAttachedGroupPoliciesResponseSchema = z
  .object({
    AttachedPolicies: z
      .intersection(
        AttachedPoliciesListTypeSchema,
        z.any().meta({ description: 'A list of the attached policies.' }),
      )
      .exactOptional(),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>ListAttachedGroupPolicies</a> request. ',
  })

export type ListAttachedGroupPoliciesResponseSchema = z.infer<
  typeof ListAttachedGroupPoliciesResponseSchema
>

export const ListAttachedRolePoliciesResponseSchema = z
  .object({
    AttachedPolicies: z
      .intersection(
        AttachedPoliciesListTypeSchema,
        z.any().meta({ description: 'A list of the attached policies.' }),
      )
      .exactOptional(),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>ListAttachedRolePolicies</a> request. ',
  })

export type ListAttachedRolePoliciesResponseSchema = z.infer<
  typeof ListAttachedRolePoliciesResponseSchema
>

export const ListAttachedUserPoliciesResponseSchema = z
  .object({
    AttachedPolicies: z
      .intersection(
        AttachedPoliciesListTypeSchema,
        z.any().meta({ description: 'A list of the attached policies.' }),
      )
      .exactOptional(),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>ListAttachedUserPolicies</a> request. ',
  })

export type ListAttachedUserPoliciesResponseSchema = z.infer<
  typeof ListAttachedUserPoliciesResponseSchema
>

export const PolicyGroupSchema = z
  .object({
    GroupName: z
      .intersection(
        GroupNameTypeSchema,
        z.any().meta({ description: 'The name (friendly name, not ARN) identifying the group.' }),
      )
      .exactOptional(),
    GroupId: z
      .intersection(
        IdTypeSchema,
        z
          .any()
          .meta({
            description:
              'The stable and unique string identifying the group. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about a group that a managed policy is attached to.</p> <p>This data type is used as a response element in the <a>ListEntitiesForPolicy</a> operation. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  })

export type PolicyGroupSchema = z.infer<typeof PolicyGroupSchema>

export const PolicyGroupListTypeSchema = z.array(PolicyGroupSchema)

export type PolicyGroupListTypeSchema = z.infer<typeof PolicyGroupListTypeSchema>

export const PolicyUserSchema = z
  .object({
    UserName: z
      .intersection(
        UserNameTypeSchema,
        z.any().meta({ description: 'The name (friendly name, not ARN) identifying the user.' }),
      )
      .exactOptional(),
    UserId: z
      .intersection(
        IdTypeSchema,
        z
          .any()
          .meta({
            description:
              'The stable and unique string identifying the user. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about a user that a managed policy is attached to.</p> <p>This data type is used as a response element in the <a>ListEntitiesForPolicy</a> operation. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  })

export type PolicyUserSchema = z.infer<typeof PolicyUserSchema>

export const PolicyUserListTypeSchema = z.array(PolicyUserSchema)

export type PolicyUserListTypeSchema = z.infer<typeof PolicyUserListTypeSchema>

export const PolicyRoleSchema = z
  .object({
    RoleName: z
      .intersection(
        RoleNameTypeSchema,
        z.any().meta({ description: 'The name (friendly name, not ARN) identifying the role.' }),
      )
      .exactOptional(),
    RoleId: z
      .intersection(
        IdTypeSchema,
        z
          .any()
          .meta({
            description:
              'The stable and unique string identifying the role. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about a role that a managed policy is attached to.</p> <p>This data type is used as a response element in the <a>ListEntitiesForPolicy</a> operation. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  })

export type PolicyRoleSchema = z.infer<typeof PolicyRoleSchema>

export const PolicyRoleListTypeSchema = z.array(PolicyRoleSchema)

export type PolicyRoleListTypeSchema = z.infer<typeof PolicyRoleListTypeSchema>

export const ListEntitiesForPolicyResponseSchema = z
  .object({
    PolicyGroups: z
      .intersection(
        PolicyGroupListTypeSchema,
        z.any().meta({ description: 'A list of IAM groups that the policy is attached to.' }),
      )
      .exactOptional(),
    PolicyUsers: z
      .intersection(
        PolicyUserListTypeSchema,
        z.any().meta({ description: 'A list of IAM users that the policy is attached to.' }),
      )
      .exactOptional(),
    PolicyRoles: z
      .intersection(
        PolicyRoleListTypeSchema,
        z.any().meta({ description: 'A list of IAM roles that the policy is attached to.' }),
      )
      .exactOptional(),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>ListEntitiesForPolicy</a> request. ',
  })

export type ListEntitiesForPolicyResponseSchema = z.infer<
  typeof ListEntitiesForPolicyResponseSchema
>

export const PolicyNameListTypeSchema = z
  .array(PolicyNameTypeSchema)
  .meta({
    description:
      '<p>Contains a list of policy names.</p> <p>This data type is used as a response element in the <a>ListPolicies</a> operation.</p>',
  })

export type PolicyNameListTypeSchema = z.infer<typeof PolicyNameListTypeSchema>

export const ListGroupPoliciesResponseSchema = z
  .object({
    PolicyNames: z.intersection(
      PolicyNameListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of policy names.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
    ),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>ListGroupPolicies</a> request. ',
    examples: [{ PolicyNames: ['AdminRoot', 'KeyPolicy'] }],
  })

export type ListGroupPoliciesResponseSchema = z.infer<typeof ListGroupPoliciesResponseSchema>

export const GroupListTypeSchema = z
  .array(GroupSchema)
  .meta({
    description:
      '<p>Contains a list of IAM groups.</p> <p>This data type is used as a response element in the <a>ListGroups</a> operation.</p>',
  })

export type GroupListTypeSchema = z.infer<typeof GroupListTypeSchema>

export const ListGroupsResponseSchema = z
  .object({
    Groups: z.intersection(GroupListTypeSchema, z.any().meta({ description: 'A list of groups.' })),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>ListGroups</a> request. ',
    examples: [
      {
        Groups: [
          {
            Arn: 'arn:aws:iam::123456789012:group/Admins',
            CreateDate: '2016-12-15T21:40:08.121Z',
            GroupId: 'AGPA1111111111EXAMPLE',
            GroupName: 'Admins',
            Path: '/division_abc/subdivision_xyz/',
          },
          {
            Arn: 'arn:aws:iam::123456789012:group/division_abc/subdivision_xyz/product_1234/engineering/Test',
            CreateDate: '2016-11-30T14:10:01.156Z',
            GroupId: 'AGP22222222222EXAMPLE',
            GroupName: 'Test',
            Path: '/division_abc/subdivision_xyz/product_1234/engineering/',
          },
          {
            Arn: 'arn:aws:iam::123456789012:group/division_abc/subdivision_xyz/product_1234/Managers',
            CreateDate: '2016-06-12T20:14:52.032Z',
            GroupId: 'AGPI3333333333EXAMPLE',
            GroupName: 'Managers',
            Path: '/division_abc/subdivision_xyz/product_1234/',
          },
        ],
      },
    ],
  })

export type ListGroupsResponseSchema = z.infer<typeof ListGroupsResponseSchema>

export const ListGroupsForUserResponseSchema = z
  .object({
    Groups: z.intersection(GroupListTypeSchema, z.any().meta({ description: 'A list of groups.' })),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>ListGroupsForUser</a> request. ',
    examples: [
      {
        Groups: [
          {
            Arn: 'arn:aws:iam::123456789012:group/division_abc/subdivision_xyz/product_1234/engineering/Test',
            CreateDate: '2016-11-30T14:10:01.156Z',
            GroupId: 'AGP2111111111EXAMPLE',
            GroupName: 'Test',
            Path: '/division_abc/subdivision_xyz/product_1234/engineering/',
          },
          {
            Arn: 'arn:aws:iam::123456789012:group/division_abc/subdivision_xyz/product_1234/Managers',
            CreateDate: '2016-06-12T20:14:52.032Z',
            GroupId: 'AGPI222222222SEXAMPLE',
            GroupName: 'Managers',
            Path: '/division_abc/subdivision_xyz/product_1234/',
          },
        ],
      },
    ],
  })

export type ListGroupsForUserResponseSchema = z.infer<typeof ListGroupsForUserResponseSchema>

export const ListInstanceProfileTagsResponseSchema = z.object({
  Tags: z.intersection(
    TagListTypeSchema,
    z
      .any()
      .meta({
        description:
          'The list of tags that are currently attached to the IAM instance profile. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
      }),
  ),
  IsTruncated: z
    .intersection(
      BooleanTypeSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      ResponseMarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
    )
    .exactOptional(),
})

export type ListInstanceProfileTagsResponseSchema = z.infer<
  typeof ListInstanceProfileTagsResponseSchema
>

export const ListInstanceProfilesResponseSchema = z
  .object({
    InstanceProfiles: z.intersection(
      InstanceProfileListTypeSchema,
      z.any().meta({ description: 'A list of instance profiles.' }),
    ),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>ListInstanceProfiles</a> request. ',
  })

export type ListInstanceProfilesResponseSchema = z.infer<typeof ListInstanceProfilesResponseSchema>

export const ListInstanceProfilesForRoleResponseSchema = z
  .object({
    InstanceProfiles: z.intersection(
      InstanceProfileListTypeSchema,
      z.any().meta({ description: 'A list of instance profiles.' }),
    ),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the response to a successful <a>ListInstanceProfilesForRole</a> request. ',
  })

export type ListInstanceProfilesForRoleResponseSchema = z.infer<
  typeof ListInstanceProfilesForRoleResponseSchema
>

export const ListMFADeviceTagsResponseSchema = z.object({
  Tags: z.intersection(
    TagListTypeSchema,
    z
      .any()
      .meta({
        description:
          'The list of tags that are currently attached to the virtual MFA device. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
      }),
  ),
  IsTruncated: z
    .intersection(
      BooleanTypeSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      ResponseMarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
    )
    .exactOptional(),
})

export type ListMFADeviceTagsResponseSchema = z.infer<typeof ListMFADeviceTagsResponseSchema>

export const MFADeviceSchema = z
  .object({
    UserName: z.intersection(
      UserNameTypeSchema,
      z.any().meta({ description: 'The user with whom the MFA device is associated.' }),
    ),
    SerialNumber: z.intersection(
      SerialNumberTypeSchema,
      z
        .any()
        .meta({
          description:
            'The serial number that uniquely identifies the MFA device. For virtual MFA devices, the serial number is the device ARN.',
        }),
    ),
    EnableDate: z.intersection(
      DateTypeSchema,
      z.any().meta({ description: 'The date when the MFA device was enabled for the user.' }),
    ),
  })
  .meta({
    description:
      '<p>Contains information about an MFA device.</p> <p>This data type is used as a response element in the <a>ListMFADevices</a> operation.</p>',
  })

export type MFADeviceSchema = z.infer<typeof MFADeviceSchema>

export const MfaDeviceListTypeSchema = z
  .array(MFADeviceSchema)
  .meta({
    description:
      '<p>Contains a list of MFA devices.</p> <p>This data type is used as a response element in the <a>ListMFADevices</a> and <a>ListVirtualMFADevices</a> operations. </p>',
  })

export type MfaDeviceListTypeSchema = z.infer<typeof MfaDeviceListTypeSchema>

export const ListMFADevicesResponseSchema = z
  .object({
    MFADevices: z.intersection(
      MfaDeviceListTypeSchema,
      z.any().meta({ description: 'A list of MFA devices.' }),
    ),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a successful <a>ListMFADevices</a> request. ' })

export type ListMFADevicesResponseSchema = z.infer<typeof ListMFADevicesResponseSchema>

export const ListOpenIDConnectProviderTagsResponseSchema = z.object({
  Tags: z.intersection(
    TagListTypeSchema,
    z
      .any()
      .meta({
        description:
          'The list of tags that are currently attached to the OpenID Connect (OIDC) identity provider. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
      }),
  ),
  IsTruncated: z
    .intersection(
      BooleanTypeSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      ResponseMarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
    )
    .exactOptional(),
})

export type ListOpenIDConnectProviderTagsResponseSchema = z.infer<
  typeof ListOpenIDConnectProviderTagsResponseSchema
>

export const OpenIDConnectProviderListEntrySchema = z
  .object({ Arn: ArnTypeSchema.exactOptional() })
  .meta({
    description: 'Contains the Amazon Resource Name (ARN) for an IAM OpenID Connect provider.',
  })

export type OpenIDConnectProviderListEntrySchema = z.infer<
  typeof OpenIDConnectProviderListEntrySchema
>

export const OpenIDConnectProviderListTypeSchema = z
  .array(OpenIDConnectProviderListEntrySchema)
  .meta({ description: 'Contains a list of IAM OpenID Connect providers.' })

export type OpenIDConnectProviderListTypeSchema = z.infer<
  typeof OpenIDConnectProviderListTypeSchema
>

export const ListOpenIDConnectProvidersResponseSchema = z
  .object({
    OpenIDConnectProviderList: z
      .intersection(
        OpenIDConnectProviderListTypeSchema,
        z
          .any()
          .meta({
            description:
              'The list of IAM OIDC provider resource objects defined in the Amazon Web Services account.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the response to a successful <a>ListOpenIDConnectProviders</a> request. ',
  })

export type ListOpenIDConnectProvidersResponseSchema = z.infer<
  typeof ListOpenIDConnectProvidersResponseSchema
>

export const PolicyListTypeSchema = z.array(PolicySchema)

export type PolicyListTypeSchema = z.infer<typeof PolicyListTypeSchema>

export const ListPoliciesResponseSchema = z
  .object({
    Policies: z
      .intersection(PolicyListTypeSchema, z.any().meta({ description: 'A list of policies.' }))
      .exactOptional(),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a successful <a>ListPolicies</a> request. ' })

export type ListPoliciesResponseSchema = z.infer<typeof ListPoliciesResponseSchema>

export const PolicyTypeSchema = z.enum(['INLINE', 'MANAGED'])

export type PolicyTypeSchema = z.infer<typeof PolicyTypeSchema>

export const EntityNameTypeSchema = z
  .string()
  .regex(/[\w+=,.@-]+/)
  .min(1)
  .max(128)

export type EntityNameTypeSchema = z.infer<typeof EntityNameTypeSchema>

export const PolicyGrantingServiceAccessSchema = z
  .object({
    PolicyName: z.intersection(
      PolicyNameTypeSchema,
      z.any().meta({ description: 'The policy name.' }),
    ),
    PolicyType: z.intersection(
      PolicyTypeSchema,
      z
        .any()
        .meta({
          description:
            'The policy type. For more information about these policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.',
        }),
    ),
    PolicyArn: ArnTypeSchema.exactOptional(),
    EntityType: z
      .intersection(
        PolicyOwnerEntityTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of entity (user or role) that used the policy to access the service to which the inline policy is attached.</p> <p>This field is null for managed policies. For more information about these policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    EntityName: z
      .intersection(
        EntityNameTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the entity (user or role) to which the inline policy is attached.</p> <p>This field is null for managed policies. For more information about these policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains details about the permissions policies that are attached to the specified identity (user, group, or role).</p> <p>This data type is an element of the <a>ListPoliciesGrantingServiceAccessEntry</a> object.</p>',
  })

export type PolicyGrantingServiceAccessSchema = z.infer<typeof PolicyGrantingServiceAccessSchema>

export const PolicyGrantingServiceAccessListTypeSchema = z.array(PolicyGrantingServiceAccessSchema)

export type PolicyGrantingServiceAccessListTypeSchema = z.infer<
  typeof PolicyGrantingServiceAccessListTypeSchema
>

export const ListPoliciesGrantingServiceAccessEntrySchema = z
  .object({
    ServiceNamespace: z
      .intersection(
        ServiceNamespaceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The namespace of the service that was accessed.</p> <p>To learn the service namespace of a service, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Service Authorization Reference</i>. Choose the name of the service to view details for that service. In the first paragraph, find the service prefix. For example, <code>(service prefix: a4b)</code>. For more information about service namespaces, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services service namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
          }),
      )
      .exactOptional(),
    Policies: z
      .intersection(
        PolicyGrantingServiceAccessListTypeSchema,
        z
          .any()
          .meta({
            description:
              'The <code>PoliciesGrantingServiceAccess</code> object that contains details about the policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains details about the permissions policies that are attached to the specified identity (user, group, or role).</p> <p>This data type is used as a response element in the <a>ListPoliciesGrantingServiceAccess</a> operation.</p>',
  })

export type ListPoliciesGrantingServiceAccessEntrySchema = z.infer<
  typeof ListPoliciesGrantingServiceAccessEntrySchema
>

export const ListPolicyGrantingServiceAccessResponseListTypeSchema = z.array(
  ListPoliciesGrantingServiceAccessEntrySchema,
)

export type ListPolicyGrantingServiceAccessResponseListTypeSchema = z.infer<
  typeof ListPolicyGrantingServiceAccessResponseListTypeSchema
>

export const ListPoliciesGrantingServiceAccessResponseSchema = z
  .object({
    PoliciesGrantingServiceAccess: z.intersection(
      ListPolicyGrantingServiceAccessResponseListTypeSchema,
      z
        .any()
        .meta({
          description:
            'A <code>ListPoliciesGrantingServiceAccess</code> object that contains details about the permissions policies attached to the specified identity (user, group, or role).',
        }),
    ),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        IsTruncated: false,
        PoliciesGrantingServiceAccess: [
          {
            Policies: [
              {
                PolicyArn: 'arn:aws:iam::123456789012:policy/ExampleIamPolicy',
                PolicyName: 'ExampleIamPolicy',
                PolicyType: 'MANAGED',
              },
              {
                EntityName: 'AWSExampleGroup1',
                EntityType: 'GROUP',
                PolicyName: 'ExampleGroup1Policy',
                PolicyType: 'INLINE',
              },
            ],
            ServiceNamespace: 'iam',
          },
          {
            Policies: [
              {
                PolicyArn: 'arn:aws:iam::123456789012:policy/ExampleEc2Policy',
                PolicyName: 'ExampleEc2Policy',
                PolicyType: 'MANAGED',
              },
            ],
            ServiceNamespace: 'ec2',
          },
        ],
      },
    ],
  })

export type ListPoliciesGrantingServiceAccessResponseSchema = z.infer<
  typeof ListPoliciesGrantingServiceAccessResponseSchema
>

export const ListPolicyTagsResponseSchema = z.object({
  Tags: z.intersection(
    TagListTypeSchema,
    z
      .any()
      .meta({
        description:
          'The list of tags that are currently attached to the IAM customer managed policy. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
      }),
  ),
  IsTruncated: z
    .intersection(
      BooleanTypeSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      ResponseMarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
    )
    .exactOptional(),
})

export type ListPolicyTagsResponseSchema = z.infer<typeof ListPolicyTagsResponseSchema>

export const ListPolicyVersionsResponseSchema = z
  .object({
    Versions: z
      .intersection(
        PolicyDocumentVersionListTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of policy versions.</p> <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>ListPolicyVersions</a> request. ',
  })

export type ListPolicyVersionsResponseSchema = z.infer<typeof ListPolicyVersionsResponseSchema>

export const ListRolePoliciesResponseSchema = z
  .object({
    PolicyNames: z.intersection(
      PolicyNameListTypeSchema,
      z.any().meta({ description: 'A list of policy names.' }),
    ),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a successful <a>ListRolePolicies</a> request. ' })

export type ListRolePoliciesResponseSchema = z.infer<typeof ListRolePoliciesResponseSchema>

export const ListRoleTagsResponseSchema = z
  .object({
    Tags: z.intersection(
      TagListTypeSchema,
      z
        .any()
        .meta({
          description:
            'The list of tags that are currently attached to the role. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
        }),
    ),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        IsTruncated: false,
        Tags: [
          { Key: 'Dept', Value: '12345' },
          { Key: 'Team', Value: 'Accounting' },
        ],
      },
    ],
  })

export type ListRoleTagsResponseSchema = z.infer<typeof ListRoleTagsResponseSchema>

export const ListRolesResponseSchema = z
  .object({
    Roles: z.intersection(RoleListTypeSchema, z.any().meta({ description: 'A list of roles.' })),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a successful <a>ListRoles</a> request. ' })

export type ListRolesResponseSchema = z.infer<typeof ListRolesResponseSchema>

export const ListSAMLProviderTagsResponseSchema = z.object({
  Tags: z.intersection(
    TagListTypeSchema,
    z
      .any()
      .meta({
        description:
          'The list of tags that are currently attached to the Security Assertion Markup Language (SAML) identity provider. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
      }),
  ),
  IsTruncated: z
    .intersection(
      BooleanTypeSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      ResponseMarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
    )
    .exactOptional(),
})

export type ListSAMLProviderTagsResponseSchema = z.infer<typeof ListSAMLProviderTagsResponseSchema>

export const SAMLProviderListEntrySchema = z
  .object({
    Arn: z
      .intersection(
        ArnTypeSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the SAML provider.' }),
      )
      .exactOptional(),
    ValidUntil: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The expiration date and time for the SAML provider.' }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date and time when the SAML provider was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the list of SAML providers for this account.' })

export type SAMLProviderListEntrySchema = z.infer<typeof SAMLProviderListEntrySchema>

export const SAMLProviderListTypeSchema = z.array(SAMLProviderListEntrySchema)

export type SAMLProviderListTypeSchema = z.infer<typeof SAMLProviderListTypeSchema>

export const ListSAMLProvidersResponseSchema = z
  .object({
    SAMLProviderList: z
      .intersection(
        SAMLProviderListTypeSchema,
        z
          .any()
          .meta({
            description:
              'The list of SAML provider resource objects defined in IAM for this Amazon Web Services account.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a successful <a>ListSAMLProviders</a> request. ' })

export type ListSAMLProvidersResponseSchema = z.infer<typeof ListSAMLProvidersResponseSchema>

export const SSHPublicKeyMetadataSchema = z
  .object({
    UserName: z.intersection(
      UserNameTypeSchema,
      z.any().meta({ description: 'The name of the IAM user associated with the SSH public key.' }),
    ),
    SSHPublicKeyId: z.intersection(
      PublicKeyIdTypeSchema,
      z.any().meta({ description: 'The unique identifier for the SSH public key.' }),
    ),
    Status: z.intersection(
      StatusTypeSchema,
      z
        .any()
        .meta({
          description:
            'The status of the SSH public key. <code>Active</code> means that the key can be used for authentication with an CodeCommit repository. <code>Inactive</code> means that the key cannot be used.',
        }),
    ),
    UploadDate: z.intersection(
      DateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the SSH public key was uploaded.',
        }),
    ),
  })
  .meta({
    description:
      "<p>Contains information about an SSH public key, without the key's body or fingerprint.</p> <p>This data type is used as a response element in the <a>ListSSHPublicKeys</a> operation.</p>",
  })

export type SSHPublicKeyMetadataSchema = z.infer<typeof SSHPublicKeyMetadataSchema>

export const SSHPublicKeyListTypeSchema = z.array(SSHPublicKeyMetadataSchema)

export type SSHPublicKeyListTypeSchema = z.infer<typeof SSHPublicKeyListTypeSchema>

export const ListSSHPublicKeysResponseSchema = z
  .object({
    SSHPublicKeys: z
      .intersection(
        SSHPublicKeyListTypeSchema,
        z.any().meta({ description: 'A list of the SSH public keys assigned to IAM user.' }),
      )
      .exactOptional(),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a successful <a>ListSSHPublicKeys</a> request.' })

export type ListSSHPublicKeysResponseSchema = z.infer<typeof ListSSHPublicKeysResponseSchema>

export const ListServerCertificateTagsResponseSchema = z.object({
  Tags: z.intersection(
    TagListTypeSchema,
    z
      .any()
      .meta({
        description:
          'The list of tags that are currently attached to the IAM server certificate. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
      }),
  ),
  IsTruncated: z
    .intersection(
      BooleanTypeSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      ResponseMarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
    )
    .exactOptional(),
})

export type ListServerCertificateTagsResponseSchema = z.infer<
  typeof ListServerCertificateTagsResponseSchema
>

export const ServerCertificateMetadataListTypeSchema = z.array(ServerCertificateMetadataSchema)

export type ServerCertificateMetadataListTypeSchema = z.infer<
  typeof ServerCertificateMetadataListTypeSchema
>

export const ListServerCertificatesResponseSchema = z
  .object({
    ServerCertificateMetadataList: z.intersection(
      ServerCertificateMetadataListTypeSchema,
      z.any().meta({ description: 'A list of server certificates.' }),
    ),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>ListServerCertificates</a> request. ',
  })

export type ListServerCertificatesResponseSchema = z.infer<
  typeof ListServerCertificatesResponseSchema
>

export const ServiceSpecificCredentialMetadataSchema = z
  .object({
    UserName: z.intersection(
      UserNameTypeSchema,
      z
        .any()
        .meta({
          description: 'The name of the IAM user associated with the service-specific credential.',
        }),
    ),
    Status: z.intersection(
      StatusTypeSchema,
      z
        .any()
        .meta({
          description:
            'The status of the service-specific credential. <code>Active</code> means that the key is valid for API calls, while <code>Inactive</code> means it is not.',
        }),
    ),
    ServiceUserName: z.intersection(
      ServiceUserNameSchema,
      z.any().meta({ description: 'The generated user name for the service-specific credential.' }),
    ),
    CreateDate: z.intersection(
      DateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the service-specific credential were created.',
        }),
    ),
    ServiceSpecificCredentialId: z.intersection(
      ServiceSpecificCredentialIdSchema,
      z.any().meta({ description: 'The unique identifier for the service-specific credential.' }),
    ),
    ServiceName: z.intersection(
      ServiceNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the service associated with the service-specific credential.',
        }),
    ),
  })
  .meta({ description: 'Contains additional details about a service-specific credential.' })

export type ServiceSpecificCredentialMetadataSchema = z.infer<
  typeof ServiceSpecificCredentialMetadataSchema
>

export const ServiceSpecificCredentialsListTypeSchema = z.array(
  ServiceSpecificCredentialMetadataSchema,
)

export type ServiceSpecificCredentialsListTypeSchema = z.infer<
  typeof ServiceSpecificCredentialsListTypeSchema
>

export const ListServiceSpecificCredentialsResponseSchema = z.object({
  ServiceSpecificCredentials: z
    .intersection(
      ServiceSpecificCredentialsListTypeSchema,
      z
        .any()
        .meta({
          description:
            'A list of structures that each contain details about a service-specific credential.',
        }),
    )
    .exactOptional(),
})

export type ListServiceSpecificCredentialsResponseSchema = z.infer<
  typeof ListServiceSpecificCredentialsResponseSchema
>

export const CertificateIdTypeSchema = z.string().regex(/[\w]+/).min(24).max(128)

export type CertificateIdTypeSchema = z.infer<typeof CertificateIdTypeSchema>

export const SigningCertificateSchema = z
  .object({
    UserName: z.intersection(
      UserNameTypeSchema,
      z
        .any()
        .meta({ description: 'The name of the user the signing certificate is associated with.' }),
    ),
    CertificateId: z.intersection(
      CertificateIdTypeSchema,
      z.any().meta({ description: 'The ID for the signing certificate.' }),
    ),
    CertificateBody: z.intersection(
      CertificateBodyTypeSchema,
      z.any().meta({ description: 'The contents of the signing certificate.' }),
    ),
    Status: z.intersection(
      StatusTypeSchema,
      z
        .any()
        .meta({
          description:
            'The status of the signing certificate. <code>Active</code> means that the key is valid for API calls, while <code>Inactive</code> means it is not.',
        }),
    ),
    UploadDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date when the signing certificate was uploaded.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about an X.509 signing certificate.</p> <p>This data type is used as a response element in the <a>UploadSigningCertificate</a> and <a>ListSigningCertificates</a> operations. </p>',
  })

export type SigningCertificateSchema = z.infer<typeof SigningCertificateSchema>

export const CertificateListTypeSchema = z
  .array(SigningCertificateSchema)
  .meta({
    description:
      '<p>Contains a list of signing certificates.</p> <p>This data type is used as a response element in the <a>ListSigningCertificates</a> operation.</p>',
  })

export type CertificateListTypeSchema = z.infer<typeof CertificateListTypeSchema>

export const ListSigningCertificatesResponseSchema = z
  .object({
    Certificates: z.intersection(
      CertificateListTypeSchema,
      z.any().meta({ description: "A list of the user's signing certificate information." }),
    ),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>ListSigningCertificates</a> request. ',
    examples: [
      {
        Certificates: [
          {
            CertificateBody:
              '-----BEGIN CERTIFICATE-----<certificate-body>-----END CERTIFICATE-----',
            CertificateId: 'TA7SMP42TDN5Z26OBPJE7EXAMPLE',
            Status: 'Active',
            UploadDate: '2013-06-06T21:40:08Z',
            UserName: 'Bob',
          },
        ],
      },
    ],
  })

export type ListSigningCertificatesResponseSchema = z.infer<
  typeof ListSigningCertificatesResponseSchema
>

export const ListUserPoliciesResponseSchema = z
  .object({
    PolicyNames: z.intersection(
      PolicyNameListTypeSchema,
      z.any().meta({ description: 'A list of policy names.' }),
    ),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a successful <a>ListUserPolicies</a> request. ' })

export type ListUserPoliciesResponseSchema = z.infer<typeof ListUserPoliciesResponseSchema>

export const ListUserTagsResponseSchema = z
  .object({
    Tags: z.intersection(
      TagListTypeSchema,
      z
        .any()
        .meta({
          description:
            'The list of tags that are currently attached to the user. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
        }),
    ),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        IsTruncated: false,
        Tags: [
          { Key: 'Dept', Value: '12345' },
          { Key: 'Team', Value: 'Accounting' },
        ],
      },
    ],
  })

export type ListUserTagsResponseSchema = z.infer<typeof ListUserTagsResponseSchema>

export const ListUsersResponseSchema = z
  .object({
    Users: z.intersection(UserListTypeSchema, z.any().meta({ description: 'A list of users.' })),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>ListUsers</a> request. ',
    examples: [
      {
        Users: [
          {
            Arn: 'arn:aws:iam::123456789012:user/division_abc/subdivision_xyz/engineering/Juan',
            CreateDate: '2012-09-05T19:38:48Z',
            PasswordLastUsed: '2016-09-08T21:47:36Z',
            Path: '/division_abc/subdivision_xyz/engineering/',
            UserId: 'AID2MAB8DPLSRHEXAMPLE',
            UserName: 'Juan',
          },
          {
            Arn: 'arn:aws:iam::123456789012:user/division_abc/subdivision_xyz/engineering/Anika',
            CreateDate: '2014-04-09T15:43:45Z',
            PasswordLastUsed: '2016-09-24T16:18:07Z',
            Path: '/division_abc/subdivision_xyz/engineering/',
            UserId: 'AIDIODR4TAW7CSEXAMPLE',
            UserName: 'Anika',
          },
        ],
      },
    ],
  })

export type ListUsersResponseSchema = z.infer<typeof ListUsersResponseSchema>

export const VirtualMFADeviceListTypeSchema = z.array(VirtualMFADeviceSchema)

export type VirtualMFADeviceListTypeSchema = z.infer<typeof VirtualMFADeviceListTypeSchema>

export const ListVirtualMFADevicesResponseSchema = z
  .object({
    VirtualMFADevices: z.intersection(
      VirtualMFADeviceListTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The list of virtual MFA devices in the current account that match the <code>AssignmentStatus</code> value that was passed in the request.',
        }),
    ),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>ListVirtualMFADevices</a> request. ',
    examples: [
      {
        VirtualMFADevices: [
          { SerialNumber: 'arn:aws:iam::123456789012:mfa/ExampleMFADevice' },
          { SerialNumber: 'arn:aws:iam::123456789012:mfa/Juan' },
        ],
      },
    ],
  })

export type ListVirtualMFADevicesResponseSchema = z.infer<
  typeof ListVirtualMFADevicesResponseSchema
>

export const ResetServiceSpecificCredentialResponseSchema = z.object({
  ServiceSpecificCredential: z
    .intersection(
      ServiceSpecificCredentialSchema,
      z
        .any()
        .meta({
          description:
            '<p>A structure with details about the updated service-specific credential, including the new password.</p> <important> <p>This is the <b>only</b> time that you can access the password. You cannot recover the password later, but you can reset it again.</p> </important>',
        }),
    )
    .exactOptional(),
})

export type ResetServiceSpecificCredentialResponseSchema = z.infer<
  typeof ResetServiceSpecificCredentialResponseSchema
>

export const ActionNameTypeSchema = z.string().min(3).max(128)

export type ActionNameTypeSchema = z.infer<typeof ActionNameTypeSchema>

export const ResourceNameTypeSchema = z.string().min(1).max(2048)

export type ResourceNameTypeSchema = z.infer<typeof ResourceNameTypeSchema>

export const PolicyEvaluationDecisionTypeSchema = z.enum([
  'allowed',
  'explicitDeny',
  'implicitDeny',
])

export type PolicyEvaluationDecisionTypeSchema = z.infer<typeof PolicyEvaluationDecisionTypeSchema>

export const PolicyIdentifierTypeSchema = z.string()

export type PolicyIdentifierTypeSchema = z.infer<typeof PolicyIdentifierTypeSchema>

export const PolicySourceTypeSchema = z.enum([
  'user',
  'group',
  'role',
  'aws-managed',
  'user-managed',
  'resource',
  'none',
])

export type PolicySourceTypeSchema = z.infer<typeof PolicySourceTypeSchema>

export const LineNumberSchema = z.int()

export type LineNumberSchema = z.infer<typeof LineNumberSchema>

export const ColumnNumberSchema = z.int()

export type ColumnNumberSchema = z.infer<typeof ColumnNumberSchema>

export const PositionSchema = z
  .object({
    Line: z
      .intersection(
        LineNumberSchema,
        z
          .any()
          .meta({ description: 'The line containing the specified position in the document.' }),
      )
      .exactOptional(),
    Column: z
      .intersection(
        ColumnNumberSchema,
        z
          .any()
          .meta({
            description:
              'The column in the line containing the specified position in the document.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the row and column of a location of a <code>Statement</code> element in a policy document.</p> <p>This data type is used as a member of the <code> <a>Statement</a> </code> type.</p>',
  })

export type PositionSchema = z.infer<typeof PositionSchema>

export const StatementSchema = z
  .object({
    SourcePolicyId: z
      .intersection(
        PolicyIdentifierTypeSchema,
        z
          .any()
          .meta({ description: 'The identifier of the policy that was provided as an input.' }),
      )
      .exactOptional(),
    SourcePolicyType: z
      .intersection(
        PolicySourceTypeSchema,
        z.any().meta({ description: 'The type of the policy.' }),
      )
      .exactOptional(),
    StartPosition: z
      .intersection(
        PositionSchema,
        z
          .any()
          .meta({
            description:
              'The row and column of the beginning of the <code>Statement</code> in an IAM policy.',
          }),
      )
      .exactOptional(),
    EndPosition: z
      .intersection(
        PositionSchema,
        z
          .any()
          .meta({
            description:
              'The row and column of the end of a <code>Statement</code> in an IAM policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains a reference to a <code>Statement</code> element in a policy document that determines the result of the simulation.</p> <p>This data type is used by the <code>MatchedStatements</code> member of the <code> <a>EvaluationResult</a> </code> type.</p>',
  })

export type StatementSchema = z.infer<typeof StatementSchema>

export const StatementListTypeSchema = z.array(StatementSchema)

export type StatementListTypeSchema = z.infer<typeof StatementListTypeSchema>

export const OrganizationsDecisionDetailSchema = z
  .object({
    AllowedByOrganizations: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether the simulated operation is allowed by the Organizations service control policies that impact the simulated user's account.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the effect that Organizations has on a policy simulation.',
  })

export type OrganizationsDecisionDetailSchema = z.infer<typeof OrganizationsDecisionDetailSchema>

export const PermissionsBoundaryDecisionDetailSchema = z
  .object({
    AllowedByPermissionsBoundary: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether an action is allowed by a permissions boundary that is applied to an IAM entity (user or role). A value of <code>true</code> means that the permissions boundary does not deny the action. This means that the policy includes an <code>Allow</code> statement that matches the request. In this case, if an identity-based policy also allows the action, the request is allowed. A value of <code>false</code> means that either the requested action is not allowed (implicitly denied) or that the action is explicitly denied by the permissions boundary. In both of these cases, the action is not allowed, regardless of the identity-based policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the effect that a permissions boundary has on a policy simulation when the boundary is applied to an IAM entity.',
  })

export type PermissionsBoundaryDecisionDetailSchema = z.infer<
  typeof PermissionsBoundaryDecisionDetailSchema
>

export const EvalDecisionDetailsTypeSchema = z.record(
  z.string(),
  PolicyEvaluationDecisionTypeSchema,
)

export type EvalDecisionDetailsTypeSchema = z.infer<typeof EvalDecisionDetailsTypeSchema>

export const ResourceSpecificResultSchema = z
  .object({
    EvalResourceName: z.intersection(
      ResourceNameTypeSchema,
      z
        .any()
        .meta({
          description: 'The name of the simulated resource, in Amazon Resource Name (ARN) format.',
        }),
    ),
    EvalResourceDecision: z.intersection(
      PolicyEvaluationDecisionTypeSchema,
      z
        .any()
        .meta({
          description:
            'The result of the simulation of the simulated API operation on the resource specified in <code>EvalResourceName</code>.',
        }),
    ),
    MatchedStatements: z
      .intersection(
        StatementListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of the statements in the input policies that determine the result for this part of the simulation. Remember that even if multiple statements allow the operation on the resource, if <i>any</i> statement denies that operation, then the explicit deny overrides any allow. In addition, the deny statement is the only entry included in the result.',
          }),
      )
      .exactOptional(),
    MissingContextValues: z
      .intersection(
        ContextKeyNamesResultListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of context keys that are required by the included input policies but that were not provided by one of the input parameters. This list is used when a list of ARNs is included in the <code>ResourceArns</code> parameter instead of "*". If you do not specify individual resources, by setting <code>ResourceArns</code> to "*" or by not including the <code>ResourceArns</code> parameter, then any missing context values are instead included under the <code>EvaluationResults</code> section. To discover the context keys used by a set of policies, you can call <a>GetContextKeysForCustomPolicy</a> or <a>GetContextKeysForPrincipalPolicy</a>.',
          }),
      )
      .exactOptional(),
    EvalDecisionDetails: z
      .intersection(
        EvalDecisionDetailsTypeSchema,
        z
          .any()
          .meta({
            description:
              'Additional details about the results of the evaluation decision on a single resource. This parameter is returned only for cross-account simulations. This parameter explains how each policy type contributes to the resource-specific evaluation decision.',
          }),
      )
      .exactOptional(),
    PermissionsBoundaryDecisionDetail: z
      .intersection(
        PermissionsBoundaryDecisionDetailSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the effect that a permissions boundary has on a policy simulation when that boundary is applied to an IAM entity.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the result of the simulation of a single API operation call on a single resource.</p> <p>This data type is used by a member of the <a>EvaluationResult</a> data type.</p>',
  })

export type ResourceSpecificResultSchema = z.infer<typeof ResourceSpecificResultSchema>

export const ResourceSpecificResultListTypeSchema = z.array(ResourceSpecificResultSchema)

export type ResourceSpecificResultListTypeSchema = z.infer<
  typeof ResourceSpecificResultListTypeSchema
>

export const EvaluationResultSchema = z
  .object({
    EvalActionName: z.intersection(
      ActionNameTypeSchema,
      z
        .any()
        .meta({ description: 'The name of the API operation tested on the indicated resource.' }),
    ),
    EvalResourceName: z
      .intersection(
        ResourceNameTypeSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the resource that the indicated API operation was tested on.',
          }),
      )
      .exactOptional(),
    EvalDecision: z.intersection(
      PolicyEvaluationDecisionTypeSchema,
      z.any().meta({ description: 'The result of the simulation.' }),
    ),
    MatchedStatements: z
      .intersection(
        StatementListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of the statements in the input policies that determine the result for this scenario. Remember that even if multiple statements allow the operation on the resource, if only one statement denies that operation, then the explicit deny overrides any allow. In addition, the deny statement is the only entry included in the result.',
          }),
      )
      .exactOptional(),
    MissingContextValues: z
      .intersection(
        ContextKeyNamesResultListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of context keys that are required by the included input policies but that were not provided by one of the input parameters. This list is used when the resource in a simulation is "*", either explicitly, or when the <code>ResourceArns</code> parameter blank. If you include a list of resources, then any missing context values are instead included under the <code>ResourceSpecificResults</code> section. To discover the context keys used by a set of policies, you can call <a>GetContextKeysForCustomPolicy</a> or <a>GetContextKeysForPrincipalPolicy</a>.',
          }),
      )
      .exactOptional(),
    OrganizationsDecisionDetail: z
      .intersection(
        OrganizationsDecisionDetailSchema,
        z
          .any()
          .meta({
            description:
              "A structure that details how Organizations and its service control policies affect the results of the simulation. Only applies if the simulated user's account is part of an organization.",
          }),
      )
      .exactOptional(),
    PermissionsBoundaryDecisionDetail: z
      .intersection(
        PermissionsBoundaryDecisionDetailSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the effect that a permissions boundary has on a policy simulation when the boundary is applied to an IAM entity.',
          }),
      )
      .exactOptional(),
    EvalDecisionDetails: z
      .intersection(
        EvalDecisionDetailsTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Additional details about the results of the cross-account evaluation decision. This parameter is populated for only cross-account simulations. It contains a brief summary of how each policy type contributes to the final evaluation decision.</p> <p>If the simulation evaluates policies within the same account and includes a resource ARN, then the parameter is present but the response is empty. If the simulation evaluates policies within the same account and specifies all resources (<code>*</code>), then the parameter is not returned.</p> <p>When you make a cross-account request, Amazon Web Services evaluates the request in the trusting account and the trusted account. The request is allowed only if both evaluations return <code>true</code>. For more information about how policies are evaluated, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html#policy-eval-basics">Evaluating policies within a single account</a>.</p> <p>If an Organizations SCP included in the evaluation denies access, the simulation ends. In this case, policy evaluation does not proceed any further and this parameter is not returned.</p>',
          }),
      )
      .exactOptional(),
    ResourceSpecificResults: z
      .intersection(
        ResourceSpecificResultListTypeSchema,
        z
          .any()
          .meta({
            description:
              'The individual results of the simulation of the API operation specified in EvalActionName on each resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the results of a simulation.</p> <p>This data type is used by the return parameter of <code> <a>SimulateCustomPolicy</a> </code> and <code> <a>SimulatePrincipalPolicy</a> </code>.</p>',
  })

export type EvaluationResultSchema = z.infer<typeof EvaluationResultSchema>

export const EvaluationResultsListTypeSchema = z.array(EvaluationResultSchema)

export type EvaluationResultsListTypeSchema = z.infer<typeof EvaluationResultsListTypeSchema>

export const SimulatePolicyResponseSchema = z
  .object({
    EvaluationResults: z
      .intersection(
        EvaluationResultsListTypeSchema,
        z.any().meta({ description: 'The results of the simulation.' }),
      )
      .exactOptional(),
    IsTruncated: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        ResponseMarkerTypeSchema,
        z
          .any()
          .meta({
            description:
              'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the response to a successful <a>SimulatePrincipalPolicy</a> or <a>SimulateCustomPolicy</a> request.',
  })

export type SimulatePolicyResponseSchema = z.infer<typeof SimulatePolicyResponseSchema>

export const ContextKeyValueTypeSchema = z.string()

export type ContextKeyValueTypeSchema = z.infer<typeof ContextKeyValueTypeSchema>

export const ContextKeyValueListTypeSchema = z.array(ContextKeyValueTypeSchema)

export type ContextKeyValueListTypeSchema = z.infer<typeof ContextKeyValueListTypeSchema>

export const ContextKeyTypeEnumSchema = z.enum([
  'string',
  'stringList',
  'numeric',
  'numericList',
  'boolean',
  'booleanList',
  'ip',
  'ipList',
  'binary',
  'binaryList',
  'date',
  'dateList',
])

export type ContextKeyTypeEnumSchema = z.infer<typeof ContextKeyTypeEnumSchema>

export const ContextEntrySchema = z
  .object({
    ContextKeyName: z
      .intersection(
        ContextKeyNameTypeSchema,
        z
          .any()
          .meta({
            description:
              'The full name of a condition context key, including the service prefix. For example, <code>aws:SourceIp</code> or <code>s3:VersionId</code>.',
          }),
      )
      .exactOptional(),
    ContextKeyValues: z
      .intersection(
        ContextKeyValueListTypeSchema,
        z
          .any()
          .meta({
            description:
              'The value (or values, if the condition context key supports multiple values) to provide to the simulation when the key is referenced by a <code>Condition</code> element in an input policy.',
          }),
      )
      .exactOptional(),
    ContextKeyType: z
      .intersection(
        ContextKeyTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'The data type of the value (or values) specified in the <code>ContextKeyValues</code> parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about a condition context key. It includes the name of the key and specifies the value (or values, if the context key supports multiple values) to use in the simulation. This information is used when evaluating the <code>Condition</code> elements of the input policies.</p> <p>This data type is used as an input parameter to <a>SimulateCustomPolicy</a> and <a>SimulatePrincipalPolicy</a>.</p>',
  })

export type ContextEntrySchema = z.infer<typeof ContextEntrySchema>

export const PolicyEvaluationExceptionSchema = z.any()

export type PolicyEvaluationExceptionSchema = z.infer<typeof PolicyEvaluationExceptionSchema>

export const UpdateRoleResponseSchema = z.object({})

export type UpdateRoleResponseSchema = z.infer<typeof UpdateRoleResponseSchema>

export const UpdateRoleDescriptionResponseSchema = z.object({
  Role: z
    .intersection(
      RoleSchema,
      z.any().meta({ description: 'A structure that contains details about the modified role.' }),
    )
    .exactOptional(),
})

export type UpdateRoleDescriptionResponseSchema = z.infer<
  typeof UpdateRoleDescriptionResponseSchema
>

export const UpdateSAMLProviderResponseSchema = z
  .object({
    SAMLProviderArn: z
      .intersection(
        ArnTypeSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the SAML provider that was updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>UpdateSAMLProvider</a> request. ',
  })

export type UpdateSAMLProviderResponseSchema = z.infer<typeof UpdateSAMLProviderResponseSchema>

export const UploadSSHPublicKeyResponseSchema = z
  .object({
    SSHPublicKey: z
      .intersection(
        SSHPublicKeySchema,
        z.any().meta({ description: 'Contains information about the SSH public key.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a successful <a>UploadSSHPublicKey</a> request.' })

export type UploadSSHPublicKeyResponseSchema = z.infer<typeof UploadSSHPublicKeyResponseSchema>

export const InvalidPublicKeyExceptionSchema = z.any()

export type InvalidPublicKeyExceptionSchema = z.infer<typeof InvalidPublicKeyExceptionSchema>

export const DuplicateSSHPublicKeyExceptionSchema = z.any()

export type DuplicateSSHPublicKeyExceptionSchema = z.infer<
  typeof DuplicateSSHPublicKeyExceptionSchema
>

export const UploadServerCertificateResponseSchema = z
  .object({
    ServerCertificateMetadata: z
      .intersection(
        ServerCertificateMetadataSchema,
        z
          .any()
          .meta({
            description:
              'The meta information of the uploaded server certificate without its certificate body, certificate chain, and private key.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags that are attached to the new IAM server certificate. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the response to a successful <a>UploadServerCertificate</a> request. ',
    examples: [
      {
        ServerCertificateMetadata: {
          Arn: 'arn:aws:iam::123456789012:server-certificate/company/servercerts/ProdServerCert',
          Expiration: '2012-05-08T01:02:03.004Z',
          Path: '/company/servercerts/',
          ServerCertificateId: 'ASCA1111111111EXAMPLE',
          ServerCertificateName: 'ProdServerCert',
          UploadDate: '2010-05-08T01:02:03.004Z',
        },
      },
    ],
  })

export type UploadServerCertificateResponseSchema = z.infer<
  typeof UploadServerCertificateResponseSchema
>

export const MalformedCertificateExceptionSchema = z.any()

export type MalformedCertificateExceptionSchema = z.infer<
  typeof MalformedCertificateExceptionSchema
>

export const KeyPairMismatchExceptionSchema = z.any()

export type KeyPairMismatchExceptionSchema = z.infer<typeof KeyPairMismatchExceptionSchema>

export const UploadSigningCertificateResponseSchema = z
  .object({
    Certificate: z.intersection(
      SigningCertificateSchema,
      z.any().meta({ description: 'Information about the certificate.' }),
    ),
  })
  .meta({
    description: 'Contains the response to a successful <a>UploadSigningCertificate</a> request. ',
    examples: [
      {
        Certificate: {
          CertificateBody: '-----BEGIN CERTIFICATE-----<certificate-body>-----END CERTIFICATE-----',
          CertificateId: 'ID123456789012345EXAMPLE',
          Status: 'Active',
          UploadDate: '2015-06-06T21:40:08.121Z',
          UserName: 'Bob',
        },
      },
    ],
  })

export type UploadSigningCertificateResponseSchema = z.infer<
  typeof UploadSigningCertificateResponseSchema
>

export const InvalidCertificateExceptionSchema = z.any()

export type InvalidCertificateExceptionSchema = z.infer<typeof InvalidCertificateExceptionSchema>

export const DuplicateCertificateExceptionSchema = z.any()

export type DuplicateCertificateExceptionSchema = z.infer<
  typeof DuplicateCertificateExceptionSchema
>

export const ActionNameListTypeSchema = z.array(ActionNameTypeSchema)

export type ActionNameListTypeSchema = z.infer<typeof ActionNameListTypeSchema>

export const AddClientIDToOpenIDConnectProviderRequestSchema = z.object({
  OpenIDConnectProviderArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM OpenID Connect (OIDC) provider resource to add the client ID to. You can get a list of OIDC provider ARNs by using the <a>ListOpenIDConnectProviders</a> operation.',
      }),
  ),
  ClientID: z.intersection(
    ClientIDTypeSchema,
    z
      .any()
      .meta({
        description:
          'The client ID (also known as audience) to add to the IAM OpenID Connect provider resource.',
      }),
  ),
})

export type AddClientIDToOpenIDConnectProviderRequestSchema = z.infer<
  typeof AddClientIDToOpenIDConnectProviderRequestSchema
>

export const AddRoleToInstanceProfileRequestSchema = z.object({
  InstanceProfileName: z.intersection(
    InstanceProfileNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the instance profile to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the role to add.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
})

export type AddRoleToInstanceProfileRequestSchema = z.infer<
  typeof AddRoleToInstanceProfileRequestSchema
>

export const AddUserToGroupRequestSchema = z.object({
  GroupName: z.intersection(
    GroupNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the group to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  UserName: z.intersection(
    ExistingUserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the user to add.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
})

export type AddUserToGroupRequestSchema = z.infer<typeof AddUserToGroupRequestSchema>

export const AttachGroupPolicyRequestSchema = z.object({
  GroupName: z.intersection(
    GroupNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name (friendly name, not ARN) of the group to attach the policy to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PolicyArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy you want to attach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
})

export type AttachGroupPolicyRequestSchema = z.infer<typeof AttachGroupPolicyRequestSchema>

export const AttachRolePolicyRequestSchema = z.object({
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name (friendly name, not ARN) of the role to attach the policy to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PolicyArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy you want to attach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
})

export type AttachRolePolicyRequestSchema = z.infer<typeof AttachRolePolicyRequestSchema>

export const AttachUserPolicyRequestSchema = z.object({
  UserName: z.intersection(
    UserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name (friendly name, not ARN) of the IAM user to attach the policy to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PolicyArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy you want to attach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
})

export type AttachUserPolicyRequestSchema = z.infer<typeof AttachUserPolicyRequestSchema>

export const CertificationKeyTypeSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(1)
  .max(128)

export type CertificationKeyTypeSchema = z.infer<typeof CertificationKeyTypeSchema>

export const PasswordTypeSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .min(1)
  .max(128)

export type PasswordTypeSchema = z.infer<typeof PasswordTypeSchema>

export const ChangePasswordRequestSchema = z.object({
  OldPassword: z.intersection(
    PasswordTypeSchema,
    z.any().meta({ description: "The IAM user's current password." }),
  ),
  NewPassword: z.intersection(
    PasswordTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The new password. The new password must conform to the Amazon Web Services account\'s password policy, if one exists.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of characters. That string can include almost any printable ASCII character from the space (<code>\\u0020</code>) through the end of the ASCII character range (<code>\\u00FF</code>). You can also include the tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>) characters. Any of these characters are valid in a password. However, many tools, such as the Amazon Web Services Management Console, might restrict the ability to type certain characters because they have special meaning within that tool.</p>',
      }),
  ),
})

export type ChangePasswordRequestSchema = z.infer<typeof ChangePasswordRequestSchema>

export const ContextEntryListTypeSchema = z.array(ContextEntrySchema)

export type ContextEntryListTypeSchema = z.infer<typeof ContextEntryListTypeSchema>

export const CreateAccessKeyRequestSchema = z.object({
  UserName: z
    .intersection(
      ExistingUserNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the IAM user that the new key will belong to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
    )
    .exactOptional(),
})

export type CreateAccessKeyRequestSchema = z.infer<typeof CreateAccessKeyRequestSchema>

export const CreateAccountAliasRequestSchema = z.object({
  AccountAlias: z.intersection(
    AccountAliasTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The account alias to create.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of lowercase letters, digits, and dashes. You cannot start or finish with a dash, nor can you have two dashes in a row.</p>',
      }),
  ),
})

export type CreateAccountAliasRequestSchema = z.infer<typeof CreateAccountAliasRequestSchema>

export const CreateGroupRequestSchema = z.object({
  Path: z
    .intersection(
      PathTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> The path to the group. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
    )
    .exactOptional(),
  GroupName: z.intersection(
    GroupNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the group to create. Do not include the path in this value.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p>',
      }),
  ),
})

export type CreateGroupRequestSchema = z.infer<typeof CreateGroupRequestSchema>

export const CreateInstanceProfileRequestSchema = z.object({
  InstanceProfileName: z.intersection(
    InstanceProfileNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the instance profile to create.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Path: z
    .intersection(
      PathTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> The path to the instance profile. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of tags that you want to attach to the newly created IAM instance profile. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreateInstanceProfileRequestSchema = z.infer<typeof CreateInstanceProfileRequestSchema>

export const CreateLoginProfileRequestSchema = z.object({
  UserName: z.intersection(
    UserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM user to create a password for. The user must already exist.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Password: z.intersection(
    PasswordTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The new password for the user.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of characters. That string can include almost any printable ASCII character from the space (<code>\\u0020</code>) through the end of the ASCII character range (<code>\\u00FF</code>). You can also include the tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>) characters. Any of these characters are valid in a password. However, many tools, such as the Amazon Web Services Management Console, might restrict the ability to type certain characters because they have special meaning within that tool.</p>',
      }),
  ),
  PasswordResetRequired: z
    .intersection(
      BooleanTypeSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the user is required to set a new password on next sign-in.',
        }),
    )
    .exactOptional(),
})

export type CreateLoginProfileRequestSchema = z.infer<typeof CreateLoginProfileRequestSchema>

export const CreateOpenIDConnectProviderRequestSchema = z.object({
  Url: z.intersection(
    OpenIDConnectProviderUrlTypeSchema,
    z
      .any()
      .meta({
        description:
          "<p>The URL of the identity provider. The URL must begin with <code>https://</code> and should correspond to the <code>iss</code> claim in the provider's OpenID Connect ID tokens. Per the OIDC standard, path components are allowed but query parameters are not. Typically the URL consists of only a hostname, like <code>https://server.example.org</code> or <code>https://example.com</code>. The URL should not contain a port number. </p> <p>You cannot register the same provider multiple times in a single Amazon Web Services account. If you try to submit a URL that has already been used for an OpenID Connect provider in the Amazon Web Services account, you will get an error.</p>",
      }),
  ),
  ClientIDList: z
    .intersection(
      ClientIDListTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>Provides a list of client IDs, also known as audiences. When a mobile or web app registers with an OpenID Connect provider, they establish a value that identifies the application. This is the value that's sent as the <code>client_id</code> parameter on OAuth requests.</p> <p>You can register multiple client IDs with the same provider. For example, you might have multiple applications that use the same OIDC provider. You cannot register more than 100 client IDs with a single IAM OIDC provider.</p> <p>There is no defined format for a client ID. The <code>CreateOpenIDConnectProviderRequest</code> operation accepts client IDs up to 255 characters long.</p>",
        }),
    )
    .exactOptional(),
  ThumbprintList: z.intersection(
    ThumbprintListTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>A list of server certificate thumbprints for the OpenID Connect (OIDC) identity provider\'s server certificates. Typically this list includes only one entry. However, IAM lets you have up to five thumbprints for an OIDC provider. This lets you maintain multiple thumbprints if the identity provider is rotating certificates.</p> <p>The server certificate thumbprint is the hex-encoded SHA-1 hash value of the X.509 certificate used by the domain where the OpenID Connect provider makes its keys available. It is always a 40-character string.</p> <p>You must provide at least one thumbprint when creating an IAM OIDC provider. For example, assume that the OIDC provider is <code>server.example.com</code> and the provider stores its keys at https://keys.server.example.com/openid-connect. In that case, the thumbprint string would be the hex-encoded SHA-1 hash value of the certificate used by <code>https://keys.server.example.com.</code> </p> <p>For more information about obtaining the OIDC provider thumbprint, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/identity-providers-oidc-obtain-thumbprint.html">Obtaining the thumbprint for an OpenID Connect provider</a> in the <i>IAM user Guide</i>.</p>',
      }),
  ),
  Tags: z
    .intersection(
      TagListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of tags that you want to attach to the new IAM OpenID Connect (OIDC) provider. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreateOpenIDConnectProviderRequestSchema = z.infer<
  typeof CreateOpenIDConnectProviderRequestSchema
>

export const CreatePolicyRequestSchema = z.object({
  PolicyName: z.intersection(
    PolicyNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The friendly name of the policy.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p>',
      }),
  ),
  Path: z
    .intersection(
      PolicyPathTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The path for the policy.</p> <p>For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p> <note> <p>You cannot use an asterisk (*) in the path name.</p> </note>',
        }),
    )
    .exactOptional(),
  PolicyDocument: z.intersection(
    PolicyDocumentTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The JSON policy document that you want to use as the content for the new policy.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>To learn more about JSON policy grammar, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_grammar.html">Grammar of the IAM JSON policy language</a> in the <i>IAM User Guide</i>. </p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
  ),
  Description: z
    .intersection(
      PolicyDescriptionTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>A friendly description of the policy.</p> <p>Typically used to store information about the permissions defined in the policy. For example, "Grants access to production DynamoDB tables."</p> <p>The policy description is immutable. After a value is assigned, it cannot be changed.</p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of tags that you want to attach to the new IAM customer managed policy. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreatePolicyRequestSchema = z.infer<typeof CreatePolicyRequestSchema>

export const CreatePolicyVersionRequestSchema = z.object({
  PolicyArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy to which you want to add a new version.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
  PolicyDocument: z.intersection(
    PolicyDocumentTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The JSON policy document that you want to use as the content for this new version of the policy.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
  ),
  SetAsDefault: z
    .intersection(
      BooleanTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether to set this version as the policy\'s default version.</p> <p>When this parameter is <code>true</code>, the new policy version becomes the operative version. That is, it becomes the version that is in effect for the IAM users, groups, and roles that the policy is attached to.</p> <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreatePolicyVersionRequestSchema = z.infer<typeof CreatePolicyVersionRequestSchema>

export const CreateRoleRequestSchema = z.object({
  Path: z
    .intersection(
      PathTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> The path to the role. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
    )
    .exactOptional(),
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the role to create.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  AssumeRolePolicyDocument: z.intersection(
    PolicyDocumentTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The trust relationship policy document that grants an entity permission to assume the role.</p> <p>In IAM, you must provide a JSON policy that has been converted to a string. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul> <p> Upon success, the response includes the same trust policy in JSON format.</p>',
      }),
  ),
  Description: z
    .intersection(
      RoleDescriptionTypeSchema,
      z.any().meta({ description: 'A description of the role.' }),
    )
    .exactOptional(),
  MaxSessionDuration: z
    .intersection(
      RoleMaxSessionDurationTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum session duration (in seconds) that you want to set for the specified role. If you do not specify a value for this setting, the default value of one hour is applied. This setting can have a value from 1 hour to 12 hours.</p> <p>Anyone who assumes the role from the CLI or API can use the <code>DurationSeconds</code> API parameter or the <code>duration-seconds</code> CLI parameter to request a longer session. The <code>MaxSessionDuration</code> setting determines the maximum duration that can be requested using the <code>DurationSeconds</code> parameter. If users don\'t specify a value for the <code>DurationSeconds</code> parameter, their security credentials are valid for one hour by default. This applies when you use the <code>AssumeRole*</code> API operations or the <code>assume-role*</code> CLI operations but does not apply when you use those operations to create a console URL. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use.html">Using IAM roles</a> in the <i>IAM User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  PermissionsBoundary: z
    .intersection(
      ArnTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the managed policy that is used to set the permissions boundary for the role.</p> <p>A permissions boundary policy defines the maximum permissions that identity-based policies can grant to an entity, but does not grant permissions. Permissions boundaries do not define the maximum permissions that a resource-based policy can grant to an entity. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <p>For more information about policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types">Policy types </a> in the <i>IAM User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of tags that you want to attach to the new role. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreateRoleRequestSchema = z.infer<typeof CreateRoleRequestSchema>

export const SAMLProviderNameTypeSchema = z
  .string()
  .regex(/[\w._-]+/)
  .min(1)
  .max(128)

export type SAMLProviderNameTypeSchema = z.infer<typeof SAMLProviderNameTypeSchema>

export const CreateSAMLProviderRequestSchema = z.object({
  SAMLMetadataDocument: z.intersection(
    SAMLMetadataDocumentTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>An XML document generated by an identity provider (IdP) that supports SAML 2.0. The document includes the issuer\'s name, expiration information, and keys that can be used to validate the SAML authentication response (assertions) that are received from the IdP. You must generate the metadata document using the identity management software that is used as your organization\'s IdP.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_saml.html">About SAML 2.0-based federation</a> in the <i>IAM User Guide</i> </p>',
      }),
  ),
  Name: z.intersection(
    SAMLProviderNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the provider to create.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Tags: z
    .intersection(
      TagListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of tags that you want to attach to the new IAM SAML provider. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreateSAMLProviderRequestSchema = z.infer<typeof CreateSAMLProviderRequestSchema>

export const CustomSuffixTypeSchema = z
  .string()
  .regex(/[\w+=,.@-]+/)
  .min(1)
  .max(64)

export type CustomSuffixTypeSchema = z.infer<typeof CustomSuffixTypeSchema>

export const CreateServiceLinkedRoleRequestSchema = z.object({
  AWSServiceName: z.intersection(
    GroupNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The service principal for the Amazon Web Services service to which this role is attached. You use a string similar to a URL but without the http:// in front. For example: <code>elasticbeanstalk.amazonaws.com</code>. </p> <p>Service principals are unique and case-sensitive. To find the exact service principal for your service-linked role, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-services-that-work-with-iam.html">Amazon Web Services services that work with IAM</a> in the <i>IAM User Guide</i>. Look for the services that have <b>Yes </b>in the <b>Service-Linked Role</b> column. Choose the <b>Yes</b> link to view the service-linked role documentation for that service.</p>',
      }),
  ),
  Description: z
    .intersection(
      RoleDescriptionTypeSchema,
      z.any().meta({ description: 'The description of the role.' }),
    )
    .exactOptional(),
  CustomSuffix: z
    .intersection(
      CustomSuffixTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p/> <p>A string that you provide, which is combined with the service-provided prefix to form the complete role name. If you make multiple requests for the same service, then you must supply a different <code>CustomSuffix</code> for each request. Otherwise the request fails with a duplicate role name error. For example, you could add <code>-1</code> or <code>-debug</code> to the suffix.</p> <p>Some services do not support the <code>CustomSuffix</code> parameter. If you provide an optional suffix and the operation fails, try the operation again without the suffix.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateServiceLinkedRoleRequestSchema = z.infer<
  typeof CreateServiceLinkedRoleRequestSchema
>

export const CreateServiceSpecificCredentialRequestSchema = z.object({
  UserName: z.intersection(
    UserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM user that is to be associated with the credentials. The new service-specific credentials have the same permissions as the associated user except that they can be used only to access the specified service.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  ServiceName: z.intersection(
    ServiceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the Amazon Web Services service that is to be associated with the credentials. The service you specify here is the only service that can be accessed using these credentials.',
      }),
  ),
})

export type CreateServiceSpecificCredentialRequestSchema = z.infer<
  typeof CreateServiceSpecificCredentialRequestSchema
>

export const CreateUserRequestSchema = z.object({
  Path: z
    .intersection(
      PathTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> The path for the user name. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
    )
    .exactOptional(),
  UserName: z.intersection(
    UserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the user to create.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p>',
      }),
  ),
  PermissionsBoundary: z
    .intersection(
      ArnTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the managed policy that is used to set the permissions boundary for the user.</p> <p>A permissions boundary policy defines the maximum permissions that identity-based policies can grant to an entity, but does not grant permissions. Permissions boundaries do not define the maximum permissions that a resource-based policy can grant to an entity. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <p>For more information about policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types">Policy types </a> in the <i>IAM User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of tags that you want to attach to the new user. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreateUserRequestSchema = z.infer<typeof CreateUserRequestSchema>

export const VirtualMFADeviceNameSchema = z
  .string()
  .regex(/[\w+=,.@-]+/)
  .min(1)

export type VirtualMFADeviceNameSchema = z.infer<typeof VirtualMFADeviceNameSchema>

export const CreateVirtualMFADeviceRequestSchema = z.object({
  Path: z
    .intersection(
      PathTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> The path for the virtual MFA device. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
    )
    .exactOptional(),
  VirtualMFADeviceName: z.intersection(
    VirtualMFADeviceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the virtual MFA device, which must be unique. Use with path to uniquely identify a virtual MFA device.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Tags: z
    .intersection(
      TagListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of tags that you want to attach to the new IAM virtual MFA device. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreateVirtualMFADeviceRequestSchema = z.infer<
  typeof CreateVirtualMFADeviceRequestSchema
>

export const DeactivateMFADeviceRequestSchema = z.object({
  UserName: z.intersection(
    ExistingUserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the user whose MFA device you want to deactivate.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  SerialNumber: z.intersection(
    SerialNumberTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The serial number that uniquely identifies the MFA device. For virtual MFA devices, the serial number is the device ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: =,.@:/-</p>',
      }),
  ),
})

export type DeactivateMFADeviceRequestSchema = z.infer<typeof DeactivateMFADeviceRequestSchema>

export const DeleteAccessKeyRequestSchema = z.object({
  UserName: z
    .intersection(
      ExistingUserNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the user whose access key pair you want to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
    )
    .exactOptional(),
  AccessKeyId: z.intersection(
    AccessKeyIdTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The access key ID for the access key ID and secret access key you want to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      }),
  ),
})

export type DeleteAccessKeyRequestSchema = z.infer<typeof DeleteAccessKeyRequestSchema>

export const DeleteAccountAliasRequestSchema = z.object({
  AccountAlias: z.intersection(
    AccountAliasTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the account alias to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of lowercase letters, digits, and dashes. You cannot start or finish with a dash, nor can you have two dashes in a row.</p>',
      }),
  ),
})

export type DeleteAccountAliasRequestSchema = z.infer<typeof DeleteAccountAliasRequestSchema>

export const DeleteGroupPolicyRequestSchema = z.object({
  GroupName: z.intersection(
    GroupNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name (friendly name, not ARN) identifying the group that the policy is embedded in.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PolicyName: z.intersection(
    PolicyNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name identifying the policy document to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
})

export type DeleteGroupPolicyRequestSchema = z.infer<typeof DeleteGroupPolicyRequestSchema>

export const DeleteGroupRequestSchema = z.object({
  GroupName: z.intersection(
    GroupNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM group to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
})

export type DeleteGroupRequestSchema = z.infer<typeof DeleteGroupRequestSchema>

export const DeleteInstanceProfileRequestSchema = z.object({
  InstanceProfileName: z.intersection(
    InstanceProfileNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the instance profile to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
})

export type DeleteInstanceProfileRequestSchema = z.infer<typeof DeleteInstanceProfileRequestSchema>

export const DeleteLoginProfileRequestSchema = z.object({
  UserName: z.intersection(
    UserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the user whose password you want to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
})

export type DeleteLoginProfileRequestSchema = z.infer<typeof DeleteLoginProfileRequestSchema>

export const DeleteOpenIDConnectProviderRequestSchema = z.object({
  OpenIDConnectProviderArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM OpenID Connect provider resource object to delete. You can get a list of OpenID Connect provider resource ARNs by using the <a>ListOpenIDConnectProviders</a> operation.',
      }),
  ),
})

export type DeleteOpenIDConnectProviderRequestSchema = z.infer<
  typeof DeleteOpenIDConnectProviderRequestSchema
>

export const DeletePolicyRequestSchema = z.object({
  PolicyArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy you want to delete.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
})

export type DeletePolicyRequestSchema = z.infer<typeof DeletePolicyRequestSchema>

export const DeletePolicyVersionRequestSchema = z.object({
  PolicyArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy from which you want to delete a version.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
  VersionId: z.intersection(
    PolicyVersionIdTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The policy version to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that consists of the lowercase letter \'v\' followed by one or two digits, and optionally followed by a period \'.\' and a string of letters and digits.</p> <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
      }),
  ),
})

export type DeletePolicyVersionRequestSchema = z.infer<typeof DeletePolicyVersionRequestSchema>

export const DeleteRolePermissionsBoundaryRequestSchema = z.object({
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z
      .any()
      .meta({
        description:
          'The name (friendly name, not ARN) of the IAM role from which you want to remove the permissions boundary.',
      }),
  ),
})

export type DeleteRolePermissionsBoundaryRequestSchema = z.infer<
  typeof DeleteRolePermissionsBoundaryRequestSchema
>

export const DeleteRolePolicyRequestSchema = z.object({
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name (friendly name, not ARN) identifying the role that the policy is embedded in.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PolicyName: z.intersection(
    PolicyNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the inline policy to delete from the specified IAM role.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
})

export type DeleteRolePolicyRequestSchema = z.infer<typeof DeleteRolePolicyRequestSchema>

export const DeleteRoleRequestSchema = z.object({
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the role to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
})

export type DeleteRoleRequestSchema = z.infer<typeof DeleteRoleRequestSchema>

export const DeleteSAMLProviderRequestSchema = z.object({
  SAMLProviderArn: z.intersection(
    ArnTypeSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the SAML provider to delete.' }),
  ),
})

export type DeleteSAMLProviderRequestSchema = z.infer<typeof DeleteSAMLProviderRequestSchema>

export const DeleteSSHPublicKeyRequestSchema = z.object({
  UserName: z.intersection(
    UserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM user associated with the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  SSHPublicKeyId: z.intersection(
    PublicKeyIdTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier for the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      }),
  ),
})

export type DeleteSSHPublicKeyRequestSchema = z.infer<typeof DeleteSSHPublicKeyRequestSchema>

export const DeleteServerCertificateRequestSchema = z.object({
  ServerCertificateName: z.intersection(
    ServerCertificateNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the server certificate you want to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
})

export type DeleteServerCertificateRequestSchema = z.infer<
  typeof DeleteServerCertificateRequestSchema
>

export const DeleteServiceLinkedRoleRequestSchema = z.object({
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z.any().meta({ description: 'The name of the service-linked role to be deleted.' }),
  ),
})

export type DeleteServiceLinkedRoleRequestSchema = z.infer<
  typeof DeleteServiceLinkedRoleRequestSchema
>

export const DeleteServiceSpecificCredentialRequestSchema = z.object({
  UserName: z
    .intersection(
      UserNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the IAM user associated with the service-specific credential. If this value is not specified, then the operation assumes the user whose credentials are used to call the operation.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
    )
    .exactOptional(),
  ServiceSpecificCredentialId: z.intersection(
    ServiceSpecificCredentialIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier of the service-specific credential. You can get this value by calling <a>ListServiceSpecificCredentials</a>.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      }),
  ),
})

export type DeleteServiceSpecificCredentialRequestSchema = z.infer<
  typeof DeleteServiceSpecificCredentialRequestSchema
>

export const DeleteSigningCertificateRequestSchema = z.object({
  UserName: z
    .intersection(
      ExistingUserNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the user the signing certificate belongs to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
    )
    .exactOptional(),
  CertificateId: z.intersection(
    CertificateIdTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the signing certificate to delete.</p> <p>The format of this parameter, as described by its <a href="http://wikipedia.org/wiki/regex">regex</a> pattern, is a string of characters that can be upper- or lower-cased letters or digits.</p>',
      }),
  ),
})

export type DeleteSigningCertificateRequestSchema = z.infer<
  typeof DeleteSigningCertificateRequestSchema
>

export const DeleteUserPermissionsBoundaryRequestSchema = z.object({
  UserName: z.intersection(
    UserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          'The name (friendly name, not ARN) of the IAM user from which you want to remove the permissions boundary.',
      }),
  ),
})

export type DeleteUserPermissionsBoundaryRequestSchema = z.infer<
  typeof DeleteUserPermissionsBoundaryRequestSchema
>

export const DeleteUserPolicyRequestSchema = z.object({
  UserName: z.intersection(
    ExistingUserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name (friendly name, not ARN) identifying the user that the policy is embedded in.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PolicyName: z.intersection(
    PolicyNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name identifying the policy document to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
})

export type DeleteUserPolicyRequestSchema = z.infer<typeof DeleteUserPolicyRequestSchema>

export const DeleteUserRequestSchema = z.object({
  UserName: z.intersection(
    ExistingUserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the user to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
})

export type DeleteUserRequestSchema = z.infer<typeof DeleteUserRequestSchema>

export const DeleteVirtualMFADeviceRequestSchema = z.object({
  SerialNumber: z.intersection(
    SerialNumberTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The serial number that uniquely identifies the MFA device. For virtual MFA devices, the serial number is the same as the ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: =,.@:/-</p>',
      }),
  ),
})

export type DeleteVirtualMFADeviceRequestSchema = z.infer<
  typeof DeleteVirtualMFADeviceRequestSchema
>

export const DetachGroupPolicyRequestSchema = z.object({
  GroupName: z.intersection(
    GroupNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name (friendly name, not ARN) of the IAM group to detach the policy from.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PolicyArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy you want to detach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
})

export type DetachGroupPolicyRequestSchema = z.infer<typeof DetachGroupPolicyRequestSchema>

export const DetachRolePolicyRequestSchema = z.object({
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name (friendly name, not ARN) of the IAM role to detach the policy from.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PolicyArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy you want to detach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
})

export type DetachRolePolicyRequestSchema = z.infer<typeof DetachRolePolicyRequestSchema>

export const DetachUserPolicyRequestSchema = z.object({
  UserName: z.intersection(
    UserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name (friendly name, not ARN) of the IAM user to detach the policy from.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PolicyArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy you want to detach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
})

export type DetachUserPolicyRequestSchema = z.infer<typeof DetachUserPolicyRequestSchema>

export const AuthenticationCodeTypeSchema = z.string().regex(/[\d]+/).length(6)

export type AuthenticationCodeTypeSchema = z.infer<typeof AuthenticationCodeTypeSchema>

export const EnableMFADeviceRequestSchema = z.object({
  UserName: z.intersection(
    ExistingUserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM user for whom you want to enable the MFA device.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  SerialNumber: z.intersection(
    SerialNumberTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The serial number that uniquely identifies the MFA device. For virtual MFA devices, the serial number is the device ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: =,.@:/-</p>',
      }),
  ),
  AuthenticationCode1: z.intersection(
    AuthenticationCodeTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>An authentication code emitted by the device. </p> <p>The format for this parameter is a string of six digits.</p> <important> <p>Submit your request immediately after generating the authentication codes. If you generate the codes and then wait too long to submit the request, the MFA device successfully associates with the user but the MFA device becomes out of sync. This happens because time-based one-time passwords (TOTP) expire after a short period of time. If this happens, you can <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa_sync.html">resync the device</a>.</p> </important>',
      }),
  ),
  AuthenticationCode2: z.intersection(
    AuthenticationCodeTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>A subsequent authentication code emitted by the device.</p> <p>The format for this parameter is a string of six digits.</p> <important> <p>Submit your request immediately after generating the authentication codes. If you generate the codes and then wait too long to submit the request, the MFA device successfully associates with the user but the MFA device becomes out of sync. This happens because time-based one-time passwords (TOTP) expire after a short period of time. If this happens, you can <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa_sync.html">resync the device</a>.</p> </important>',
      }),
  ),
})

export type EnableMFADeviceRequestSchema = z.infer<typeof EnableMFADeviceRequestSchema>

export const EvalDecisionSourceTypeSchema = z.string().min(3).max(256)

export type EvalDecisionSourceTypeSchema = z.infer<typeof EvalDecisionSourceTypeSchema>

export const OrganizationsPolicyIdTypeSchema = z.string().regex(/^p-[0-9a-zA-Z_]{8,128}$/)

export type OrganizationsPolicyIdTypeSchema = z.infer<typeof OrganizationsPolicyIdTypeSchema>

export const GenerateOrganizationsAccessReportRequestSchema = z.object({
  EntityPath: z.intersection(
    OrganizationsEntityPathTypeSchema,
    z
      .any()
      .meta({
        description:
          'The path of the Organizations entity (root, OU, or account). You can build an entity path using the known structure of your organization. For example, assume that your account ID is <code>123456789012</code> and its parent OU ID is <code>ou-rge0-awsabcde</code>. The organization root ID is <code>r-f6g7h8i9j0example</code> and your organization ID is <code>o-a1b2c3d4e5</code>. Your entity path is <code>o-a1b2c3d4e5/r-f6g7h8i9j0example/ou-rge0-awsabcde/123456789012</code>.',
      }),
  ),
  OrganizationsPolicyId: z
    .intersection(
      OrganizationsPolicyIdTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the Organizations service control policy (SCP). This parameter is optional.</p> <p>This ID is used to generate information about when an account principal that is limited by the SCP attempted to access an Amazon Web Services service.</p>',
        }),
    )
    .exactOptional(),
})

export type GenerateOrganizationsAccessReportRequestSchema = z.infer<
  typeof GenerateOrganizationsAccessReportRequestSchema
>

export const GenerateServiceLastAccessedDetailsRequestSchema = z.object({
  Arn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM resource (user, group, role, or managed policy) used to generate information about when the resource was last used in an attempt to access an Amazon Web Services service.',
      }),
  ),
  Granularity: z
    .intersection(
      AccessAdvisorUsageGranularityTypeSchema,
      z
        .any()
        .meta({
          description:
            "The level of detail that you want to generate. You can specify whether you want to generate information about the last attempt to access services or actions. If you specify service-level granularity, this operation generates only service data. If you specify action-level granularity, it generates service and action data. If you don't include this optional parameter, the operation generates service data.",
        }),
    )
    .exactOptional(),
})

export type GenerateServiceLastAccessedDetailsRequestSchema = z.infer<
  typeof GenerateServiceLastAccessedDetailsRequestSchema
>

export const GetAccessKeyLastUsedRequestSchema = z.object({
  AccessKeyId: z.intersection(
    AccessKeyIdTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The identifier of an access key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      }),
  ),
})

export type GetAccessKeyLastUsedRequestSchema = z.infer<typeof GetAccessKeyLastUsedRequestSchema>

export const EntityListTypeSchema = z.array(EntityTypeSchema)

export type EntityListTypeSchema = z.infer<typeof EntityListTypeSchema>

export const MaxItemsTypeSchema = z.int().min(1).max(1000)

export type MaxItemsTypeSchema = z.infer<typeof MaxItemsTypeSchema>

export const GetAccountAuthorizationDetailsRequestSchema = z.object({
  Filter: z
    .intersection(
      EntityListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of entity types used to filter the results. Only the entities that match the types you specify are included in the output. Use the value <code>LocalManagedPolicy</code> to include customer managed policies.</p> <p>The format for this parameter is a comma-separated (if more than one) list of strings. Each string value in the list must be one of the valid values listed below.</p>',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
})

export type GetAccountAuthorizationDetailsRequestSchema = z.infer<
  typeof GetAccountAuthorizationDetailsRequestSchema
>

export const SimulationPolicyListTypeSchema = z.array(PolicyDocumentTypeSchema)

export type SimulationPolicyListTypeSchema = z.infer<typeof SimulationPolicyListTypeSchema>

export const GetContextKeysForCustomPolicyRequestSchema = z.object({
  PolicyInputList: z.intersection(
    SimulationPolicyListTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>A list of policies for which you want the list of context keys referenced in those policies. Each document is specified as a string containing the complete, valid JSON text of an IAM policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
  ),
})

export type GetContextKeysForCustomPolicyRequestSchema = z.infer<
  typeof GetContextKeysForCustomPolicyRequestSchema
>

export const GetContextKeysForPrincipalPolicyRequestSchema = z.object({
  PolicySourceArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of a user, group, or role whose policies contain the context keys that you want listed. If you specify a user, the list includes context keys that are found in all policies that are attached to the user. The list also includes all groups that the user is a member of. If you pick a group or a role, then it includes only those context keys that are found in policies attached to that entity. Note that all parameters are shown in unencoded form here for clarity, but must be URL encoded to be included as a part of a real HTML request.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
  PolicyInputList: z
    .intersection(
      SimulationPolicyListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional list of additional policies for which you want the list of context keys that are referenced.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type GetContextKeysForPrincipalPolicyRequestSchema = z.infer<
  typeof GetContextKeysForPrincipalPolicyRequestSchema
>

export const GetGroupPolicyRequestSchema = z.object({
  GroupName: z.intersection(
    GroupNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the group the policy is associated with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PolicyName: z.intersection(
    PolicyNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the policy document to get.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
})

export type GetGroupPolicyRequestSchema = z.infer<typeof GetGroupPolicyRequestSchema>

export const GetGroupRequestSchema = z.object({
  GroupName: z.intersection(
    GroupNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the group.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type GetGroupRequestSchema = z.infer<typeof GetGroupRequestSchema>

export const GetInstanceProfileRequestSchema = z.object({
  InstanceProfileName: z.intersection(
    InstanceProfileNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the instance profile to get information about.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
})

export type GetInstanceProfileRequestSchema = z.infer<typeof GetInstanceProfileRequestSchema>

export const GetLoginProfileRequestSchema = z.object({
  UserName: z.intersection(
    UserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the user whose login profile you want to retrieve.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
})

export type GetLoginProfileRequestSchema = z.infer<typeof GetLoginProfileRequestSchema>

export const GetMFADeviceRequestSchema = z.object({
  SerialNumber: z.intersection(
    SerialNumberTypeSchema,
    z
      .any()
      .meta({
        description:
          'Serial number that uniquely identifies the MFA device. For this API, we only accept FIDO security key <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference-arns.html">ARNs</a>.',
      }),
  ),
  UserName: z
    .intersection(
      UserNameTypeSchema,
      z.any().meta({ description: 'The friendly name identifying the user.' }),
    )
    .exactOptional(),
})

export type GetMFADeviceRequestSchema = z.infer<typeof GetMFADeviceRequestSchema>

export const GetOpenIDConnectProviderRequestSchema = z.object({
  OpenIDConnectProviderArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the OIDC provider resource object in IAM to get information for. You can get a list of OIDC provider resource ARNs by using the <a>ListOpenIDConnectProviders</a> operation.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
})

export type GetOpenIDConnectProviderRequestSchema = z.infer<
  typeof GetOpenIDConnectProviderRequestSchema
>

export const SortKeyTypeSchema = z.enum([
  'SERVICE_NAMESPACE_ASCENDING',
  'SERVICE_NAMESPACE_DESCENDING',
  'LAST_AUTHENTICATED_TIME_ASCENDING',
  'LAST_AUTHENTICATED_TIME_DESCENDING',
])

export type SortKeyTypeSchema = z.infer<typeof SortKeyTypeSchema>

export const GetOrganizationsAccessReportRequestSchema = z.object({
  JobId: z.intersection(
    JobIDTypeSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the request generated by the <a>GenerateOrganizationsAccessReport</a> operation.',
      }),
  ),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  SortKey: z
    .intersection(
      SortKeyTypeSchema,
      z
        .any()
        .meta({
          description:
            'The key that is used to sort the results. If you choose the namespace key, the results are returned in alphabetical order. If you choose the time key, the results are sorted numerically by the date and time.',
        }),
    )
    .exactOptional(),
})

export type GetOrganizationsAccessReportRequestSchema = z.infer<
  typeof GetOrganizationsAccessReportRequestSchema
>

export const GetPolicyRequestSchema = z.object({
  PolicyArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the managed policy that you want information about.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
})

export type GetPolicyRequestSchema = z.infer<typeof GetPolicyRequestSchema>

export const GetPolicyVersionRequestSchema = z.object({
  PolicyArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the managed policy that you want information about.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
  VersionId: z.intersection(
    PolicyVersionIdTypeSchema,
    z
      .any()
      .meta({
        description:
          "<p>Identifies the policy version to retrieve.</p> <p>This parameter allows (through its <a href=\"http://wikipedia.org/wiki/regex\">regex pattern</a>) a string of characters that consists of the lowercase letter 'v' followed by one or two digits, and optionally followed by a period '.' and a string of letters and digits.</p>",
      }),
  ),
})

export type GetPolicyVersionRequestSchema = z.infer<typeof GetPolicyVersionRequestSchema>

export const GetRolePolicyRequestSchema = z.object({
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the role associated with the policy.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PolicyName: z.intersection(
    PolicyNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the policy document to get.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
})

export type GetRolePolicyRequestSchema = z.infer<typeof GetRolePolicyRequestSchema>

export const GetRoleRequestSchema = z.object({
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM role to get information about.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
})

export type GetRoleRequestSchema = z.infer<typeof GetRoleRequestSchema>

export const GetSAMLProviderRequestSchema = z.object({
  SAMLProviderArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the SAML provider resource object in IAM to get information about.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
})

export type GetSAMLProviderRequestSchema = z.infer<typeof GetSAMLProviderRequestSchema>

export const EncodingTypeSchema = z.enum(['SSH', 'PEM'])

export type EncodingTypeSchema = z.infer<typeof EncodingTypeSchema>

export const GetSSHPublicKeyRequestSchema = z.object({
  UserName: z.intersection(
    UserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM user associated with the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  SSHPublicKeyId: z.intersection(
    PublicKeyIdTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier for the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      }),
  ),
  Encoding: z.intersection(
    EncodingTypeSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the public key encoding format to use in the response. To retrieve the public key in ssh-rsa format, use <code>SSH</code>. To retrieve the public key in PEM format, use <code>PEM</code>.',
      }),
  ),
})

export type GetSSHPublicKeyRequestSchema = z.infer<typeof GetSSHPublicKeyRequestSchema>

export const GetServerCertificateRequestSchema = z.object({
  ServerCertificateName: z.intersection(
    ServerCertificateNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the server certificate you want to retrieve information about.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
})

export type GetServerCertificateRequestSchema = z.infer<typeof GetServerCertificateRequestSchema>

export const GetServiceLastAccessedDetailsRequestSchema = z.object({
  JobId: z.intersection(
    JobIDTypeSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the request generated by the <a>GenerateServiceLastAccessedDetails</a> operation. The <code>JobId</code> returned by <code>GenerateServiceLastAccessedDetail</code> must be used by the same role within a session, or by the same user when used to call <code>GetServiceLastAccessedDetail</code>.',
      }),
  ),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
})

export type GetServiceLastAccessedDetailsRequestSchema = z.infer<
  typeof GetServiceLastAccessedDetailsRequestSchema
>

export const GetServiceLastAccessedDetailsWithEntitiesRequestSchema = z.object({
  JobId: z.intersection(
    JobIDTypeSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the request generated by the <code>GenerateServiceLastAccessedDetails</code> operation.',
      }),
  ),
  ServiceNamespace: z.intersection(
    ServiceNamespaceTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The service namespace for an Amazon Web Services service. Provide the service namespace to learn when the IAM entity last attempted to access the specified service.</p> <p>To learn the service namespace for a service, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>IAM User Guide</i>. Choose the name of the service to view details for that service. In the first paragraph, find the service prefix. For example, <code>(service prefix: a4b)</code>. For more information about service namespaces, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services service namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
})

export type GetServiceLastAccessedDetailsWithEntitiesRequestSchema = z.infer<
  typeof GetServiceLastAccessedDetailsWithEntitiesRequestSchema
>

export const GetServiceLinkedRoleDeletionStatusRequestSchema = z.object({
  DeletionTaskId: z.intersection(
    DeletionTaskIdTypeSchema,
    z
      .any()
      .meta({
        description:
          'The deletion task identifier. This identifier is returned by the <a>DeleteServiceLinkedRole</a> operation in the format <code>task/aws-service-role/&lt;service-principal-name&gt;/&lt;role-name&gt;/&lt;task-uuid&gt;</code>.',
      }),
  ),
})

export type GetServiceLinkedRoleDeletionStatusRequestSchema = z.infer<
  typeof GetServiceLinkedRoleDeletionStatusRequestSchema
>

export const GetUserPolicyRequestSchema = z.object({
  UserName: z.intersection(
    ExistingUserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the user who the policy is associated with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PolicyName: z.intersection(
    PolicyNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the policy document to get.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
})

export type GetUserPolicyRequestSchema = z.infer<typeof GetUserPolicyRequestSchema>

export const GetUserRequestSchema = z.object({
  UserName: z
    .intersection(
      ExistingUserNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the user to get information about.</p> <p>This parameter is optional. If it is not included, it defaults to the user making the request. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
    )
    .exactOptional(),
})

export type GetUserRequestSchema = z.infer<typeof GetUserRequestSchema>

export const ListAccessKeysRequestSchema = z.object({
  UserName: z
    .intersection(
      ExistingUserNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the user.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListAccessKeysRequestSchema = z.infer<typeof ListAccessKeysRequestSchema>

export const ListAccountAliasesRequestSchema = z.object({
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListAccountAliasesRequestSchema = z.infer<typeof ListAccountAliasesRequestSchema>

export const ListAttachedGroupPoliciesRequestSchema = z.object({
  GroupName: z.intersection(
    GroupNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name (friendly name, not ARN) of the group to list attached policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PathPrefix: z
    .intersection(
      PolicyPathTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The path prefix for filtering the results. This parameter is optional. If it is not included, it defaults to a slash (/), listing all policies.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListAttachedGroupPoliciesRequestSchema = z.infer<
  typeof ListAttachedGroupPoliciesRequestSchema
>

export const ListAttachedRolePoliciesRequestSchema = z.object({
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name (friendly name, not ARN) of the role to list attached policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PathPrefix: z
    .intersection(
      PolicyPathTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The path prefix for filtering the results. This parameter is optional. If it is not included, it defaults to a slash (/), listing all policies.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListAttachedRolePoliciesRequestSchema = z.infer<
  typeof ListAttachedRolePoliciesRequestSchema
>

export const ListAttachedUserPoliciesRequestSchema = z.object({
  UserName: z.intersection(
    UserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name (friendly name, not ARN) of the user to list attached policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PathPrefix: z
    .intersection(
      PolicyPathTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The path prefix for filtering the results. This parameter is optional. If it is not included, it defaults to a slash (/), listing all policies.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListAttachedUserPoliciesRequestSchema = z.infer<
  typeof ListAttachedUserPoliciesRequestSchema
>

export const PolicyUsageTypeSchema = z
  .enum(['PermissionsPolicy', 'PermissionsBoundary'])
  .meta({
    description:
      '<p>The policy usage type that indicates whether the policy is used as a permissions policy or as the permissions boundary for an entity.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
  })

export type PolicyUsageTypeSchema = z.infer<typeof PolicyUsageTypeSchema>

export const ListEntitiesForPolicyRequestSchema = z.object({
  PolicyArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy for which you want the versions.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
  EntityFilter: z
    .intersection(
      EntityTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The entity type to use for filtering the results.</p> <p>For example, when <code>EntityFilter</code> is <code>Role</code>, only the roles that are attached to the specified policy are returned. This parameter is optional. If it is not included, all attached entities (users, groups, and roles) are returned. The argument for this parameter must be one of the valid values listed below.</p>',
        }),
    )
    .exactOptional(),
  PathPrefix: z
    .intersection(
      PathTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The path prefix for filtering the results. This parameter is optional. If it is not included, it defaults to a slash (/), listing all entities.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
    )
    .exactOptional(),
  PolicyUsageFilter: z
    .intersection(
      PolicyUsageTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The policy usage method to use for filtering the results.</p> <p>To list only permissions policies, set <code>PolicyUsageFilter</code> to <code>PermissionsPolicy</code>. To list only the policies used to set permissions boundaries, set the value to <code>PermissionsBoundary</code>.</p> <p>This parameter is optional. If it is not included, all policies are returned. </p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListEntitiesForPolicyRequestSchema = z.infer<typeof ListEntitiesForPolicyRequestSchema>

export const ListGroupPoliciesRequestSchema = z.object({
  GroupName: z.intersection(
    GroupNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the group to list policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListGroupPoliciesRequestSchema = z.infer<typeof ListGroupPoliciesRequestSchema>

export const ListGroupsForUserRequestSchema = z.object({
  UserName: z.intersection(
    ExistingUserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the user to list groups for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListGroupsForUserRequestSchema = z.infer<typeof ListGroupsForUserRequestSchema>

export const PathPrefixTypeSchema = z
  .string()
  .regex(/\u002F[\u0021-\u007F]*/)
  .min(1)
  .max(512)

export type PathPrefixTypeSchema = z.infer<typeof PathPrefixTypeSchema>

export const ListGroupsRequestSchema = z.object({
  PathPrefix: z
    .intersection(
      PathPrefixTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> The path prefix for filtering the results. For example, the prefix <code>/division_abc/subdivision_xyz/</code> gets all groups whose path starts with <code>/division_abc/subdivision_xyz/</code>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing all groups. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListGroupsRequestSchema = z.infer<typeof ListGroupsRequestSchema>

export const ListInstanceProfileTagsRequestSchema = z.object({
  InstanceProfileName: z.intersection(
    InstanceProfileNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM instance profile whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListInstanceProfileTagsRequestSchema = z.infer<
  typeof ListInstanceProfileTagsRequestSchema
>

export const ListInstanceProfilesForRoleRequestSchema = z.object({
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the role to list instance profiles for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListInstanceProfilesForRoleRequestSchema = z.infer<
  typeof ListInstanceProfilesForRoleRequestSchema
>

export const ListInstanceProfilesRequestSchema = z.object({
  PathPrefix: z
    .intersection(
      PathPrefixTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> The path prefix for filtering the results. For example, the prefix <code>/application_abc/component_xyz/</code> gets all instance profiles whose path starts with <code>/application_abc/component_xyz/</code>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing all instance profiles. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListInstanceProfilesRequestSchema = z.infer<typeof ListInstanceProfilesRequestSchema>

export const ListMFADeviceTagsRequestSchema = z.object({
  SerialNumber: z.intersection(
    SerialNumberTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier for the IAM virtual MFA device whose tags you want to see. For virtual MFA devices, the serial number is the same as the ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListMFADeviceTagsRequestSchema = z.infer<typeof ListMFADeviceTagsRequestSchema>

export const ListMFADevicesRequestSchema = z.object({
  UserName: z
    .intersection(
      ExistingUserNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the user whose MFA devices you want to list.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListMFADevicesRequestSchema = z.infer<typeof ListMFADevicesRequestSchema>

export const ListOpenIDConnectProviderTagsRequestSchema = z.object({
  OpenIDConnectProviderArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the OpenID Connect (OIDC) identity provider whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListOpenIDConnectProviderTagsRequestSchema = z.infer<
  typeof ListOpenIDConnectProviderTagsRequestSchema
>

export const ListOpenIDConnectProvidersRequestSchema = z.object({})

export type ListOpenIDConnectProvidersRequestSchema = z.infer<
  typeof ListOpenIDConnectProvidersRequestSchema
>

export const ServiceNamespaceListTypeSchema = z.array(ServiceNamespaceTypeSchema).min(1).max(200)

export type ServiceNamespaceListTypeSchema = z.infer<typeof ServiceNamespaceListTypeSchema>

export const ListPoliciesGrantingServiceAccessRequestSchema = z.object({
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  Arn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM identity (user, group, or role) whose policies you want to list.',
      }),
  ),
  ServiceNamespaces: z.intersection(
    ServiceNamespaceListTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The service namespace for the Amazon Web Services services whose policies you want to list.</p> <p>To learn the service namespace for a service, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>IAM User Guide</i>. Choose the name of the service to view details for that service. In the first paragraph, find the service prefix. For example, <code>(service prefix: a4b)</code>. For more information about service namespaces, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services service namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
})

export type ListPoliciesGrantingServiceAccessRequestSchema = z.infer<
  typeof ListPoliciesGrantingServiceAccessRequestSchema
>

export const PolicyScopeTypeSchema = z.enum(['All', 'AWS', 'Local'])

export type PolicyScopeTypeSchema = z.infer<typeof PolicyScopeTypeSchema>

export const ListPoliciesRequestSchema = z.object({
  Scope: z
    .intersection(
      PolicyScopeTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The scope to use for filtering the results.</p> <p>To list only Amazon Web Services managed policies, set <code>Scope</code> to <code>AWS</code>. To list only the customer managed policies in your Amazon Web Services account, set <code>Scope</code> to <code>Local</code>.</p> <p>This parameter is optional. If it is not included, or if it is set to <code>All</code>, all policies are returned.</p>',
        }),
    )
    .exactOptional(),
  OnlyAttached: z
    .intersection(
      BooleanTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>A flag to filter the results to only the attached policies.</p> <p>When <code>OnlyAttached</code> is <code>true</code>, the returned list contains only the policies that are attached to an IAM user, group, or role. When <code>OnlyAttached</code> is <code>false</code>, or when the parameter is not included, all policies are returned.</p>',
        }),
    )
    .exactOptional(),
  PathPrefix: z
    .intersection(
      PolicyPathTypeSchema,
      z
        .any()
        .meta({
          description:
            'The path prefix for filtering the results. This parameter is optional. If it is not included, it defaults to a slash (/), listing all policies. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.',
        }),
    )
    .exactOptional(),
  PolicyUsageFilter: z
    .intersection(
      PolicyUsageTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The policy usage method to use for filtering the results.</p> <p>To list only permissions policies, set <code>PolicyUsageFilter</code> to <code>PermissionsPolicy</code>. To list only the policies used to set permissions boundaries, set the value to <code>PermissionsBoundary</code>.</p> <p>This parameter is optional. If it is not included, all policies are returned. </p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListPoliciesRequestSchema = z.infer<typeof ListPoliciesRequestSchema>

export const ListPolicyTagsRequestSchema = z.object({
  PolicyArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the IAM customer managed policy whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListPolicyTagsRequestSchema = z.infer<typeof ListPolicyTagsRequestSchema>

export const ListPolicyVersionsRequestSchema = z.object({
  PolicyArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy for which you want the versions.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListPolicyVersionsRequestSchema = z.infer<typeof ListPolicyVersionsRequestSchema>

export const ListRolePoliciesRequestSchema = z.object({
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the role to list policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListRolePoliciesRequestSchema = z.infer<typeof ListRolePoliciesRequestSchema>

export const ListRoleTagsRequestSchema = z.object({
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM role for which you want to see the list of tags.</p> <p>This parameter accepts (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that consist of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListRoleTagsRequestSchema = z.infer<typeof ListRoleTagsRequestSchema>

export const ListRolesRequestSchema = z.object({
  PathPrefix: z
    .intersection(
      PathPrefixTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> The path prefix for filtering the results. For example, the prefix <code>/application_abc/component_xyz/</code> gets all roles whose path starts with <code>/application_abc/component_xyz/</code>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing all roles. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListRolesRequestSchema = z.infer<typeof ListRolesRequestSchema>

export const ListSAMLProviderTagsRequestSchema = z.object({
  SAMLProviderArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the Security Assertion Markup Language (SAML) identity provider whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListSAMLProviderTagsRequestSchema = z.infer<typeof ListSAMLProviderTagsRequestSchema>

export const ListSAMLProvidersRequestSchema = z.object({})

export type ListSAMLProvidersRequestSchema = z.infer<typeof ListSAMLProvidersRequestSchema>

export const ListSSHPublicKeysRequestSchema = z.object({
  UserName: z
    .intersection(
      UserNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the IAM user to list SSH public keys for. If none is specified, the <code>UserName</code> field is determined implicitly based on the Amazon Web Services access key used to sign the request.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListSSHPublicKeysRequestSchema = z.infer<typeof ListSSHPublicKeysRequestSchema>

export const ListServerCertificateTagsRequestSchema = z.object({
  ServerCertificateName: z.intersection(
    ServerCertificateNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM server certificate whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListServerCertificateTagsRequestSchema = z.infer<
  typeof ListServerCertificateTagsRequestSchema
>

export const ListServerCertificatesRequestSchema = z.object({
  PathPrefix: z
    .intersection(
      PathPrefixTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> The path prefix for filtering the results. For example: <code>/company/servercerts</code> would get all server certificates for which the path starts with <code>/company/servercerts</code>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing all server certificates. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListServerCertificatesRequestSchema = z.infer<
  typeof ListServerCertificatesRequestSchema
>

export const ListServiceSpecificCredentialsRequestSchema = z.object({
  UserName: z
    .intersection(
      UserNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the user whose service-specific credentials you want information about. If this value is not specified, then the operation assumes the user whose credentials are used to call the operation.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
    )
    .exactOptional(),
  ServiceName: z
    .intersection(
      ServiceNameSchema,
      z
        .any()
        .meta({
          description:
            'Filters the returned results to only those for the specified Amazon Web Services service. If not specified, then Amazon Web Services returns service-specific credentials for all services.',
        }),
    )
    .exactOptional(),
})

export type ListServiceSpecificCredentialsRequestSchema = z.infer<
  typeof ListServiceSpecificCredentialsRequestSchema
>

export const ListSigningCertificatesRequestSchema = z.object({
  UserName: z
    .intersection(
      ExistingUserNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the IAM user whose signing certificates you want to examine.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListSigningCertificatesRequestSchema = z.infer<
  typeof ListSigningCertificatesRequestSchema
>

export const ListUserPoliciesRequestSchema = z.object({
  UserName: z.intersection(
    ExistingUserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the user to list policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListUserPoliciesRequestSchema = z.infer<typeof ListUserPoliciesRequestSchema>

export const ListUserTagsRequestSchema = z.object({
  UserName: z.intersection(
    ExistingUserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM user whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListUserTagsRequestSchema = z.infer<typeof ListUserTagsRequestSchema>

export const ListUsersRequestSchema = z.object({
  PathPrefix: z
    .intersection(
      PathPrefixTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> The path prefix for filtering the results. For example: <code>/division_abc/subdivision_xyz/</code>, which would get all user names whose path starts with <code>/division_abc/subdivision_xyz/</code>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing all user names. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListUsersRequestSchema = z.infer<typeof ListUsersRequestSchema>

export const AssignmentStatusTypeSchema = z.enum(['Assigned', 'Unassigned', 'Any'])

export type AssignmentStatusTypeSchema = z.infer<typeof AssignmentStatusTypeSchema>

export const ListVirtualMFADevicesRequestSchema = z.object({
  AssignmentStatus: z
    .intersection(
      AssignmentStatusTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The status (<code>Unassigned</code> or <code>Assigned</code>) of the devices to list. If you do not specify an <code>AssignmentStatus</code>, the operation defaults to <code>Any</code>, which lists both assigned and unassigned virtual MFA devices.,',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
})

export type ListVirtualMFADevicesRequestSchema = z.infer<typeof ListVirtualMFADevicesRequestSchema>

export const PutGroupPolicyRequestSchema = z.object({
  GroupName: z.intersection(
    GroupNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the group to associate the policy with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-.</p>',
      }),
  ),
  PolicyName: z.intersection(
    PolicyNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the policy document.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PolicyDocument: z.intersection(
    PolicyDocumentTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The policy document.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
  ),
})

export type PutGroupPolicyRequestSchema = z.infer<typeof PutGroupPolicyRequestSchema>

export const PutRolePermissionsBoundaryRequestSchema = z.object({
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z
      .any()
      .meta({
        description:
          'The name (friendly name, not ARN) of the IAM role for which you want to set the permissions boundary.',
      }),
  ),
  PermissionsBoundary: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the managed policy that is used to set the permissions boundary for the role.</p> <p>A permissions boundary policy defines the maximum permissions that identity-based policies can grant to an entity, but does not grant permissions. Permissions boundaries do not define the maximum permissions that a resource-based policy can grant to an entity. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <p>For more information about policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types">Policy types </a> in the <i>IAM User Guide</i>.</p>',
      }),
  ),
})

export type PutRolePermissionsBoundaryRequestSchema = z.infer<
  typeof PutRolePermissionsBoundaryRequestSchema
>

export const PutRolePolicyRequestSchema = z.object({
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the role to associate the policy with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PolicyName: z.intersection(
    PolicyNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the policy document.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PolicyDocument: z.intersection(
    PolicyDocumentTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The policy document.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
  ),
})

export type PutRolePolicyRequestSchema = z.infer<typeof PutRolePolicyRequestSchema>

export const PutUserPermissionsBoundaryRequestSchema = z.object({
  UserName: z.intersection(
    UserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          'The name (friendly name, not ARN) of the IAM user for which you want to set the permissions boundary.',
      }),
  ),
  PermissionsBoundary: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the managed policy that is used to set the permissions boundary for the user.</p> <p>A permissions boundary policy defines the maximum permissions that identity-based policies can grant to an entity, but does not grant permissions. Permissions boundaries do not define the maximum permissions that a resource-based policy can grant to an entity. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <p>For more information about policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types">Policy types </a> in the <i>IAM User Guide</i>.</p>',
      }),
  ),
})

export type PutUserPermissionsBoundaryRequestSchema = z.infer<
  typeof PutUserPermissionsBoundaryRequestSchema
>

export const PutUserPolicyRequestSchema = z.object({
  UserName: z.intersection(
    ExistingUserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the user to associate the policy with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PolicyName: z.intersection(
    PolicyNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the policy document.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PolicyDocument: z.intersection(
    PolicyDocumentTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The policy document.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
  ),
})

export type PutUserPolicyRequestSchema = z.infer<typeof PutUserPolicyRequestSchema>

export const RemoveClientIDFromOpenIDConnectProviderRequestSchema = z.object({
  OpenIDConnectProviderArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM OIDC provider resource to remove the client ID from. You can get a list of OIDC provider ARNs by using the <a>ListOpenIDConnectProviders</a> operation.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
  ClientID: z.intersection(
    ClientIDTypeSchema,
    z
      .any()
      .meta({
        description:
          'The client ID (also known as audience) to remove from the IAM OIDC provider resource. For more information about client IDs, see <a>CreateOpenIDConnectProvider</a>.',
      }),
  ),
})

export type RemoveClientIDFromOpenIDConnectProviderRequestSchema = z.infer<
  typeof RemoveClientIDFromOpenIDConnectProviderRequestSchema
>

export const RemoveRoleFromInstanceProfileRequestSchema = z.object({
  InstanceProfileName: z.intersection(
    InstanceProfileNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the instance profile to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the role to remove.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
})

export type RemoveRoleFromInstanceProfileRequestSchema = z.infer<
  typeof RemoveRoleFromInstanceProfileRequestSchema
>

export const RemoveUserFromGroupRequestSchema = z.object({
  GroupName: z.intersection(
    GroupNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the group to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  UserName: z.intersection(
    ExistingUserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the user to remove.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
})

export type RemoveUserFromGroupRequestSchema = z.infer<typeof RemoveUserFromGroupRequestSchema>

export const ResetServiceSpecificCredentialRequestSchema = z.object({
  UserName: z
    .intersection(
      UserNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the IAM user associated with the service-specific credential. If this value is not specified, then the operation assumes the user whose credentials are used to call the operation.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
    )
    .exactOptional(),
  ServiceSpecificCredentialId: z.intersection(
    ServiceSpecificCredentialIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier of the service-specific credential.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      }),
  ),
})

export type ResetServiceSpecificCredentialRequestSchema = z.infer<
  typeof ResetServiceSpecificCredentialRequestSchema
>

export const ResourceHandlingOptionTypeSchema = z.string().min(1).max(64)

export type ResourceHandlingOptionTypeSchema = z.infer<typeof ResourceHandlingOptionTypeSchema>

export const ResourceNameListTypeSchema = z.array(ResourceNameTypeSchema)

export type ResourceNameListTypeSchema = z.infer<typeof ResourceNameListTypeSchema>

export const ResyncMFADeviceRequestSchema = z.object({
  UserName: z.intersection(
    ExistingUserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the user whose MFA device you want to resynchronize.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  SerialNumber: z.intersection(
    SerialNumberTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Serial number that uniquely identifies the MFA device.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  AuthenticationCode1: z.intersection(
    AuthenticationCodeTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>An authentication code emitted by the device.</p> <p>The format for this parameter is a sequence of six digits.</p>',
      }),
  ),
  AuthenticationCode2: z.intersection(
    AuthenticationCodeTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>A subsequent authentication code emitted by the device.</p> <p>The format for this parameter is a sequence of six digits.</p>',
      }),
  ),
})

export type ResyncMFADeviceRequestSchema = z.infer<typeof ResyncMFADeviceRequestSchema>

export const SetDefaultPolicyVersionRequestSchema = z.object({
  PolicyArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy whose default version you want to set.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
  VersionId: z.intersection(
    PolicyVersionIdTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The version of the policy to set as the default (operative) version.</p> <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
      }),
  ),
})

export type SetDefaultPolicyVersionRequestSchema = z.infer<
  typeof SetDefaultPolicyVersionRequestSchema
>

export const GlobalEndpointTokenVersionSchema = z.enum(['v1Token', 'v2Token'])

export type GlobalEndpointTokenVersionSchema = z.infer<typeof GlobalEndpointTokenVersionSchema>

export const SetSecurityTokenServicePreferencesRequestSchema = z.object({
  GlobalEndpointTokenVersion: z.intersection(
    GlobalEndpointTokenVersionSchema,
    z
      .any()
      .meta({
        description:
          '<p>The version of the global endpoint token. Version 1 tokens are valid only in Amazon Web Services Regions that are available by default. These tokens do not work in manually enabled Regions, such as Asia Pacific (Hong Kong). Version 2 tokens are valid in all Regions. However, version 2 tokens are longer and might affect systems where you temporarily store tokens.</p> <p>For information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html">Activating and deactivating STS in an Amazon Web Services Region</a> in the <i>IAM User Guide</i>.</p>',
      }),
  ),
})

export type SetSecurityTokenServicePreferencesRequestSchema = z.infer<
  typeof SetSecurityTokenServicePreferencesRequestSchema
>

export const SimulateCustomPolicyRequestSchema = z.object({
  PolicyInputList: z.intersection(
    SimulationPolicyListTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>A list of policy documents to include in the simulation. Each document is specified as a string containing the complete, valid JSON text of an IAM policy. Do not include any resource-based policies in this parameter. Any resource-based policy must be submitted with the <code>ResourcePolicy</code> parameter. The policies cannot be "scope-down" policies, such as you could include in a call to <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetFederationToken.html">GetFederationToken</a> or one of the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_AssumeRole.html">AssumeRole</a> API operations. In other words, do not use policies designed to restrict what a user can do while using the temporary credentials.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
  ),
  PermissionsBoundaryPolicyInputList: z
    .intersection(
      SimulationPolicyListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The IAM permissions boundary policy to simulate. The permissions boundary sets the maximum permissions that an IAM entity can have. You can input only one permissions boundary when you pass a policy to this operation. For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>. The policy input is specified as a string that contains the complete, valid JSON text of a permissions boundary policy.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  ActionNames: z.intersection(
    ActionNameListTypeSchema,
    z
      .any()
      .meta({
        description:
          'A list of names of API operations to evaluate in the simulation. Each operation is evaluated against each resource. Each operation must include the service identifier, such as <code>iam:CreateUser</code>. This operation does not support using wildcards (*) in an action name.',
      }),
  ),
  ResourceArns: z
    .intersection(
      ResourceNameListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of ARNs of Amazon Web Services resources to include in the simulation. If this parameter is not provided, then the value defaults to <code>*</code> (all resources). Each API in the <code>ActionNames</code> parameter is evaluated for each resource in this list. The simulation determines the access result (allowed or denied) of each combination and reports it in the response. You can simulate resources that don\'t exist in your account.</p> <p>The simulation does not automatically retrieve policies for the specified resources. If you want to include a resource policy in the simulation, then you must include the policy as a string in the <code>ResourcePolicy</code> parameter.</p> <p>If you include a <code>ResourcePolicy</code>, then it must be applicable to all of the resources included in the simulation or you receive an invalid input error.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p> <note> <p>Simulation of resource-based policies isn\'t supported for IAM roles.</p> </note>',
        }),
    )
    .exactOptional(),
  ResourcePolicy: z
    .intersection(
      PolicyDocumentTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>A resource-based policy to include in the simulation provided as a string. Each resource in the simulation is treated as if it had this policy attached. You can include only one resource-based policy in a simulation.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul> <note> <p>Simulation of resource-based policies isn\'t supported for IAM roles.</p> </note>',
        }),
    )
    .exactOptional(),
  ResourceOwner: z
    .intersection(
      ResourceNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>An ARN representing the Amazon Web Services account ID that specifies the owner of any simulated resource that does not identify its owner in the resource ARN. Examples of resource ARNs include an S3 bucket or object. If <code>ResourceOwner</code> is specified, it is also used as the account owner of any <code>ResourcePolicy</code> included in the simulation. If the <code>ResourceOwner</code> parameter is not specified, then the owner of the resources and the resource policy defaults to the account of the identity provided in <code>CallerArn</code>. This parameter is required only if you specify a resource-based policy and account that owns the resource is different from the account that owns the simulated calling user <code>CallerArn</code>.</p> <p>The ARN for an account uses the following syntax: <code>arn:aws:iam::<i>AWS-account-ID</i>:root</code>. For example, to represent the account with the 112233445566 ID, use the following ARN: <code>arn:aws:iam::112233445566-ID:root</code>. </p>',
        }),
    )
    .exactOptional(),
  CallerArn: z
    .intersection(
      ResourceNameTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The ARN of the IAM user that you want to use as the simulated caller of the API operations. <code>CallerArn</code> is required if you include a <code>ResourcePolicy</code> so that the policy's <code>Principal</code> element has a value to use in evaluating the policy.</p> <p>You can specify only the ARN of an IAM user. You cannot specify the ARN of an assumed role, federated user, or a service principal.</p>",
        }),
    )
    .exactOptional(),
  ContextEntries: z
    .intersection(
      ContextEntryListTypeSchema,
      z
        .any()
        .meta({
          description:
            'A list of context keys and corresponding values for the simulation to use. Whenever a context key is evaluated in one of the simulated IAM permissions policies, the corresponding value is supplied.',
        }),
    )
    .exactOptional(),
  ResourceHandlingOption: z
    .intersection(
      ResourceHandlingOptionTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the type of simulation to run. Different API operations that support resource-based policies require different combinations of resources. By specifying the type of simulation to run, you enable the policy simulator to enforce the presence of the required resources to ensure reliable simulation results. If your simulation does not match one of the following scenarios, then you can omit this parameter. The following list shows each of the supported scenario values and the resources that you must define to run the simulation.</p> <p>Each of the EC2 scenarios requires that you specify instance, image, and security group resources. If your scenario includes an EBS volume, then you must specify that volume as a resource. If the EC2 scenario includes VPC, then you must supply the network interface resource. If it includes an IP subnet, then you must specify the subnet resource. For more information on the EC2 scenario options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported platforms</a> in the <i>Amazon EC2 User Guide</i>.</p> <ul> <li> <p> <b>EC2-VPC-InstanceStore</b> </p> <p>instance, image, security group, network interface</p> </li> <li> <p> <b>EC2-VPC-InstanceStore-Subnet</b> </p> <p>instance, image, security group, network interface, subnet</p> </li> <li> <p> <b>EC2-VPC-EBS</b> </p> <p>instance, image, security group, network interface, volume</p> </li> <li> <p> <b>EC2-VPC-EBS-Subnet</b> </p> <p>instance, image, security group, network interface, subnet, volume</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
})

export type SimulateCustomPolicyRequestSchema = z.infer<typeof SimulateCustomPolicyRequestSchema>

export const SimulatePrincipalPolicyRequestSchema = z.object({
  PolicySourceArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of a user, group, or role whose policies you want to include in the simulation. If you specify a user, group, or role, the simulation includes all policies that are associated with that entity. If you specify a user, the simulation also includes all policies that are attached to any groups the user belongs to.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
  PolicyInputList: z
    .intersection(
      SimulationPolicyListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional list of additional policy documents to include in the simulation. Each document is specified as a string containing the complete, valid JSON text of an IAM policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  PermissionsBoundaryPolicyInputList: z
    .intersection(
      SimulationPolicyListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The IAM permissions boundary policy to simulate. The permissions boundary sets the maximum permissions that the entity can have. You can input only one permissions boundary when you pass a policy to this operation. An IAM entity can only have one permissions boundary in effect at a time. For example, if a permissions boundary is attached to an entity and you pass in a different permissions boundary policy using this parameter, then the new permissions boundary policy is used for the simulation. For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>. The policy input is specified as a string containing the complete, valid JSON text of a permissions boundary policy.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  ActionNames: z.intersection(
    ActionNameListTypeSchema,
    z
      .any()
      .meta({
        description:
          'A list of names of API operations to evaluate in the simulation. Each operation is evaluated for each resource. Each operation must include the service identifier, such as <code>iam:CreateUser</code>.',
      }),
  ),
  ResourceArns: z
    .intersection(
      ResourceNameListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of ARNs of Amazon Web Services resources to include in the simulation. If this parameter is not provided, then the value defaults to <code>*</code> (all resources). Each API in the <code>ActionNames</code> parameter is evaluated for each resource in this list. The simulation determines the access result (allowed or denied) of each combination and reports it in the response. You can simulate resources that don\'t exist in your account.</p> <p>The simulation does not automatically retrieve policies for the specified resources. If you want to include a resource policy in the simulation, then you must include the policy as a string in the <code>ResourcePolicy</code> parameter.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p> <note> <p>Simulation of resource-based policies isn\'t supported for IAM roles.</p> </note>',
        }),
    )
    .exactOptional(),
  ResourcePolicy: z
    .intersection(
      PolicyDocumentTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>A resource-based policy to include in the simulation provided as a string. Each resource in the simulation is treated as if it had this policy attached. You can include only one resource-based policy in a simulation.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul> <note> <p>Simulation of resource-based policies isn\'t supported for IAM roles.</p> </note>',
        }),
    )
    .exactOptional(),
  ResourceOwner: z
    .intersection(
      ResourceNameTypeSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Web Services account ID that specifies the owner of any simulated resource that does not identify its owner in the resource ARN. Examples of resource ARNs include an S3 bucket or object. If <code>ResourceOwner</code> is specified, it is also used as the account owner of any <code>ResourcePolicy</code> included in the simulation. If the <code>ResourceOwner</code> parameter is not specified, then the owner of the resources and the resource policy defaults to the account of the identity provided in <code>CallerArn</code>. This parameter is required only if you specify a resource-based policy and account that owns the resource is different from the account that owns the simulated calling user <code>CallerArn</code>.',
        }),
    )
    .exactOptional(),
  CallerArn: z
    .intersection(
      ResourceNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the IAM user that you want to specify as the simulated caller of the API operations. If you do not specify a <code>CallerArn</code>, it defaults to the ARN of the user that you specify in <code>PolicySourceArn</code>, if you specified a user. If you include both a <code>PolicySourceArn</code> (for example, <code>arn:aws:iam::123456789012:user/David</code>) and a <code>CallerArn</code> (for example, <code>arn:aws:iam::123456789012:user/Bob</code>), the result is that you simulate calling the API operations as Bob, as if Bob had David\'s policies.</p> <p>You can specify only the ARN of an IAM user. You cannot specify the ARN of an assumed role, federated user, or a service principal.</p> <p> <code>CallerArn</code> is required if you include a <code>ResourcePolicy</code> and the <code>PolicySourceArn</code> is not the ARN for an IAM user. This is required so that the resource-based policy\'s <code>Principal</code> element has a value to use in evaluating the policy.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
        }),
    )
    .exactOptional(),
  ContextEntries: z
    .intersection(
      ContextEntryListTypeSchema,
      z
        .any()
        .meta({
          description:
            'A list of context keys and corresponding values for the simulation to use. Whenever a context key is evaluated in one of the simulated IAM permissions policies, the corresponding value is supplied.',
        }),
    )
    .exactOptional(),
  ResourceHandlingOption: z
    .intersection(
      ResourceHandlingOptionTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the type of simulation to run. Different API operations that support resource-based policies require different combinations of resources. By specifying the type of simulation to run, you enable the policy simulator to enforce the presence of the required resources to ensure reliable simulation results. If your simulation does not match one of the following scenarios, then you can omit this parameter. The following list shows each of the supported scenario values and the resources that you must define to run the simulation.</p> <p>Each of the EC2 scenarios requires that you specify instance, image, and security group resources. If your scenario includes an EBS volume, then you must specify that volume as a resource. If the EC2 scenario includes VPC, then you must supply the network interface resource. If it includes an IP subnet, then you must specify the subnet resource. For more information on the EC2 scenario options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported platforms</a> in the <i>Amazon EC2 User Guide</i>.</p> <ul> <li> <p> <b>EC2-VPC-InstanceStore</b> </p> <p>instance, image, security group, network interface</p> </li> <li> <p> <b>EC2-VPC-InstanceStore-Subnet</b> </p> <p>instance, image, security group, network interface, subnet</p> </li> <li> <p> <b>EC2-VPC-EBS</b> </p> <p>instance, image, security group, network interface, volume</p> </li> <li> <p> <b>EC2-VPC-EBS-Subnet</b> </p> <p>instance, image, security group, network interface, subnet, volume</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
    )
    .exactOptional(),
})

export type SimulatePrincipalPolicyRequestSchema = z.infer<
  typeof SimulatePrincipalPolicyRequestSchema
>

export const TagInstanceProfileRequestSchema = z.object({
  InstanceProfileName: z.intersection(
    InstanceProfileNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM instance profile to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Tags: z.intersection(
    TagListTypeSchema,
    z
      .any()
      .meta({
        description:
          'The list of tags that you want to attach to the IAM instance profile. Each tag consists of a key name and an associated value.',
      }),
  ),
})

export type TagInstanceProfileRequestSchema = z.infer<typeof TagInstanceProfileRequestSchema>

export const TagMFADeviceRequestSchema = z.object({
  SerialNumber: z.intersection(
    SerialNumberTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier for the IAM virtual MFA device to which you want to add tags. For virtual MFA devices, the serial number is the same as the ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Tags: z.intersection(
    TagListTypeSchema,
    z
      .any()
      .meta({
        description:
          'The list of tags that you want to attach to the IAM virtual MFA device. Each tag consists of a key name and an associated value.',
      }),
  ),
})

export type TagMFADeviceRequestSchema = z.infer<typeof TagMFADeviceRequestSchema>

export const TagOpenIDConnectProviderRequestSchema = z.object({
  OpenIDConnectProviderArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the OIDC identity provider in IAM to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Tags: z.intersection(
    TagListTypeSchema,
    z
      .any()
      .meta({
        description:
          'The list of tags that you want to attach to the OIDC identity provider in IAM. Each tag consists of a key name and an associated value.',
      }),
  ),
})

export type TagOpenIDConnectProviderRequestSchema = z.infer<
  typeof TagOpenIDConnectProviderRequestSchema
>

export const TagPolicyRequestSchema = z.object({
  PolicyArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the IAM customer managed policy to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Tags: z.intersection(
    TagListTypeSchema,
    z
      .any()
      .meta({
        description:
          'The list of tags that you want to attach to the IAM customer managed policy. Each tag consists of a key name and an associated value.',
      }),
  ),
})

export type TagPolicyRequestSchema = z.infer<typeof TagPolicyRequestSchema>

export const TagRoleRequestSchema = z.object({
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM role to which you want to add tags.</p> <p>This parameter accepts (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that consist of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Tags: z.intersection(
    TagListTypeSchema,
    z
      .any()
      .meta({
        description:
          'The list of tags that you want to attach to the IAM role. Each tag consists of a key name and an associated value.',
      }),
  ),
})

export type TagRoleRequestSchema = z.infer<typeof TagRoleRequestSchema>

export const TagSAMLProviderRequestSchema = z.object({
  SAMLProviderArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the SAML identity provider in IAM to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Tags: z.intersection(
    TagListTypeSchema,
    z
      .any()
      .meta({
        description:
          'The list of tags that you want to attach to the SAML identity provider in IAM. Each tag consists of a key name and an associated value.',
      }),
  ),
})

export type TagSAMLProviderRequestSchema = z.infer<typeof TagSAMLProviderRequestSchema>

export const TagServerCertificateRequestSchema = z.object({
  ServerCertificateName: z.intersection(
    ServerCertificateNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM server certificate to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Tags: z.intersection(
    TagListTypeSchema,
    z
      .any()
      .meta({
        description:
          'The list of tags that you want to attach to the IAM server certificate. Each tag consists of a key name and an associated value.',
      }),
  ),
})

export type TagServerCertificateRequestSchema = z.infer<typeof TagServerCertificateRequestSchema>

export const TagUserRequestSchema = z.object({
  UserName: z.intersection(
    ExistingUserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM user to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Tags: z.intersection(
    TagListTypeSchema,
    z
      .any()
      .meta({
        description:
          'The list of tags that you want to attach to the IAM user. Each tag consists of a key name and an associated value.',
      }),
  ),
})

export type TagUserRequestSchema = z.infer<typeof TagUserRequestSchema>

export const TagKeyListTypeSchema = z.array(TagKeyTypeSchema).max(50)

export type TagKeyListTypeSchema = z.infer<typeof TagKeyListTypeSchema>

export const UntagInstanceProfileRequestSchema = z.object({
  InstanceProfileName: z.intersection(
    InstanceProfileNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM instance profile from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListTypeSchema,
    z
      .any()
      .meta({
        description:
          'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified instance profile.',
      }),
  ),
})

export type UntagInstanceProfileRequestSchema = z.infer<typeof UntagInstanceProfileRequestSchema>

export const UntagMFADeviceRequestSchema = z.object({
  SerialNumber: z.intersection(
    SerialNumberTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier for the IAM virtual MFA device from which you want to remove tags. For virtual MFA devices, the serial number is the same as the ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListTypeSchema,
    z
      .any()
      .meta({
        description:
          'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified instance profile.',
      }),
  ),
})

export type UntagMFADeviceRequestSchema = z.infer<typeof UntagMFADeviceRequestSchema>

export const UntagOpenIDConnectProviderRequestSchema = z.object({
  OpenIDConnectProviderArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the OIDC provider in IAM from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListTypeSchema,
    z
      .any()
      .meta({
        description:
          'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified OIDC provider.',
      }),
  ),
})

export type UntagOpenIDConnectProviderRequestSchema = z.infer<
  typeof UntagOpenIDConnectProviderRequestSchema
>

export const UntagPolicyRequestSchema = z.object({
  PolicyArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the IAM customer managed policy from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListTypeSchema,
    z
      .any()
      .meta({
        description:
          'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified policy.',
      }),
  ),
})

export type UntagPolicyRequestSchema = z.infer<typeof UntagPolicyRequestSchema>

export const UntagRoleRequestSchema = z.object({
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM role from which you want to remove tags.</p> <p>This parameter accepts (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that consist of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListTypeSchema,
    z
      .any()
      .meta({
        description:
          'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified role.',
      }),
  ),
})

export type UntagRoleRequestSchema = z.infer<typeof UntagRoleRequestSchema>

export const UntagSAMLProviderRequestSchema = z.object({
  SAMLProviderArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the SAML identity provider in IAM from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListTypeSchema,
    z
      .any()
      .meta({
        description:
          'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified SAML identity provider.',
      }),
  ),
})

export type UntagSAMLProviderRequestSchema = z.infer<typeof UntagSAMLProviderRequestSchema>

export const UntagServerCertificateRequestSchema = z.object({
  ServerCertificateName: z.intersection(
    ServerCertificateNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM server certificate from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListTypeSchema,
    z
      .any()
      .meta({
        description:
          'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified IAM server certificate.',
      }),
  ),
})

export type UntagServerCertificateRequestSchema = z.infer<
  typeof UntagServerCertificateRequestSchema
>

export const UntagUserRequestSchema = z.object({
  UserName: z.intersection(
    ExistingUserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM user from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListTypeSchema,
    z
      .any()
      .meta({
        description:
          'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified user.',
      }),
  ),
})

export type UntagUserRequestSchema = z.infer<typeof UntagUserRequestSchema>

export const UpdateAccessKeyRequestSchema = z.object({
  UserName: z
    .intersection(
      ExistingUserNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the user whose key you want to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
    )
    .exactOptional(),
  AccessKeyId: z.intersection(
    AccessKeyIdTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The access key ID of the secret access key you want to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      }),
  ),
  Status: z.intersection(
    StatusTypeSchema,
    z
      .any()
      .meta({
        description:
          ' The status you want to assign to the secret access key. <code>Active</code> means that the key can be used for programmatic calls to Amazon Web Services, while <code>Inactive</code> means that the key cannot be used.',
      }),
  ),
})

export type UpdateAccessKeyRequestSchema = z.infer<typeof UpdateAccessKeyRequestSchema>

export const UpdateAccountPasswordPolicyRequestSchema = z.object({
  MinimumPasswordLength: z
    .intersection(
      MinimumPasswordLengthTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The minimum number of characters allowed in an IAM user password.</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>6</code>.</p>',
        }),
    )
    .exactOptional(),
  RequireSymbols: z
    .intersection(
      BooleanTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies whether IAM user passwords must contain at least one of the following non-alphanumeric characters:</p> <p>! @ # $ % ^ &amp; * ( ) _ + - = [ ] { } | '</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that passwords do not require at least one symbol character.</p>",
        }),
    )
    .exactOptional(),
  RequireNumbers: z
    .intersection(
      BooleanTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether IAM user passwords must contain at least one numeric character (0 to 9).</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that passwords do not require at least one numeric character.</p>',
        }),
    )
    .exactOptional(),
  RequireUppercaseCharacters: z
    .intersection(
      BooleanTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether IAM user passwords must contain at least one uppercase character from the ISO basic Latin alphabet (A to Z).</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that passwords do not require at least one uppercase character.</p>',
        }),
    )
    .exactOptional(),
  RequireLowercaseCharacters: z
    .intersection(
      BooleanTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether IAM user passwords must contain at least one lowercase character from the ISO basic Latin alphabet (a to z).</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that passwords do not require at least one lowercase character.</p>',
        }),
    )
    .exactOptional(),
  AllowUsersToChangePassword: z
    .intersection(
      BooleanTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> Allows all IAM users in your account to use the Amazon Web Services Management Console to change their own passwords. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_passwords_enable-user-change.html">Permitting IAM users to change their own passwords</a> in the <i>IAM User Guide</i>.</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that IAM users in the account do not automatically have permissions to change their own password.</p>',
        }),
    )
    .exactOptional(),
  MaxPasswordAge: z
    .intersection(
      MaxPasswordAgeTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of days that an IAM user password is valid.</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>0</code>. The result is that IAM user passwords never expire.</p>',
        }),
    )
    .exactOptional(),
  PasswordReusePrevention: z
    .intersection(
      PasswordReusePreventionTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the number of previous passwords that IAM users are prevented from reusing.</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>0</code>. The result is that IAM users are not prevented from reusing previous passwords.</p>',
        }),
    )
    .exactOptional(),
  HardExpiry: z
    .intersection(
      BooleanObjectTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> Prevents IAM users who are accessing the account via the Amazon Web Services Management Console from setting a new console password after their password has expired. The IAM user cannot access the console until an administrator resets the password.</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that IAM users can change their passwords after they expire and continue to sign in as the user.</p> <note> <p> In the Amazon Web Services Management Console, the custom password policy option <b>Allow users to change their own password</b> gives IAM users permissions to <code>iam:ChangePassword</code> for only their user and to the <code>iam:GetAccountPasswordPolicy</code> action. This option does not attach a permissions policy to each user, rather the permissions are applied at the account-level for all users by IAM. IAM users with <code>iam:ChangePassword</code> permission and active access keys can reset their own expired console password using the CLI or API.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type UpdateAccountPasswordPolicyRequestSchema = z.infer<
  typeof UpdateAccountPasswordPolicyRequestSchema
>

export const UpdateAssumeRolePolicyRequestSchema = z.object({
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the role to update with the new policy.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  PolicyDocument: z.intersection(
    PolicyDocumentTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The policy that grants an entity permission to assume the role.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
  ),
})

export type UpdateAssumeRolePolicyRequestSchema = z.infer<
  typeof UpdateAssumeRolePolicyRequestSchema
>

export const UpdateGroupRequestSchema = z.object({
  GroupName: z.intersection(
    GroupNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Name of the IAM group to update. If you\'re changing the name of the group, this is the original name.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  NewPath: z
    .intersection(
      PathTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>New path for the IAM group. Only include this if changing the group\'s path.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
    )
    .exactOptional(),
  NewGroupName: z
    .intersection(
      GroupNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>New name for the IAM group. Only include this if changing the group\'s name.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateGroupRequestSchema = z.infer<typeof UpdateGroupRequestSchema>

export const UpdateLoginProfileRequestSchema = z.object({
  UserName: z.intersection(
    UserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the user whose password you want to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  Password: z
    .intersection(
      PasswordTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The new password for the specified IAM user.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul> <p>However, the format can be further restricted by the account administrator by setting a password policy on the Amazon Web Services account. For more information, see <a>UpdateAccountPasswordPolicy</a>.</p>',
        }),
    )
    .exactOptional(),
  PasswordResetRequired: z
    .intersection(
      BooleanObjectTypeSchema,
      z
        .any()
        .meta({
          description:
            'Allows this new password to be used only once by requiring the specified IAM user to set a new password on next sign-in.',
        }),
    )
    .exactOptional(),
})

export type UpdateLoginProfileRequestSchema = z.infer<typeof UpdateLoginProfileRequestSchema>

export const UpdateOpenIDConnectProviderThumbprintRequestSchema = z.object({
  OpenIDConnectProviderArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM OIDC provider resource object for which you want to update the thumbprint. You can get a list of OIDC provider ARNs by using the <a>ListOpenIDConnectProviders</a> operation.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
  ThumbprintList: z.intersection(
    ThumbprintListTypeSchema,
    z
      .any()
      .meta({
        description:
          'A list of certificate thumbprints that are associated with the specified IAM OpenID Connect provider. For more information, see <a>CreateOpenIDConnectProvider</a>. ',
      }),
  ),
})

export type UpdateOpenIDConnectProviderThumbprintRequestSchema = z.infer<
  typeof UpdateOpenIDConnectProviderThumbprintRequestSchema
>

export const UpdateRoleDescriptionRequestSchema = z.object({
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z.any().meta({ description: 'The name of the role that you want to modify.' }),
  ),
  Description: z.intersection(
    RoleDescriptionTypeSchema,
    z
      .any()
      .meta({ description: 'The new description that you want to apply to the specified role.' }),
  ),
})

export type UpdateRoleDescriptionRequestSchema = z.infer<typeof UpdateRoleDescriptionRequestSchema>

export const UpdateRoleRequestSchema = z.object({
  RoleName: z.intersection(
    RoleNameTypeSchema,
    z.any().meta({ description: 'The name of the role that you want to modify.' }),
  ),
  Description: z
    .intersection(
      RoleDescriptionTypeSchema,
      z
        .any()
        .meta({ description: 'The new description that you want to apply to the specified role.' }),
    )
    .exactOptional(),
  MaxSessionDuration: z
    .intersection(
      RoleMaxSessionDurationTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum session duration (in seconds) that you want to set for the specified role. If you do not specify a value for this setting, the default value of one hour is applied. This setting can have a value from 1 hour to 12 hours.</p> <p>Anyone who assumes the role from the CLI or API can use the <code>DurationSeconds</code> API parameter or the <code>duration-seconds</code> CLI parameter to request a longer session. The <code>MaxSessionDuration</code> setting determines the maximum duration that can be requested using the <code>DurationSeconds</code> parameter. If users don\'t specify a value for the <code>DurationSeconds</code> parameter, their security credentials are valid for one hour by default. This applies when you use the <code>AssumeRole*</code> API operations or the <code>assume-role*</code> CLI operations but does not apply when you use those operations to create a console URL. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use.html">Using IAM roles</a> in the <i>IAM User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateRoleRequestSchema = z.infer<typeof UpdateRoleRequestSchema>

export const UpdateSAMLProviderRequestSchema = z.object({
  SAMLMetadataDocument: z.intersection(
    SAMLMetadataDocumentTypeSchema,
    z
      .any()
      .meta({
        description:
          "An XML document generated by an identity provider (IdP) that supports SAML 2.0. The document includes the issuer's name, expiration information, and keys that can be used to validate the SAML authentication response (assertions) that are received from the IdP. You must generate the metadata document using the identity management software that is used as your organization's IdP.",
      }),
  ),
  SAMLProviderArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the SAML provider to update.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
  ),
})

export type UpdateSAMLProviderRequestSchema = z.infer<typeof UpdateSAMLProviderRequestSchema>

export const UpdateSSHPublicKeyRequestSchema = z.object({
  UserName: z.intersection(
    UserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM user associated with the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  SSHPublicKeyId: z.intersection(
    PublicKeyIdTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier for the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      }),
  ),
  Status: z.intersection(
    StatusTypeSchema,
    z
      .any()
      .meta({
        description:
          'The status to assign to the SSH public key. <code>Active</code> means that the key can be used for authentication with an CodeCommit repository. <code>Inactive</code> means that the key cannot be used.',
      }),
  ),
})

export type UpdateSSHPublicKeyRequestSchema = z.infer<typeof UpdateSSHPublicKeyRequestSchema>

export const UpdateServerCertificateRequestSchema = z.object({
  ServerCertificateName: z.intersection(
    ServerCertificateNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the server certificate that you want to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  NewPath: z
    .intersection(
      PathTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The new path for the server certificate. Include this only if you are updating the server certificate\'s path.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
    )
    .exactOptional(),
  NewServerCertificateName: z
    .intersection(
      ServerCertificateNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The new name for the server certificate. Include this only if you are updating the server certificate\'s name. The name of the certificate cannot contain any spaces.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateServerCertificateRequestSchema = z.infer<
  typeof UpdateServerCertificateRequestSchema
>

export const UpdateServiceSpecificCredentialRequestSchema = z.object({
  UserName: z
    .intersection(
      UserNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the IAM user associated with the service-specific credential. If you do not specify this value, then the operation assumes the user whose credentials are used to call the operation.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
    )
    .exactOptional(),
  ServiceSpecificCredentialId: z.intersection(
    ServiceSpecificCredentialIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier of the service-specific credential.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      }),
  ),
  Status: z.intersection(
    StatusTypeSchema,
    z.any().meta({ description: 'The status to be assigned to the service-specific credential.' }),
  ),
})

export type UpdateServiceSpecificCredentialRequestSchema = z.infer<
  typeof UpdateServiceSpecificCredentialRequestSchema
>

export const UpdateSigningCertificateRequestSchema = z.object({
  UserName: z
    .intersection(
      ExistingUserNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the IAM user the signing certificate belongs to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
    )
    .exactOptional(),
  CertificateId: z.intersection(
    CertificateIdTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the signing certificate you want to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      }),
  ),
  Status: z.intersection(
    StatusTypeSchema,
    z
      .any()
      .meta({
        description:
          ' The status you want to assign to the certificate. <code>Active</code> means that the certificate can be used for programmatic calls to Amazon Web Services <code>Inactive</code> means that the certificate cannot be used.',
      }),
  ),
})

export type UpdateSigningCertificateRequestSchema = z.infer<
  typeof UpdateSigningCertificateRequestSchema
>

export const UpdateUserRequestSchema = z.object({
  UserName: z.intersection(
    ExistingUserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Name of the user to update. If you\'re changing the name of the user, this is the original user name.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  NewPath: z
    .intersection(
      PathTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>New path for the IAM user. Include this parameter only if you\'re changing the user\'s path.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
    )
    .exactOptional(),
  NewUserName: z
    .intersection(
      UserNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>New name for the user. Include this parameter only if you\'re changing the user\'s name.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateUserRequestSchema = z.infer<typeof UpdateUserRequestSchema>

export const UploadSSHPublicKeyRequestSchema = z.object({
  UserName: z.intersection(
    UserNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the IAM user to associate the SSH public key with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  SSHPublicKeyBody: z.intersection(
    PublicKeyMaterialTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The SSH public key. The public key must be encoded in ssh-rsa format or PEM format. The minimum bit-length of the public key is 2048 bits. For example, you can generate a 2048-bit key, and the resulting PEM file is 1679 bytes long.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
  ),
})

export type UploadSSHPublicKeyRequestSchema = z.infer<typeof UploadSSHPublicKeyRequestSchema>

export const PrivateKeyTypeSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .min(1)
  .max(16384)

export type PrivateKeyTypeSchema = z.infer<typeof PrivateKeyTypeSchema>

export const UploadServerCertificateRequestSchema = z.object({
  Path: z
    .intersection(
      PathTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The path for the server certificate. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/). This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p> <note> <p> If you are uploading a server certificate specifically for use with Amazon CloudFront distributions, you must specify a path using the <code>path</code> parameter. The path must begin with <code>/cloudfront</code> and must include a trailing slash (for example, <code>/cloudfront/test/</code>).</p> </note>',
        }),
    )
    .exactOptional(),
  ServerCertificateName: z.intersection(
    ServerCertificateNameTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name for the server certificate. Do not include the path in this value. The name of the certificate cannot contain any spaces.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
  ),
  CertificateBody: z.intersection(
    CertificateBodyTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The contents of the public key certificate in PEM-encoded format.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
  ),
  PrivateKey: z.intersection(
    PrivateKeyTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The contents of the private key in PEM-encoded format.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
  ),
  CertificateChain: z
    .intersection(
      CertificateChainTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The contents of the certificate chain. This is typically a concatenation of the PEM-encoded public key certificates of the chain.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of tags that you want to attach to the new IAM server certificate resource. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type UploadServerCertificateRequestSchema = z.infer<
  typeof UploadServerCertificateRequestSchema
>

export const UploadSigningCertificateRequestSchema = z.object({
  UserName: z
    .intersection(
      ExistingUserNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the user the signing certificate is for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
    )
    .exactOptional(),
  CertificateBody: z.intersection(
    CertificateBodyTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The contents of the signing certificate.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
  ),
})

export type UploadSigningCertificateRequestSchema = z.infer<
  typeof UploadSigningCertificateRequestSchema
>

export const SummaryKeyTypeSchema = z.enum([
  'Users',
  'UsersQuota',
  'Groups',
  'GroupsQuota',
  'ServerCertificates',
  'ServerCertificatesQuota',
  'UserPolicySizeQuota',
  'GroupPolicySizeQuota',
  'GroupsPerUserQuota',
  'SigningCertificatesPerUserQuota',
  'AccessKeysPerUserQuota',
  'MFADevices',
  'MFADevicesInUse',
  'AccountMFAEnabled',
  'AccountAccessKeysPresent',
  'AccountSigningCertificatesPresent',
  'AttachedPoliciesPerGroupQuota',
  'AttachedPoliciesPerRoleQuota',
  'AttachedPoliciesPerUserQuota',
  'Policies',
  'PoliciesQuota',
  'PolicySizeQuota',
  'PolicyVersionsInUse',
  'PolicyVersionsInUseQuota',
  'VersionsPerPolicyQuota',
  'GlobalEndpointTokenVersion',
])

export type SummaryKeyTypeSchema = z.infer<typeof SummaryKeyTypeSchema>
