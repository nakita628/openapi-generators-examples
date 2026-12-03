import * as v from 'valibot'

export const AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema = v.partial(
  v.object({}),
)

export type AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema = v.InferOutput<
  typeof AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema
>

export const InstanceArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::instance\/(sso)?ins-[a-zA-Z0-9-.]{16}/,
  ),
  v.minCodePoints(10),
  v.maxCodePoints(1224),
)

export type InstanceArnSchema = v.InferOutput<typeof InstanceArnSchema>

export const PermissionSetArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::permissionSet\/(sso)?ins-[a-zA-Z0-9-.]{16}\/ps-[a-zA-Z0-9-.\/]{16}/,
  ),
  v.minCodePoints(10),
  v.maxCodePoints(1224),
)

export type PermissionSetArnSchema = v.InferOutput<typeof PermissionSetArnSchema>

export const ManagedPolicyNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w+=,.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ManagedPolicyNameSchema = v.InferOutput<typeof ManagedPolicyNameSchema>

export const ManagedPolicyPathSchema = v.pipe(
  v.string(),
  v.regex(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type ManagedPolicyPathSchema = v.InferOutput<typeof ManagedPolicyPathSchema>

export const CustomerManagedPolicyReferenceSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ManagedPolicyNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the IAM policy that you have configured in each account where you want to deploy your permission set.',
        ),
      ),
    ]),
    Path: v.optional(
      v.intersect([
        ManagedPolicyPathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path to the IAM policy that you have configured in each account where you want to deploy your permission set. The default is <code>/</code>. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-friendly-names">Friendly names and paths</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
  ),
)

export type CustomerManagedPolicyReferenceSchema = v.InferOutput<
  typeof CustomerManagedPolicyReferenceSchema
>

export const AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
      ),
    ),
  ]),
  PermissionSetArn: v.intersect([
    PermissionSetArnSchema,
    v.pipe(v.any(), v.description('The ARN of the <code>PermissionSet</code>.')),
  ]),
  CustomerManagedPolicyReference: v.intersect([
    CustomerManagedPolicyReferenceSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
      ),
    ),
  ]),
})

export type AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema = v.InferOutput<
  typeof AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerExceptionSchema = v.InferOutput<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededExceptionSchema = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingExceptionSchema = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationExceptionSchema = v.InferOutput<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedExceptionSchema = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictExceptionSchema = v.InferOutput<typeof ConflictExceptionSchema>

export const AttachManagedPolicyToPermissionSetResponseSchema = v.partial(v.object({}))

export type AttachManagedPolicyToPermissionSetResponseSchema = v.InferOutput<
  typeof AttachManagedPolicyToPermissionSetResponseSchema
>

export const ManagedPolicyArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):iam::aws:policy\/[\p{L}\p{M}\p{Z}\p{S}\p{N}\p{P}]+/u,
  ),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type ManagedPolicyArnSchema = v.InferOutput<typeof ManagedPolicyArnSchema>

export const AttachManagedPolicyToPermissionSetRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  PermissionSetArn: v.intersect([
    PermissionSetArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the <a>PermissionSet</a> that the managed policy should be attached to.',
      ),
    ),
  ]),
  ManagedPolicyArn: v.intersect([
    ManagedPolicyArnSchema,
    v.pipe(
      v.any(),
      v.description('The AWS managed policy ARN to be attached to a permission set.'),
    ),
  ]),
})

export type AttachManagedPolicyToPermissionSetRequestSchema = v.InferOutput<
  typeof AttachManagedPolicyToPermissionSetRequestSchema
>

export const StatusValuesSchema = v.picklist(['IN_PROGRESS', 'FAILED', 'SUCCEEDED'])

export type StatusValuesSchema = v.InferOutput<typeof StatusValuesSchema>

export const UUIdSchema = v.pipe(
  v.string(),
  v.regex(/\b[0-9a-f]{8}\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\b[0-9a-f]{12}\b/),
  v.codePoints(36),
)

export type UUIdSchema = v.InferOutput<typeof UUIdSchema>

export const ReasonSchema = v.pipe(v.string(), v.regex(/[\p{L}\p{M}\p{Z}\p{S}\p{N}\p{P}]*/u))

export type ReasonSchema = v.InferOutput<typeof ReasonSchema>

export const TargetIdSchema = v.pipe(v.string(), v.regex(/\d{12}/), v.codePoints(12))

export type TargetIdSchema = v.InferOutput<typeof TargetIdSchema>

export const TargetTypeSchema = v.literal('AWS_ACCOUNT')

export type TargetTypeSchema = v.InferOutput<typeof TargetTypeSchema>

export const PrincipalTypeSchema = v.picklist(['USER', 'GROUP'])

export type PrincipalTypeSchema = v.InferOutput<typeof PrincipalTypeSchema>

export const PrincipalIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(47),
)

export type PrincipalIdSchema = v.InferOutput<typeof PrincipalIdSchema>

export const DateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateSchema = v.InferOutput<typeof DateSchema>

export const AccountAssignmentOperationStatusSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        StatusValuesSchema,
        v.pipe(v.any(), v.description('The status of the permission set provisioning process.')),
      ]),
      RequestId: v.intersect([
        UUIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for tracking the request operation that is generated by the universally unique identifier (UUID) workflow.',
          ),
        ),
      ]),
      FailureReason: v.intersect([
        ReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message that contains an error or exception in case of an operation failure.',
          ),
        ),
      ]),
      TargetId: v.intersect([
        TargetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'TargetID is an AWS account identifier, typically a 10-12 digit string (For example, 123456789012).',
          ),
        ),
      ]),
      TargetType: v.intersect([
        TargetTypeSchema,
        v.pipe(v.any(), v.description('The entity type for which the assignment will be created.')),
      ]),
      PermissionSetArn: v.intersect([
        PermissionSetArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the permission set. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
          ),
        ),
      ]),
      PrincipalType: v.intersect([
        PrincipalTypeSchema,
        v.pipe(v.any(), v.description('The entity type for which the assignment will be created.')),
      ]),
      PrincipalId: v.intersect([
        PrincipalIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about PrincipalIds in IAM Identity Center, see the <a href="/singlesignon/latest/IdentityStoreAPIReference/welcome.html">IAM Identity Center Identity Store API Reference</a>.',
          ),
        ),
      ]),
      CreatedDate: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date that the permission set was created.')),
      ]),
    }),
  ),
  v.description(
    'The status of the creation or deletion operation of an assignment that a principal needs to access an account.',
  ),
)

export type AccountAssignmentOperationStatusSchema = v.InferOutput<
  typeof AccountAssignmentOperationStatusSchema
>

export const CreateAccountAssignmentResponseSchema = v.partial(
  v.object({
    AccountAssignmentCreationStatus: v.intersect([
      AccountAssignmentOperationStatusSchema,
      v.pipe(
        v.any(),
        v.description('The status object for the account assignment creation operation.'),
      ),
    ]),
  }),
)

export type CreateAccountAssignmentResponseSchema = v.InferOutput<
  typeof CreateAccountAssignmentResponseSchema
>

export const CreateAccountAssignmentRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  TargetId: v.intersect([
    TargetIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'TargetID is an AWS account identifier, typically a 10-12 digit string (For example, 123456789012).',
      ),
    ),
  ]),
  TargetType: v.intersect([
    TargetTypeSchema,
    v.pipe(v.any(), v.description('The entity type for which the assignment will be created.')),
  ]),
  PermissionSetArn: v.intersect([
    PermissionSetArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the permission set that the admin wants to grant the principal access to.',
      ),
    ),
  ]),
  PrincipalType: v.intersect([
    PrincipalTypeSchema,
    v.pipe(v.any(), v.description('The entity type for which the assignment will be created.')),
  ]),
  PrincipalId: v.intersect([
    PrincipalIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about PrincipalIds in IAM Identity Center, see the <a href="/singlesignon/latest/IdentityStoreAPIReference/welcome.html">IAM Identity Center Identity Store API Reference</a>.',
      ),
    ),
  ]),
})

export type CreateAccountAssignmentRequestSchema = v.InferOutput<
  typeof CreateAccountAssignmentRequestSchema
>

export const CreateInstanceAccessControlAttributeConfigurationResponseSchema = v.partial(
  v.object({}),
)

export type CreateInstanceAccessControlAttributeConfigurationResponseSchema = v.InferOutput<
  typeof CreateInstanceAccessControlAttributeConfigurationResponseSchema
>

export const AccessControlAttributeKeySchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type AccessControlAttributeKeySchema = v.InferOutput<typeof AccessControlAttributeKeySchema>

export const AccessControlAttributeValueSourceSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@\[\]\{\}\$\\"]*/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type AccessControlAttributeValueSourceSchema = v.InferOutput<
  typeof AccessControlAttributeValueSourceSchema
>

export const AccessControlAttributeValueSourceListSchema = v.pipe(
  v.array(AccessControlAttributeValueSourceSchema),
  v.length(1),
)

export type AccessControlAttributeValueSourceListSchema = v.InferOutput<
  typeof AccessControlAttributeValueSourceListSchema
>

export const AccessControlAttributeValueSchema = v.pipe(
  v.object({
    Source: v.intersect([
      AccessControlAttributeValueSourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identity source to use when mapping a specified attribute to IAM Identity Center.',
        ),
      ),
    ]),
  }),
  v.description(
    'The value used for mapping a specified attribute to an identity source. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/attributemappingsconcept.html">Attribute mappings</a> in the <i>IAM Identity Center User Guide</i>.',
  ),
)

export type AccessControlAttributeValueSchema = v.InferOutput<
  typeof AccessControlAttributeValueSchema
>

export const AccessControlAttributeSchema = v.pipe(
  v.object({
    Key: v.intersect([
      AccessControlAttributeKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the attribute associated with your identities in your identity source. This is used to map a specified attribute in your identity source with an attribute in IAM Identity Center.',
        ),
      ),
    ]),
    Value: v.intersect([
      AccessControlAttributeValueSchema,
      v.pipe(
        v.any(),
        v.description('The value used for mapping a specified attribute to an identity source.'),
      ),
    ]),
  }),
  v.description(
    'These are IAM Identity Center identity store attributes that you can configure for use in attributes-based access control (ABAC). You can create permissions policies that determine who can access your AWS resources based upon the configured attribute values. When you enable ABAC and specify <code>AccessControlAttributes</code>, IAM Identity Center passes the attribute values of the authenticated user into IAM for use in policy evaluation.',
  ),
)

export type AccessControlAttributeSchema = v.InferOutput<typeof AccessControlAttributeSchema>

export const AccessControlAttributeListSchema = v.pipe(
  v.array(AccessControlAttributeSchema),
  v.minLength(0),
  v.maxLength(50),
)

export type AccessControlAttributeListSchema = v.InferOutput<
  typeof AccessControlAttributeListSchema
>

export const InstanceAccessControlAttributeConfigurationSchema = v.pipe(
  v.object({
    AccessControlAttributes: v.intersect([
      AccessControlAttributeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Lists the attributes that are configured for ABAC in the specified IAM Identity Center instance.',
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies the attributes to add to your attribute-based access control (ABAC) configuration.',
  ),
)

export type InstanceAccessControlAttributeConfigurationSchema = v.InferOutput<
  typeof InstanceAccessControlAttributeConfigurationSchema
>

export const CreateInstanceAccessControlAttributeConfigurationRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed.',
      ),
    ),
  ]),
  InstanceAccessControlAttributeConfiguration: v.intersect([
    InstanceAccessControlAttributeConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the IAM Identity Center identity store attributes to add to your ABAC configuration. When using an external identity provider as an identity source, you can pass attributes through the SAML assertion. Doing so provides an alternative to configuring attributes from the IAM Identity Center identity store. If a SAML assertion passes any of these attributes, IAM Identity Center will replace the attribute value with the value from the IAM Identity Center identity store.',
      ),
    ),
  ]),
})

export type CreateInstanceAccessControlAttributeConfigurationRequestSchema = v.InferOutput<
  typeof CreateInstanceAccessControlAttributeConfigurationRequestSchema
>

export const PermissionSetNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w+=,.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type PermissionSetNameSchema = v.InferOutput<typeof PermissionSetNameSchema>

export const PermissionSetDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A0-\u00FF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(700),
)

export type PermissionSetDescriptionSchema = v.InferOutput<typeof PermissionSetDescriptionSchema>

export const DurationSchema = v.pipe(
  v.string(),
  v.regex(
    /^(-?)P(?=\d|T\d)(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)([DW]))?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?)?$/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type DurationSchema = v.InferOutput<typeof DurationSchema>

export const RelayStateSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9&$@#\\\/%?=~\-_'"|!:,.;*+\[\]\ \(\)\{\}]+/),
  v.minCodePoints(1),
  v.maxCodePoints(240),
)

export type RelayStateSchema = v.InferOutput<typeof RelayStateSchema>

export const PermissionSetSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        PermissionSetNameSchema,
        v.pipe(v.any(), v.description('The name of the permission set.')),
      ]),
      PermissionSetArn: v.intersect([
        PermissionSetArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the permission set. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
          ),
        ),
      ]),
      Description: v.intersect([
        PermissionSetDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the <a>PermissionSet</a>.')),
      ]),
      CreatedDate: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date that the permission set was created.')),
      ]),
      SessionDuration: v.intersect([
        DurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The length of time that the application user sessions are valid for in the ISO-8601 standard.',
          ),
        ),
      ]),
      RelayState: v.intersect([
        RelayStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Used to redirect users within the application during the federation authentication process.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An entity that contains IAM policies.'),
)

export type PermissionSetSchema = v.InferOutput<typeof PermissionSetSchema>

export const CreatePermissionSetResponseSchema = v.partial(
  v.object({
    PermissionSet: v.intersect([
      PermissionSetSchema,
      v.pipe(v.any(), v.description('Defines the level of access on an AWS account.')),
    ]),
  }),
)

export type CreatePermissionSetResponseSchema = v.InferOutput<
  typeof CreatePermissionSetResponseSchema
>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The key for the tag.'))]),
    Value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The value of the tag.'))]),
  }),
  v.description(
    'A set of key-value pairs that are used to manage the resource. Tags can only be applied to permission sets and cannot be applied to corresponding roles that IAM Identity Center creates in AWS accounts.',
  ),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(50))

export type TagListSchema = v.InferOutput<typeof TagListSchema>

export const CreatePermissionSetRequestSchema = v.object({
  Name: v.intersect([
    PermissionSetNameSchema,
    v.pipe(v.any(), v.description('The name of the <a>PermissionSet</a>.')),
  ]),
  Description: v.optional(
    v.intersect([
      PermissionSetDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the <a>PermissionSet</a>.')),
    ]),
  ),
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  SessionDuration: v.optional(
    v.intersect([
      DurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The length of time that the application user sessions are valid in the ISO-8601 standard.',
        ),
      ),
    ]),
  ),
  RelayState: v.optional(
    v.intersect([
      RelayStateSchema,
      v.pipe(
        v.any(),
        v.description(
          'Used to redirect users within the application during the federation authentication process.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to attach to the new <a>PermissionSet</a>.')),
    ]),
  ),
})

export type CreatePermissionSetRequestSchema = v.InferOutput<
  typeof CreatePermissionSetRequestSchema
>

export const DeleteAccountAssignmentResponseSchema = v.partial(
  v.object({
    AccountAssignmentDeletionStatus: v.intersect([
      AccountAssignmentOperationStatusSchema,
      v.pipe(
        v.any(),
        v.description('The status object for the account assignment deletion operation.'),
      ),
    ]),
  }),
)

export type DeleteAccountAssignmentResponseSchema = v.InferOutput<
  typeof DeleteAccountAssignmentResponseSchema
>

export const DeleteAccountAssignmentRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  TargetId: v.intersect([
    TargetIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'TargetID is an AWS account identifier, typically a 10-12 digit string (For example, 123456789012).',
      ),
    ),
  ]),
  TargetType: v.intersect([
    TargetTypeSchema,
    v.pipe(v.any(), v.description('The entity type for which the assignment will be deleted.')),
  ]),
  PermissionSetArn: v.intersect([
    PermissionSetArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the permission set that will be used to remove access.'),
    ),
  ]),
  PrincipalType: v.intersect([
    PrincipalTypeSchema,
    v.pipe(v.any(), v.description('The entity type for which the assignment will be deleted.')),
  ]),
  PrincipalId: v.intersect([
    PrincipalIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about PrincipalIds in IAM Identity Center, see the <a href="/singlesignon/latest/IdentityStoreAPIReference/welcome.html">IAM Identity Center Identity Store API Reference</a>.',
      ),
    ),
  ]),
})

export type DeleteAccountAssignmentRequestSchema = v.InferOutput<
  typeof DeleteAccountAssignmentRequestSchema
>

export const DeleteInlinePolicyFromPermissionSetResponseSchema = v.partial(v.object({}))

export type DeleteInlinePolicyFromPermissionSetResponseSchema = v.InferOutput<
  typeof DeleteInlinePolicyFromPermissionSetResponseSchema
>

export const DeleteInlinePolicyFromPermissionSetRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  PermissionSetArn: v.intersect([
    PermissionSetArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the permission set that will be used to remove access.'),
    ),
  ]),
})

export type DeleteInlinePolicyFromPermissionSetRequestSchema = v.InferOutput<
  typeof DeleteInlinePolicyFromPermissionSetRequestSchema
>

export const DeleteInstanceAccessControlAttributeConfigurationResponseSchema = v.partial(
  v.object({}),
)

export type DeleteInstanceAccessControlAttributeConfigurationResponseSchema = v.InferOutput<
  typeof DeleteInstanceAccessControlAttributeConfigurationResponseSchema
>

export const DeleteInstanceAccessControlAttributeConfigurationRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed.',
      ),
    ),
  ]),
})

export type DeleteInstanceAccessControlAttributeConfigurationRequestSchema = v.InferOutput<
  typeof DeleteInstanceAccessControlAttributeConfigurationRequestSchema
>

export const DeletePermissionSetResponseSchema = v.partial(v.object({}))

export type DeletePermissionSetResponseSchema = v.InferOutput<
  typeof DeletePermissionSetResponseSchema
>

export const DeletePermissionSetRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  PermissionSetArn: v.intersect([
    PermissionSetArnSchema,
    v.pipe(v.any(), v.description('The ARN of the permission set that should be deleted.')),
  ]),
})

export type DeletePermissionSetRequestSchema = v.InferOutput<
  typeof DeletePermissionSetRequestSchema
>

export const DeletePermissionsBoundaryFromPermissionSetResponseSchema = v.partial(v.object({}))

export type DeletePermissionsBoundaryFromPermissionSetResponseSchema = v.InferOutput<
  typeof DeletePermissionsBoundaryFromPermissionSetResponseSchema
>

export const DeletePermissionsBoundaryFromPermissionSetRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
      ),
    ),
  ]),
  PermissionSetArn: v.intersect([
    PermissionSetArnSchema,
    v.pipe(v.any(), v.description('The ARN of the <code>PermissionSet</code>.')),
  ]),
})

export type DeletePermissionsBoundaryFromPermissionSetRequestSchema = v.InferOutput<
  typeof DeletePermissionsBoundaryFromPermissionSetRequestSchema
>

export const DescribeAccountAssignmentCreationStatusResponseSchema = v.partial(
  v.object({
    AccountAssignmentCreationStatus: v.intersect([
      AccountAssignmentOperationStatusSchema,
      v.pipe(
        v.any(),
        v.description('The status object for the account assignment creation operation.'),
      ),
    ]),
  }),
)

export type DescribeAccountAssignmentCreationStatusResponseSchema = v.InferOutput<
  typeof DescribeAccountAssignmentCreationStatusResponseSchema
>

export const DescribeAccountAssignmentCreationStatusRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  AccountAssignmentCreationRequestId: v.intersect([
    UUIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier that is used to track the request operation progress.'),
    ),
  ]),
})

export type DescribeAccountAssignmentCreationStatusRequestSchema = v.InferOutput<
  typeof DescribeAccountAssignmentCreationStatusRequestSchema
>

export const DescribeAccountAssignmentDeletionStatusResponseSchema = v.partial(
  v.object({
    AccountAssignmentDeletionStatus: v.intersect([
      AccountAssignmentOperationStatusSchema,
      v.pipe(
        v.any(),
        v.description('The status object for the account assignment deletion operation.'),
      ),
    ]),
  }),
)

export type DescribeAccountAssignmentDeletionStatusResponseSchema = v.InferOutput<
  typeof DescribeAccountAssignmentDeletionStatusResponseSchema
>

export const DescribeAccountAssignmentDeletionStatusRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  AccountAssignmentDeletionRequestId: v.intersect([
    UUIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier that is used to track the request operation progress.'),
    ),
  ]),
})

export type DescribeAccountAssignmentDeletionStatusRequestSchema = v.InferOutput<
  typeof DescribeAccountAssignmentDeletionStatusRequestSchema
>

export const InstanceAccessControlAttributeConfigurationStatusSchema = v.picklist([
  'ENABLED',
  'CREATION_IN_PROGRESS',
  'CREATION_FAILED',
])

export type InstanceAccessControlAttributeConfigurationStatusSchema = v.InferOutput<
  typeof InstanceAccessControlAttributeConfigurationStatusSchema
>

export const InstanceAccessControlAttributeConfigurationStatusReasonSchema = v.string()

export type InstanceAccessControlAttributeConfigurationStatusReasonSchema = v.InferOutput<
  typeof InstanceAccessControlAttributeConfigurationStatusReasonSchema
>

export const DescribeInstanceAccessControlAttributeConfigurationResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      InstanceAccessControlAttributeConfigurationStatusSchema,
      v.pipe(v.any(), v.description('The status of the attribute configuration process.')),
    ]),
    StatusReason: v.intersect([
      InstanceAccessControlAttributeConfigurationStatusReasonSchema,
      v.pipe(
        v.any(),
        v.description('Provides more details about the current status of the specified attribute.'),
      ),
    ]),
    InstanceAccessControlAttributeConfiguration: v.intersect([
      InstanceAccessControlAttributeConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Gets the list of IAM Identity Center identity store attributes that have been added to your ABAC configuration.',
        ),
      ),
    ]),
  }),
)

export type DescribeInstanceAccessControlAttributeConfigurationResponseSchema = v.InferOutput<
  typeof DescribeInstanceAccessControlAttributeConfigurationResponseSchema
>

export const DescribeInstanceAccessControlAttributeConfigurationRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed.',
      ),
    ),
  ]),
})

export type DescribeInstanceAccessControlAttributeConfigurationRequestSchema = v.InferOutput<
  typeof DescribeInstanceAccessControlAttributeConfigurationRequestSchema
>

export const DescribePermissionSetResponseSchema = v.partial(
  v.object({
    PermissionSet: v.intersect([
      PermissionSetSchema,
      v.pipe(v.any(), v.description('Describes the level of access on an AWS account.')),
    ]),
  }),
)

export type DescribePermissionSetResponseSchema = v.InferOutput<
  typeof DescribePermissionSetResponseSchema
>

export const DescribePermissionSetRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  PermissionSetArn: v.intersect([
    PermissionSetArnSchema,
    v.pipe(v.any(), v.description('The ARN of the permission set. ')),
  ]),
})

export type DescribePermissionSetRequestSchema = v.InferOutput<
  typeof DescribePermissionSetRequestSchema
>

export const AccountIdSchema = v.pipe(v.string(), v.regex(/\d{12}/), v.codePoints(12))

export type AccountIdSchema = v.InferOutput<typeof AccountIdSchema>

export const PermissionSetProvisioningStatusSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        StatusValuesSchema,
        v.pipe(v.any(), v.description('The status of the permission set provisioning process.')),
      ]),
      RequestId: v.intersect([
        UUIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for tracking the request operation that is generated by the universally unique identifier (UUID) workflow.',
          ),
        ),
      ]),
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the AWS account from which to list the assignments.'),
        ),
      ]),
      PermissionSetArn: v.intersect([
        PermissionSetArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the permission set that is being provisioned. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
          ),
        ),
      ]),
      FailureReason: v.intersect([
        ReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message that contains an error or exception in case of an operation failure.',
          ),
        ),
      ]),
      CreatedDate: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date that the permission set was created.')),
      ]),
    }),
  ),
  v.description(
    'A structure that is used to provide the status of the provisioning operation for a specified permission set.',
  ),
)

export type PermissionSetProvisioningStatusSchema = v.InferOutput<
  typeof PermissionSetProvisioningStatusSchema
>

export const DescribePermissionSetProvisioningStatusResponseSchema = v.partial(
  v.object({
    PermissionSetProvisioningStatus: v.intersect([
      PermissionSetProvisioningStatusSchema,
      v.pipe(
        v.any(),
        v.description('The status object for the permission set provisioning operation.'),
      ),
    ]),
  }),
)

export type DescribePermissionSetProvisioningStatusResponseSchema = v.InferOutput<
  typeof DescribePermissionSetProvisioningStatusResponseSchema
>

export const DescribePermissionSetProvisioningStatusRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  ProvisionPermissionSetRequestId: v.intersect([
    UUIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier that is provided by the <a>ProvisionPermissionSet</a> call to retrieve the current status of the provisioning workflow.',
      ),
    ),
  ]),
})

export type DescribePermissionSetProvisioningStatusRequestSchema = v.InferOutput<
  typeof DescribePermissionSetProvisioningStatusRequestSchema
>

export const DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema = v.partial(
  v.object({}),
)

export type DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema = v.InferOutput<
  typeof DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema
>

export const DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
      ),
    ),
  ]),
  PermissionSetArn: v.intersect([
    PermissionSetArnSchema,
    v.pipe(v.any(), v.description('The ARN of the <code>PermissionSet</code>.')),
  ]),
  CustomerManagedPolicyReference: v.intersect([
    CustomerManagedPolicyReferenceSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
      ),
    ),
  ]),
})

export type DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema = v.InferOutput<
  typeof DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema
>

export const DetachManagedPolicyFromPermissionSetResponseSchema = v.partial(v.object({}))

export type DetachManagedPolicyFromPermissionSetResponseSchema = v.InferOutput<
  typeof DetachManagedPolicyFromPermissionSetResponseSchema
>

export const DetachManagedPolicyFromPermissionSetRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  PermissionSetArn: v.intersect([
    PermissionSetArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the <a>PermissionSet</a> from which the policy should be detached.',
      ),
    ),
  ]),
  ManagedPolicyArn: v.intersect([
    ManagedPolicyArnSchema,
    v.pipe(
      v.any(),
      v.description('The AWS managed policy ARN to be detached from a permission set.'),
    ),
  ]),
})

export type DetachManagedPolicyFromPermissionSetRequestSchema = v.InferOutput<
  typeof DetachManagedPolicyFromPermissionSetRequestSchema
>

export const PermissionSetPolicyDocumentSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(10240),
)

export type PermissionSetPolicyDocumentSchema = v.InferOutput<
  typeof PermissionSetPolicyDocumentSchema
>

export const GetInlinePolicyForPermissionSetResponseSchema = v.partial(
  v.object({
    InlinePolicy: v.intersect([
      PermissionSetPolicyDocumentSchema,
      v.pipe(v.any(), v.description('The inline policy that is attached to the permission set.')),
    ]),
  }),
)

export type GetInlinePolicyForPermissionSetResponseSchema = v.InferOutput<
  typeof GetInlinePolicyForPermissionSetResponseSchema
>

export const GetInlinePolicyForPermissionSetRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  PermissionSetArn: v.intersect([
    PermissionSetArnSchema,
    v.pipe(v.any(), v.description('The ARN of the permission set.')),
  ]),
})

export type GetInlinePolicyForPermissionSetRequestSchema = v.InferOutput<
  typeof GetInlinePolicyForPermissionSetRequestSchema
>

export const PermissionsBoundarySchema = v.pipe(
  v.partial(
    v.object({
      CustomerManagedPolicyReference: v.intersect([
        CustomerManagedPolicyReferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
          ),
        ),
      ]),
      ManagedPolicyArn: v.intersect([
        ManagedPolicyArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS managed policy ARN that you want to attach to a permission set as a permissions boundary.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Specifies the configuration of the AWS managed or customer managed policy that you want to set as a permissions boundary. Specify either <code>CustomerManagedPolicyReference</code> to use the name and path of a customer managed policy, or <code>ManagedPolicyArn</code> to use the ARN of an AWS managed policy. A permissions boundary represents the maximum permissions that any policy can grant your role. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <important> <p>Policies used as permissions boundaries don\'t provide permissions. You must also attach an IAM policy to the role. To learn how the effective permissions for a role are evaluated, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html">IAM JSON policy evaluation logic</a> in the <i>IAM User Guide</i>.</p> </important>',
  ),
)

export type PermissionsBoundarySchema = v.InferOutput<typeof PermissionsBoundarySchema>

export const GetPermissionsBoundaryForPermissionSetResponseSchema = v.partial(
  v.object({
    PermissionsBoundary: v.intersect([
      PermissionsBoundarySchema,
      v.pipe(
        v.any(),
        v.description('The permissions boundary attached to the specified permission set.'),
      ),
    ]),
  }),
)

export type GetPermissionsBoundaryForPermissionSetResponseSchema = v.InferOutput<
  typeof GetPermissionsBoundaryForPermissionSetResponseSchema
>

export const GetPermissionsBoundaryForPermissionSetRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
      ),
    ),
  ]),
  PermissionSetArn: v.intersect([
    PermissionSetArnSchema,
    v.pipe(v.any(), v.description('The ARN of the <code>PermissionSet</code>.')),
  ]),
})

export type GetPermissionsBoundaryForPermissionSetRequestSchema = v.InferOutput<
  typeof GetPermissionsBoundaryForPermissionSetRequestSchema
>

export const AccountAssignmentOperationStatusMetadataSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        StatusValuesSchema,
        v.pipe(v.any(), v.description('The status of the permission set provisioning process.')),
      ]),
      RequestId: v.intersect([
        UUIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for tracking the request operation that is generated by the universally unique identifier (UUID) workflow.',
          ),
        ),
      ]),
      CreatedDate: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date that the permission set was created.')),
      ]),
    }),
  ),
  v.description('Provides information about the <a>AccountAssignment</a> creation request.'),
)

export type AccountAssignmentOperationStatusMetadataSchema = v.InferOutput<
  typeof AccountAssignmentOperationStatusMetadataSchema
>

export const AccountAssignmentOperationStatusListSchema = v.array(
  AccountAssignmentOperationStatusMetadataSchema,
)

export type AccountAssignmentOperationStatusListSchema = v.InferOutput<
  typeof AccountAssignmentOperationStatusListSchema
>

export const TokenSchema = v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9+=\/_]*/), v.maxCodePoints(2048))

export type TokenSchema = v.InferOutput<typeof TokenSchema>

export const ListAccountAssignmentCreationStatusResponseSchema = v.partial(
  v.object({
    AccountAssignmentsCreationStatus: v.intersect([
      AccountAssignmentOperationStatusListSchema,
      v.pipe(
        v.any(),
        v.description('The status object for the account assignment creation operation.'),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  }),
)

export type ListAccountAssignmentCreationStatusResponseSchema = v.InferOutput<
  typeof ListAccountAssignmentCreationStatusResponseSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const OperationStatusFilterSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        StatusValuesSchema,
        v.pipe(
          v.any(),
          v.description('Filters the list operations result based on the status attribute.'),
        ),
      ]),
    }),
  ),
  v.description('Filters he operation status list based on the passed attribute value.'),
)

export type OperationStatusFilterSchema = v.InferOutput<typeof OperationStatusFilterSchema>

export const ListAccountAssignmentCreationStatusRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to display for the assignment.'),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  ),
  Filter: v.optional(
    v.intersect([
      OperationStatusFilterSchema,
      v.pipe(v.any(), v.description('Filters results based on the passed attribute value.')),
    ]),
  ),
})

export type ListAccountAssignmentCreationStatusRequestSchema = v.InferOutput<
  typeof ListAccountAssignmentCreationStatusRequestSchema
>

export const ListAccountAssignmentDeletionStatusResponseSchema = v.partial(
  v.object({
    AccountAssignmentsDeletionStatus: v.intersect([
      AccountAssignmentOperationStatusListSchema,
      v.pipe(
        v.any(),
        v.description('The status object for the account assignment deletion operation.'),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  }),
)

export type ListAccountAssignmentDeletionStatusResponseSchema = v.InferOutput<
  typeof ListAccountAssignmentDeletionStatusResponseSchema
>

export const ListAccountAssignmentDeletionStatusRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to display for the assignment.'),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  ),
  Filter: v.optional(
    v.intersect([
      OperationStatusFilterSchema,
      v.pipe(v.any(), v.description('Filters results based on the passed attribute value.')),
    ]),
  ),
})

export type ListAccountAssignmentDeletionStatusRequestSchema = v.InferOutput<
  typeof ListAccountAssignmentDeletionStatusRequestSchema
>

export const AccountAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('The identifier of the AWS account.')),
      ]),
      PermissionSetArn: v.intersect([
        PermissionSetArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the permission set. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
          ),
        ),
      ]),
      PrincipalType: v.intersect([
        PrincipalTypeSchema,
        v.pipe(v.any(), v.description('The entity type for which the assignment will be created.')),
      ]),
      PrincipalId: v.intersect([
        PrincipalIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about PrincipalIds in IAM Identity Center, see the <a href="/singlesignon/latest/IdentityStoreAPIReference/welcome.html">IAM Identity Center Identity Store API Reference</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>The assignment that indicates a principal's limited access to a specified AWS account with a specified permission set.</p> <note> <p>The term <i>principal</i> here refers to a user or group that is defined in IAM Identity Center.</p> </note>",
  ),
)

export type AccountAssignmentSchema = v.InferOutput<typeof AccountAssignmentSchema>

export const AccountAssignmentListSchema = v.array(AccountAssignmentSchema)

export type AccountAssignmentListSchema = v.InferOutput<typeof AccountAssignmentListSchema>

export const ListAccountAssignmentsResponseSchema = v.partial(
  v.object({
    AccountAssignments: v.intersect([
      AccountAssignmentListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of assignments that match the input AWS account and permission set.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  }),
)

export type ListAccountAssignmentsResponseSchema = v.InferOutput<
  typeof ListAccountAssignmentsResponseSchema
>

export const ListAccountAssignmentsRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  AccountId: v.intersect([
    TargetIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier of the AWS account from which to list the assignments.'),
    ),
  ]),
  PermissionSetArn: v.intersect([
    PermissionSetArnSchema,
    v.pipe(v.any(), v.description('The ARN of the permission set from which to list assignments.')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to display for the assignment.'),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  ),
})

export type ListAccountAssignmentsRequestSchema = v.InferOutput<
  typeof ListAccountAssignmentsRequestSchema
>

export const AccountListSchema = v.array(AccountIdSchema)

export type AccountListSchema = v.InferOutput<typeof AccountListSchema>

export const ListAccountsForProvisionedPermissionSetResponseSchema = v.partial(
  v.object({
    AccountIds: v.intersect([
      AccountListSchema,
      v.pipe(v.any(), v.description('The list of AWS <code>AccountIds</code>.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  }),
)

export type ListAccountsForProvisionedPermissionSetResponseSchema = v.InferOutput<
  typeof ListAccountsForProvisionedPermissionSetResponseSchema
>

export const ProvisioningStatusSchema = v.picklist([
  'LATEST_PERMISSION_SET_PROVISIONED',
  'LATEST_PERMISSION_SET_NOT_PROVISIONED',
])

export type ProvisioningStatusSchema = v.InferOutput<typeof ProvisioningStatusSchema>

export const ListAccountsForProvisionedPermissionSetRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  PermissionSetArn: v.intersect([
    PermissionSetArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the <a>PermissionSet</a> from which the associated AWS accounts will be listed.',
      ),
    ),
  ]),
  ProvisioningStatus: v.optional(
    v.intersect([
      ProvisioningStatusSchema,
      v.pipe(v.any(), v.description('The permission set provisioning status for an AWS account.')),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to display for the <a>PermissionSet</a>.'),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  ),
})

export type ListAccountsForProvisionedPermissionSetRequestSchema = v.InferOutput<
  typeof ListAccountsForProvisionedPermissionSetRequestSchema
>

export const CustomerManagedPolicyReferenceListSchema = v.array(
  CustomerManagedPolicyReferenceSchema,
)

export type CustomerManagedPolicyReferenceListSchema = v.InferOutput<
  typeof CustomerManagedPolicyReferenceListSchema
>

export const ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema = v.partial(
  v.object({
    CustomerManagedPolicyReferences: v.intersect([
      CustomerManagedPolicyReferenceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the names and paths of the customer managed policies that you have attached to your permission set.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  }),
)

export type ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema = v.InferOutput<
  typeof ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema
>

export const ListCustomerManagedPolicyReferencesInPermissionSetRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
      ),
    ),
  ]),
  PermissionSetArn: v.intersect([
    PermissionSetArnSchema,
    v.pipe(v.any(), v.description('The ARN of the <code>PermissionSet</code>. ')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to display for the list call.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  ),
})

export type ListCustomerManagedPolicyReferencesInPermissionSetRequestSchema = v.InferOutput<
  typeof ListCustomerManagedPolicyReferencesInPermissionSetRequestSchema
>

export const IdSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9-]*/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type IdSchema = v.InferOutput<typeof IdSchema>

export const InstanceMetadataSchema = v.pipe(
  v.partial(
    v.object({
      InstanceArn: v.intersect([
        InstanceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
          ),
        ),
      ]),
      IdentityStoreId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the identity store that is connected to the IAM Identity Center instance.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information about the IAM Identity Center instance.'),
)

export type InstanceMetadataSchema = v.InferOutput<typeof InstanceMetadataSchema>

export const InstanceListSchema = v.array(InstanceMetadataSchema)

export type InstanceListSchema = v.InferOutput<typeof InstanceListSchema>

export const ListInstancesResponseSchema = v.partial(
  v.object({
    Instances: v.intersect([
      InstanceListSchema,
      v.pipe(
        v.any(),
        v.description('Lists the IAM Identity Center instances that the caller has access to.'),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  }),
)

export type ListInstancesResponseSchema = v.InferOutput<typeof ListInstancesResponseSchema>

export const ListInstancesRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to display for the instance.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  }),
)

export type ListInstancesRequestSchema = v.InferOutput<typeof ListInstancesRequestSchema>

export const NameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type NameSchema = v.InferOutput<typeof NameSchema>

export const AttachedManagedPolicySchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the AWS managed policy.')),
      ]),
      Arn: v.intersect([
        ManagedPolicyArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the AWS managed policy. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A structure that stores the details of the AWS managed policy.'),
)

export type AttachedManagedPolicySchema = v.InferOutput<typeof AttachedManagedPolicySchema>

export const AttachedManagedPolicyListSchema = v.array(AttachedManagedPolicySchema)

export type AttachedManagedPolicyListSchema = v.InferOutput<typeof AttachedManagedPolicyListSchema>

export const ListManagedPoliciesInPermissionSetResponseSchema = v.partial(
  v.object({
    AttachedManagedPolicies: v.intersect([
      AttachedManagedPolicyListSchema,
      v.pipe(
        v.any(),
        v.description('An array of the <a>AttachedManagedPolicy</a> data type object.'),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  }),
)

export type ListManagedPoliciesInPermissionSetResponseSchema = v.InferOutput<
  typeof ListManagedPoliciesInPermissionSetResponseSchema
>

export const ListManagedPoliciesInPermissionSetRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  PermissionSetArn: v.intersect([
    PermissionSetArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the <a>PermissionSet</a> whose managed policies will be listed.'),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to display for the <a>PermissionSet</a>.'),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  ),
})

export type ListManagedPoliciesInPermissionSetRequestSchema = v.InferOutput<
  typeof ListManagedPoliciesInPermissionSetRequestSchema
>

export const PermissionSetProvisioningStatusMetadataSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        StatusValuesSchema,
        v.pipe(v.any(), v.description('The status of the permission set provisioning process.')),
      ]),
      RequestId: v.intersect([
        UUIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for tracking the request operation that is generated by the universally unique identifier (UUID) workflow.',
          ),
        ),
      ]),
      CreatedDate: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date that the permission set was created.')),
      ]),
    }),
  ),
  v.description('Provides information about the permission set provisioning status.'),
)

export type PermissionSetProvisioningStatusMetadataSchema = v.InferOutput<
  typeof PermissionSetProvisioningStatusMetadataSchema
>

export const PermissionSetProvisioningStatusListSchema = v.array(
  PermissionSetProvisioningStatusMetadataSchema,
)

export type PermissionSetProvisioningStatusListSchema = v.InferOutput<
  typeof PermissionSetProvisioningStatusListSchema
>

export const ListPermissionSetProvisioningStatusResponseSchema = v.partial(
  v.object({
    PermissionSetsProvisioningStatus: v.intersect([
      PermissionSetProvisioningStatusListSchema,
      v.pipe(
        v.any(),
        v.description('The status object for the permission set provisioning operation.'),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  }),
)

export type ListPermissionSetProvisioningStatusResponseSchema = v.InferOutput<
  typeof ListPermissionSetProvisioningStatusResponseSchema
>

export const ListPermissionSetProvisioningStatusRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to display for the assignment.'),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  ),
  Filter: v.optional(
    v.intersect([
      OperationStatusFilterSchema,
      v.pipe(v.any(), v.description('Filters results based on the passed attribute value.')),
    ]),
  ),
})

export type ListPermissionSetProvisioningStatusRequestSchema = v.InferOutput<
  typeof ListPermissionSetProvisioningStatusRequestSchema
>

export const PermissionSetListSchema = v.array(PermissionSetArnSchema)

export type PermissionSetListSchema = v.InferOutput<typeof PermissionSetListSchema>

export const ListPermissionSetsResponseSchema = v.partial(
  v.object({
    PermissionSets: v.intersect([
      PermissionSetListSchema,
      v.pipe(v.any(), v.description('Defines the level of access on an AWS account.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  }),
)

export type ListPermissionSetsResponseSchema = v.InferOutput<
  typeof ListPermissionSetsResponseSchema
>

export const ListPermissionSetsRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to display for the assignment.'),
      ),
    ]),
  ),
})

export type ListPermissionSetsRequestSchema = v.InferOutput<typeof ListPermissionSetsRequestSchema>

export const ListPermissionSetsProvisionedToAccountResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
    PermissionSets: v.intersect([
      PermissionSetListSchema,
      v.pipe(v.any(), v.description('Defines the level of access that an AWS account has.')),
    ]),
  }),
)

export type ListPermissionSetsProvisionedToAccountResponseSchema = v.InferOutput<
  typeof ListPermissionSetsProvisionedToAccountResponseSchema
>

export const ListPermissionSetsProvisionedToAccountRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  AccountId: v.intersect([
    AccountIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier of the AWS account from which to list the assignments.'),
    ),
  ]),
  ProvisioningStatus: v.optional(
    v.intersect([
      ProvisioningStatusSchema,
      v.pipe(
        v.any(),
        v.description('The status object for the permission set provisioning operation.'),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to display for the assignment.'),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  ),
})

export type ListPermissionSetsProvisionedToAccountRequestSchema = v.InferOutput<
  typeof ListPermissionSetsProvisionedToAccountRequestSchema
>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('A set of key-value pairs that are used to manage the resource.'),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const TaggableResourceArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::permissionSet\/(sso)?ins-[a-zA-Z0-9-.]{16}\/ps-[a-zA-Z0-9-.\/]{16}/,
  ),
  v.minCodePoints(10),
  v.maxCodePoints(2048),
)

export type TaggableResourceArnSchema = v.InferOutput<typeof TaggableResourceArnSchema>

export const ListTagsForResourceRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  ResourceArn: v.intersect([
    TaggableResourceArnSchema,
    v.pipe(v.any(), v.description('The ARN of the resource with the tags to be listed.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        ),
      ),
    ]),
  ),
})

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const ProvisionPermissionSetResponseSchema = v.partial(
  v.object({
    PermissionSetProvisioningStatus: v.intersect([
      PermissionSetProvisioningStatusSchema,
      v.pipe(
        v.any(),
        v.description('The status object for the permission set provisioning operation.'),
      ),
    ]),
  }),
)

export type ProvisionPermissionSetResponseSchema = v.InferOutput<
  typeof ProvisionPermissionSetResponseSchema
>

export const ProvisionTargetTypeSchema = v.picklist(['AWS_ACCOUNT', 'ALL_PROVISIONED_ACCOUNTS'])

export type ProvisionTargetTypeSchema = v.InferOutput<typeof ProvisionTargetTypeSchema>

export const ProvisionPermissionSetRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  PermissionSetArn: v.intersect([
    PermissionSetArnSchema,
    v.pipe(v.any(), v.description('The ARN of the permission set.')),
  ]),
  TargetId: v.optional(
    v.intersect([
      TargetIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'TargetID is an AWS account identifier, typically a 10-12 digit string (For example, 123456789012).',
        ),
      ),
    ]),
  ),
  TargetType: v.intersect([
    ProvisionTargetTypeSchema,
    v.pipe(v.any(), v.description('The entity type for which the assignment will be created.')),
  ]),
})

export type ProvisionPermissionSetRequestSchema = v.InferOutput<
  typeof ProvisionPermissionSetRequestSchema
>

export const PutInlinePolicyToPermissionSetResponseSchema = v.partial(v.object({}))

export type PutInlinePolicyToPermissionSetResponseSchema = v.InferOutput<
  typeof PutInlinePolicyToPermissionSetResponseSchema
>

export const PutInlinePolicyToPermissionSetRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  PermissionSetArn: v.intersect([
    PermissionSetArnSchema,
    v.pipe(v.any(), v.description('The ARN of the permission set.')),
  ]),
  InlinePolicy: v.intersect([
    PermissionSetPolicyDocumentSchema,
    v.pipe(v.any(), v.description('The inline policy to attach to a <a>PermissionSet</a>.')),
  ]),
})

export type PutInlinePolicyToPermissionSetRequestSchema = v.InferOutput<
  typeof PutInlinePolicyToPermissionSetRequestSchema
>

export const PutPermissionsBoundaryToPermissionSetResponseSchema = v.partial(v.object({}))

export type PutPermissionsBoundaryToPermissionSetResponseSchema = v.InferOutput<
  typeof PutPermissionsBoundaryToPermissionSetResponseSchema
>

export const PutPermissionsBoundaryToPermissionSetRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
      ),
    ),
  ]),
  PermissionSetArn: v.intersect([
    PermissionSetArnSchema,
    v.pipe(v.any(), v.description('The ARN of the <code>PermissionSet</code>.')),
  ]),
  PermissionsBoundary: v.intersect([
    PermissionsBoundarySchema,
    v.pipe(
      v.any(),
      v.description(
        'The permissions boundary that you want to attach to a <code>PermissionSet</code>.',
      ),
    ),
  ]),
})

export type PutPermissionsBoundaryToPermissionSetRequestSchema = v.InferOutput<
  typeof PutPermissionsBoundaryToPermissionSetRequestSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponseSchema = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  ResourceArn: v.intersect([
    TaggableResourceArnSchema,
    v.pipe(v.any(), v.description('The ARN of the resource with the tags to be listed.')),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description('A set of key-value pairs that are used to manage the resource.'),
    ),
  ]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponseSchema = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeyListSchema = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  ResourceArn: v.intersect([
    TaggableResourceArnSchema,
    v.pipe(v.any(), v.description('The ARN of the resource with the tags to be listed.')),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(v.any(), v.description('The keys of tags that are attached to the resource.')),
  ]),
})

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateInstanceAccessControlAttributeConfigurationResponseSchema = v.partial(
  v.object({}),
)

export type UpdateInstanceAccessControlAttributeConfigurationResponseSchema = v.InferOutput<
  typeof UpdateInstanceAccessControlAttributeConfigurationResponseSchema
>

export const UpdateInstanceAccessControlAttributeConfigurationRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed.',
      ),
    ),
  ]),
  InstanceAccessControlAttributeConfiguration: v.intersect([
    InstanceAccessControlAttributeConfigurationSchema,
    v.pipe(v.any(), v.description('Updates the attributes for your ABAC configuration.')),
  ]),
})

export type UpdateInstanceAccessControlAttributeConfigurationRequestSchema = v.InferOutput<
  typeof UpdateInstanceAccessControlAttributeConfigurationRequestSchema
>

export const UpdatePermissionSetResponseSchema = v.partial(v.object({}))

export type UpdatePermissionSetResponseSchema = v.InferOutput<
  typeof UpdatePermissionSetResponseSchema
>

export const UpdatePermissionSetRequestSchema = v.object({
  InstanceArn: v.intersect([
    InstanceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      ),
    ),
  ]),
  PermissionSetArn: v.intersect([
    PermissionSetArnSchema,
    v.pipe(v.any(), v.description('The ARN of the permission set.')),
  ]),
  Description: v.optional(
    v.intersect([
      PermissionSetDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the <a>PermissionSet</a>.')),
    ]),
  ),
  SessionDuration: v.optional(
    v.intersect([
      DurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The length of time that the application user sessions are valid for in the ISO-8601 standard.',
        ),
      ),
    ]),
  ),
  RelayState: v.optional(
    v.intersect([
      RelayStateSchema,
      v.pipe(
        v.any(),
        v.description(
          'Used to redirect users within the application during the federation authentication process.',
        ),
      ),
    ]),
  ),
})

export type UpdatePermissionSetRequestSchema = v.InferOutput<
  typeof UpdatePermissionSetRequestSchema
>
