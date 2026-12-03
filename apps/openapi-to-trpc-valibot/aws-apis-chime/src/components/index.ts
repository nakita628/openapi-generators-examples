import * as v from 'valibot'

export const AssociatePhoneNumberWithUserResponseSchema = v.partial(v.object({}))

export type AssociatePhoneNumberWithUserResponseSchema = v.InferOutput<
  typeof AssociatePhoneNumberWithUserResponseSchema
>

export const UnauthorizedClientExceptionSchema = v.any()

export type UnauthorizedClientExceptionSchema = v.InferOutput<
  typeof UnauthorizedClientExceptionSchema
>

export const NotFoundExceptionSchema = v.any()

export type NotFoundExceptionSchema = v.InferOutput<typeof NotFoundExceptionSchema>

export const ForbiddenExceptionSchema = v.any()

export type ForbiddenExceptionSchema = v.InferOutput<typeof ForbiddenExceptionSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestExceptionSchema = v.InferOutput<typeof BadRequestExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedExceptionSchema = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ThrottledClientExceptionSchema = v.any()

export type ThrottledClientExceptionSchema = v.InferOutput<typeof ThrottledClientExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableExceptionSchema = v.InferOutput<
  typeof ServiceUnavailableExceptionSchema
>

export const ServiceFailureExceptionSchema = v.any()

export type ServiceFailureExceptionSchema = v.InferOutput<typeof ServiceFailureExceptionSchema>

export const NonEmptyStringSchema = v.pipe(v.string(), v.regex(/.*\S.*/))

export type NonEmptyStringSchema = v.InferOutput<typeof NonEmptyStringSchema>

export const ErrorCodeSchema = v.picklist([
  'BadRequest',
  'Conflict',
  'Forbidden',
  'NotFound',
  'PreconditionFailed',
  'ResourceLimitExceeded',
  'ServiceFailure',
  'AccessDenied',
  'ServiceUnavailable',
  'Throttled',
  'Throttling',
  'Unauthorized',
  'Unprocessable',
  'VoiceConnectorGroupAssociationsExist',
  'PhoneNumberAssociationsExist',
])

export type ErrorCodeSchema = v.InferOutput<typeof ErrorCodeSchema>

export const StringSchema = v.string()

export type StringSchema = v.InferOutput<typeof StringSchema>

export const PhoneNumberErrorSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumberId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The phone number ID for which the action failed.')),
      ]),
      ErrorCode: v.intersect([ErrorCodeSchema, v.pipe(v.any(), v.description('The error code.'))]),
      ErrorMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The error message.')),
      ]),
    }),
  ),
  v.description(
    'If the phone number action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
  ),
)

export type PhoneNumberErrorSchema = v.InferOutput<typeof PhoneNumberErrorSchema>

export const PhoneNumberErrorListSchema = v.array(PhoneNumberErrorSchema)

export type PhoneNumberErrorListSchema = v.InferOutput<typeof PhoneNumberErrorListSchema>

export const AssociatePhoneNumbersWithVoiceConnectorResponseSchema = v.partial(
  v.object({
    PhoneNumberErrors: v.intersect([
      PhoneNumberErrorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
        ),
      ),
    ]),
  }),
)

export type AssociatePhoneNumbersWithVoiceConnectorResponseSchema = v.InferOutput<
  typeof AssociatePhoneNumbersWithVoiceConnectorResponseSchema
>

export const E164PhoneNumberSchema = v.pipe(v.string(), v.regex(/^\+?[1-9]\d{1,14}$/))

export type E164PhoneNumberSchema = v.InferOutput<typeof E164PhoneNumberSchema>

export const AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema = v.partial(
  v.object({
    PhoneNumberErrors: v.intersect([
      PhoneNumberErrorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
        ),
      ),
    ]),
  }),
)

export type AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema = v.InferOutput<
  typeof AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema
>

export const AssociateSigninDelegateGroupsWithAccountResponseSchema = v.partial(v.object({}))

export type AssociateSigninDelegateGroupsWithAccountResponseSchema = v.InferOutput<
  typeof AssociateSigninDelegateGroupsWithAccountResponseSchema
>

export const SigninDelegateGroupSchema = v.pipe(
  v.partial(
    v.object({
      GroupName: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The group name.')),
      ]),
    }),
  ),
  v.description(
    'An Active Directory (AD) group whose members are granted permission to act as delegates.',
  ),
)

export type SigninDelegateGroupSchema = v.InferOutput<typeof SigninDelegateGroupSchema>

export const ExternalUserIdTypeSchema = v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64))

export type ExternalUserIdTypeSchema = v.InferOutput<typeof ExternalUserIdTypeSchema>

export const GuidStringSchema = v.pipe(
  v.string(),
  v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
)

export type GuidStringSchema = v.InferOutput<typeof GuidStringSchema>

export const JoinTokenStringSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9+\/]+$/),
  v.minCodePoints(2),
  v.maxCodePoints(2048),
)

export type JoinTokenStringSchema = v.InferOutput<typeof JoinTokenStringSchema>

export const AttendeeSchema = v.pipe(
  v.partial(
    v.object({
      ExternalUserId: v.intersect([
        ExternalUserIdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
          ),
        ),
      ]),
      AttendeeId: v.intersect([
        GuidStringSchema,
        v.pipe(v.any(), v.description('The Amazon Chime SDK attendee ID.')),
      ]),
      JoinToken: v.intersect([
        JoinTokenStringSchema,
        v.pipe(v.any(), v.description('The join token used by the Amazon Chime SDK attendee.')),
      ]),
    }),
  ),
  v.description(
    '<p> An Amazon Chime SDK meeting attendee. Includes a unique <code>AttendeeId</code> and <code>JoinToken</code> . The <code>JoinToken</code> allows a client to authenticate and join as the specified attendee. The <code>JoinToken</code> expires when the meeting ends or when <a>DeleteAttendee</a> is called. After that, the attendee is unable to join the meeting. </p> <p>We recommend securely transferring each <code>JoinToken</code> from your server application to the client so that no other client has access to the token except for the one authorized to represent the attendee.</p>',
  ),
)

export type AttendeeSchema = v.InferOutput<typeof AttendeeSchema>

export const AttendeeListSchema = v.array(AttendeeSchema)

export type AttendeeListSchema = v.InferOutput<typeof AttendeeListSchema>

export const CreateAttendeeErrorSchema = v.pipe(
  v.partial(
    v.object({
      ExternalUserId: v.intersect([
        ExternalUserIdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
          ),
        ),
      ]),
      ErrorCode: v.intersect([StringSchema, v.pipe(v.any(), v.description('The error code.'))]),
      ErrorMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The error message.')),
      ]),
    }),
  ),
  v.description(
    'The list of errors returned when errors are encountered during the BatchCreateAttendee and CreateAttendee actions. This includes external user IDs, error codes, and error messages.',
  ),
)

export type CreateAttendeeErrorSchema = v.InferOutput<typeof CreateAttendeeErrorSchema>

export const BatchCreateAttendeeErrorListSchema = v.array(CreateAttendeeErrorSchema)

export type BatchCreateAttendeeErrorListSchema = v.InferOutput<
  typeof BatchCreateAttendeeErrorListSchema
>

export const BatchCreateAttendeeResponseSchema = v.partial(
  v.object({
    Attendees: v.intersect([
      AttendeeListSchema,
      v.pipe(
        v.any(),
        v.description('The attendee information, including attendees IDs and join tokens.'),
      ),
    ]),
    Errors: v.intersect([
      BatchCreateAttendeeErrorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the action fails for one or more of the attendees in the request, a list of the attendees is returned, along with error codes and error messages.',
        ),
      ),
    ]),
  }),
)

export type BatchCreateAttendeeResponseSchema = v.InferOutput<
  typeof BatchCreateAttendeeResponseSchema
>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The key of the tag.'))]),
    Value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The value of the tag.'))]),
  }),
  v.description('Describes a tag applied to a resource.'),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const AttendeeTagListSchema = v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(10))

export type AttendeeTagListSchema = v.InferOutput<typeof AttendeeTagListSchema>

export const CreateAttendeeRequestItemSchema = v.pipe(
  v.object({
    ExternalUserId: v.intersect([
      ExternalUserIdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        AttendeeTagListSchema,
        v.pipe(v.any(), v.description('The tag key-value pairs.')),
      ]),
    ),
  }),
  v.description(
    'The Amazon Chime SDK attendee fields to create, used with the BatchCreateAttendee action.',
  ),
)

export type CreateAttendeeRequestItemSchema = v.InferOutput<typeof CreateAttendeeRequestItemSchema>

export const ResourceLimitExceededExceptionSchema = v.any()

export type ResourceLimitExceededExceptionSchema = v.InferOutput<
  typeof ResourceLimitExceededExceptionSchema
>

export const ChimeArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
  ),
  v.minCodePoints(5),
  v.maxCodePoints(1600),
)

export type ChimeArnSchema = v.InferOutput<typeof ChimeArnSchema>

export const ResourceNameSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type ResourceNameSchema = v.InferOutput<typeof ResourceNameSchema>

export const IdentitySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([ChimeArnSchema, v.pipe(v.any(), v.description('The ARN in an Identity.'))]),
      Name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name in an Identity.')),
      ]),
    }),
  ),
  v.description('The details of a user.'),
)

export type IdentitySchema = v.InferOutput<typeof IdentitySchema>

export const ChannelMembershipTypeSchema = v.picklist(['DEFAULT', 'HIDDEN'])

export type ChannelMembershipTypeSchema = v.InferOutput<typeof ChannelMembershipTypeSchema>

export const MembersSchema = v.array(IdentitySchema)

export type MembersSchema = v.InferOutput<typeof MembersSchema>

export const BatchChannelMembershipsSchema = v.pipe(
  v.partial(
    v.object({
      InvitedBy: v.intersect([
        IdentitySchema,
        v.pipe(v.any(), v.description('The identifier of the member who invited another member.')),
      ]),
      Type: v.intersect([
        ChannelMembershipTypeSchema,
        v.pipe(v.any(), v.description('The membership types set for the channel users.')),
      ]),
      Members: v.intersect([
        MembersSchema,
        v.pipe(v.any(), v.description('The users successfully added to the request.')),
      ]),
      ChannelArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description("The ARN of the channel to which you're adding users.")),
      ]),
    }),
  ),
  v.description(
    'The membership information, including member ARNs, the channel ARN, and membership types.',
  ),
)

export type BatchChannelMembershipsSchema = v.InferOutput<typeof BatchChannelMembershipsSchema>

export const BatchCreateChannelMembershipErrorSchema = v.pipe(
  v.partial(
    v.object({
      MemberArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description("The ARN of the member that the service couldn't add.")),
      ]),
      ErrorCode: v.intersect([ErrorCodeSchema, v.pipe(v.any(), v.description('The error code.'))]),
      ErrorMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The error message.')),
      ]),
    }),
  ),
  v.description('A list of failed member ARNs, error codes, and error messages.'),
)

export type BatchCreateChannelMembershipErrorSchema = v.InferOutput<
  typeof BatchCreateChannelMembershipErrorSchema
>

export const BatchCreateChannelMembershipErrorsSchema = v.array(
  BatchCreateChannelMembershipErrorSchema,
)

export type BatchCreateChannelMembershipErrorsSchema = v.InferOutput<
  typeof BatchCreateChannelMembershipErrorsSchema
>

export const BatchCreateChannelMembershipResponseSchema = v.partial(
  v.object({
    BatchChannelMemberships: v.intersect([
      BatchChannelMembershipsSchema,
      v.pipe(v.any(), v.description('The list of channel memberships in the response.')),
    ]),
    Errors: v.intersect([
      BatchCreateChannelMembershipErrorsSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the action fails for one or more of the memberships in the request, a list of the memberships is returned, along with error codes and error messages.',
        ),
      ),
    ]),
  }),
)

export type BatchCreateChannelMembershipResponseSchema = v.InferOutput<
  typeof BatchCreateChannelMembershipResponseSchema
>

export const MemberErrorSchema = v.pipe(
  v.partial(
    v.object({
      MemberId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The member ID.')),
      ]),
      ErrorCode: v.intersect([ErrorCodeSchema, v.pipe(v.any(), v.description('The error code.'))]),
      ErrorMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The error message.')),
      ]),
    }),
  ),
  v.description('The list of errors returned when a member action results in an error.'),
)

export type MemberErrorSchema = v.InferOutput<typeof MemberErrorSchema>

export const MemberErrorListSchema = v.array(MemberErrorSchema)

export type MemberErrorListSchema = v.InferOutput<typeof MemberErrorListSchema>

export const BatchCreateRoomMembershipResponseSchema = v.partial(
  v.object({
    Errors: v.intersect([
      MemberErrorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the action fails for one or more of the member IDs in the request, a list of the member IDs is returned, along with error codes and error messages.',
        ),
      ),
    ]),
  }),
)

export type BatchCreateRoomMembershipResponseSchema = v.InferOutput<
  typeof BatchCreateRoomMembershipResponseSchema
>

export const RoomMembershipRoleSchema = v.picklist(['Administrator', 'Member'])

export type RoomMembershipRoleSchema = v.InferOutput<typeof RoomMembershipRoleSchema>

export const MembershipItemSchema = v.pipe(
  v.partial(
    v.object({
      MemberId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The member ID.')),
      ]),
      Role: v.intersect([
        RoomMembershipRoleSchema,
        v.pipe(v.any(), v.description('The member role.')),
      ]),
    }),
  ),
  v.description('Membership details, such as member ID and member role.'),
)

export type MembershipItemSchema = v.InferOutput<typeof MembershipItemSchema>

export const BatchDeletePhoneNumberResponseSchema = v.partial(
  v.object({
    PhoneNumberErrors: v.intersect([
      PhoneNumberErrorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
        ),
      ),
    ]),
  }),
)

export type BatchDeletePhoneNumberResponseSchema = v.InferOutput<
  typeof BatchDeletePhoneNumberResponseSchema
>

export const UserErrorSchema = v.pipe(
  v.partial(
    v.object({
      UserId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The user ID for which the action failed.')),
      ]),
      ErrorCode: v.intersect([ErrorCodeSchema, v.pipe(v.any(), v.description('The error code.'))]),
      ErrorMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The error message.')),
      ]),
    }),
  ),
  v.description(
    'The list of errors returned when errors are encountered during the <a>BatchSuspendUser</a>, <a>BatchUnsuspendUser</a>, or <a>BatchUpdateUser</a> actions. This includes user IDs, error codes, and error messages.',
  ),
)

export type UserErrorSchema = v.InferOutput<typeof UserErrorSchema>

export const UserErrorListSchema = v.array(UserErrorSchema)

export type UserErrorListSchema = v.InferOutput<typeof UserErrorListSchema>

export const BatchSuspendUserResponseSchema = v.partial(
  v.object({
    UserErrors: v.intersect([
      UserErrorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the <a>BatchSuspendUser</a> action fails for one or more of the user IDs in the request, a list of the user IDs is returned, along with error codes and error messages.',
        ),
      ),
    ]),
  }),
)

export type BatchSuspendUserResponseSchema = v.InferOutput<typeof BatchSuspendUserResponseSchema>

export const BatchUnsuspendUserResponseSchema = v.partial(
  v.object({
    UserErrors: v.intersect([
      UserErrorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the <a>BatchUnsuspendUser</a> action fails for one or more of the user IDs in the request, a list of the user IDs is returned, along with error codes and error messages.',
        ),
      ),
    ]),
  }),
)

export type BatchUnsuspendUserResponseSchema = v.InferOutput<
  typeof BatchUnsuspendUserResponseSchema
>

export const BatchUpdatePhoneNumberResponseSchema = v.partial(
  v.object({
    PhoneNumberErrors: v.intersect([
      PhoneNumberErrorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
        ),
      ),
    ]),
  }),
)

export type BatchUpdatePhoneNumberResponseSchema = v.InferOutput<
  typeof BatchUpdatePhoneNumberResponseSchema
>

export const PhoneNumberProductTypeSchema = v.picklist([
  'BusinessCalling',
  'VoiceConnector',
  'SipMediaApplicationDialIn',
])

export type PhoneNumberProductTypeSchema = v.InferOutput<typeof PhoneNumberProductTypeSchema>

export const CallingNameSchema = v.pipe(v.string(), v.regex(/^$|^[a-zA-Z0-9 ]{2,15}$/))

export type CallingNameSchema = v.InferOutput<typeof CallingNameSchema>

export const UpdatePhoneNumberRequestItemSchema = v.pipe(
  v.object({
    PhoneNumberId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The phone number ID to update.')),
    ]),
    ProductType: v.optional(
      v.intersect([
        PhoneNumberProductTypeSchema,
        v.pipe(v.any(), v.description('The product type to update.')),
      ]),
    ),
    CallingName: v.optional(
      v.intersect([
        CallingNameSchema,
        v.pipe(v.any(), v.description('The outbound calling name to update.')),
      ]),
    ),
  }),
  v.description(
    'The phone number ID, product type, or calling name fields to update, used with the <a>BatchUpdatePhoneNumber</a> and <a>UpdatePhoneNumber</a> actions.',
  ),
)

export type UpdatePhoneNumberRequestItemSchema = v.InferOutput<
  typeof UpdatePhoneNumberRequestItemSchema
>

export const BatchUpdateUserResponseSchema = v.partial(
  v.object({
    UserErrors: v.intersect([
      UserErrorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the <a>BatchUpdateUser</a> action fails for one or more of the user IDs in the request, a list of the user IDs is returned, along with error codes and error messages.',
        ),
      ),
    ]),
  }),
)

export type BatchUpdateUserResponseSchema = v.InferOutput<typeof BatchUpdateUserResponseSchema>

export const LicenseSchema = v.picklist(['Basic', 'Plus', 'Pro', 'ProTrial'])

export type LicenseSchema = v.InferOutput<typeof LicenseSchema>

export const UserTypeSchema = v.picklist(['PrivateUser', 'SharedDevice'])

export type UserTypeSchema = v.InferOutput<typeof UserTypeSchema>

export const BooleanSchema = v.boolean()

export type BooleanSchema = v.InferOutput<typeof BooleanSchema>

export const SensitiveStringSchema = v.string()

export type SensitiveStringSchema = v.InferOutput<typeof SensitiveStringSchema>

export const AlexaForBusinessMetadataSchema = v.pipe(
  v.partial(
    v.object({
      IsAlexaForBusinessEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Starts or stops Alexa for Business.')),
      ]),
      AlexaForBusinessRoomArn: v.intersect([
        SensitiveStringSchema,
        v.pipe(v.any(), v.description('The ARN of the room resource.')),
      ]),
    }),
  ),
  v.description(
    'The Alexa for Business metadata associated with an Amazon Chime user, used to integrate Alexa for Business with a device.',
  ),
)

export type AlexaForBusinessMetadataSchema = v.InferOutput<typeof AlexaForBusinessMetadataSchema>

export const UpdateUserRequestItemSchema = v.pipe(
  v.object({
    UserId: v.intersect([NonEmptyStringSchema, v.pipe(v.any(), v.description('The user ID.'))]),
    LicenseType: v.optional(
      v.intersect([LicenseSchema, v.pipe(v.any(), v.description('The user license type.'))]),
    ),
    UserType: v.optional(
      v.intersect([UserTypeSchema, v.pipe(v.any(), v.description('The user type.'))]),
    ),
    AlexaForBusinessMetadata: v.optional(
      v.intersect([
        AlexaForBusinessMetadataSchema,
        v.pipe(v.any(), v.description('The Alexa for Business metadata.')),
      ]),
    ),
  }),
  v.description(
    'The user ID and user fields to update, used with the <a>BatchUpdateUser</a> action.',
  ),
)

export type UpdateUserRequestItemSchema = v.InferOutput<typeof UpdateUserRequestItemSchema>

export const AccountTypeSchema = v.picklist([
  'Team',
  'EnterpriseDirectory',
  'EnterpriseLWA',
  'EnterpriseOIDC',
])

export type AccountTypeSchema = v.InferOutput<typeof AccountTypeSchema>

export const Iso8601TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Iso8601TimestampSchema = v.InferOutput<typeof Iso8601TimestampSchema>

export const LicenseListSchema = v.array(LicenseSchema)

export type LicenseListSchema = v.InferOutput<typeof LicenseListSchema>

export const AccountStatusSchema = v.picklist(['Suspended', 'Active'])

export type AccountStatusSchema = v.InferOutput<typeof AccountStatusSchema>

export const SigninDelegateGroupListSchema = v.array(SigninDelegateGroupSchema)

export type SigninDelegateGroupListSchema = v.InferOutput<typeof SigninDelegateGroupListSchema>

export const AccountSchema = v.pipe(
  v.object({
    AwsAccountId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The AWS account ID.')),
    ]),
    AccountId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Chime account ID.')),
    ]),
    Name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Chime account name.')),
    ]),
    AccountType: v.optional(
      v.intersect([
        AccountTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Chime account type. For more information about different account types, see <a href="https://docs.aws.amazon.com/chime/latest/ag/manage-chime-account.html">Managing Your Amazon Chime Accounts</a> in the <i>Amazon Chime Administration Guide</i>.',
          ),
        ),
      ]),
    ),
    CreatedTimestamp: v.optional(
      v.intersect([
        Iso8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Chime account creation timestamp, in ISO 8601 format.'),
        ),
      ]),
    ),
    DefaultLicense: v.optional(
      v.intersect([
        LicenseSchema,
        v.pipe(v.any(), v.description('The default license for the Amazon Chime account.')),
      ]),
    ),
    SupportedLicenses: v.optional(
      v.intersect([
        LicenseListSchema,
        v.pipe(v.any(), v.description('Supported licenses for the Amazon Chime account.')),
      ]),
    ),
    AccountStatus: v.optional(
      v.intersect([
        AccountStatusSchema,
        v.pipe(v.any(), v.description('The status of the account.')),
      ]),
    ),
    SigninDelegateGroups: v.optional(
      v.intersect([
        SigninDelegateGroupListSchema,
        v.pipe(v.any(), v.description('The sign-in delegate groups associated with the account.')),
      ]),
    ),
  }),
  v.description(
    'The Amazon Chime account details. An AWS account can have multiple Amazon Chime accounts.',
  ),
)

export type AccountSchema = v.InferOutput<typeof AccountSchema>

export const CreateAccountResponseSchema = v.partial(
  v.object({
    Account: v.intersect([
      AccountSchema,
      v.pipe(v.any(), v.description('The Amazon Chime account details.')),
    ]),
  }),
)

export type CreateAccountResponseSchema = v.InferOutput<typeof CreateAccountResponseSchema>

export const CreateAppInstanceResponseSchema = v.partial(
  v.object({
    AppInstanceArn: v.intersect([
      ChimeArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Number (ARN) of the <code>AppInstance</code>.'),
      ),
    ]),
  }),
)

export type CreateAppInstanceResponseSchema = v.InferOutput<typeof CreateAppInstanceResponseSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictExceptionSchema = v.InferOutput<typeof ConflictExceptionSchema>

export const CreateAppInstanceAdminResponseSchema = v.partial(
  v.object({
    AppInstanceAdmin: v.intersect([
      IdentitySchema,
      v.pipe(
        v.any(),
        v.description('The name and ARN of the admin for the <code>AppInstance</code>.'),
      ),
    ]),
    AppInstanceArn: v.intersect([
      ChimeArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the of the admin for the <code>AppInstance</code>.'),
      ),
    ]),
  }),
)

export type CreateAppInstanceAdminResponseSchema = v.InferOutput<
  typeof CreateAppInstanceAdminResponseSchema
>

export const CreateAppInstanceUserResponseSchema = v.partial(
  v.object({
    AppInstanceUserArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description("The user's ARN.")),
    ]),
  }),
)

export type CreateAppInstanceUserResponseSchema = v.InferOutput<
  typeof CreateAppInstanceUserResponseSchema
>

export const CreateAttendeeResponseSchema = v.partial(
  v.object({
    Attendee: v.intersect([
      AttendeeSchema,
      v.pipe(
        v.any(),
        v.description('The attendee information, including attendee ID and join token.'),
      ),
    ]),
  }),
)

export type CreateAttendeeResponseSchema = v.InferOutput<typeof CreateAttendeeResponseSchema>

export const BotTypeSchema = v.literal('ChatBot')

export type BotTypeSchema = v.InferOutput<typeof BotTypeSchema>

export const NullableBooleanSchema = v.boolean()

export type NullableBooleanSchema = v.InferOutput<typeof NullableBooleanSchema>

export const BotSchema = v.pipe(
  v.partial(
    v.object({
      BotId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The bot ID.'))]),
      UserId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID for the bot user.')),
      ]),
      DisplayName: v.intersect([
        SensitiveStringSchema,
        v.pipe(v.any(), v.description('The bot display name.')),
      ]),
      BotType: v.intersect([BotTypeSchema, v.pipe(v.any(), v.description('The bot type.'))]),
      Disabled: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('When true, the bot is stopped from running in your account.'),
        ),
      ]),
      CreatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(v.any(), v.description('The bot creation timestamp, in ISO 8601 format.')),
      ]),
      UpdatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(v.any(), v.description('The updated bot timestamp, in ISO 8601 format.')),
      ]),
      BotEmail: v.intersect([
        SensitiveStringSchema,
        v.pipe(v.any(), v.description('The bot email address.')),
      ]),
      SecurityToken: v.intersect([
        SensitiveStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The security token used to authenticate Amazon Chime with the outgoing event endpoint.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A resource that allows Enterprise account administrators to configure an interface to receive events from Amazon Chime.',
  ),
)

export type BotSchema = v.InferOutput<typeof BotSchema>

export const CreateBotResponseSchema = v.partial(
  v.object({ Bot: v.intersect([BotSchema, v.pipe(v.any(), v.description('The bot details.'))]) }),
)

export type CreateBotResponseSchema = v.InferOutput<typeof CreateBotResponseSchema>

export const CreateChannelResponseSchema = v.partial(
  v.object({
    ChannelArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the channel.')),
    ]),
  }),
)

export type CreateChannelResponseSchema = v.InferOutput<typeof CreateChannelResponseSchema>

export const CreateChannelBanResponseSchema = v.partial(
  v.object({
    ChannelArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the response to the ban request.')),
    ]),
    Member: v.intersect([
      IdentitySchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>ChannelArn</code> and <code>BannedIdentity</code> of the member in the ban response.',
        ),
      ),
    ]),
  }),
)

export type CreateChannelBanResponseSchema = v.InferOutput<typeof CreateChannelBanResponseSchema>

export const CreateChannelMembershipResponseSchema = v.partial(
  v.object({
    ChannelArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the channel.')),
    ]),
    Member: v.intersect([
      IdentitySchema,
      v.pipe(v.any(), v.description('The ARN and metadata of the member being added.')),
    ]),
  }),
)

export type CreateChannelMembershipResponseSchema = v.InferOutput<
  typeof CreateChannelMembershipResponseSchema
>

export const CreateChannelModeratorResponseSchema = v.partial(
  v.object({
    ChannelArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the channel.')),
    ]),
    ChannelModerator: v.intersect([
      IdentitySchema,
      v.pipe(v.any(), v.description('The ARNs of the channel and the moderator.')),
    ]),
  }),
)

export type CreateChannelModeratorResponseSchema = v.InferOutput<
  typeof CreateChannelModeratorResponseSchema
>

export const MediaPipelineSourceTypeSchema = v.literal('ChimeSdkMeeting')

export type MediaPipelineSourceTypeSchema = v.InferOutput<typeof MediaPipelineSourceTypeSchema>

export const ArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ArnSchema = v.InferOutput<typeof ArnSchema>

export const MediaPipelineStatusSchema = v.picklist([
  'Initializing',
  'InProgress',
  'Failed',
  'Stopping',
  'Stopped',
])

export type MediaPipelineStatusSchema = v.InferOutput<typeof MediaPipelineStatusSchema>

export const MediaPipelineSinkTypeSchema = v.literal('S3Bucket')

export type MediaPipelineSinkTypeSchema = v.InferOutput<typeof MediaPipelineSinkTypeSchema>

export const AttendeeIdListSchema = v.pipe(v.array(GuidStringSchema), v.minLength(1))

export type AttendeeIdListSchema = v.InferOutput<typeof AttendeeIdListSchema>

export const ExternalUserIdListSchema = v.pipe(v.array(ExternalUserIdTypeSchema), v.minLength(1))

export type ExternalUserIdListSchema = v.InferOutput<typeof ExternalUserIdListSchema>

export const SelectedVideoStreamsSchema = v.pipe(
  v.partial(
    v.object({
      AttendeeIds: v.intersect([
        AttendeeIdListSchema,
        v.pipe(
          v.any(),
          v.description('The attendee IDs of the streams selected for a media capture pipeline. '),
        ),
      ]),
      ExternalUserIds: v.intersect([
        ExternalUserIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The external user IDs of the streams selected for a media capture pipeline.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "The video streams to capture for a specified media capture pipeline. The total number of video streams can't exceed 25.",
  ),
)

export type SelectedVideoStreamsSchema = v.InferOutput<typeof SelectedVideoStreamsSchema>

export const SourceConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      SelectedVideoStreams: v.intersect([
        SelectedVideoStreamsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The selected video streams to capture for a specified media capture pipeline. The number of video streams can't exceed 25.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Source configuration for a specified media capture pipeline.'),
)

export type SourceConfigurationSchema = v.InferOutput<typeof SourceConfigurationSchema>

export const AudioMuxTypeSchema = v.picklist(['AudioOnly', 'AudioWithActiveSpeakerVideo'])

export type AudioMuxTypeSchema = v.InferOutput<typeof AudioMuxTypeSchema>

export const AudioArtifactsConfigurationSchema = v.pipe(
  v.object({
    MuxType: v.intersect([
      AudioMuxTypeSchema,
      v.pipe(v.any(), v.description('The MUX type of the audio artifact configuration object.')),
    ]),
  }),
  v.description('The audio artifact configuration object.'),
)

export type AudioArtifactsConfigurationSchema = v.InferOutput<
  typeof AudioArtifactsConfigurationSchema
>

export const ArtifactsStateSchema = v.picklist(['Enabled', 'Disabled'])

export type ArtifactsStateSchema = v.InferOutput<typeof ArtifactsStateSchema>

export const VideoMuxTypeSchema = v.literal('VideoOnly')

export type VideoMuxTypeSchema = v.InferOutput<typeof VideoMuxTypeSchema>

export const VideoArtifactsConfigurationSchema = v.pipe(
  v.object({
    State: v.intersect([
      ArtifactsStateSchema,
      v.pipe(
        v.any(),
        v.description('Indicates whether the video artifact is enabled or disabled.'),
      ),
    ]),
    MuxType: v.optional(
      v.intersect([
        VideoMuxTypeSchema,
        v.pipe(v.any(), v.description('The MUX type of the video artifact configuration object.')),
      ]),
    ),
  }),
  v.description('The video artifact configuration object.'),
)

export type VideoArtifactsConfigurationSchema = v.InferOutput<
  typeof VideoArtifactsConfigurationSchema
>

export const ContentMuxTypeSchema = v.literal('ContentOnly')

export type ContentMuxTypeSchema = v.InferOutput<typeof ContentMuxTypeSchema>

export const ContentArtifactsConfigurationSchema = v.pipe(
  v.object({
    State: v.intersect([
      ArtifactsStateSchema,
      v.pipe(
        v.any(),
        v.description('Indicates whether the content artifact is enabled or disabled.'),
      ),
    ]),
    MuxType: v.optional(
      v.intersect([
        ContentMuxTypeSchema,
        v.pipe(v.any(), v.description('The MUX type of the artifact configuration.')),
      ]),
    ),
  }),
  v.description('The content artifact object.'),
)

export type ContentArtifactsConfigurationSchema = v.InferOutput<
  typeof ContentArtifactsConfigurationSchema
>

export const ArtifactsConfigurationSchema = v.pipe(
  v.object({
    Audio: v.intersect([
      AudioArtifactsConfigurationSchema,
      v.pipe(v.any(), v.description('The configuration for the audio artifacts.')),
    ]),
    Video: v.intersect([
      VideoArtifactsConfigurationSchema,
      v.pipe(v.any(), v.description('The configuration for the video artifacts.')),
    ]),
    Content: v.intersect([
      ContentArtifactsConfigurationSchema,
      v.pipe(v.any(), v.description('The configuration for the content artifacts.')),
    ]),
  }),
  v.description('The configuration for the artifacts.'),
)

export type ArtifactsConfigurationSchema = v.InferOutput<typeof ArtifactsConfigurationSchema>

export const ChimeSdkMeetingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      SourceConfiguration: v.intersect([
        SourceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The source configuration for a specified media capture pipeline.'),
        ),
      ]),
      ArtifactsConfiguration: v.intersect([
        ArtifactsConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The configuration for the artifacts in an Amazon Chime SDK meeting.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The configuration object of the Amazon Chime SDK meeting for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
  ),
)

export type ChimeSdkMeetingConfigurationSchema = v.InferOutput<
  typeof ChimeSdkMeetingConfigurationSchema
>

export const MediaCapturePipelineSchema = v.pipe(
  v.partial(
    v.object({
      MediaPipelineId: v.intersect([
        GuidStringSchema,
        v.pipe(v.any(), v.description('The ID of a media capture pipeline.')),
      ]),
      SourceType: v.intersect([
        MediaPipelineSourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Source type from which media artifacts are saved. You must use <code>ChimeMeeting</code>.',
          ),
        ),
      ]),
      SourceArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('ARN of the source from which the media artifacts will be saved.'),
        ),
      ]),
      Status: v.intersect([
        MediaPipelineStatusSchema,
        v.pipe(v.any(), v.description('The status of the media capture pipeline.')),
      ]),
      SinkType: v.intersect([
        MediaPipelineSinkTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Destination type to which the media artifacts are saved. You must use an S3 Bucket.',
          ),
        ),
      ]),
      SinkArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('ARN of the destination to which the media artifacts are saved.'),
        ),
      ]),
      CreatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time at which the capture pipeline was created, in ISO 8601 format.'),
        ),
      ]),
      UpdatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time at which the capture pipeline was updated, in ISO 8601 format.'),
        ),
      ]),
      ChimeSdkMeetingConfiguration: v.intersect([
        ChimeSdkMeetingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A media capture pipeline object consisting of an ID, source type, source ARN, a sink type, a sink ARN, and a configuration object.',
  ),
)

export type MediaCapturePipelineSchema = v.InferOutput<typeof MediaCapturePipelineSchema>

export const CreateMediaCapturePipelineResponseSchema = v.partial(
  v.object({
    MediaCapturePipeline: v.intersect([
      MediaCapturePipelineSchema,
      v.pipe(
        v.any(),
        v.description(
          'A media capture pipeline object, the ID, source type, source ARN, sink type, and sink ARN of a media capture pipeline object.',
        ),
      ),
    ]),
  }),
)

export type CreateMediaCapturePipelineResponseSchema = v.InferOutput<
  typeof CreateMediaCapturePipelineResponseSchema
>

export const ExternalMeetingIdTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(2),
  v.maxCodePoints(64),
)

export type ExternalMeetingIdTypeSchema = v.InferOutput<typeof ExternalMeetingIdTypeSchema>

export const UriTypeSchema = v.pipe(v.string(), v.maxCodePoints(4096))

export type UriTypeSchema = v.InferOutput<typeof UriTypeSchema>

export const MediaPlacementSchema = v.pipe(
  v.partial(
    v.object({
      AudioHostUrl: v.intersect([
        UriTypeSchema,
        v.pipe(v.any(), v.description('The audio host URL.')),
      ]),
      AudioFallbackUrl: v.intersect([
        UriTypeSchema,
        v.pipe(v.any(), v.description('The audio fallback URL.')),
      ]),
      ScreenDataUrl: v.intersect([
        UriTypeSchema,
        v.pipe(v.any(), v.description('The screen data URL.')),
      ]),
      ScreenSharingUrl: v.intersect([
        UriTypeSchema,
        v.pipe(v.any(), v.description('The screen sharing URL.')),
      ]),
      ScreenViewingUrl: v.intersect([
        UriTypeSchema,
        v.pipe(v.any(), v.description('The screen viewing URL.')),
      ]),
      SignalingUrl: v.intersect([
        UriTypeSchema,
        v.pipe(v.any(), v.description('The signaling URL.')),
      ]),
      TurnControlUrl: v.intersect([
        UriTypeSchema,
        v.pipe(v.any(), v.description('The turn control URL.')),
      ]),
      EventIngestionUrl: v.intersect([
        UriTypeSchema,
        v.pipe(
          v.any(),
          v.description('The event ingestion URL to which you send client meeting events.'),
        ),
      ]),
    }),
  ),
  v.description(
    'A set of endpoints used by clients to connect to the media service group for an Amazon Chime SDK meeting.',
  ),
)

export type MediaPlacementSchema = v.InferOutput<typeof MediaPlacementSchema>

export const MeetingSchema = v.pipe(
  v.partial(
    v.object({
      MeetingId: v.intersect([
        GuidStringSchema,
        v.pipe(v.any(), v.description('The Amazon Chime SDK meeting ID.')),
      ]),
      ExternalMeetingId: v.intersect([
        ExternalMeetingIdTypeSchema,
        v.pipe(v.any(), v.description('The external meeting ID.')),
      ]),
      MediaPlacement: v.intersect([
        MediaPlacementSchema,
        v.pipe(v.any(), v.description('The media placement for the meeting.')),
      ]),
      MediaRegion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Region in which you create the meeting. Available values: <code>af-south-1</code>, <code>ap-northeast-1</code>, <code>ap-northeast-2</code>, <code>ap-south-1</code>, <code>ap-southeast-1</code>, <code>ap-southeast-2</code>, <code>ca-central-1</code>, <code>eu-central-1</code>, <code>eu-north-1</code>, <code>eu-south-1</code>, <code>eu-west-1</code>, <code>eu-west-2</code>, <code>eu-west-3</code>, <code>sa-east-1</code>, <code>us-east-1</code>, <code>us-east-2</code>, <code>us-west-1</code>, <code>us-west-2</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A meeting created using the Amazon Chime SDK.'),
)

export type MeetingSchema = v.InferOutput<typeof MeetingSchema>

export const CreateMeetingResponseSchema = v.partial(
  v.object({
    Meeting: v.intersect([
      MeetingSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The meeting information, including the meeting ID and <code>MediaPlacement</code> . ',
        ),
      ),
    ]),
  }),
)

export type CreateMeetingResponseSchema = v.InferOutput<typeof CreateMeetingResponseSchema>

export const CreateMeetingDialOutResponseSchema = v.partial(
  v.object({
    TransactionId: v.intersect([
      GuidStringSchema,
      v.pipe(v.any(), v.description('Unique ID that tracks API calls.')),
    ]),
  }),
)

export type CreateMeetingDialOutResponseSchema = v.InferOutput<
  typeof CreateMeetingDialOutResponseSchema
>

export const CreateMeetingWithAttendeesResponseSchema = v.partial(
  v.object({
    Meeting: v.intersect([
      MeetingSchema,
      v.pipe(v.any(), v.description('A meeting created using the Amazon Chime SDK.')),
    ]),
    Attendees: v.intersect([
      AttendeeListSchema,
      v.pipe(
        v.any(),
        v.description('The attendee information, including attendees IDs and join tokens.'),
      ),
    ]),
    Errors: v.intersect([
      BatchCreateAttendeeErrorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the action fails for one or more of the attendees in the request, a list of the attendees is returned, along with error codes and error messages.',
        ),
      ),
    ]),
  }),
)

export type CreateMeetingWithAttendeesResponseSchema = v.InferOutput<
  typeof CreateMeetingWithAttendeesResponseSchema
>

export const PhoneNumberOrderStatusSchema = v.picklist([
  'Processing',
  'Successful',
  'Failed',
  'Partial',
])

export type PhoneNumberOrderStatusSchema = v.InferOutput<typeof PhoneNumberOrderStatusSchema>

export const OrderedPhoneNumberStatusSchema = v.picklist(['Processing', 'Acquired', 'Failed'])

export type OrderedPhoneNumberStatusSchema = v.InferOutput<typeof OrderedPhoneNumberStatusSchema>

export const OrderedPhoneNumberSchema = v.pipe(
  v.partial(
    v.object({
      E164PhoneNumber: v.intersect([
        E164PhoneNumberSchema,
        v.pipe(v.any(), v.description('The phone number, in E.164 format.')),
      ]),
      Status: v.intersect([
        OrderedPhoneNumberStatusSchema,
        v.pipe(v.any(), v.description('The phone number status.')),
      ]),
    }),
  ),
  v.description('A phone number for which an order has been placed.'),
)

export type OrderedPhoneNumberSchema = v.InferOutput<typeof OrderedPhoneNumberSchema>

export const OrderedPhoneNumberListSchema = v.array(OrderedPhoneNumberSchema)

export type OrderedPhoneNumberListSchema = v.InferOutput<typeof OrderedPhoneNumberListSchema>

export const PhoneNumberOrderSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumberOrderId: v.intersect([
        GuidStringSchema,
        v.pipe(v.any(), v.description('The phone number order ID.')),
      ]),
      ProductType: v.intersect([
        PhoneNumberProductTypeSchema,
        v.pipe(v.any(), v.description('The phone number order product type.')),
      ]),
      Status: v.intersect([
        PhoneNumberOrderStatusSchema,
        v.pipe(v.any(), v.description('The status of the phone number order.')),
      ]),
      OrderedPhoneNumbers: v.intersect([
        OrderedPhoneNumberListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ordered phone number details, such as the phone number in E.164 format and the phone number status.',
          ),
        ),
      ]),
      CreatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The phone number order creation time stamp, in ISO 8601 format.'),
        ),
      ]),
      UpdatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The updated phone number order time stamp, in ISO 8601 format.'),
        ),
      ]),
    }),
  ),
  v.description('The details of a phone number order created for Amazon Chime.'),
)

export type PhoneNumberOrderSchema = v.InferOutput<typeof PhoneNumberOrderSchema>

export const CreatePhoneNumberOrderResponseSchema = v.partial(
  v.object({
    PhoneNumberOrder: v.intersect([
      PhoneNumberOrderSchema,
      v.pipe(v.any(), v.description('The phone number order details.')),
    ]),
  }),
)

export type CreatePhoneNumberOrderResponseSchema = v.InferOutput<
  typeof CreatePhoneNumberOrderResponseSchema
>

export const NonEmptyString128Schema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type NonEmptyString128Schema = v.InferOutput<typeof NonEmptyString128Schema>

export const String128Schema = v.pipe(v.string(), v.maxCodePoints(128))

export type String128Schema = v.InferOutput<typeof String128Schema>

export const ProxySessionStatusSchema = v.picklist(['Open', 'InProgress', 'Closed'])

export type ProxySessionStatusSchema = v.InferOutput<typeof ProxySessionStatusSchema>

export const PositiveIntegerSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type PositiveIntegerSchema = v.InferOutput<typeof PositiveIntegerSchema>

export const CapabilitySchema = v.picklist(['Voice', 'SMS'])

export type CapabilitySchema = v.InferOutput<typeof CapabilitySchema>

export const CapabilityListSchema = v.array(CapabilitySchema)

export type CapabilityListSchema = v.InferOutput<typeof CapabilityListSchema>

export const ParticipantSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumber: v.intersect([
        E164PhoneNumberSchema,
        v.pipe(v.any(), v.description("The participant's phone number.")),
      ]),
      ProxyPhoneNumber: v.intersect([
        E164PhoneNumberSchema,
        v.pipe(v.any(), v.description("The participant's proxy phone number.")),
      ]),
    }),
  ),
  v.description(
    'The phone number and proxy phone number for a participant in an Amazon Chime Voice Connector proxy session.',
  ),
)

export type ParticipantSchema = v.InferOutput<typeof ParticipantSchema>

export const ParticipantsSchema = v.array(ParticipantSchema)

export type ParticipantsSchema = v.InferOutput<typeof ParticipantsSchema>

export const NumberSelectionBehaviorSchema = v.picklist(['PreferSticky', 'AvoidSticky'])

export type NumberSelectionBehaviorSchema = v.InferOutput<typeof NumberSelectionBehaviorSchema>

export const GeoMatchLevelSchema = v.picklist(['Country', 'AreaCode'])

export type GeoMatchLevelSchema = v.InferOutput<typeof GeoMatchLevelSchema>

export const CountrySchema = v.pipe(v.string(), v.regex(/^$|^[A-Z]{2,2}$/))

export type CountrySchema = v.InferOutput<typeof CountrySchema>

export const AreaCodeSchema = v.pipe(v.string(), v.regex(/^$|^[0-9]{3,3}$/))

export type AreaCodeSchema = v.InferOutput<typeof AreaCodeSchema>

export const GeoMatchParamsSchema = v.pipe(
  v.object({
    Country: v.intersect([CountrySchema, v.pipe(v.any(), v.description('The country.'))]),
    AreaCode: v.intersect([AreaCodeSchema, v.pipe(v.any(), v.description('The area code.'))]),
  }),
  v.description('The country and area code for a proxy phone number in a proxy phone session.'),
)

export type GeoMatchParamsSchema = v.InferOutput<typeof GeoMatchParamsSchema>

export const ProxySessionSchema = v.pipe(
  v.partial(
    v.object({
      VoiceConnectorId: v.intersect([
        NonEmptyString128Schema,
        v.pipe(v.any(), v.description('The Amazon Chime voice connector ID.')),
      ]),
      ProxySessionId: v.intersect([
        NonEmptyString128Schema,
        v.pipe(v.any(), v.description('The proxy session ID.')),
      ]),
      Name: v.intersect([
        String128Schema,
        v.pipe(v.any(), v.description('The name of the proxy session.')),
      ]),
      Status: v.intersect([
        ProxySessionStatusSchema,
        v.pipe(v.any(), v.description('The status of the proxy session.')),
      ]),
      ExpiryMinutes: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('The number of minutes allowed for the proxy session.')),
      ]),
      Capabilities: v.intersect([
        CapabilityListSchema,
        v.pipe(v.any(), v.description('The proxy session capabilities.')),
      ]),
      CreatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(v.any(), v.description('The created time stamp, in ISO 8601 format.')),
      ]),
      UpdatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(v.any(), v.description('The updated time stamp, in ISO 8601 format.')),
      ]),
      EndedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(v.any(), v.description('The ended time stamp, in ISO 8601 format.')),
      ]),
      Participants: v.intersect([
        ParticipantsSchema,
        v.pipe(v.any(), v.description('The proxy session participants.')),
      ]),
      NumberSelectionBehavior: v.intersect([
        NumberSelectionBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The preference for proxy phone number reuse, or stickiness, between the same participants across sessions.',
          ),
        ),
      ]),
      GeoMatchLevel: v.intersect([
        GeoMatchLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The preference for matching the country or area code of the proxy phone number with that of the first participant.',
          ),
        ),
      ]),
      GeoMatchParams: v.intersect([
        GeoMatchParamsSchema,
        v.pipe(v.any(), v.description('The country and area code for the proxy phone number.')),
      ]),
    }),
  ),
  v.description('The proxy session for an Amazon Chime Voice Connector.'),
)

export type ProxySessionSchema = v.InferOutput<typeof ProxySessionSchema>

export const CreateProxySessionResponseSchema = v.partial(
  v.object({
    ProxySession: v.intersect([
      ProxySessionSchema,
      v.pipe(v.any(), v.description('The proxy session details.')),
    ]),
  }),
)

export type CreateProxySessionResponseSchema = v.InferOutput<
  typeof CreateProxySessionResponseSchema
>

export const RoomSchema = v.pipe(
  v.partial(
    v.object({
      RoomId: v.intersect([NonEmptyStringSchema, v.pipe(v.any(), v.description('The room ID.'))]),
      Name: v.intersect([SensitiveStringSchema, v.pipe(v.any(), v.description('The room name.'))]),
      AccountId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Amazon Chime account ID.')),
      ]),
      CreatedBy: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The identifier of the room creator.')),
      ]),
      CreatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(v.any(), v.description('The room creation timestamp, in ISO 8601 format.')),
      ]),
      UpdatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(v.any(), v.description('The room update timestamp, in ISO 8601 format.')),
      ]),
    }),
  ),
  v.description('The Amazon Chime chat room details.'),
)

export type RoomSchema = v.InferOutput<typeof RoomSchema>

export const CreateRoomResponseSchema = v.partial(
  v.object({
    Room: v.intersect([RoomSchema, v.pipe(v.any(), v.description('The room details.'))]),
  }),
)

export type CreateRoomResponseSchema = v.InferOutput<typeof CreateRoomResponseSchema>

export const MemberTypeSchema = v.picklist(['User', 'Bot', 'Webhook'])

export type MemberTypeSchema = v.InferOutput<typeof MemberTypeSchema>

export const MemberSchema = v.pipe(
  v.partial(
    v.object({
      MemberId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The member ID (user ID or bot ID).')),
      ]),
      MemberType: v.intersect([
        MemberTypeSchema,
        v.pipe(v.any(), v.description('The member type.')),
      ]),
      Email: v.intersect([
        SensitiveStringSchema,
        v.pipe(v.any(), v.description('The member email address.')),
      ]),
      FullName: v.intersect([
        SensitiveStringSchema,
        v.pipe(v.any(), v.description('The member name.')),
      ]),
      AccountId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Amazon Chime account ID.')),
      ]),
    }),
  ),
  v.description('The member details, such as email address, name, member ID, and member type.'),
)

export type MemberSchema = v.InferOutput<typeof MemberSchema>

export const RoomMembershipSchema = v.pipe(
  v.partial(
    v.object({
      RoomId: v.intersect([NonEmptyStringSchema, v.pipe(v.any(), v.description('The room ID.'))]),
      Member: v.intersect([
        MemberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The member details, such as email address, name, member ID, and member type.',
          ),
        ),
      ]),
      Role: v.intersect([
        RoomMembershipRoleSchema,
        v.pipe(v.any(), v.description('The membership role.')),
      ]),
      InvitedBy: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The identifier of the user that invited the room member.')),
      ]),
      UpdatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(v.any(), v.description('The room membership update timestamp, in ISO 8601 format.')),
      ]),
    }),
  ),
  v.description('The room membership details.'),
)

export type RoomMembershipSchema = v.InferOutput<typeof RoomMembershipSchema>

export const CreateRoomMembershipResponseSchema = v.partial(
  v.object({
    RoomMembership: v.intersect([
      RoomMembershipSchema,
      v.pipe(v.any(), v.description('The room membership details.')),
    ]),
  }),
)

export type CreateRoomMembershipResponseSchema = v.InferOutput<
  typeof CreateRoomMembershipResponseSchema
>

export const SipMediaApplicationNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type SipMediaApplicationNameSchema = v.InferOutput<typeof SipMediaApplicationNameSchema>

export const FunctionArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
  ),
  v.maxCodePoints(10000),
)

export type FunctionArnSchema = v.InferOutput<typeof FunctionArnSchema>

export const SipMediaApplicationEndpointSchema = v.pipe(
  v.partial(
    v.object({
      LambdaArn: v.intersect([
        FunctionArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Valid Amazon Resource Name (ARN) of the Lambda function, version, or alias. The function must be created in the same AWS Region as the SIP media application.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The endpoint assigned to the SIP media application.'),
)

export type SipMediaApplicationEndpointSchema = v.InferOutput<
  typeof SipMediaApplicationEndpointSchema
>

export const SipMediaApplicationEndpointListSchema = v.pipe(
  v.array(SipMediaApplicationEndpointSchema),
  v.length(1),
)

export type SipMediaApplicationEndpointListSchema = v.InferOutput<
  typeof SipMediaApplicationEndpointListSchema
>

export const SipMediaApplicationSchema = v.pipe(
  v.partial(
    v.object({
      SipMediaApplicationId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The SIP media application ID.')),
      ]),
      AwsRegion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The AWS Region in which the SIP media application is created.'),
        ),
      ]),
      Name: v.intersect([
        SipMediaApplicationNameSchema,
        v.pipe(v.any(), v.description('The name of the SIP media application.')),
      ]),
      Endpoints: v.intersect([
        SipMediaApplicationEndpointListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of endpoints for SIP media application. Currently, only one endpoint per SIP media application is permitted.',
          ),
        ),
      ]),
      CreatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The SIP media application creation timestamp, in ISO 8601 format.'),
        ),
      ]),
      UpdatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The SIP media application updated timestamp, in ISO 8601 format.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The details of the SIP media application, including name and endpoints. An AWS account can have multiple SIP media applications.',
  ),
)

export type SipMediaApplicationSchema = v.InferOutput<typeof SipMediaApplicationSchema>

export const CreateSipMediaApplicationResponseSchema = v.partial(
  v.object({
    SipMediaApplication: v.intersect([
      SipMediaApplicationSchema,
      v.pipe(v.any(), v.description('The SIP media application details.')),
    ]),
  }),
)

export type CreateSipMediaApplicationResponseSchema = v.InferOutput<
  typeof CreateSipMediaApplicationResponseSchema
>

export const SipMediaApplicationCallSchema = v.pipe(
  v.partial(
    v.object({
      TransactionId: v.intersect([
        GuidStringSchema,
        v.pipe(v.any(), v.description('The transaction ID of a call.')),
      ]),
    }),
  ),
  v.description('A <code>Call</code> instance for a SIP media application.'),
)

export type SipMediaApplicationCallSchema = v.InferOutput<typeof SipMediaApplicationCallSchema>

export const CreateSipMediaApplicationCallResponseSchema = v.partial(
  v.object({
    SipMediaApplicationCall: v.intersect([
      SipMediaApplicationCallSchema,
      v.pipe(v.any(), v.description('The actual call.')),
    ]),
  }),
)

export type CreateSipMediaApplicationCallResponseSchema = v.InferOutput<
  typeof CreateSipMediaApplicationCallResponseSchema
>

export const SipRuleNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type SipRuleNameSchema = v.InferOutput<typeof SipRuleNameSchema>

export const SipRuleTriggerTypeSchema = v.picklist(['ToPhoneNumber', 'RequestUriHostname'])

export type SipRuleTriggerTypeSchema = v.InferOutput<typeof SipRuleTriggerTypeSchema>

export const SipApplicationPrioritySchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type SipApplicationPrioritySchema = v.InferOutput<typeof SipApplicationPrioritySchema>

export const SipRuleTargetApplicationSchema = v.pipe(
  v.partial(
    v.object({
      SipMediaApplicationId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The SIP media application ID.')),
      ]),
      Priority: v.intersect([
        SipApplicationPrioritySchema,
        v.pipe(v.any(), v.description('Priority of the SIP media application in the target list.')),
      ]),
      AwsRegion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The AWS Region of the target application.')),
      ]),
    }),
  ),
  v.description(
    'Target SIP media application and other details, such as priority and AWS Region, to be specified in the SIP rule. Only one SIP rule per AWS Region can be provided.',
  ),
)

export type SipRuleTargetApplicationSchema = v.InferOutput<typeof SipRuleTargetApplicationSchema>

export const SipRuleTargetApplicationListSchema = v.pipe(
  v.array(SipRuleTargetApplicationSchema),
  v.minLength(1),
  v.maxLength(25),
)

export type SipRuleTargetApplicationListSchema = v.InferOutput<
  typeof SipRuleTargetApplicationListSchema
>

export const SipRuleSchema = v.pipe(
  v.partial(
    v.object({
      SipRuleId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The SIP rule ID.')),
      ]),
      Name: v.intersect([
        SipRuleNameSchema,
        v.pipe(v.any(), v.description('The name of the SIP rule.')),
      ]),
      Disabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the SIP rule is enabled or disabled. You must disable a rule before you can delete it.',
          ),
        ),
      ]),
      TriggerType: v.intersect([
        SipRuleTriggerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of trigger assigned to the SIP rule in <code>TriggerValue</code>, currently <code>RequestUriHostname</code> or <code>ToPhoneNumber</code>.',
          ),
        ),
      ]),
      TriggerValue: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>TriggerType</code> is <code>RequestUriHostname</code>, then the value can be the outbound host name of the Amazon Chime Voice Connector. If <code>TriggerType</code> is <code>ToPhoneNumber</code>, then the value can be a customer-owned phone number in E164 format. <code>SipRule</code> is triggered when a SIP rule requests host name or <code>ToPhoneNumber</code> matches in the incoming SIP request.',
          ),
        ),
      ]),
      TargetApplications: v.intersect([
        SipRuleTargetApplicationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Target SIP media application and other details, such as priority and AWS Region, to be specified in the SIP rule. Only one SIP rule per AWS Region can be provided.',
          ),
        ),
      ]),
      CreatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time at which the SIP rule was created, in ISO 8601 format.'),
        ),
      ]),
      UpdatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time at which the SIP rule was last updated, in ISO 8601 format.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The SIP rule details, including name, triggers, and target applications. An AWS account can have multiple SIP rules.',
  ),
)

export type SipRuleSchema = v.InferOutput<typeof SipRuleSchema>

export const CreateSipRuleResponseSchema = v.partial(
  v.object({
    SipRule: v.intersect([
      SipRuleSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns the SIP rule information, including the rule ID, triggers, and target applications.',
        ),
      ),
    ]),
  }),
)

export type CreateSipRuleResponseSchema = v.InferOutput<typeof CreateSipRuleResponseSchema>

export const EmailAddressSchema = v.pipe(v.string(), v.regex(/.+@.+\..+/))

export type EmailAddressSchema = v.InferOutput<typeof EmailAddressSchema>

export const RegistrationStatusSchema = v.picklist(['Unregistered', 'Registered', 'Suspended'])

export type RegistrationStatusSchema = v.InferOutput<typeof RegistrationStatusSchema>

export const InviteStatusSchema = v.picklist(['Pending', 'Accepted', 'Failed'])

export type InviteStatusSchema = v.InferOutput<typeof InviteStatusSchema>

export const UserSchema = v.pipe(
  v.object({
    UserId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The user ID.'))]),
    AccountId: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The Amazon Chime account ID.'))]),
    ),
    PrimaryEmail: v.optional(
      v.intersect([
        EmailAddressSchema,
        v.pipe(v.any(), v.description('The primary email address of the user.')),
      ]),
    ),
    PrimaryProvisionedNumber: v.optional(
      v.intersect([
        SensitiveStringSchema,
        v.pipe(v.any(), v.description('The primary phone number associated with the user.')),
      ]),
    ),
    DisplayName: v.optional(
      v.intersect([
        SensitiveStringSchema,
        v.pipe(v.any(), v.description('The display name of the user.')),
      ]),
    ),
    LicenseType: v.optional(
      v.intersect([
        LicenseSchema,
        v.pipe(v.any(), v.description('The license type for the user.')),
      ]),
    ),
    UserType: v.optional(
      v.intersect([UserTypeSchema, v.pipe(v.any(), v.description('The user type.'))]),
    ),
    UserRegistrationStatus: v.optional(
      v.intersect([
        RegistrationStatusSchema,
        v.pipe(v.any(), v.description('The user registration status.')),
      ]),
    ),
    UserInvitationStatus: v.optional(
      v.intersect([InviteStatusSchema, v.pipe(v.any(), v.description('The user invite status.'))]),
    ),
    RegisteredOn: v.optional(
      v.intersect([
        Iso8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description('Date and time when the user is registered, in ISO 8601 format.'),
        ),
      ]),
    ),
    InvitedOn: v.optional(
      v.intersect([
        Iso8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Date and time when the user is invited to the Amazon Chime account, in ISO 8601 format.',
          ),
        ),
      ]),
    ),
    AlexaForBusinessMetadata: v.optional(
      v.intersect([
        AlexaForBusinessMetadataSchema,
        v.pipe(v.any(), v.description('The Alexa for Business metadata.')),
      ]),
    ),
    PersonalPIN: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The user's personal meeting PIN.")),
      ]),
    ),
  }),
  v.description('The user on the Amazon Chime account.'),
)

export type UserSchema = v.InferOutput<typeof UserSchema>

export const CreateUserResponseSchema = v.partial(
  v.object({
    User: v.intersect([
      UserSchema,
      v.pipe(v.any(), v.description('The user on the Amazon Chime account.')),
    ]),
  }),
)

export type CreateUserResponseSchema = v.InferOutput<typeof CreateUserResponseSchema>

export const VoiceConnectorAwsRegionSchema = v.picklist(['us-east-1', 'us-west-2'])

export type VoiceConnectorAwsRegionSchema = v.InferOutput<typeof VoiceConnectorAwsRegionSchema>

export const VoiceConnectorNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type VoiceConnectorNameSchema = v.InferOutput<typeof VoiceConnectorNameSchema>

export const VoiceConnectorSchema = v.pipe(
  v.partial(
    v.object({
      VoiceConnectorId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Amazon Chime Voice Connector ID.')),
      ]),
      AwsRegion: v.intersect([
        VoiceConnectorAwsRegionSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The AWS Region in which the Amazon Chime Voice Connector is created. Default: <code>us-east-1</code>. ',
          ),
        ),
      ]),
      Name: v.intersect([
        VoiceConnectorNameSchema,
        v.pipe(v.any(), v.description('The name of the Amazon Chime Voice Connector.')),
      ]),
      OutboundHostName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The outbound host name for the Amazon Chime Voice Connector.'),
        ),
      ]),
      RequireEncryption: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Designates whether encryption is required for the Amazon Chime Voice Connector.',
          ),
        ),
      ]),
      CreatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Chime Voice Connector creation timestamp, in ISO 8601 format.'),
        ),
      ]),
      UpdatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The updated Amazon Chime Voice Connector timestamp, in ISO 8601 format.'),
        ),
      ]),
      VoiceConnectorArn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The ARN of the specified Amazon Chime Voice Connector.')),
      ]),
    }),
  ),
  v.description(
    'The Amazon Chime Voice Connector configuration, including outbound host name and encryption settings.',
  ),
)

export type VoiceConnectorSchema = v.InferOutput<typeof VoiceConnectorSchema>

export const CreateVoiceConnectorResponseSchema = v.partial(
  v.object({
    VoiceConnector: v.intersect([
      VoiceConnectorSchema,
      v.pipe(v.any(), v.description('The Amazon Chime Voice Connector details.')),
    ]),
  }),
)

export type CreateVoiceConnectorResponseSchema = v.InferOutput<
  typeof CreateVoiceConnectorResponseSchema
>

export const VoiceConnectorGroupNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type VoiceConnectorGroupNameSchema = v.InferOutput<typeof VoiceConnectorGroupNameSchema>

export const VoiceConnectorItemPrioritySchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(99),
)

export type VoiceConnectorItemPrioritySchema = v.InferOutput<
  typeof VoiceConnectorItemPrioritySchema
>

export const VoiceConnectorItemSchema = v.pipe(
  v.object({
    VoiceConnectorId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The Amazon Chime Voice Connector ID.')),
    ]),
    Priority: v.intersect([
      VoiceConnectorItemPrioritySchema,
      v.pipe(
        v.any(),
        v.description(
          'The priority associated with the Amazon Chime Voice Connector, with 1 being the highest priority. Higher priority Amazon Chime Voice Connectors are attempted first.',
        ),
      ),
    ]),
  }),
  v.description(
    'For Amazon Chime Voice Connector groups, the Amazon Chime Voice Connectors to which to route inbound calls. Includes priority configuration settings. Limit: 3 <code>VoiceConnectorItems</code> per Amazon Chime Voice Connector group.',
  ),
)

export type VoiceConnectorItemSchema = v.InferOutput<typeof VoiceConnectorItemSchema>

export const VoiceConnectorItemListSchema = v.array(VoiceConnectorItemSchema)

export type VoiceConnectorItemListSchema = v.InferOutput<typeof VoiceConnectorItemListSchema>

export const VoiceConnectorGroupSchema = v.pipe(
  v.partial(
    v.object({
      VoiceConnectorGroupId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Amazon Chime Voice Connector group ID.')),
      ]),
      Name: v.intersect([
        VoiceConnectorGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the Amazon Chime Voice Connector group.')),
      ]),
      VoiceConnectorItems: v.intersect([
        VoiceConnectorItemListSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Chime Voice Connectors to which to route inbound calls.'),
        ),
      ]),
      CreatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Chime Voice Connector group creation time stamp, in ISO 8601 format.',
          ),
        ),
      ]),
      UpdatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated Amazon Chime Voice Connector group time stamp, in ISO 8601 format.',
          ),
        ),
      ]),
      VoiceConnectorGroupArn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the specified Amazon Chime Voice Connector group.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The Amazon Chime Voice Connector group configuration, including associated Amazon Chime Voice Connectors. You can include Amazon Chime Voice Connectors from different AWS Regions in your group. This creates a fault tolerant mechanism for fallback in case of availability events.',
  ),
)

export type VoiceConnectorGroupSchema = v.InferOutput<typeof VoiceConnectorGroupSchema>

export const CreateVoiceConnectorGroupResponseSchema = v.partial(
  v.object({
    VoiceConnectorGroup: v.intersect([
      VoiceConnectorGroupSchema,
      v.pipe(v.any(), v.description('The Amazon Chime Voice Connector group details.')),
    ]),
  }),
)

export type CreateVoiceConnectorGroupResponseSchema = v.InferOutput<
  typeof CreateVoiceConnectorGroupResponseSchema
>

export const DeleteAccountResponseSchema = v.partial(v.object({}))

export type DeleteAccountResponseSchema = v.InferOutput<typeof DeleteAccountResponseSchema>

export const UnprocessableEntityExceptionSchema = v.any()

export type UnprocessableEntityExceptionSchema = v.InferOutput<
  typeof UnprocessableEntityExceptionSchema
>

export const NonEmptyResourceNameSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type NonEmptyResourceNameSchema = v.InferOutput<typeof NonEmptyResourceNameSchema>

export const MetadataSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(0),
  v.maxCodePoints(1024),
)

export type MetadataSchema = v.InferOutput<typeof MetadataSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampSchema = v.InferOutput<typeof TimestampSchema>

export const AppInstanceSchema = v.pipe(
  v.partial(
    v.object({
      AppInstanceArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the messaging instance.')),
      ]),
      Name: v.intersect([
        NonEmptyResourceNameSchema,
        v.pipe(v.any(), v.description('The name of an <code>AppInstance</code>.')),
      ]),
      Metadata: v.intersect([
        MetadataSchema,
        v.pipe(v.any(), v.description('The metadata of an <code>AppInstance</code>.')),
      ]),
      CreatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time at which an <code>AppInstance</code> was created. In epoch milliseconds.',
          ),
        ),
      ]),
      LastUpdatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time an <code>AppInstance</code> was last updated. In epoch milliseconds.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The details of an <code>AppInstance</code>, an instance of an Amazon Chime SDK messaging application.',
  ),
)

export type AppInstanceSchema = v.InferOutput<typeof AppInstanceSchema>

export const DescribeAppInstanceResponseSchema = v.partial(
  v.object({
    AppInstance: v.intersect([
      AppInstanceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN, metadata, created and last-updated timestamps, and the name of the <code>AppInstance</code>. All timestamps use epoch milliseconds.',
        ),
      ),
    ]),
  }),
)

export type DescribeAppInstanceResponseSchema = v.InferOutput<
  typeof DescribeAppInstanceResponseSchema
>

export const AppInstanceAdminSchema = v.pipe(
  v.partial(
    v.object({
      Admin: v.intersect([
        IdentitySchema,
        v.pipe(v.any(), v.description('The <code>AppInstanceAdmin</code> data.')),
      ]),
      AppInstanceArn: v.intersect([
        ChimeArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the <code>AppInstance</code> for which the user is an administrator.',
          ),
        ),
      ]),
      CreatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which an administrator was created.')),
      ]),
    }),
  ),
  v.description('The details of an <code>AppInstanceAdmin</code>.'),
)

export type AppInstanceAdminSchema = v.InferOutput<typeof AppInstanceAdminSchema>

export const DescribeAppInstanceAdminResponseSchema = v.partial(
  v.object({
    AppInstanceAdmin: v.intersect([
      AppInstanceAdminSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN and name of the <code>AppInstanceUser</code>, the ARN of the <code>AppInstance</code>, and the created and last-updated timestamps. All timestamps use epoch milliseconds.',
        ),
      ),
    ]),
  }),
)

export type DescribeAppInstanceAdminResponseSchema = v.InferOutput<
  typeof DescribeAppInstanceAdminResponseSchema
>

export const UserNameSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type UserNameSchema = v.InferOutput<typeof UserNameSchema>

export const AppInstanceUserSchema = v.pipe(
  v.partial(
    v.object({
      AppInstanceUserArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the <code>AppInstanceUser</code>.')),
      ]),
      Name: v.intersect([
        UserNameSchema,
        v.pipe(v.any(), v.description('The name of the <code>AppInstanceUser</code>.')),
      ]),
      CreatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time at which the <code>AppInstanceUser</code> was created.'),
        ),
      ]),
      Metadata: v.intersect([
        MetadataSchema,
        v.pipe(v.any(), v.description('The metadata of the <code>AppInstanceUser</code>.')),
      ]),
      LastUpdatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time at which the <code>AppInstanceUser</code> was last updated.'),
        ),
      ]),
    }),
  ),
  v.description('The details of an <code>AppInstanceUser</code>.'),
)

export type AppInstanceUserSchema = v.InferOutput<typeof AppInstanceUserSchema>

export const DescribeAppInstanceUserResponseSchema = v.partial(
  v.object({
    AppInstanceUser: v.intersect([
      AppInstanceUserSchema,
      v.pipe(v.any(), v.description('The name of the <code>AppInstanceUser</code>.')),
    ]),
  }),
)

export type DescribeAppInstanceUserResponseSchema = v.InferOutput<
  typeof DescribeAppInstanceUserResponseSchema
>

export const ChannelModeSchema = v.picklist(['UNRESTRICTED', 'RESTRICTED'])

export type ChannelModeSchema = v.InferOutput<typeof ChannelModeSchema>

export const ChannelPrivacySchema = v.picklist(['PUBLIC', 'PRIVATE'])

export type ChannelPrivacySchema = v.InferOutput<typeof ChannelPrivacySchema>

export const ChannelSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NonEmptyResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the channel.')),
      ]),
      ChannelArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the channel.')),
      ]),
      Mode: v.intersect([
        ChannelModeSchema,
        v.pipe(v.any(), v.description('The mode of the channel.')),
      ]),
      Privacy: v.intersect([
        ChannelPrivacySchema,
        v.pipe(v.any(), v.description("The channel's privacy setting.")),
      ]),
      Metadata: v.intersect([
        MetadataSchema,
        v.pipe(v.any(), v.description("The channel's metadata.")),
      ]),
      CreatedBy: v.intersect([
        IdentitySchema,
        v.pipe(v.any(), v.description('The <code>AppInstanceUser</code> who created the channel.')),
      ]),
      CreatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time at which the <code>AppInstanceUser</code> created the channel.'),
        ),
      ]),
      LastMessageTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time at which a member sent the last message in the channel.'),
        ),
      ]),
      LastUpdatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which a channel was last updated.')),
      ]),
    }),
  ),
  v.description('The details of a channel.'),
)

export type ChannelSchema = v.InferOutput<typeof ChannelSchema>

export const DescribeChannelResponseSchema = v.partial(
  v.object({
    Channel: v.intersect([ChannelSchema, v.pipe(v.any(), v.description('The channel details.'))]),
  }),
)

export type DescribeChannelResponseSchema = v.InferOutput<typeof DescribeChannelResponseSchema>

export const ChannelBanSchema = v.pipe(
  v.partial(
    v.object({
      Member: v.intersect([
        IdentitySchema,
        v.pipe(v.any(), v.description('The member being banned from the channel.')),
      ]),
      ChannelArn: v.intersect([
        ChimeArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the channel from which a member is being banned.'),
        ),
      ]),
      CreatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which the ban was created.')),
      ]),
      CreatedBy: v.intersect([
        IdentitySchema,
        v.pipe(v.any(), v.description('The <code>AppInstanceUser</code> who created the ban.')),
      ]),
    }),
  ),
  v.description('The details of a channel ban.'),
)

export type ChannelBanSchema = v.InferOutput<typeof ChannelBanSchema>

export const DescribeChannelBanResponseSchema = v.partial(
  v.object({
    ChannelBan: v.intersect([
      ChannelBanSchema,
      v.pipe(v.any(), v.description('The details of the ban.')),
    ]),
  }),
)

export type DescribeChannelBanResponseSchema = v.InferOutput<
  typeof DescribeChannelBanResponseSchema
>

export const ChannelMembershipSchema = v.pipe(
  v.partial(
    v.object({
      InvitedBy: v.intersect([
        IdentitySchema,
        v.pipe(v.any(), v.description('The identifier of the member who invited another member.')),
      ]),
      Type: v.intersect([
        ChannelMembershipTypeSchema,
        v.pipe(v.any(), v.description('The membership type set for the channel member.')),
      ]),
      Member: v.intersect([
        IdentitySchema,
        v.pipe(v.any(), v.description('The data of the channel member.')),
      ]),
      ChannelArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description("The ARN of the member's channel.")),
      ]),
      CreatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which the channel membership was created.')),
      ]),
      LastUpdatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which a channel membership was last updated.')),
      ]),
    }),
  ),
  v.description('The details of a channel member.'),
)

export type ChannelMembershipSchema = v.InferOutput<typeof ChannelMembershipSchema>

export const DescribeChannelMembershipResponseSchema = v.partial(
  v.object({
    ChannelMembership: v.intersect([
      ChannelMembershipSchema,
      v.pipe(v.any(), v.description('The details of the membership.')),
    ]),
  }),
)

export type DescribeChannelMembershipResponseSchema = v.InferOutput<
  typeof DescribeChannelMembershipResponseSchema
>

export const ChannelSummarySchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NonEmptyResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the channel.')),
      ]),
      ChannelArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the channel.')),
      ]),
      Mode: v.intersect([
        ChannelModeSchema,
        v.pipe(v.any(), v.description('The mode of the channel.')),
      ]),
      Privacy: v.intersect([
        ChannelPrivacySchema,
        v.pipe(v.any(), v.description('The privacy setting of the channel.')),
      ]),
      Metadata: v.intersect([
        MetadataSchema,
        v.pipe(v.any(), v.description('The metadata of the channel.')),
      ]),
      LastMessageTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which the last message in a channel was sent.')),
      ]),
    }),
  ),
  v.description('Summary of the details of a <code>Channel</code>.'),
)

export type ChannelSummarySchema = v.InferOutput<typeof ChannelSummarySchema>

export const AppInstanceUserMembershipSummarySchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        ChannelMembershipTypeSchema,
        v.pipe(v.any(), v.description('The type of <code>ChannelMembership</code>.')),
      ]),
      ReadMarkerTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which a message was last read.')),
      ]),
    }),
  ),
  v.description('Summary of the membership details of an <code>AppInstanceUser</code>.'),
)

export type AppInstanceUserMembershipSummarySchema = v.InferOutput<
  typeof AppInstanceUserMembershipSummarySchema
>

export const ChannelMembershipForAppInstanceUserSummarySchema = v.pipe(
  v.partial(
    v.object({
      ChannelSummary: v.intersect([
        ChannelSummarySchema,
        v.pipe(v.any(), v.description('Summary of the details of a <code>Channel</code>.')),
      ]),
      AppInstanceUserMembershipSummary: v.intersect([
        AppInstanceUserMembershipSummarySchema,
        v.pipe(
          v.any(),
          v.description('Summary of the membership details of an <code>AppInstanceUser</code>.'),
        ),
      ]),
    }),
  ),
  v.description('Summary of the channel membership details of an <code>AppInstanceUser</code>.'),
)

export type ChannelMembershipForAppInstanceUserSummarySchema = v.InferOutput<
  typeof ChannelMembershipForAppInstanceUserSummarySchema
>

export const DescribeChannelMembershipForAppInstanceUserResponseSchema = v.partial(
  v.object({
    ChannelMembership: v.intersect([
      ChannelMembershipForAppInstanceUserSummarySchema,
      v.pipe(v.any(), v.description('The channel to which a user belongs.')),
    ]),
  }),
)

export type DescribeChannelMembershipForAppInstanceUserResponseSchema = v.InferOutput<
  typeof DescribeChannelMembershipForAppInstanceUserResponseSchema
>

export const ChannelModeratedByAppInstanceUserSummarySchema = v.pipe(
  v.partial(
    v.object({
      ChannelSummary: v.intersect([
        ChannelSummarySchema,
        v.pipe(v.any(), v.description('Summary of the details of a <code>Channel</code>.')),
      ]),
    }),
  ),
  v.description('Summary of the details of a moderated channel.'),
)

export type ChannelModeratedByAppInstanceUserSummarySchema = v.InferOutput<
  typeof ChannelModeratedByAppInstanceUserSummarySchema
>

export const DescribeChannelModeratedByAppInstanceUserResponseSchema = v.partial(
  v.object({
    Channel: v.intersect([
      ChannelModeratedByAppInstanceUserSummarySchema,
      v.pipe(v.any(), v.description('The moderated channel.')),
    ]),
  }),
)

export type DescribeChannelModeratedByAppInstanceUserResponseSchema = v.InferOutput<
  typeof DescribeChannelModeratedByAppInstanceUserResponseSchema
>

export const ChannelModeratorSchema = v.pipe(
  v.partial(
    v.object({
      Moderator: v.intersect([
        IdentitySchema,
        v.pipe(v.any(), v.description("The moderator's data.")),
      ]),
      ChannelArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description("The ARN of the moderator's channel.")),
      ]),
      CreatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which the moderator was created.')),
      ]),
      CreatedBy: v.intersect([
        IdentitySchema,
        v.pipe(
          v.any(),
          v.description('The <code>AppInstanceUser</code> who created the moderator.'),
        ),
      ]),
    }),
  ),
  v.description('The details of a channel moderator.'),
)

export type ChannelModeratorSchema = v.InferOutput<typeof ChannelModeratorSchema>

export const DescribeChannelModeratorResponseSchema = v.partial(
  v.object({
    ChannelModerator: v.intersect([
      ChannelModeratorSchema,
      v.pipe(v.any(), v.description('The details of the channel moderator.')),
    ]),
  }),
)

export type DescribeChannelModeratorResponseSchema = v.InferOutput<
  typeof DescribeChannelModeratorResponseSchema
>

export const DisassociatePhoneNumberFromUserResponseSchema = v.partial(v.object({}))

export type DisassociatePhoneNumberFromUserResponseSchema = v.InferOutput<
  typeof DisassociatePhoneNumberFromUserResponseSchema
>

export const DisassociatePhoneNumbersFromVoiceConnectorResponseSchema = v.partial(
  v.object({
    PhoneNumberErrors: v.intersect([
      PhoneNumberErrorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
        ),
      ),
    ]),
  }),
)

export type DisassociatePhoneNumbersFromVoiceConnectorResponseSchema = v.InferOutput<
  typeof DisassociatePhoneNumbersFromVoiceConnectorResponseSchema
>

export const DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema = v.partial(
  v.object({
    PhoneNumberErrors: v.intersect([
      PhoneNumberErrorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
        ),
      ),
    ]),
  }),
)

export type DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema = v.InferOutput<
  typeof DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema
>

export const DisassociateSigninDelegateGroupsFromAccountResponseSchema = v.partial(v.object({}))

export type DisassociateSigninDelegateGroupsFromAccountResponseSchema = v.InferOutput<
  typeof DisassociateSigninDelegateGroupsFromAccountResponseSchema
>

export const GetAccountResponseSchema = v.partial(
  v.object({
    Account: v.intersect([
      AccountSchema,
      v.pipe(v.any(), v.description('The Amazon Chime account details.')),
    ]),
  }),
)

export type GetAccountResponseSchema = v.InferOutput<typeof GetAccountResponseSchema>

export const AccountSettingsSchema = v.pipe(
  v.partial(
    v.object({
      DisableRemoteControl: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Setting that stops or starts remote control of shared screens during meetings.',
          ),
        ),
      ]),
      EnableDialOut: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Setting that allows meeting participants to choose the <b>Call me at a phone number</b> option. For more information, see <a href="https://docs.aws.amazon.com/chime/latest/ug/chime-join-meeting.html">Join a Meeting without the Amazon Chime App</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Settings related to the Amazon Chime account. This includes settings that start or stop remote control of shared screens, or start or stop the dial-out option in the Amazon Chime web application. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>.',
  ),
)

export type AccountSettingsSchema = v.InferOutput<typeof AccountSettingsSchema>

export const GetAccountSettingsResponseSchema = v.partial(
  v.object({
    AccountSettings: v.intersect([
      AccountSettingsSchema,
      v.pipe(v.any(), v.description('The Amazon Chime account settings.')),
    ]),
  }),
)

export type GetAccountSettingsResponseSchema = v.InferOutput<
  typeof GetAccountSettingsResponseSchema
>

export const RetentionDaysSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5475))

export type RetentionDaysSchema = v.InferOutput<typeof RetentionDaysSchema>

export const ChannelRetentionSettingsSchema = v.pipe(
  v.partial(
    v.object({
      RetentionDays: v.intersect([
        RetentionDaysSchema,
        v.pipe(v.any(), v.description('The time in days to retain the messages in a channel.')),
      ]),
    }),
  ),
  v.description('The details of the retention settings for a channel.'),
)

export type ChannelRetentionSettingsSchema = v.InferOutput<typeof ChannelRetentionSettingsSchema>

export const AppInstanceRetentionSettingsSchema = v.pipe(
  v.partial(
    v.object({
      ChannelRetentionSettings: v.intersect([
        ChannelRetentionSettingsSchema,
        v.pipe(
          v.any(),
          v.description('The length of time in days to retain the messages in a channel.'),
        ),
      ]),
    }),
  ),
  v.description('The details of the data-retention settings for an <code>AppInstance</code>.'),
)

export type AppInstanceRetentionSettingsSchema = v.InferOutput<
  typeof AppInstanceRetentionSettingsSchema
>

export const GetAppInstanceRetentionSettingsResponseSchema = v.partial(
  v.object({
    AppInstanceRetentionSettings: v.intersect([
      AppInstanceRetentionSettingsSchema,
      v.pipe(v.any(), v.description('The retention settings for the <code>AppInstance</code>.')),
    ]),
    InitiateDeletionTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp representing the time at which the specified items are retained, in Epoch Seconds.',
        ),
      ),
    ]),
  }),
)

export type GetAppInstanceRetentionSettingsResponseSchema = v.InferOutput<
  typeof GetAppInstanceRetentionSettingsResponseSchema
>

export const AppInstanceDataTypeSchema = v.picklist(['Channel', 'ChannelMessage'])

export type AppInstanceDataTypeSchema = v.InferOutput<typeof AppInstanceDataTypeSchema>

export const AppInstanceStreamingConfigurationSchema = v.pipe(
  v.object({
    AppInstanceDataType: v.intersect([
      AppInstanceDataTypeSchema,
      v.pipe(v.any(), v.description('The type of data to be streamed.')),
    ]),
    ResourceArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The resource ARN.'))]),
  }),
  v.description('The details of the streaming configuration of an <code>AppInstance</code>.'),
)

export type AppInstanceStreamingConfigurationSchema = v.InferOutput<
  typeof AppInstanceStreamingConfigurationSchema
>

export const AppInstanceStreamingConfigurationListSchema = v.pipe(
  v.array(AppInstanceStreamingConfigurationSchema),
  v.minLength(1),
  v.maxLength(2),
)

export type AppInstanceStreamingConfigurationListSchema = v.InferOutput<
  typeof AppInstanceStreamingConfigurationListSchema
>

export const GetAppInstanceStreamingConfigurationsResponseSchema = v.partial(
  v.object({
    AppInstanceStreamingConfigurations: v.intersect([
      AppInstanceStreamingConfigurationListSchema,
      v.pipe(v.any(), v.description('The streaming settings.')),
    ]),
  }),
)

export type GetAppInstanceStreamingConfigurationsResponseSchema = v.InferOutput<
  typeof GetAppInstanceStreamingConfigurationsResponseSchema
>

export const GetAttendeeResponseSchema = v.partial(
  v.object({
    Attendee: v.intersect([
      AttendeeSchema,
      v.pipe(v.any(), v.description('The Amazon Chime SDK attendee information.')),
    ]),
  }),
)

export type GetAttendeeResponseSchema = v.InferOutput<typeof GetAttendeeResponseSchema>

export const GetBotResponseSchema = v.partial(
  v.object({
    Bot: v.intersect([BotSchema, v.pipe(v.any(), v.description('The chat bot details.'))]),
  }),
)

export type GetBotResponseSchema = v.InferOutput<typeof GetBotResponseSchema>

export const MessageIdSchema = v.pipe(
  v.string(),
  v.regex(/[-_a-zA-Z0-9]*/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type MessageIdSchema = v.InferOutput<typeof MessageIdSchema>

export const ContentSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(4096),
)

export type ContentSchema = v.InferOutput<typeof ContentSchema>

export const ChannelMessageTypeSchema = v.picklist(['STANDARD', 'CONTROL'])

export type ChannelMessageTypeSchema = v.InferOutput<typeof ChannelMessageTypeSchema>

export const NonNullableBooleanSchema = v.boolean()

export type NonNullableBooleanSchema = v.InferOutput<typeof NonNullableBooleanSchema>

export const ChannelMessagePersistenceTypeSchema = v.picklist(['PERSISTENT', 'NON_PERSISTENT'])

export type ChannelMessagePersistenceTypeSchema = v.InferOutput<
  typeof ChannelMessagePersistenceTypeSchema
>

export const ChannelMessageSchema = v.pipe(
  v.partial(
    v.object({
      ChannelArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the channel.')),
      ]),
      MessageId: v.intersect([
        MessageIdSchema,
        v.pipe(v.any(), v.description('The ID of a message.')),
      ]),
      Content: v.intersect([ContentSchema, v.pipe(v.any(), v.description('The message content.'))]),
      Metadata: v.intersect([
        MetadataSchema,
        v.pipe(v.any(), v.description('The message metadata.')),
      ]),
      Type: v.intersect([
        ChannelMessageTypeSchema,
        v.pipe(v.any(), v.description('The message type.')),
      ]),
      CreatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which the message was created.')),
      ]),
      LastEditedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which a message was edited.')),
      ]),
      LastUpdatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which a message was updated.')),
      ]),
      Sender: v.intersect([IdentitySchema, v.pipe(v.any(), v.description('The message sender.'))]),
      Redacted: v.intersect([
        NonNullableBooleanSchema,
        v.pipe(v.any(), v.description('Hides the content of a message.')),
      ]),
      Persistence: v.intersect([
        ChannelMessagePersistenceTypeSchema,
        v.pipe(v.any(), v.description('The persistence setting for a channel message.')),
      ]),
    }),
  ),
  v.description('The details of a message in a channel.'),
)

export type ChannelMessageSchema = v.InferOutput<typeof ChannelMessageSchema>

export const GetChannelMessageResponseSchema = v.partial(
  v.object({
    ChannelMessage: v.intersect([
      ChannelMessageSchema,
      v.pipe(v.any(), v.description('The details of and content in the message.')),
    ]),
  }),
)

export type GetChannelMessageResponseSchema = v.InferOutput<typeof GetChannelMessageResponseSchema>

export const EventsConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      BotId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The bot ID.'))]),
      OutboundEventsHTTPSEndpoint: v.intersect([
        SensitiveStringSchema,
        v.pipe(
          v.any(),
          v.description('HTTPS endpoint that allows a bot to receive outgoing events.'),
        ),
      ]),
      LambdaFunctionArn: v.intersect([
        SensitiveStringSchema,
        v.pipe(
          v.any(),
          v.description('Lambda function ARN that allows a bot to receive outgoing events.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The configuration that allows a bot to receive outgoing events. Can be either an HTTPS endpoint or a Lambda function ARN.',
  ),
)

export type EventsConfigurationSchema = v.InferOutput<typeof EventsConfigurationSchema>

export const GetEventsConfigurationResponseSchema = v.partial(
  v.object({
    EventsConfiguration: v.intersect([
      EventsConfigurationSchema,
      v.pipe(v.any(), v.description('The events configuration details.')),
    ]),
  }),
)

export type GetEventsConfigurationResponseSchema = v.InferOutput<
  typeof GetEventsConfigurationResponseSchema
>

export const BusinessCallingSettingsSchema = v.pipe(
  v.partial(
    v.object({
      CdrBucket: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon S3 bucket designated for call detail record storage.'),
        ),
      ]),
    }),
  ),
  v.description(
    "The Amazon Chime Business Calling settings for the administrator's AWS account. Includes any Amazon S3 buckets designated for storing call detail records.",
  ),
)

export type BusinessCallingSettingsSchema = v.InferOutput<typeof BusinessCallingSettingsSchema>

export const VoiceConnectorSettingsSchema = v.pipe(
  v.partial(
    v.object({
      CdrBucket: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon S3 bucket designated for call detail record storage.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The Amazon Chime Voice Connector settings. Includes any Amazon S3 buckets designated for storing call detail records.',
  ),
)

export type VoiceConnectorSettingsSchema = v.InferOutput<typeof VoiceConnectorSettingsSchema>

export const GetGlobalSettingsResponseSchema = v.partial(
  v.object({
    BusinessCalling: v.intersect([
      BusinessCallingSettingsSchema,
      v.pipe(v.any(), v.description('The Amazon Chime Business Calling settings.')),
    ]),
    VoiceConnector: v.intersect([
      VoiceConnectorSettingsSchema,
      v.pipe(v.any(), v.description('The Amazon Chime Voice Connector settings.')),
    ]),
  }),
)

export type GetGlobalSettingsResponseSchema = v.InferOutput<typeof GetGlobalSettingsResponseSchema>

export const GetMediaCapturePipelineResponseSchema = v.partial(
  v.object({
    MediaCapturePipeline: v.intersect([
      MediaCapturePipelineSchema,
      v.pipe(v.any(), v.description('The media capture pipeline object.')),
    ]),
  }),
)

export type GetMediaCapturePipelineResponseSchema = v.InferOutput<
  typeof GetMediaCapturePipelineResponseSchema
>

export const GetMeetingResponseSchema = v.partial(
  v.object({
    Meeting: v.intersect([
      MeetingSchema,
      v.pipe(v.any(), v.description('The Amazon Chime SDK meeting information.')),
    ]),
  }),
)

export type GetMeetingResponseSchema = v.InferOutput<typeof GetMeetingResponseSchema>

export const UrlTypeSchema = v.pipe(v.string(), v.maxCodePoints(4096))

export type UrlTypeSchema = v.InferOutput<typeof UrlTypeSchema>

export const MessagingSessionEndpointSchema = v.pipe(
  v.partial(
    v.object({
      Url: v.intersect([
        UrlTypeSchema,
        v.pipe(
          v.any(),
          v.description('The endpoint to which you establish a websocket connection.'),
        ),
      ]),
    }),
  ),
  v.description('The websocket endpoint used to connect to Amazon Chime SDK messaging.'),
)

export type MessagingSessionEndpointSchema = v.InferOutput<typeof MessagingSessionEndpointSchema>

export const GetMessagingSessionEndpointResponseSchema = v.partial(
  v.object({
    Endpoint: v.intersect([
      MessagingSessionEndpointSchema,
      v.pipe(v.any(), v.description('The endpoint returned in the response.')),
    ]),
  }),
)

export type GetMessagingSessionEndpointResponseSchema = v.InferOutput<
  typeof GetMessagingSessionEndpointResponseSchema
>

export const Alpha2CountryCodeSchema = v.pipe(v.string(), v.regex(/[A-Z]{2}/))

export type Alpha2CountryCodeSchema = v.InferOutput<typeof Alpha2CountryCodeSchema>

export const PhoneNumberTypeSchema = v.picklist(['Local', 'TollFree'])

export type PhoneNumberTypeSchema = v.InferOutput<typeof PhoneNumberTypeSchema>

export const PhoneNumberStatusSchema = v.picklist([
  'AcquireInProgress',
  'AcquireFailed',
  'Unassigned',
  'Assigned',
  'ReleaseInProgress',
  'DeleteInProgress',
  'ReleaseFailed',
  'DeleteFailed',
])

export type PhoneNumberStatusSchema = v.InferOutput<typeof PhoneNumberStatusSchema>

export const PhoneNumberCapabilitiesSchema = v.pipe(
  v.partial(
    v.object({
      InboundCall: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Allows or denies inbound calling for the specified phone number.'),
        ),
      ]),
      OutboundCall: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Allows or denies outbound calling for the specified phone number.'),
        ),
      ]),
      InboundSMS: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Allows or denies inbound SMS messaging for the specified phone number.'),
        ),
      ]),
      OutboundSMS: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Allows or denies outbound SMS messaging for the specified phone number.'),
        ),
      ]),
      InboundMMS: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Allows or denies inbound MMS messaging for the specified phone number.'),
        ),
      ]),
      OutboundMMS: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Allows or denies outbound MMS messaging for the specified phone number.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The phone number capabilities for Amazon Chime Business Calling phone numbers, such as enabled inbound and outbound calling and text messaging.',
  ),
)

export type PhoneNumberCapabilitiesSchema = v.InferOutput<typeof PhoneNumberCapabilitiesSchema>

export const PhoneNumberAssociationNameSchema = v.picklist([
  'AccountId',
  'UserId',
  'VoiceConnectorId',
  'VoiceConnectorGroupId',
  'SipRuleId',
])

export type PhoneNumberAssociationNameSchema = v.InferOutput<
  typeof PhoneNumberAssociationNameSchema
>

export const PhoneNumberAssociationSchema = v.pipe(
  v.partial(
    v.object({
      Value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Contains the ID for the entity specified in Name.')),
      ]),
      Name: v.intersect([
        PhoneNumberAssociationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the association with an Amazon Chime account ID, user ID, Amazon Chime Voice Connector ID, or Amazon Chime Voice Connector group ID.',
          ),
        ),
      ]),
      AssociatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp of the phone number association, in ISO 8601 format.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The phone number associations, such as Amazon Chime account ID, Amazon Chime user ID, Amazon Chime Voice Connector ID, or Amazon Chime Voice Connector group ID.',
  ),
)

export type PhoneNumberAssociationSchema = v.InferOutput<typeof PhoneNumberAssociationSchema>

export const PhoneNumberAssociationListSchema = v.array(PhoneNumberAssociationSchema)

export type PhoneNumberAssociationListSchema = v.InferOutput<
  typeof PhoneNumberAssociationListSchema
>

export const CallingNameStatusSchema = v.picklist([
  'Unassigned',
  'UpdateInProgress',
  'UpdateSucceeded',
  'UpdateFailed',
])

export type CallingNameStatusSchema = v.InferOutput<typeof CallingNameStatusSchema>

export const PhoneNumberSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumberId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The phone number ID.')),
      ]),
      E164PhoneNumber: v.intersect([
        E164PhoneNumberSchema,
        v.pipe(v.any(), v.description('The phone number, in E.164 format.')),
      ]),
      Country: v.intersect([
        Alpha2CountryCodeSchema,
        v.pipe(v.any(), v.description('The phone number country. Format: ISO 3166-1 alpha-2.')),
      ]),
      Type: v.intersect([
        PhoneNumberTypeSchema,
        v.pipe(v.any(), v.description('The phone number type.')),
      ]),
      ProductType: v.intersect([
        PhoneNumberProductTypeSchema,
        v.pipe(v.any(), v.description('The phone number product type.')),
      ]),
      Status: v.intersect([
        PhoneNumberStatusSchema,
        v.pipe(v.any(), v.description('The phone number status.')),
      ]),
      Capabilities: v.intersect([
        PhoneNumberCapabilitiesSchema,
        v.pipe(v.any(), v.description('The phone number capabilities.')),
      ]),
      Associations: v.intersect([
        PhoneNumberAssociationListSchema,
        v.pipe(v.any(), v.description('The phone number associations.')),
      ]),
      CallingName: v.intersect([
        CallingNameSchema,
        v.pipe(
          v.any(),
          v.description('The outbound calling name associated with the phone number.'),
        ),
      ]),
      CallingNameStatus: v.intersect([
        CallingNameStatusSchema,
        v.pipe(v.any(), v.description('The outbound calling name status.')),
      ]),
      CreatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(v.any(), v.description('The phone number creation timestamp, in ISO 8601 format.')),
      ]),
      UpdatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(v.any(), v.description('The updated phone number timestamp, in ISO 8601 format.')),
      ]),
      DeletionTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(v.any(), v.description('The deleted phone number timestamp, in ISO 8601 format.')),
      ]),
    }),
  ),
  v.description(
    'A phone number used for Amazon Chime Business Calling or an Amazon Chime Voice Connector.',
  ),
)

export type PhoneNumberSchema = v.InferOutput<typeof PhoneNumberSchema>

export const GetPhoneNumberResponseSchema = v.partial(
  v.object({
    PhoneNumber: v.intersect([
      PhoneNumberSchema,
      v.pipe(v.any(), v.description('The phone number details.')),
    ]),
  }),
)

export type GetPhoneNumberResponseSchema = v.InferOutput<typeof GetPhoneNumberResponseSchema>

export const GetPhoneNumberOrderResponseSchema = v.partial(
  v.object({
    PhoneNumberOrder: v.intersect([
      PhoneNumberOrderSchema,
      v.pipe(v.any(), v.description('The phone number order details.')),
    ]),
  }),
)

export type GetPhoneNumberOrderResponseSchema = v.InferOutput<
  typeof GetPhoneNumberOrderResponseSchema
>

export const GetPhoneNumberSettingsResponseSchema = v.partial(
  v.object({
    CallingName: v.intersect([
      CallingNameSchema,
      v.pipe(v.any(), v.description('The default outbound calling name for the account.')),
    ]),
    CallingNameUpdatedTimestamp: v.intersect([
      Iso8601TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The updated outbound calling name timestamp, in ISO 8601 format.'),
      ),
    ]),
  }),
)

export type GetPhoneNumberSettingsResponseSchema = v.InferOutput<
  typeof GetPhoneNumberSettingsResponseSchema
>

export const GetProxySessionResponseSchema = v.partial(
  v.object({
    ProxySession: v.intersect([
      ProxySessionSchema,
      v.pipe(v.any(), v.description('The proxy session details.')),
    ]),
  }),
)

export type GetProxySessionResponseSchema = v.InferOutput<typeof GetProxySessionResponseSchema>

export const RoomRetentionSettingsSchema = v.pipe(
  v.partial(
    v.object({
      RetentionDays: v.intersect([
        RetentionDaysSchema,
        v.pipe(
          v.any(),
          v.description('The number of days for which to retain chat-room messages.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The retention settings that determine how long to retain chat-room messages for an Amazon Chime Enterprise account.',
  ),
)

export type RoomRetentionSettingsSchema = v.InferOutput<typeof RoomRetentionSettingsSchema>

export const ConversationRetentionSettingsSchema = v.pipe(
  v.partial(
    v.object({
      RetentionDays: v.intersect([
        RetentionDaysSchema,
        v.pipe(
          v.any(),
          v.description('The number of days for which to retain conversation messages.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The retention settings that determine how long to retain conversation messages for an Amazon Chime Enterprise account.',
  ),
)

export type ConversationRetentionSettingsSchema = v.InferOutput<
  typeof ConversationRetentionSettingsSchema
>

export const RetentionSettingsSchema = v.pipe(
  v.partial(
    v.object({
      RoomRetentionSettings: v.intersect([
        RoomRetentionSettingsSchema,
        v.pipe(v.any(), v.description('The chat room retention settings.')),
      ]),
      ConversationRetentionSettings: v.intersect([
        ConversationRetentionSettingsSchema,
        v.pipe(v.any(), v.description('The chat conversation retention settings.')),
      ]),
    }),
  ),
  v.description(
    'The retention settings for an Amazon Chime Enterprise account that determine how long to retain items such as chat-room messages and chat-conversation messages.',
  ),
)

export type RetentionSettingsSchema = v.InferOutput<typeof RetentionSettingsSchema>

export const GetRetentionSettingsResponseSchema = v.partial(
  v.object({
    RetentionSettings: v.intersect([
      RetentionSettingsSchema,
      v.pipe(v.any(), v.description('The retention settings.')),
    ]),
    InitiateDeletionTimestamp: v.intersect([
      Iso8601TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp representing the time at which the specified items are permanently deleted, in ISO 8601 format.',
        ),
      ),
    ]),
  }),
)

export type GetRetentionSettingsResponseSchema = v.InferOutput<
  typeof GetRetentionSettingsResponseSchema
>

export const GetRoomResponseSchema = v.partial(
  v.object({
    Room: v.intersect([RoomSchema, v.pipe(v.any(), v.description('The room details.'))]),
  }),
)

export type GetRoomResponseSchema = v.InferOutput<typeof GetRoomResponseSchema>

export const GetSipMediaApplicationResponseSchema = v.partial(
  v.object({
    SipMediaApplication: v.intersect([
      SipMediaApplicationSchema,
      v.pipe(v.any(), v.description('The SIP media application details.')),
    ]),
  }),
)

export type GetSipMediaApplicationResponseSchema = v.InferOutput<
  typeof GetSipMediaApplicationResponseSchema
>

export const SipMediaApplicationLoggingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      EnableSipMediaApplicationMessageLogs: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Enables application message logs for the SIP media application.'),
        ),
      ]),
    }),
  ),
  v.description('Logging configuration of the SIP media application.'),
)

export type SipMediaApplicationLoggingConfigurationSchema = v.InferOutput<
  typeof SipMediaApplicationLoggingConfigurationSchema
>

export const GetSipMediaApplicationLoggingConfigurationResponseSchema = v.partial(
  v.object({
    SipMediaApplicationLoggingConfiguration: v.intersect([
      SipMediaApplicationLoggingConfigurationSchema,
      v.pipe(v.any(), v.description('The actual logging configuration.')),
    ]),
  }),
)

export type GetSipMediaApplicationLoggingConfigurationResponseSchema = v.InferOutput<
  typeof GetSipMediaApplicationLoggingConfigurationResponseSchema
>

export const GetSipRuleResponseSchema = v.partial(
  v.object({
    SipRule: v.intersect([SipRuleSchema, v.pipe(v.any(), v.description('The SIP rule details.'))]),
  }),
)

export type GetSipRuleResponseSchema = v.InferOutput<typeof GetSipRuleResponseSchema>

export const GetUserResponseSchema = v.partial(
  v.object({
    User: v.intersect([UserSchema, v.pipe(v.any(), v.description('The user details.'))]),
  }),
)

export type GetUserResponseSchema = v.InferOutput<typeof GetUserResponseSchema>

export const TelephonySettingsSchema = v.pipe(
  v.object({
    InboundCalling: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Allows or denies inbound calling.')),
    ]),
    OutboundCalling: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Allows or denies outbound calling.')),
    ]),
    SMS: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Allows or denies SMS messaging.')),
    ]),
  }),
  v.description(
    'Settings that allow management of telephony permissions for an Amazon Chime user, such as inbound and outbound calling and text messaging.',
  ),
)

export type TelephonySettingsSchema = v.InferOutput<typeof TelephonySettingsSchema>

export const UserSettingsSchema = v.pipe(
  v.object({
    Telephony: v.intersect([
      TelephonySettingsSchema,
      v.pipe(v.any(), v.description('The telephony settings associated with the user.')),
    ]),
  }),
  v.description(
    'Settings associated with an Amazon Chime user, including inbound and outbound calling and text messaging.',
  ),
)

export type UserSettingsSchema = v.InferOutput<typeof UserSettingsSchema>

export const GetUserSettingsResponseSchema = v.partial(
  v.object({
    UserSettings: v.intersect([
      UserSettingsSchema,
      v.pipe(v.any(), v.description('The user settings.')),
    ]),
  }),
)

export type GetUserSettingsResponseSchema = v.InferOutput<typeof GetUserSettingsResponseSchema>

export const GetVoiceConnectorResponseSchema = v.partial(
  v.object({
    VoiceConnector: v.intersect([
      VoiceConnectorSchema,
      v.pipe(v.any(), v.description('The Amazon Chime Voice Connector details.')),
    ]),
  }),
)

export type GetVoiceConnectorResponseSchema = v.InferOutput<typeof GetVoiceConnectorResponseSchema>

export const DNISEmergencyCallingConfigurationSchema = v.pipe(
  v.object({
    EmergencyPhoneNumber: v.intersect([
      E164PhoneNumberSchema,
      v.pipe(
        v.any(),
        v.description('The DNIS phone number to route emergency calls to, in E.164 format.'),
      ),
    ]),
    TestPhoneNumber: v.optional(
      v.intersect([
        E164PhoneNumberSchema,
        v.pipe(
          v.any(),
          v.description('The DNIS phone number to route test emergency calls to, in E.164 format.'),
        ),
      ]),
    ),
    CallingCountry: v.intersect([
      Alpha2CountryCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The country from which emergency calls are allowed, in ISO 3166-1 alpha-2 format.',
        ),
      ),
    ]),
  }),
  v.description(
    "The Dialed Number Identification Service (DNIS) emergency calling configuration details associated with an Amazon Chime Voice Connector's emergency calling configuration.",
  ),
)

export type DNISEmergencyCallingConfigurationSchema = v.InferOutput<
  typeof DNISEmergencyCallingConfigurationSchema
>

export const DNISEmergencyCallingConfigurationListSchema = v.array(
  DNISEmergencyCallingConfigurationSchema,
)

export type DNISEmergencyCallingConfigurationListSchema = v.InferOutput<
  typeof DNISEmergencyCallingConfigurationListSchema
>

export const EmergencyCallingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      DNIS: v.intersect([
        DNISEmergencyCallingConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Dialed Number Identification Service (DNIS) emergency calling configuration details.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The emergency calling configuration details associated with an Amazon Chime Voice Connector.',
  ),
)

export type EmergencyCallingConfigurationSchema = v.InferOutput<
  typeof EmergencyCallingConfigurationSchema
>

export const GetVoiceConnectorEmergencyCallingConfigurationResponseSchema = v.partial(
  v.object({
    EmergencyCallingConfiguration: v.intersect([
      EmergencyCallingConfigurationSchema,
      v.pipe(v.any(), v.description('The emergency calling configuration details.')),
    ]),
  }),
)

export type GetVoiceConnectorEmergencyCallingConfigurationResponseSchema = v.InferOutput<
  typeof GetVoiceConnectorEmergencyCallingConfigurationResponseSchema
>

export const GetVoiceConnectorGroupResponseSchema = v.partial(
  v.object({
    VoiceConnectorGroup: v.intersect([
      VoiceConnectorGroupSchema,
      v.pipe(v.any(), v.description('The Amazon Chime Voice Connector group details.')),
    ]),
  }),
)

export type GetVoiceConnectorGroupResponseSchema = v.InferOutput<
  typeof GetVoiceConnectorGroupResponseSchema
>

export const LoggingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      EnableSIPLogs: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Boolean that enables SIP message logs to Amazon CloudWatch logs.'),
        ),
      ]),
      EnableMediaMetricLogs: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Boolean that enables logging of detailed media metrics for Voice Connectors to Amazon CloudWatch logs.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The logging configuration associated with an Amazon Chime Voice Connector. Specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
  ),
)

export type LoggingConfigurationSchema = v.InferOutput<typeof LoggingConfigurationSchema>

export const GetVoiceConnectorLoggingConfigurationResponseSchema = v.partial(
  v.object({
    LoggingConfiguration: v.intersect([
      LoggingConfigurationSchema,
      v.pipe(v.any(), v.description('The logging configuration details.')),
    ]),
  }),
)

export type GetVoiceConnectorLoggingConfigurationResponseSchema = v.InferOutput<
  typeof GetVoiceConnectorLoggingConfigurationResponseSchema
>

export const PortSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535))

export type PortSchema = v.InferOutput<typeof PortSchema>

export const OriginationRouteProtocolSchema = v.picklist(['TCP', 'UDP'])

export type OriginationRouteProtocolSchema = v.InferOutput<typeof OriginationRouteProtocolSchema>

export const OriginationRoutePrioritySchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type OriginationRoutePrioritySchema = v.InferOutput<typeof OriginationRoutePrioritySchema>

export const OriginationRouteWeightSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type OriginationRouteWeightSchema = v.InferOutput<typeof OriginationRouteWeightSchema>

export const OriginationRouteSchema = v.pipe(
  v.partial(
    v.object({
      Host: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The FQDN or IP address to contact for origination traffic.'),
        ),
      ]),
      Port: v.intersect([
        PortSchema,
        v.pipe(v.any(), v.description('The designated origination route port. Defaults to 5060.')),
      ]),
      Protocol: v.intersect([
        OriginationRouteProtocolSchema,
        v.pipe(
          v.any(),
          v.description(
            'The protocol to use for the origination route. Encryption-enabled Amazon Chime Voice Connectors use TCP protocol by default.',
          ),
        ),
      ]),
      Priority: v.intersect([
        OriginationRoutePrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            'The priority associated with the host, with 1 being the highest priority. Higher priority hosts are attempted first.',
          ),
        ),
      ]),
      Weight: v.intersect([
        OriginationRouteWeightSchema,
        v.pipe(
          v.any(),
          v.description(
            'The weight associated with the host. If hosts are equal in priority, calls are redistributed among them based on their relative weight.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Origination routes define call distribution properties for your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector. Limit: Ten origination routes for each Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
  ),
)

export type OriginationRouteSchema = v.InferOutput<typeof OriginationRouteSchema>

export const OriginationRouteListSchema = v.array(OriginationRouteSchema)

export type OriginationRouteListSchema = v.InferOutput<typeof OriginationRouteListSchema>

export const OriginationSchema = v.pipe(
  v.partial(
    v.object({
      Routes: v.intersect([
        OriginationRouteListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The call distribution properties defined for your SIP hosts. Valid range: Minimum value of 1. Maximum value of 20. This parameter is not required, but you must specify this parameter or <code>Disabled</code>.',
          ),
        ),
      ]),
      Disabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'When origination settings are disabled, inbound calls are not enabled for your Amazon Chime Voice Connector. This parameter is not required, but you must specify this parameter or <code>Routes</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Origination settings enable your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
  ),
)

export type OriginationSchema = v.InferOutput<typeof OriginationSchema>

export const GetVoiceConnectorOriginationResponseSchema = v.partial(
  v.object({
    Origination: v.intersect([
      OriginationSchema,
      v.pipe(v.any(), v.description('The origination setting details.')),
    ]),
  }),
)

export type GetVoiceConnectorOriginationResponseSchema = v.InferOutput<
  typeof GetVoiceConnectorOriginationResponseSchema
>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type IntegerSchema = v.InferOutput<typeof IntegerSchema>

export const StringListSchema = v.array(StringSchema)

export type StringListSchema = v.InferOutput<typeof StringListSchema>

export const ProxySchema = v.pipe(
  v.partial(
    v.object({
      DefaultSessionExpiryMinutes: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The default number of minutes allowed for proxy sessions.')),
      ]),
      Disabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'When true, stops proxy sessions from being created on the specified Amazon Chime Voice Connector.',
          ),
        ),
      ]),
      FallBackPhoneNumber: v.intersect([
        E164PhoneNumberSchema,
        v.pipe(
          v.any(),
          v.description('The phone number to route calls to after a proxy session expires.'),
        ),
      ]),
      PhoneNumberCountries: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description('The countries for proxy phone numbers to be selected from.'),
        ),
      ]),
    }),
  ),
  v.description('The proxy configuration for an Amazon Chime Voice Connector.'),
)

export type ProxySchema = v.InferOutput<typeof ProxySchema>

export const GetVoiceConnectorProxyResponseSchema = v.partial(
  v.object({
    Proxy: v.intersect([
      ProxySchema,
      v.pipe(v.any(), v.description('The proxy configuration details.')),
    ]),
  }),
)

export type GetVoiceConnectorProxyResponseSchema = v.InferOutput<
  typeof GetVoiceConnectorProxyResponseSchema
>

export const DataRetentionInHoursSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type DataRetentionInHoursSchema = v.InferOutput<typeof DataRetentionInHoursSchema>

export const NotificationTargetSchema = v.picklist(['EventBridge', 'SNS', 'SQS'])

export type NotificationTargetSchema = v.InferOutput<typeof NotificationTargetSchema>

export const StreamingNotificationTargetSchema = v.pipe(
  v.object({
    NotificationTarget: v.intersect([
      NotificationTargetSchema,
      v.pipe(v.any(), v.description('The streaming notification target.')),
    ]),
  }),
  v.description('The targeted recipient for a streaming configuration notification.'),
)

export type StreamingNotificationTargetSchema = v.InferOutput<
  typeof StreamingNotificationTargetSchema
>

export const StreamingNotificationTargetListSchema = v.pipe(
  v.array(StreamingNotificationTargetSchema),
  v.minLength(1),
  v.maxLength(3),
)

export type StreamingNotificationTargetListSchema = v.InferOutput<
  typeof StreamingNotificationTargetListSchema
>

export const StreamingConfigurationSchema = v.pipe(
  v.object({
    DataRetentionInHours: v.intersect([
      DataRetentionInHoursSchema,
      v.pipe(
        v.any(),
        v.description('The retention period, in hours, for the Amazon Kinesis data.'),
      ),
    ]),
    Disabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('When true, media streaming to Amazon Kinesis is turned off.'),
        ),
      ]),
    ),
    StreamingNotificationTargets: v.optional(
      v.intersect([
        StreamingNotificationTargetListSchema,
        v.pipe(v.any(), v.description('The streaming notification targets.')),
      ]),
    ),
  }),
  v.description(
    'The streaming configuration associated with an Amazon Chime Voice Connector. Specifies whether media streaming is enabled for sending to Amazon Kinesis, and shows the retention period for the Amazon Kinesis data, in hours.',
  ),
)

export type StreamingConfigurationSchema = v.InferOutput<typeof StreamingConfigurationSchema>

export const GetVoiceConnectorStreamingConfigurationResponseSchema = v.partial(
  v.object({
    StreamingConfiguration: v.intersect([
      StreamingConfigurationSchema,
      v.pipe(v.any(), v.description('The streaming configuration details.')),
    ]),
  }),
)

export type GetVoiceConnectorStreamingConfigurationResponseSchema = v.InferOutput<
  typeof GetVoiceConnectorStreamingConfigurationResponseSchema
>

export const CpsLimitSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type CpsLimitSchema = v.InferOutput<typeof CpsLimitSchema>

export const CallingRegionSchema = v.string()

export type CallingRegionSchema = v.InferOutput<typeof CallingRegionSchema>

export const CallingRegionListSchema = v.array(CallingRegionSchema)

export type CallingRegionListSchema = v.InferOutput<typeof CallingRegionListSchema>

export const TerminationSchema = v.pipe(
  v.partial(
    v.object({
      CpsLimit: v.intersect([
        CpsLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The limit on calls per second. Max value based on account service quota. Default value of 1.',
          ),
        ),
      ]),
      DefaultPhoneNumber: v.intersect([
        E164PhoneNumberSchema,
        v.pipe(v.any(), v.description('The default caller ID phone number.')),
      ]),
      CallingRegions: v.intersect([
        CallingRegionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The countries to which calls are allowed, in ISO 3166-1 alpha-2 format. Required.',
          ),
        ),
      ]),
      CidrAllowedList: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description('The IP addresses allowed to make calls, in CIDR format. Required.'),
        ),
      ]),
      Disabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('When termination settings are disabled, outbound calls can not be made.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Termination settings enable your SIP hosts to make outbound calls using your Amazon Chime Voice Connector.',
  ),
)

export type TerminationSchema = v.InferOutput<typeof TerminationSchema>

export const GetVoiceConnectorTerminationResponseSchema = v.partial(
  v.object({
    Termination: v.intersect([
      TerminationSchema,
      v.pipe(v.any(), v.description('The termination setting details.')),
    ]),
  }),
)

export type GetVoiceConnectorTerminationResponseSchema = v.InferOutput<
  typeof GetVoiceConnectorTerminationResponseSchema
>

export const TerminationHealthSchema = v.pipe(
  v.partial(
    v.object({
      Timestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp, in ISO 8601 format.')),
      ]),
      Source: v.intersect([StringSchema, v.pipe(v.any(), v.description('The source IP address.'))]),
    }),
  ),
  v.description(
    'The termination health details, including the source IP address and timestamp of the last successful SIP <code>OPTIONS</code> message from your SIP infrastructure.',
  ),
)

export type TerminationHealthSchema = v.InferOutput<typeof TerminationHealthSchema>

export const GetVoiceConnectorTerminationHealthResponseSchema = v.partial(
  v.object({
    TerminationHealth: v.intersect([
      TerminationHealthSchema,
      v.pipe(v.any(), v.description('The termination health details.')),
    ]),
  }),
)

export type GetVoiceConnectorTerminationHealthResponseSchema = v.InferOutput<
  typeof GetVoiceConnectorTerminationHealthResponseSchema
>

export const EmailStatusSchema = v.picklist(['NotSent', 'Sent', 'Failed'])

export type EmailStatusSchema = v.InferOutput<typeof EmailStatusSchema>

export const InviteSchema = v.pipe(
  v.partial(
    v.object({
      InviteId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The invite ID.'))]),
      Status: v.intersect([
        InviteStatusSchema,
        v.pipe(v.any(), v.description('The status of the invite.')),
      ]),
      EmailAddress: v.intersect([
        EmailAddressSchema,
        v.pipe(v.any(), v.description('The email address to which the invite is sent.')),
      ]),
      EmailStatus: v.intersect([
        EmailStatusSchema,
        v.pipe(v.any(), v.description('The status of the invite email.')),
      ]),
    }),
  ),
  v.description(
    'Invitation object returned after emailing users to invite them to join the Amazon Chime <code>Team</code> account.',
  ),
)

export type InviteSchema = v.InferOutput<typeof InviteSchema>

export const InviteListSchema = v.array(InviteSchema)

export type InviteListSchema = v.InferOutput<typeof InviteListSchema>

export const InviteUsersResponseSchema = v.partial(
  v.object({
    Invites: v.intersect([
      InviteListSchema,
      v.pipe(v.any(), v.description('The email invitation details.')),
    ]),
  }),
)

export type InviteUsersResponseSchema = v.InferOutput<typeof InviteUsersResponseSchema>

export const AccountListSchema = v.array(AccountSchema)

export type AccountListSchema = v.InferOutput<typeof AccountListSchema>

export const ListAccountsResponseSchema = v.partial(
  v.object({
    Accounts: v.intersect([
      AccountListSchema,
      v.pipe(v.any(), v.description('List of Amazon Chime accounts and account details.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
    ]),
  }),
)

export type ListAccountsResponseSchema = v.InferOutput<typeof ListAccountsResponseSchema>

export const AppInstanceAdminSummarySchema = v.pipe(
  v.partial(
    v.object({
      Admin: v.intersect([
        IdentitySchema,
        v.pipe(v.any(), v.description('The details of the <code>AppInstanceAdmin</code>.')),
      ]),
    }),
  ),
  v.description('Summary of the details of an <code>AppInstanceAdmin</code>.'),
)

export type AppInstanceAdminSummarySchema = v.InferOutput<typeof AppInstanceAdminSummarySchema>

export const AppInstanceAdminListSchema = v.array(AppInstanceAdminSummarySchema)

export type AppInstanceAdminListSchema = v.InferOutput<typeof AppInstanceAdminListSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(0),
  v.maxCodePoints(2048),
)

export type NextTokenSchema = v.InferOutput<typeof NextTokenSchema>

export const ListAppInstanceAdminsResponseSchema = v.partial(
  v.object({
    AppInstanceArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the <code>AppInstance</code>.')),
    ]),
    AppInstanceAdmins: v.intersect([
      AppInstanceAdminListSchema,
      v.pipe(v.any(), v.description('The information for each administrator.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token returned from previous API requests until the number of administrators is reached.',
        ),
      ),
    ]),
  }),
)

export type ListAppInstanceAdminsResponseSchema = v.InferOutput<
  typeof ListAppInstanceAdminsResponseSchema
>

export const AppInstanceUserSummarySchema = v.pipe(
  v.partial(
    v.object({
      AppInstanceUserArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the <code>AppInstanceUser</code>.')),
      ]),
      Name: v.intersect([
        UserNameSchema,
        v.pipe(v.any(), v.description('The name of an <code>AppInstanceUser</code>.')),
      ]),
      Metadata: v.intersect([
        MetadataSchema,
        v.pipe(v.any(), v.description('The metadata of the <code>AppInstanceUser</code>.')),
      ]),
    }),
  ),
  v.description('Summary of the details of an <code>AppInstanceUser</code>.'),
)

export type AppInstanceUserSummarySchema = v.InferOutput<typeof AppInstanceUserSummarySchema>

export const AppInstanceUserListSchema = v.array(AppInstanceUserSummarySchema)

export type AppInstanceUserListSchema = v.InferOutput<typeof AppInstanceUserListSchema>

export const ListAppInstanceUsersResponseSchema = v.partial(
  v.object({
    AppInstanceArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the <code>AppInstance</code>.')),
    ]),
    AppInstanceUsers: v.intersect([
      AppInstanceUserListSchema,
      v.pipe(
        v.any(),
        v.description('The information for each requested <code>AppInstanceUser</code>.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token passed by previous API calls until all requested users are returned.',
        ),
      ),
    ]),
  }),
)

export type ListAppInstanceUsersResponseSchema = v.InferOutput<
  typeof ListAppInstanceUsersResponseSchema
>

export const AppInstanceSummarySchema = v.pipe(
  v.partial(
    v.object({
      AppInstanceArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The <code>AppInstance</code> ARN.')),
      ]),
      Name: v.intersect([
        NonEmptyResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the <code>AppInstance</code>.')),
      ]),
      Metadata: v.intersect([
        MetadataSchema,
        v.pipe(v.any(), v.description('The metadata of the <code>AppInstance</code>.')),
      ]),
    }),
  ),
  v.description('Summary of the data for an <code>AppInstance</code>.'),
)

export type AppInstanceSummarySchema = v.InferOutput<typeof AppInstanceSummarySchema>

export const AppInstanceListSchema = v.array(AppInstanceSummarySchema)

export type AppInstanceListSchema = v.InferOutput<typeof AppInstanceListSchema>

export const ListAppInstancesResponseSchema = v.partial(
  v.object({
    AppInstances: v.intersect([
      AppInstanceListSchema,
      v.pipe(v.any(), v.description('The information for each <code>AppInstance</code>.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token passed by previous API requests until the maximum number of <code>AppInstance</code>s is reached.',
        ),
      ),
    ]),
  }),
)

export type ListAppInstancesResponseSchema = v.InferOutput<typeof ListAppInstancesResponseSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50))

export type TagListSchema = v.InferOutput<typeof TagListSchema>

export const ListAttendeeTagsResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A list of tag key-value pairs.')),
    ]),
  }),
)

export type ListAttendeeTagsResponseSchema = v.InferOutput<typeof ListAttendeeTagsResponseSchema>

export const ListAttendeesResponseSchema = v.partial(
  v.object({
    Attendees: v.intersect([
      AttendeeListSchema,
      v.pipe(v.any(), v.description('The Amazon Chime SDK attendee information.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
    ]),
  }),
)

export type ListAttendeesResponseSchema = v.InferOutput<typeof ListAttendeesResponseSchema>

export const BotListSchema = v.array(BotSchema)

export type BotListSchema = v.InferOutput<typeof BotListSchema>

export const ListBotsResponseSchema = v.partial(
  v.object({
    Bots: v.intersect([
      BotListSchema,
      v.pipe(v.any(), v.description('List of bots and bot details.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
    ]),
  }),
)

export type ListBotsResponseSchema = v.InferOutput<typeof ListBotsResponseSchema>

export const ChannelBanSummarySchema = v.pipe(
  v.partial(
    v.object({
      Member: v.intersect([
        IdentitySchema,
        v.pipe(v.any(), v.description('The member being banned from a channel.')),
      ]),
    }),
  ),
  v.description('Summary of the details of a <code>ChannelBan</code>.'),
)

export type ChannelBanSummarySchema = v.InferOutput<typeof ChannelBanSummarySchema>

export const ChannelBanSummaryListSchema = v.array(ChannelBanSummarySchema)

export type ChannelBanSummaryListSchema = v.InferOutput<typeof ChannelBanSummaryListSchema>

export const ListChannelBansResponseSchema = v.partial(
  v.object({
    ChannelArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the channel.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token passed by previous API calls until all requested bans are returned.',
        ),
      ),
    ]),
    ChannelBans: v.intersect([
      ChannelBanSummaryListSchema,
      v.pipe(v.any(), v.description('The information for each requested ban.')),
    ]),
  }),
)

export type ListChannelBansResponseSchema = v.InferOutput<typeof ListChannelBansResponseSchema>

export const ChannelMembershipSummarySchema = v.pipe(
  v.partial(
    v.object({
      Member: v.intersect([
        IdentitySchema,
        v.pipe(v.any(), v.description("A member's summary data.")),
      ]),
    }),
  ),
  v.description('Summary of the details of a <code>ChannelMembership</code>.'),
)

export type ChannelMembershipSummarySchema = v.InferOutput<typeof ChannelMembershipSummarySchema>

export const ChannelMembershipSummaryListSchema = v.array(ChannelMembershipSummarySchema)

export type ChannelMembershipSummaryListSchema = v.InferOutput<
  typeof ChannelMembershipSummaryListSchema
>

export const ListChannelMembershipsResponseSchema = v.partial(
  v.object({
    ChannelArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the channel.')),
    ]),
    ChannelMemberships: v.intersect([
      ChannelMembershipSummaryListSchema,
      v.pipe(v.any(), v.description('The information for the requested channel memberships.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token passed by previous API calls until all requested channel memberships are returned.',
        ),
      ),
    ]),
  }),
)

export type ListChannelMembershipsResponseSchema = v.InferOutput<
  typeof ListChannelMembershipsResponseSchema
>

export const ChannelMembershipForAppInstanceUserSummaryListSchema = v.array(
  ChannelMembershipForAppInstanceUserSummarySchema,
)

export type ChannelMembershipForAppInstanceUserSummaryListSchema = v.InferOutput<
  typeof ChannelMembershipForAppInstanceUserSummaryListSchema
>

export const ListChannelMembershipsForAppInstanceUserResponseSchema = v.partial(
  v.object({
    ChannelMemberships: v.intersect([
      ChannelMembershipForAppInstanceUserSummaryListSchema,
      v.pipe(v.any(), v.description('The information for the requested channel memberships.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token passed by previous API calls until all requested users are returned.',
        ),
      ),
    ]),
  }),
)

export type ListChannelMembershipsForAppInstanceUserResponseSchema = v.InferOutput<
  typeof ListChannelMembershipsForAppInstanceUserResponseSchema
>

export const ChannelMessageSummarySchema = v.pipe(
  v.partial(
    v.object({
      MessageId: v.intersect([
        MessageIdSchema,
        v.pipe(v.any(), v.description('The ID of the message.')),
      ]),
      Content: v.intersect([
        ContentSchema,
        v.pipe(v.any(), v.description('The content of the message.')),
      ]),
      Metadata: v.intersect([
        MetadataSchema,
        v.pipe(v.any(), v.description('The metadata of the message.')),
      ]),
      Type: v.intersect([
        ChannelMessageTypeSchema,
        v.pipe(v.any(), v.description('The type of message.')),
      ]),
      CreatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which the message summary was created.')),
      ]),
      LastUpdatedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which a message was last updated.')),
      ]),
      LastEditedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which a message was last edited.')),
      ]),
      Sender: v.intersect([IdentitySchema, v.pipe(v.any(), v.description('The message sender.'))]),
      Redacted: v.intersect([
        NonNullableBooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether a message was redacted.')),
      ]),
    }),
  ),
  v.description('Summary of the messages in a <code>Channel</code>.'),
)

export type ChannelMessageSummarySchema = v.InferOutput<typeof ChannelMessageSummarySchema>

export const ChannelMessageSummaryListSchema = v.array(ChannelMessageSummarySchema)

export type ChannelMessageSummaryListSchema = v.InferOutput<typeof ChannelMessageSummaryListSchema>

export const ListChannelMessagesResponseSchema = v.partial(
  v.object({
    ChannelArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the channel containing the requested messages.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token passed by previous API calls until all requested messages are returned.',
        ),
      ),
    ]),
    ChannelMessages: v.intersect([
      ChannelMessageSummaryListSchema,
      v.pipe(
        v.any(),
        v.description('The information about, and content of, each requested message.'),
      ),
    ]),
  }),
)

export type ListChannelMessagesResponseSchema = v.InferOutput<
  typeof ListChannelMessagesResponseSchema
>

export const ChannelModeratorSummarySchema = v.pipe(
  v.partial(
    v.object({
      Moderator: v.intersect([
        IdentitySchema,
        v.pipe(v.any(), v.description('The data for a moderator.')),
      ]),
    }),
  ),
  v.description('Summary of the details of a <code>ChannelModerator</code>.'),
)

export type ChannelModeratorSummarySchema = v.InferOutput<typeof ChannelModeratorSummarySchema>

export const ChannelModeratorSummaryListSchema = v.array(ChannelModeratorSummarySchema)

export type ChannelModeratorSummaryListSchema = v.InferOutput<
  typeof ChannelModeratorSummaryListSchema
>

export const ListChannelModeratorsResponseSchema = v.partial(
  v.object({
    ChannelArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the channel.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token passed by previous API calls until all requested moderators are returned.',
        ),
      ),
    ]),
    ChannelModerators: v.intersect([
      ChannelModeratorSummaryListSchema,
      v.pipe(v.any(), v.description('The information about and names of each moderator.')),
    ]),
  }),
)

export type ListChannelModeratorsResponseSchema = v.InferOutput<
  typeof ListChannelModeratorsResponseSchema
>

export const ChannelSummaryListSchema = v.array(ChannelSummarySchema)

export type ChannelSummaryListSchema = v.InferOutput<typeof ChannelSummaryListSchema>

export const ListChannelsResponseSchema = v.partial(
  v.object({
    Channels: v.intersect([
      ChannelSummaryListSchema,
      v.pipe(v.any(), v.description('The information about each channel.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token returned from previous API requests until the number of channels is reached.',
        ),
      ),
    ]),
  }),
)

export type ListChannelsResponseSchema = v.InferOutput<typeof ListChannelsResponseSchema>

export const ChannelModeratedByAppInstanceUserSummaryListSchema = v.array(
  ChannelModeratedByAppInstanceUserSummarySchema,
)

export type ChannelModeratedByAppInstanceUserSummaryListSchema = v.InferOutput<
  typeof ChannelModeratedByAppInstanceUserSummaryListSchema
>

export const ListChannelsModeratedByAppInstanceUserResponseSchema = v.partial(
  v.object({
    Channels: v.intersect([
      ChannelModeratedByAppInstanceUserSummaryListSchema,
      v.pipe(v.any(), v.description('The moderated channels in the request.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token returned from previous API requests until the number of channels moderated by the user is reached.',
        ),
      ),
    ]),
  }),
)

export type ListChannelsModeratedByAppInstanceUserResponseSchema = v.InferOutput<
  typeof ListChannelsModeratedByAppInstanceUserResponseSchema
>

export const MediaCapturePipelineListSchema = v.array(MediaCapturePipelineSchema)

export type MediaCapturePipelineListSchema = v.InferOutput<typeof MediaCapturePipelineListSchema>

export const ListMediaCapturePipelinesResponseSchema = v.partial(
  v.object({
    MediaCapturePipelines: v.intersect([
      MediaCapturePipelineListSchema,
      v.pipe(v.any(), v.description('The media capture pipeline objects in the list.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The token used to retrieve the next page of results. ')),
    ]),
  }),
)

export type ListMediaCapturePipelinesResponseSchema = v.InferOutput<
  typeof ListMediaCapturePipelinesResponseSchema
>

export const ListMeetingTagsResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A list of tag key-value pairs.')),
    ]),
  }),
)

export type ListMeetingTagsResponseSchema = v.InferOutput<typeof ListMeetingTagsResponseSchema>

export const MeetingListSchema = v.array(MeetingSchema)

export type MeetingListSchema = v.InferOutput<typeof MeetingListSchema>

export const ListMeetingsResponseSchema = v.partial(
  v.object({
    Meetings: v.intersect([
      MeetingListSchema,
      v.pipe(v.any(), v.description('The Amazon Chime SDK meeting information.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
    ]),
  }),
)

export type ListMeetingsResponseSchema = v.InferOutput<typeof ListMeetingsResponseSchema>

export const PhoneNumberOrderListSchema = v.array(PhoneNumberOrderSchema)

export type PhoneNumberOrderListSchema = v.InferOutput<typeof PhoneNumberOrderListSchema>

export const ListPhoneNumberOrdersResponseSchema = v.partial(
  v.object({
    PhoneNumberOrders: v.intersect([
      PhoneNumberOrderListSchema,
      v.pipe(v.any(), v.description('The phone number order details.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
    ]),
  }),
)

export type ListPhoneNumberOrdersResponseSchema = v.InferOutput<
  typeof ListPhoneNumberOrdersResponseSchema
>

export const PhoneNumberListSchema = v.array(PhoneNumberSchema)

export type PhoneNumberListSchema = v.InferOutput<typeof PhoneNumberListSchema>

export const ListPhoneNumbersResponseSchema = v.partial(
  v.object({
    PhoneNumbers: v.intersect([
      PhoneNumberListSchema,
      v.pipe(v.any(), v.description('The phone number details.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
    ]),
  }),
)

export type ListPhoneNumbersResponseSchema = v.InferOutput<typeof ListPhoneNumbersResponseSchema>

export const ProxySessionsSchema = v.array(ProxySessionSchema)

export type ProxySessionsSchema = v.InferOutput<typeof ProxySessionsSchema>

export const NextTokenStringSchema = v.pipe(v.string(), v.maxCodePoints(65535))

export type NextTokenStringSchema = v.InferOutput<typeof NextTokenStringSchema>

export const ListProxySessionsResponseSchema = v.partial(
  v.object({
    ProxySessions: v.intersect([
      ProxySessionsSchema,
      v.pipe(v.any(), v.description('The proxy session details.')),
    ]),
    NextToken: v.intersect([
      NextTokenStringSchema,
      v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
    ]),
  }),
)

export type ListProxySessionsResponseSchema = v.InferOutput<typeof ListProxySessionsResponseSchema>

export const RoomMembershipListSchema = v.array(RoomMembershipSchema)

export type RoomMembershipListSchema = v.InferOutput<typeof RoomMembershipListSchema>

export const ListRoomMembershipsResponseSchema = v.partial(
  v.object({
    RoomMemberships: v.intersect([
      RoomMembershipListSchema,
      v.pipe(v.any(), v.description('The room membership details.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
    ]),
  }),
)

export type ListRoomMembershipsResponseSchema = v.InferOutput<
  typeof ListRoomMembershipsResponseSchema
>

export const RoomListSchema = v.array(RoomSchema)

export type RoomListSchema = v.InferOutput<typeof RoomListSchema>

export const ListRoomsResponseSchema = v.partial(
  v.object({
    Rooms: v.intersect([RoomListSchema, v.pipe(v.any(), v.description('The room details.'))]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
    ]),
  }),
)

export type ListRoomsResponseSchema = v.InferOutput<typeof ListRoomsResponseSchema>

export const SipMediaApplicationListSchema = v.array(SipMediaApplicationSchema)

export type SipMediaApplicationListSchema = v.InferOutput<typeof SipMediaApplicationListSchema>

export const ListSipMediaApplicationsResponseSchema = v.partial(
  v.object({
    SipMediaApplications: v.intersect([
      SipMediaApplicationListSchema,
      v.pipe(v.any(), v.description('List of SIP media applications and application details.')),
    ]),
    NextToken: v.intersect([
      NextTokenStringSchema,
      v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
    ]),
  }),
)

export type ListSipMediaApplicationsResponseSchema = v.InferOutput<
  typeof ListSipMediaApplicationsResponseSchema
>

export const SipRuleListSchema = v.array(SipRuleSchema)

export type SipRuleListSchema = v.InferOutput<typeof SipRuleListSchema>

export const ListSipRulesResponseSchema = v.partial(
  v.object({
    SipRules: v.intersect([
      SipRuleListSchema,
      v.pipe(v.any(), v.description('List of SIP rules and rule details.')),
    ]),
    NextToken: v.intersect([
      NextTokenStringSchema,
      v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
    ]),
  }),
)

export type ListSipRulesResponseSchema = v.InferOutput<typeof ListSipRulesResponseSchema>

export const PhoneNumberTypeListSchema = v.array(PhoneNumberTypeSchema)

export type PhoneNumberTypeListSchema = v.InferOutput<typeof PhoneNumberTypeListSchema>

export const PhoneNumberCountrySchema = v.pipe(
  v.partial(
    v.object({
      CountryCode: v.intersect([
        Alpha2CountryCodeSchema,
        v.pipe(
          v.any(),
          v.description('The phone number country code. Format: ISO 3166-1 alpha-2.'),
        ),
      ]),
      SupportedPhoneNumberTypes: v.intersect([
        PhoneNumberTypeListSchema,
        v.pipe(v.any(), v.description('The supported phone number types. ')),
      ]),
    }),
  ),
  v.description('The phone number country.'),
)

export type PhoneNumberCountrySchema = v.InferOutput<typeof PhoneNumberCountrySchema>

export const PhoneNumberCountriesListSchema = v.array(PhoneNumberCountrySchema)

export type PhoneNumberCountriesListSchema = v.InferOutput<typeof PhoneNumberCountriesListSchema>

export const ListSupportedPhoneNumberCountriesResponseSchema = v.partial(
  v.object({
    PhoneNumberCountries: v.intersect([
      PhoneNumberCountriesListSchema,
      v.pipe(v.any(), v.description('The supported phone number countries.')),
    ]),
  }),
)

export type ListSupportedPhoneNumberCountriesResponseSchema = v.InferOutput<
  typeof ListSupportedPhoneNumberCountriesResponseSchema
>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A list of tag-key value pairs.')),
    ]),
  }),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const UserListSchema = v.array(UserSchema)

export type UserListSchema = v.InferOutput<typeof UserListSchema>

export const ListUsersResponseSchema = v.partial(
  v.object({
    Users: v.intersect([
      UserListSchema,
      v.pipe(v.any(), v.description('List of users and user details.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
    ]),
  }),
)

export type ListUsersResponseSchema = v.InferOutput<typeof ListUsersResponseSchema>

export const VoiceConnectorGroupListSchema = v.array(VoiceConnectorGroupSchema)

export type VoiceConnectorGroupListSchema = v.InferOutput<typeof VoiceConnectorGroupListSchema>

export const ListVoiceConnectorGroupsResponseSchema = v.partial(
  v.object({
    VoiceConnectorGroups: v.intersect([
      VoiceConnectorGroupListSchema,
      v.pipe(v.any(), v.description('The details of the Amazon Chime Voice Connector groups.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
    ]),
  }),
)

export type ListVoiceConnectorGroupsResponseSchema = v.InferOutput<
  typeof ListVoiceConnectorGroupsResponseSchema
>

export const SensitiveStringListSchema = v.array(SensitiveStringSchema)

export type SensitiveStringListSchema = v.InferOutput<typeof SensitiveStringListSchema>

export const ListVoiceConnectorTerminationCredentialsResponseSchema = v.partial(
  v.object({
    Usernames: v.intersect([
      SensitiveStringListSchema,
      v.pipe(v.any(), v.description('A list of user names.')),
    ]),
  }),
)

export type ListVoiceConnectorTerminationCredentialsResponseSchema = v.InferOutput<
  typeof ListVoiceConnectorTerminationCredentialsResponseSchema
>

export const VoiceConnectorListSchema = v.array(VoiceConnectorSchema)

export type VoiceConnectorListSchema = v.InferOutput<typeof VoiceConnectorListSchema>

export const ListVoiceConnectorsResponseSchema = v.partial(
  v.object({
    VoiceConnectors: v.intersect([
      VoiceConnectorListSchema,
      v.pipe(v.any(), v.description('The details of the Amazon Chime Voice Connectors.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
    ]),
  }),
)

export type ListVoiceConnectorsResponseSchema = v.InferOutput<
  typeof ListVoiceConnectorsResponseSchema
>

export const LogoutUserResponseSchema = v.partial(v.object({}))

export type LogoutUserResponseSchema = v.InferOutput<typeof LogoutUserResponseSchema>

export const PutAppInstanceRetentionSettingsResponseSchema = v.partial(
  v.object({
    AppInstanceRetentionSettings: v.intersect([
      AppInstanceRetentionSettingsSchema,
      v.pipe(v.any(), v.description('The time in days to retain data. Data type: number.')),
    ]),
    InitiateDeletionTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the API deletes data.')),
    ]),
  }),
)

export type PutAppInstanceRetentionSettingsResponseSchema = v.InferOutput<
  typeof PutAppInstanceRetentionSettingsResponseSchema
>

export const PutAppInstanceStreamingConfigurationsResponseSchema = v.partial(
  v.object({
    AppInstanceStreamingConfigurations: v.intersect([
      AppInstanceStreamingConfigurationListSchema,
      v.pipe(
        v.any(),
        v.description('The streaming configurations of an <code>AppInstance</code>.'),
      ),
    ]),
  }),
)

export type PutAppInstanceStreamingConfigurationsResponseSchema = v.InferOutput<
  typeof PutAppInstanceStreamingConfigurationsResponseSchema
>

export const PutEventsConfigurationResponseSchema = v.partial(
  v.object({
    EventsConfiguration: v.intersect([
      EventsConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration that allows a bot to receive outgoing events. Can be an HTTPS endpoint or an AWS Lambda function ARN.',
        ),
      ),
    ]),
  }),
)

export type PutEventsConfigurationResponseSchema = v.InferOutput<
  typeof PutEventsConfigurationResponseSchema
>

export const PutRetentionSettingsResponseSchema = v.partial(
  v.object({
    RetentionSettings: v.intersect([
      RetentionSettingsSchema,
      v.pipe(v.any(), v.description('The retention settings.')),
    ]),
    InitiateDeletionTimestamp: v.intersect([
      Iso8601TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp representing the time at which the specified items are permanently deleted, in ISO 8601 format.',
        ),
      ),
    ]),
  }),
)

export type PutRetentionSettingsResponseSchema = v.InferOutput<
  typeof PutRetentionSettingsResponseSchema
>

export const PutSipMediaApplicationLoggingConfigurationResponseSchema = v.partial(
  v.object({
    SipMediaApplicationLoggingConfiguration: v.intersect([
      SipMediaApplicationLoggingConfigurationSchema,
      v.pipe(v.any(), v.description('The logging configuration of the SIP media application.')),
    ]),
  }),
)

export type PutSipMediaApplicationLoggingConfigurationResponseSchema = v.InferOutput<
  typeof PutSipMediaApplicationLoggingConfigurationResponseSchema
>

export const PutVoiceConnectorEmergencyCallingConfigurationResponseSchema = v.partial(
  v.object({
    EmergencyCallingConfiguration: v.intersect([
      EmergencyCallingConfigurationSchema,
      v.pipe(v.any(), v.description('The emergency calling configuration details.')),
    ]),
  }),
)

export type PutVoiceConnectorEmergencyCallingConfigurationResponseSchema = v.InferOutput<
  typeof PutVoiceConnectorEmergencyCallingConfigurationResponseSchema
>

export const PutVoiceConnectorLoggingConfigurationResponseSchema = v.partial(
  v.object({
    LoggingConfiguration: v.intersect([
      LoggingConfigurationSchema,
      v.pipe(v.any(), v.description('The updated logging configuration details.')),
    ]),
  }),
)

export type PutVoiceConnectorLoggingConfigurationResponseSchema = v.InferOutput<
  typeof PutVoiceConnectorLoggingConfigurationResponseSchema
>

export const PutVoiceConnectorOriginationResponseSchema = v.partial(
  v.object({
    Origination: v.intersect([
      OriginationSchema,
      v.pipe(v.any(), v.description('The updated origination setting details.')),
    ]),
  }),
)

export type PutVoiceConnectorOriginationResponseSchema = v.InferOutput<
  typeof PutVoiceConnectorOriginationResponseSchema
>

export const PutVoiceConnectorProxyResponseSchema = v.partial(
  v.object({
    Proxy: v.intersect([
      ProxySchema,
      v.pipe(v.any(), v.description('The proxy configuration details.')),
    ]),
  }),
)

export type PutVoiceConnectorProxyResponseSchema = v.InferOutput<
  typeof PutVoiceConnectorProxyResponseSchema
>

export const PutVoiceConnectorStreamingConfigurationResponseSchema = v.partial(
  v.object({
    StreamingConfiguration: v.intersect([
      StreamingConfigurationSchema,
      v.pipe(v.any(), v.description('The updated streaming configuration details.')),
    ]),
  }),
)

export type PutVoiceConnectorStreamingConfigurationResponseSchema = v.InferOutput<
  typeof PutVoiceConnectorStreamingConfigurationResponseSchema
>

export const PutVoiceConnectorTerminationResponseSchema = v.partial(
  v.object({
    Termination: v.intersect([
      TerminationSchema,
      v.pipe(v.any(), v.description('The updated termination setting details.')),
    ]),
  }),
)

export type PutVoiceConnectorTerminationResponseSchema = v.InferOutput<
  typeof PutVoiceConnectorTerminationResponseSchema
>

export const CredentialSchema = v.pipe(
  v.partial(
    v.object({
      Username: v.intersect([
        SensitiveStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The RFC2617 compliant user name associated with the SIP credentials, in US-ASCII format.',
          ),
        ),
      ]),
      Password: v.intersect([
        SensitiveStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The RFC2617 compliant password associated with the SIP credentials, in US-ASCII format.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The SIP credentials used to authenticate requests to your Amazon Chime Voice Connector.',
  ),
)

export type CredentialSchema = v.InferOutput<typeof CredentialSchema>

export const RedactChannelMessageResponseSchema = v.partial(
  v.object({
    ChannelArn: v.intersect([
      ChimeArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the channel containing the messages that you want to redact.'),
      ),
    ]),
    MessageId: v.intersect([
      MessageIdSchema,
      v.pipe(v.any(), v.description('The ID of the message being redacted.')),
    ]),
  }),
)

export type RedactChannelMessageResponseSchema = v.InferOutput<
  typeof RedactChannelMessageResponseSchema
>

export const RedactConversationMessageResponseSchema = v.partial(v.object({}))

export type RedactConversationMessageResponseSchema = v.InferOutput<
  typeof RedactConversationMessageResponseSchema
>

export const RedactRoomMessageResponseSchema = v.partial(v.object({}))

export type RedactRoomMessageResponseSchema = v.InferOutput<typeof RedactRoomMessageResponseSchema>

export const RegenerateSecurityTokenResponseSchema = v.partial(
  v.object({
    Bot: v.intersect([
      BotSchema,
      v.pipe(
        v.any(),
        v.description(
          'A resource that allows Enterprise account administrators to configure an interface that receives events from Amazon Chime.',
        ),
      ),
    ]),
  }),
)

export type RegenerateSecurityTokenResponseSchema = v.InferOutput<
  typeof RegenerateSecurityTokenResponseSchema
>

export const ResetPersonalPINResponseSchema = v.partial(
  v.object({
    User: v.intersect([
      UserSchema,
      v.pipe(v.any(), v.description('The user details and new personal meeting PIN.')),
    ]),
  }),
)

export type ResetPersonalPINResponseSchema = v.InferOutput<typeof ResetPersonalPINResponseSchema>

export const RestorePhoneNumberResponseSchema = v.partial(
  v.object({
    PhoneNumber: v.intersect([
      PhoneNumberSchema,
      v.pipe(v.any(), v.description('The phone number details.')),
    ]),
  }),
)

export type RestorePhoneNumberResponseSchema = v.InferOutput<
  typeof RestorePhoneNumberResponseSchema
>

export const E164PhoneNumberListSchema = v.array(E164PhoneNumberSchema)

export type E164PhoneNumberListSchema = v.InferOutput<typeof E164PhoneNumberListSchema>

export const SearchAvailablePhoneNumbersResponseSchema = v.partial(
  v.object({
    E164PhoneNumbers: v.intersect([
      E164PhoneNumberListSchema,
      v.pipe(v.any(), v.description('List of phone numbers, in E.164 format.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The token used to retrieve the next page of search results.')),
    ]),
  }),
)

export type SearchAvailablePhoneNumbersResponseSchema = v.InferOutput<
  typeof SearchAvailablePhoneNumbersResponseSchema
>

export const SendChannelMessageResponseSchema = v.partial(
  v.object({
    ChannelArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the channel.')),
    ]),
    MessageId: v.intersect([
      MessageIdSchema,
      v.pipe(v.any(), v.description('The ID string assigned to each message.')),
    ]),
  }),
)

export type SendChannelMessageResponseSchema = v.InferOutput<
  typeof SendChannelMessageResponseSchema
>

export const StartMeetingTranscriptionResponseSchema = v.partial(v.object({}))

export type StartMeetingTranscriptionResponseSchema = v.InferOutput<
  typeof StartMeetingTranscriptionResponseSchema
>

export const TranscribeLanguageCodeSchema = v.picklist([
  'en-US',
  'en-GB',
  'es-US',
  'fr-CA',
  'fr-FR',
  'en-AU',
  'it-IT',
  'de-DE',
  'pt-BR',
  'ja-JP',
  'ko-KR',
  'zh-CN',
  'th-TH',
  'hi-IN',
])

export type TranscribeLanguageCodeSchema = v.InferOutput<typeof TranscribeLanguageCodeSchema>

export const TranscribeVocabularyFilterMethodSchema = v.picklist(['remove', 'mask', 'tag'])

export type TranscribeVocabularyFilterMethodSchema = v.InferOutput<
  typeof TranscribeVocabularyFilterMethodSchema
>

export const TranscribeRegionSchema = v.picklist([
  'us-east-2',
  'us-east-1',
  'us-west-2',
  'ap-northeast-2',
  'ap-southeast-2',
  'ap-northeast-1',
  'ca-central-1',
  'eu-central-1',
  'eu-west-1',
  'eu-west-2',
  'sa-east-1',
  'auto',
])

export type TranscribeRegionSchema = v.InferOutput<typeof TranscribeRegionSchema>

export const TranscribePartialResultsStabilitySchema = v.picklist(['low', 'medium', 'high'])

export type TranscribePartialResultsStabilitySchema = v.InferOutput<
  typeof TranscribePartialResultsStabilitySchema
>

export const TranscribeContentIdentificationTypeSchema = v.literal('PII')

export type TranscribeContentIdentificationTypeSchema = v.InferOutput<
  typeof TranscribeContentIdentificationTypeSchema
>

export const TranscribeContentRedactionTypeSchema = v.literal('PII')

export type TranscribeContentRedactionTypeSchema = v.InferOutput<
  typeof TranscribeContentRedactionTypeSchema
>

export const TranscribePiiEntityTypesSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Z_, ]+/),
  v.minCodePoints(1),
  v.maxCodePoints(300),
)

export type TranscribePiiEntityTypesSchema = v.InferOutput<typeof TranscribePiiEntityTypesSchema>

export const TranscribeLanguageModelNameSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-zA-Z._-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type TranscribeLanguageModelNameSchema = v.InferOutput<
  typeof TranscribeLanguageModelNameSchema
>

export const TranscribeLanguageOptionsSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z-,]+/),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type TranscribeLanguageOptionsSchema = v.InferOutput<typeof TranscribeLanguageOptionsSchema>

export const TranscribeVocabularyNamesOrFilterNamesStringSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9,-._]+/),
  v.minCodePoints(1),
  v.maxCodePoints(3000),
)

export type TranscribeVocabularyNamesOrFilterNamesStringSchema = v.InferOutput<
  typeof TranscribeVocabularyNamesOrFilterNamesStringSchema
>

export const EngineTranscribeSettingsSchema = v.pipe(
  v.partial(
    v.object({
      LanguageCode: v.intersect([
        TranscribeLanguageCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specify the language code that represents the language spoken.</p> <p>If you're unsure of the language spoken in your audio, consider using <code>IdentifyLanguage</code> to enable automatic language identification.</p>",
          ),
        ),
      ]),
      VocabularyFilterMethod: v.intersect([
        TranscribeVocabularyFilterMethodSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify how you want your vocabulary filter applied to your transcript.</p> <p> To replace words with <code>***</code>, choose <code>mask</code>.</p> <p>To delete words, choose <code>remove</code>.</p> <p>To flag words without changing them, choose <code>tag</code>.</p>',
          ),
        ),
      ]),
      VocabularyFilterName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify the name of the custom vocabulary filter that you want to use when processing your transcription. Note that vocabulary filter names are case sensitive. </p> <p>If you use Amazon Transcribe in multiple Regions, the vocabulary filter must be available in Amazon Transcribe in each Region.</p> <p>If you include <code>IdentifyLanguage</code> and want to use one or more vocabulary filters with your transcription, use the <code>VocabularyFilterNames</code> parameter instead.</p>',
          ),
        ),
      ]),
      VocabularyName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify the name of the custom vocabulary that you want to use when processing your transcription. Note that vocabulary names are case sensitive.</p> <p>If you use Amazon Transcribe multiple Regions, the vocabulary must be available in Amazon Transcribe in each Region.</p> <p>If you include <code>IdentifyLanguage</code> and want to use one or more custom vocabularies with your transcription, use the <code>VocabularyNames</code> parameter instead.</p>',
          ),
        ),
      ]),
      Region: v.intersect([
        TranscribeRegionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The AWS Region in which to use Amazon Transcribe.</p> <p>If you don\'t specify a Region, then the <code>MediaRegion</code> parameter of the <a href="https://docs.aws.amazon.com/chime-sdk/latest/APIReference/API_meeting-chime_CreateMeeting.html">CreateMeeting.html</a> API will be used. However, if Amazon Transcribe is not available in the <code>MediaRegion</code>, then a TranscriptFailed event is sent.</p> <p>Use <code>auto</code> to use Amazon Transcribe in a Region near the meeting’s <code>MediaRegion</code>. For more information, refer to <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/transcription-options.html#choose-region">Choosing a transcription Region</a> in the <i>Amazon Chime SDK Developer Guide</i>.</p>',
          ),
        ),
      ]),
      EnablePartialResultsStabilization: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables partial result stabilization for your transcription. Partial result stabilization can reduce latency in your output, but may impact accuracy.',
          ),
        ),
      ]),
      PartialResultsStability: v.intersect([
        TranscribePartialResultsStabilitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify the level of stability to use when you enable partial results stabilization (<code>EnablePartialResultsStabilization</code>).</p> <p>Low stability provides the highest accuracy. High stability transcribes faster, but with slightly lower accuracy.</p>',
          ),
        ),
      ]),
      ContentIdentificationType: v.intersect([
        TranscribeContentIdentificationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Labels all personally identifiable information (PII) identified in your transcript. If you don't include <code>PiiEntityTypes</code>, all PII is identified.</p> <p>You can’t set <code>ContentIdentificationType</code> and <code>ContentRedactionType</code>.</p>",
          ),
        ),
      ]),
      ContentRedactionType: v.intersect([
        TranscribeContentRedactionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Content redaction is performed at the segment level. If you don't include <code>PiiEntityTypes</code>, all PII is redacted.</p> <p>You can’t set <code>ContentIdentificationType</code> and <code>ContentRedactionType</code>.</p>",
          ),
        ),
      ]),
      PiiEntityTypes: v.intersect([
        TranscribePiiEntityTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specify which types of personally identifiable information (PII) you want to redact in your transcript. You can include as many types as you'd like, or you can select <code>ALL</code>.</p> <p>Values must be comma-separated and can include: <code>ADDRESS</code>, <code>BANK_ACCOUNT_NUMBER</code>, <code>BANK_ROUTING</code>, <code>CREDIT_DEBIT_CVV</code>, <code>CREDIT_DEBIT_EXPIRY</code> <code>CREDIT_DEBIT_NUMBER</code>, <code>EMAIL</code>,<code>NAME</code>, <code>PHONE</code>, <code>PIN</code>, <code>SSN</code>, or <code>ALL</code>.</p> <p>Note that if you include <code>PiiEntityTypes</code>, you must also include <code>ContentIdentificationType</code> or <code>ContentRedactionType</code>.</p> <p>If you include <code>ContentRedactionType</code> or <code>ContentIdentificationType</code>, but do not include <code>PiiEntityTypes</code>, all PII is redacted or identified.</p>",
          ),
        ),
      ]),
      LanguageModelName: v.intersect([
        TranscribeLanguageModelNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specify the name of the custom language model that you want to use when processing your transcription. Note that language model names are case sensitive.</p> <p>The language of the specified language model must match the language code. If the languages don't match, the custom language model isn't applied. There are no errors or warnings associated with a language mismatch.</p> <p>If you use Amazon Transcribe in multiple Regions, the custom language model must be available in Amazon Transcribe in each Region.</p>",
          ),
        ),
      ]),
      IdentifyLanguage: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Enables automatic language identification for your transcription.</p> <p>If you include <code>IdentifyLanguage</code>, you can optionally use <code>LanguageOptions</code> to include a list of language codes that you think may be present in your audio stream. Including language options can improve transcription accuracy.</p> <p>You can also use <code>PreferredLanguage</code> to include a preferred language. Doing so can help Amazon Transcribe identify the language faster.</p> <p>You must include either <code>LanguageCode</code> or <code>IdentifyLanguage</code>.</p> <p>Language identification can't be combined with custom language models or redaction.</p>",
          ),
        ),
      ]),
      LanguageOptions: v.intersect([
        TranscribeLanguageOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specify two or more language codes that represent the languages you think may be present in your media; including more than five is not recommended. If you're unsure what languages are present, do not include this parameter.</p> <p>Including language options can improve the accuracy of language identification.</p> <p>If you include <code>LanguageOptions</code>, you must also include <code>IdentifyLanguage</code>.</p> <important> <p>You can only include one language dialect per language. For example, you cannot include <code>en-US</code> and <code>en-AU</code>.</p> </important>",
          ),
        ),
      ]),
      PreferredLanguage: v.intersect([
        TranscribeLanguageCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify a preferred language from the subset of languages codes you specified in <code>LanguageOptions</code>.</p> <p>You can only use this parameter if you include <code>IdentifyLanguage</code> and <code>LanguageOptions</code>.</p>',
          ),
        ),
      ]),
      VocabularyNames: v.intersect([
        TranscribeVocabularyNamesOrFilterNamesStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specify the names of the custom vocabularies that you want to use when processing your transcription. Note that vocabulary names are case sensitive.</p> <p>If you use Amazon Transcribe in multiple Regions, the vocabulary must be available in Amazon Transcribe in each Region.</p> <p>If you don't include <code>IdentifyLanguage</code> and want to use a custom vocabulary with your transcription, use the <code>VocabularyName</code> parameter instead.</p>",
          ),
        ),
      ]),
      VocabularyFilterNames: v.intersect([
        TranscribeVocabularyNamesOrFilterNamesStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specify the names of the custom vocabulary filters that you want to use when processing your transcription. Note that vocabulary filter names are case sensitive.</p> <p>If you use Amazon Transcribe in multiple Regions, the vocabulary filter must be available in Amazon Transcribe in each Region.</p> <p> If you're <i>not</i> including <code>IdentifyLanguage</code> and want to use a custom vocabulary filter with your transcription, use the <code>VocabularyFilterName</code> parameter instead.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Settings specific for Amazon Transcribe as the live transcription engine.</p> <p>If you specify an invalid combination of parameters, a <code>TranscriptFailed</code> event will be sent with the contents of the <code>BadRequestException</code> generated by Amazon Transcribe. For more information on each parameter and which combinations are valid, refer to the <a href="https://docs.aws.amazon.com/transcribe/latest/APIReference/API_streaming_StartStreamTranscription.html">StartStreamTranscription</a> API in the <i>Amazon Transcribe Developer Guide</i>.</p>',
  ),
)

export type EngineTranscribeSettingsSchema = v.InferOutput<typeof EngineTranscribeSettingsSchema>

export const TranscribeMedicalLanguageCodeSchema = v.literal('en-US')

export type TranscribeMedicalLanguageCodeSchema = v.InferOutput<
  typeof TranscribeMedicalLanguageCodeSchema
>

export const TranscribeMedicalSpecialtySchema = v.picklist([
  'PRIMARYCARE',
  'CARDIOLOGY',
  'NEUROLOGY',
  'ONCOLOGY',
  'RADIOLOGY',
  'UROLOGY',
])

export type TranscribeMedicalSpecialtySchema = v.InferOutput<
  typeof TranscribeMedicalSpecialtySchema
>

export const TranscribeMedicalTypeSchema = v.picklist(['CONVERSATION', 'DICTATION'])

export type TranscribeMedicalTypeSchema = v.InferOutput<typeof TranscribeMedicalTypeSchema>

export const TranscribeMedicalRegionSchema = v.picklist([
  'us-east-1',
  'us-east-2',
  'us-west-2',
  'ap-southeast-2',
  'ca-central-1',
  'eu-west-1',
  'auto',
])

export type TranscribeMedicalRegionSchema = v.InferOutput<typeof TranscribeMedicalRegionSchema>

export const TranscribeMedicalContentIdentificationTypeSchema = v.literal('PHI')

export type TranscribeMedicalContentIdentificationTypeSchema = v.InferOutput<
  typeof TranscribeMedicalContentIdentificationTypeSchema
>

export const EngineTranscribeMedicalSettingsSchema = v.pipe(
  v.object({
    LanguageCode: v.intersect([
      TranscribeMedicalLanguageCodeSchema,
      v.pipe(
        v.any(),
        v.description('The language code specified for the Amazon Transcribe Medical engine.'),
      ),
    ]),
    Specialty: v.intersect([
      TranscribeMedicalSpecialtySchema,
      v.pipe(
        v.any(),
        v.description('The specialty specified for the Amazon Transcribe Medical engine.'),
      ),
    ]),
    Type: v.intersect([
      TranscribeMedicalTypeSchema,
      v.pipe(v.any(), v.description('The type of transcription.')),
    ]),
    VocabularyName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the vocabulary passed to Amazon Transcribe Medical.'),
        ),
      ]),
    ),
    Region: v.optional(
      v.intersect([
        TranscribeMedicalRegionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The AWS Region passed to Amazon Transcribe Medical. If you don't specify a Region, Amazon Chime uses the meeting's Region.",
          ),
        ),
      ]),
    ),
    ContentIdentificationType: v.optional(
      v.intersect([
        TranscribeMedicalContentIdentificationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Labels all personally identifiable information (PII) identified in your transcript. If you don't include <code>PiiEntityTypes</code>, all PII is identified.</p> <p>You can’t set <code>ContentIdentificationType</code> and <code>ContentRedactionType</code>.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.description('Settings specific to the Amazon Transcribe Medical engine.'),
)

export type EngineTranscribeMedicalSettingsSchema = v.InferOutput<
  typeof EngineTranscribeMedicalSettingsSchema
>

export const StopMeetingTranscriptionResponseSchema = v.partial(v.object({}))

export type StopMeetingTranscriptionResponseSchema = v.InferOutput<
  typeof StopMeetingTranscriptionResponseSchema
>

export const UpdateAccountResponseSchema = v.partial(
  v.object({
    Account: v.intersect([
      AccountSchema,
      v.pipe(v.any(), v.description('The updated Amazon Chime account details.')),
    ]),
  }),
)

export type UpdateAccountResponseSchema = v.InferOutput<typeof UpdateAccountResponseSchema>

export const UpdateAccountSettingsResponseSchema = v.partial(v.object({}))

export type UpdateAccountSettingsResponseSchema = v.InferOutput<
  typeof UpdateAccountSettingsResponseSchema
>

export const UpdateAppInstanceResponseSchema = v.partial(
  v.object({
    AppInstanceArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the <code>AppInstance</code>. ')),
    ]),
  }),
)

export type UpdateAppInstanceResponseSchema = v.InferOutput<typeof UpdateAppInstanceResponseSchema>

export const UpdateAppInstanceUserResponseSchema = v.partial(
  v.object({
    AppInstanceUserArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the <code>AppInstanceUser</code>.')),
    ]),
  }),
)

export type UpdateAppInstanceUserResponseSchema = v.InferOutput<
  typeof UpdateAppInstanceUserResponseSchema
>

export const UpdateBotResponseSchema = v.partial(
  v.object({
    Bot: v.intersect([BotSchema, v.pipe(v.any(), v.description('The updated bot details.'))]),
  }),
)

export type UpdateBotResponseSchema = v.InferOutput<typeof UpdateBotResponseSchema>

export const UpdateChannelResponseSchema = v.partial(
  v.object({
    ChannelArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the channel.')),
    ]),
  }),
)

export type UpdateChannelResponseSchema = v.InferOutput<typeof UpdateChannelResponseSchema>

export const UpdateChannelMessageResponseSchema = v.partial(
  v.object({
    ChannelArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the channel.')),
    ]),
    MessageId: v.intersect([
      MessageIdSchema,
      v.pipe(v.any(), v.description('The ID string of the message being updated.')),
    ]),
  }),
)

export type UpdateChannelMessageResponseSchema = v.InferOutput<
  typeof UpdateChannelMessageResponseSchema
>

export const UpdateChannelReadMarkerResponseSchema = v.partial(
  v.object({
    ChannelArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the channel.')),
    ]),
  }),
)

export type UpdateChannelReadMarkerResponseSchema = v.InferOutput<
  typeof UpdateChannelReadMarkerResponseSchema
>

export const UpdatePhoneNumberResponseSchema = v.partial(
  v.object({
    PhoneNumber: v.intersect([
      PhoneNumberSchema,
      v.pipe(v.any(), v.description('The updated phone number details.')),
    ]),
  }),
)

export type UpdatePhoneNumberResponseSchema = v.InferOutput<typeof UpdatePhoneNumberResponseSchema>

export const UpdateProxySessionResponseSchema = v.partial(
  v.object({
    ProxySession: v.intersect([
      ProxySessionSchema,
      v.pipe(v.any(), v.description('The proxy session details.')),
    ]),
  }),
)

export type UpdateProxySessionResponseSchema = v.InferOutput<
  typeof UpdateProxySessionResponseSchema
>

export const UpdateRoomResponseSchema = v.partial(
  v.object({
    Room: v.intersect([RoomSchema, v.pipe(v.any(), v.description('The room details.'))]),
  }),
)

export type UpdateRoomResponseSchema = v.InferOutput<typeof UpdateRoomResponseSchema>

export const UpdateRoomMembershipResponseSchema = v.partial(
  v.object({
    RoomMembership: v.intersect([
      RoomMembershipSchema,
      v.pipe(v.any(), v.description('The room membership details.')),
    ]),
  }),
)

export type UpdateRoomMembershipResponseSchema = v.InferOutput<
  typeof UpdateRoomMembershipResponseSchema
>

export const UpdateSipMediaApplicationResponseSchema = v.partial(
  v.object({
    SipMediaApplication: v.intersect([
      SipMediaApplicationSchema,
      v.pipe(v.any(), v.description('The updated SIP media application details.')),
    ]),
  }),
)

export type UpdateSipMediaApplicationResponseSchema = v.InferOutput<
  typeof UpdateSipMediaApplicationResponseSchema
>

export const UpdateSipMediaApplicationCallResponseSchema = v.partial(
  v.object({
    SipMediaApplicationCall: v.intersect([
      SipMediaApplicationCallSchema,
      v.pipe(v.any(), v.description('A <code>Call</code> instance for a SIP media application.')),
    ]),
  }),
)

export type UpdateSipMediaApplicationCallResponseSchema = v.InferOutput<
  typeof UpdateSipMediaApplicationCallResponseSchema
>

export const UpdateSipRuleResponseSchema = v.partial(
  v.object({
    SipRule: v.intersect([
      SipRuleSchema,
      v.pipe(v.any(), v.description('Updated SIP rule details.')),
    ]),
  }),
)

export type UpdateSipRuleResponseSchema = v.InferOutput<typeof UpdateSipRuleResponseSchema>

export const UpdateUserResponseSchema = v.partial(
  v.object({
    User: v.intersect([UserSchema, v.pipe(v.any(), v.description('The updated user details.'))]),
  }),
)

export type UpdateUserResponseSchema = v.InferOutput<typeof UpdateUserResponseSchema>

export const UpdateVoiceConnectorResponseSchema = v.partial(
  v.object({
    VoiceConnector: v.intersect([
      VoiceConnectorSchema,
      v.pipe(v.any(), v.description('The updated Amazon Chime Voice Connector details.')),
    ]),
  }),
)

export type UpdateVoiceConnectorResponseSchema = v.InferOutput<
  typeof UpdateVoiceConnectorResponseSchema
>

export const UpdateVoiceConnectorGroupResponseSchema = v.partial(
  v.object({
    VoiceConnectorGroup: v.intersect([
      VoiceConnectorGroupSchema,
      v.pipe(v.any(), v.description('The updated Amazon Chime Voice Connector group details.')),
    ]),
  }),
)

export type UpdateVoiceConnectorGroupResponseSchema = v.InferOutput<
  typeof UpdateVoiceConnectorGroupResponseSchema
>

export const ValidationResultSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2))

export type ValidationResultSchema = v.InferOutput<typeof ValidationResultSchema>

export const SensitiveNonEmptyStringSchema = v.pipe(v.string(), v.regex(/.*\S.*/))

export type SensitiveNonEmptyStringSchema = v.InferOutput<typeof SensitiveNonEmptyStringSchema>

export const AddressSchema = v.pipe(
  v.partial(
    v.object({
      streetName: v.intersect([
        SensitiveNonEmptyStringSchema,
        v.pipe(v.any(), v.description('The address street, such as <code>8th Avenue</code>.')),
      ]),
      streetSuffix: v.intersect([
        SensitiveNonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The address suffix, such as the <code>N</code> in <code>8th Avenue N</code>.',
          ),
        ),
      ]),
      postDirectional: v.intersect([
        SensitiveNonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An address suffix location, such as the <code>S. Unit A</code> in <code>Central Park S. Unit A</code>.',
          ),
        ),
      ]),
      preDirectional: v.intersect([
        SensitiveNonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An address prefix location, such as the <code>N</code> in <code>N. Third St.</code>.',
          ),
        ),
      ]),
      streetNumber: v.intersect([
        SensitiveNonEmptyStringSchema,
        v.pipe(v.any(), v.description('The numeric portion of an address.')),
      ]),
      city: v.intersect([
        SensitiveNonEmptyStringSchema,
        v.pipe(v.any(), v.description('The city of an address.')),
      ]),
      state: v.intersect([
        SensitiveNonEmptyStringSchema,
        v.pipe(v.any(), v.description('The state of an address.')),
      ]),
      postalCode: v.intersect([
        SensitiveNonEmptyStringSchema,
        v.pipe(v.any(), v.description('The postal code of an address.')),
      ]),
      postalCodePlus4: v.intersect([
        SensitiveNonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Zip + 4 or postal code + 4 of an address.')),
      ]),
      country: v.intersect([
        SensitiveNonEmptyStringSchema,
        v.pipe(v.any(), v.description('The country of an address. ')),
      ]),
    }),
  ),
  v.description('A validated address.'),
)

export type AddressSchema = v.InferOutput<typeof AddressSchema>

export const CandidateAddressSchema = v.pipe(
  v.partial(
    v.object({
      streetInfo: v.intersect([
        SensitiveNonEmptyStringSchema,
        v.pipe(v.any(), v.description('The street information of a candidate address')),
      ]),
      streetNumber: v.intersect([
        SensitiveNonEmptyStringSchema,
        v.pipe(v.any(), v.description('The numeric portion of a candidate address.')),
      ]),
      city: v.intersect([
        SensitiveNonEmptyStringSchema,
        v.pipe(v.any(), v.description('The city of a candidate address.')),
      ]),
      state: v.intersect([
        SensitiveNonEmptyStringSchema,
        v.pipe(v.any(), v.description('The state of a candidate address.')),
      ]),
      postalCode: v.intersect([
        SensitiveNonEmptyStringSchema,
        v.pipe(v.any(), v.description('The postal code of a candidate address.')),
      ]),
      postalCodePlus4: v.intersect([
        SensitiveNonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Zip + 4 or postal code + 4 of a candidate address.')),
      ]),
      country: v.intersect([
        SensitiveNonEmptyStringSchema,
        v.pipe(v.any(), v.description('The country of a candidate address.')),
      ]),
    }),
  ),
  v.description('A suggested address.'),
)

export type CandidateAddressSchema = v.InferOutput<typeof CandidateAddressSchema>

export const CandidateAddressListSchema = v.array(CandidateAddressSchema)

export type CandidateAddressListSchema = v.InferOutput<typeof CandidateAddressListSchema>

export const ValidateE911AddressResponseSchema = v.partial(
  v.object({
    ValidationResult: v.intersect([
      ValidationResultSchema,
      v.pipe(
        v.any(),
        v.description(
          'Number indicating the result of address validation. <code>0</code> means the address was perfect as is and successfully validated. <code>1</code> means the address was corrected. <code>2</code> means the address sent was not close enough and was not validated.',
        ),
      ),
    ]),
    AddressExternalId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID that represents the address.')),
    ]),
    Address: v.intersect([AddressSchema, v.pipe(v.any(), v.description('The validated address.'))]),
    CandidateAddressList: v.intersect([
      CandidateAddressListSchema,
      v.pipe(v.any(), v.description('The list of address suggestions.')),
    ]),
  }),
)

export type ValidateE911AddressResponseSchema = v.InferOutput<
  typeof ValidateE911AddressResponseSchema
>

export const AccountNameSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type AccountNameSchema = v.InferOutput<typeof AccountNameSchema>

export const AssociatePhoneNumberWithUserRequestSchema = v.object({
  E164PhoneNumber: v.intersect([
    E164PhoneNumberSchema,
    v.pipe(v.any(), v.description('The phone number, in E.164 format.')),
  ]),
})

export type AssociatePhoneNumberWithUserRequestSchema = v.InferOutput<
  typeof AssociatePhoneNumberWithUserRequestSchema
>

export const AssociatePhoneNumbersWithVoiceConnectorGroupRequestSchema = v.object({
  E164PhoneNumbers: v.intersect([
    E164PhoneNumberListSchema,
    v.pipe(v.any(), v.description('List of phone numbers, in E.164 format.')),
  ]),
  ForceAssociate: v.optional(
    v.intersect([
      NullableBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector Group and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
        ),
      ),
    ]),
  ),
})

export type AssociatePhoneNumbersWithVoiceConnectorGroupRequestSchema = v.InferOutput<
  typeof AssociatePhoneNumbersWithVoiceConnectorGroupRequestSchema
>

export const AssociatePhoneNumbersWithVoiceConnectorRequestSchema = v.object({
  E164PhoneNumbers: v.intersect([
    E164PhoneNumberListSchema,
    v.pipe(v.any(), v.description('List of phone numbers, in E.164 format.')),
  ]),
  ForceAssociate: v.optional(
    v.intersect([
      NullableBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
        ),
      ),
    ]),
  ),
})

export type AssociatePhoneNumbersWithVoiceConnectorRequestSchema = v.InferOutput<
  typeof AssociatePhoneNumbersWithVoiceConnectorRequestSchema
>

export const AssociateSigninDelegateGroupsWithAccountRequestSchema = v.object({
  SigninDelegateGroups: v.intersect([
    SigninDelegateGroupListSchema,
    v.pipe(v.any(), v.description('The sign-in delegate groups.')),
  ]),
})

export type AssociateSigninDelegateGroupsWithAccountRequestSchema = v.InferOutput<
  typeof AssociateSigninDelegateGroupsWithAccountRequestSchema
>

export const AttendeeTagKeyListSchema = v.pipe(
  v.array(TagKeySchema),
  v.minLength(1),
  v.maxLength(10),
)

export type AttendeeTagKeyListSchema = v.InferOutput<typeof AttendeeTagKeyListSchema>

export const CreateAttendeeRequestItemListSchema = v.array(CreateAttendeeRequestItemSchema)

export type CreateAttendeeRequestItemListSchema = v.InferOutput<
  typeof CreateAttendeeRequestItemListSchema
>

export const BatchCreateAttendeeRequestSchema = v.object({
  Attendees: v.intersect([
    CreateAttendeeRequestItemListSchema,
    v.pipe(v.any(), v.description('The request containing the attendees to create.')),
  ]),
})

export type BatchCreateAttendeeRequestSchema = v.InferOutput<
  typeof BatchCreateAttendeeRequestSchema
>

export const MemberArnsSchema = v.pipe(v.array(ChimeArnSchema), v.minLength(1), v.maxLength(100))

export type MemberArnsSchema = v.InferOutput<typeof MemberArnsSchema>

export const BatchCreateChannelMembershipRequestSchema = v.object({
  Type: v.optional(
    v.intersect([
      ChannelMembershipTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
        ),
      ),
    ]),
  ),
  MemberArns: v.intersect([
    MemberArnsSchema,
    v.pipe(v.any(), v.description('The ARNs of the members you want to add to the channel.')),
  ]),
})

export type BatchCreateChannelMembershipRequestSchema = v.InferOutput<
  typeof BatchCreateChannelMembershipRequestSchema
>

export const MembershipItemListSchema = v.pipe(v.array(MembershipItemSchema), v.maxLength(50))

export type MembershipItemListSchema = v.InferOutput<typeof MembershipItemListSchema>

export const BatchCreateRoomMembershipRequestSchema = v.object({
  MembershipItemList: v.intersect([
    MembershipItemListSchema,
    v.pipe(v.any(), v.description('The list of membership items.')),
  ]),
})

export type BatchCreateRoomMembershipRequestSchema = v.InferOutput<
  typeof BatchCreateRoomMembershipRequestSchema
>

export const NonEmptyStringListSchema = v.pipe(v.array(StringSchema), v.minLength(1))

export type NonEmptyStringListSchema = v.InferOutput<typeof NonEmptyStringListSchema>

export const BatchDeletePhoneNumberRequestSchema = v.object({
  PhoneNumberIds: v.intersect([
    NonEmptyStringListSchema,
    v.pipe(v.any(), v.description('List of phone number IDs.')),
  ]),
})

export type BatchDeletePhoneNumberRequestSchema = v.InferOutput<
  typeof BatchDeletePhoneNumberRequestSchema
>

export const UserIdListSchema = v.pipe(v.array(NonEmptyStringSchema), v.maxLength(50))

export type UserIdListSchema = v.InferOutput<typeof UserIdListSchema>

export const BatchSuspendUserRequestSchema = v.object({
  UserIdList: v.intersect([
    UserIdListSchema,
    v.pipe(v.any(), v.description('The request containing the user IDs to suspend.')),
  ]),
})

export type BatchSuspendUserRequestSchema = v.InferOutput<typeof BatchSuspendUserRequestSchema>

export const BatchUnsuspendUserRequestSchema = v.object({
  UserIdList: v.intersect([
    UserIdListSchema,
    v.pipe(v.any(), v.description('The request containing the user IDs to unsuspend.')),
  ]),
})

export type BatchUnsuspendUserRequestSchema = v.InferOutput<typeof BatchUnsuspendUserRequestSchema>

export const UpdatePhoneNumberRequestItemListSchema = v.array(UpdatePhoneNumberRequestItemSchema)

export type UpdatePhoneNumberRequestItemListSchema = v.InferOutput<
  typeof UpdatePhoneNumberRequestItemListSchema
>

export const BatchUpdatePhoneNumberRequestSchema = v.object({
  UpdatePhoneNumberRequestItems: v.intersect([
    UpdatePhoneNumberRequestItemListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The request containing the phone number IDs and product types or calling names to update.',
      ),
    ),
  ]),
})

export type BatchUpdatePhoneNumberRequestSchema = v.InferOutput<
  typeof BatchUpdatePhoneNumberRequestSchema
>

export const UpdateUserRequestItemListSchema = v.pipe(
  v.array(UpdateUserRequestItemSchema),
  v.maxLength(20),
)

export type UpdateUserRequestItemListSchema = v.InferOutput<typeof UpdateUserRequestItemListSchema>

export const BatchUpdateUserRequestSchema = v.object({
  UpdateUserRequestItems: v.intersect([
    UpdateUserRequestItemListSchema,
    v.pipe(v.any(), v.description('The request containing the user IDs and details to update.')),
  ]),
})

export type BatchUpdateUserRequestSchema = v.InferOutput<typeof BatchUpdateUserRequestSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.string(),
  v.regex(/[-_a-zA-Z0-9]*/),
  v.minCodePoints(2),
  v.maxCodePoints(64),
)

export type ClientRequestTokenSchema = v.InferOutput<typeof ClientRequestTokenSchema>

export const CountryListSchema = v.pipe(v.array(CountrySchema), v.minLength(1), v.maxLength(100))

export type CountryListSchema = v.InferOutput<typeof CountryListSchema>

export const CreateAccountRequestSchema = v.object({
  Name: v.intersect([
    AccountNameSchema,
    v.pipe(v.any(), v.description('The name of the Amazon Chime account.')),
  ]),
})

export type CreateAccountRequestSchema = v.InferOutput<typeof CreateAccountRequestSchema>

export const CreateAppInstanceAdminRequestSchema = v.object({
  AppInstanceAdminArn: v.intersect([
    ChimeArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the administrator of the current <code>AppInstance</code>.'),
    ),
  ]),
})

export type CreateAppInstanceAdminRequestSchema = v.InferOutput<
  typeof CreateAppInstanceAdminRequestSchema
>

export const CreateAppInstanceRequestSchema = v.object({
  Name: v.intersect([
    NonEmptyResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the <code>AppInstance</code>.')),
  ]),
  Metadata: v.optional(
    v.intersect([
      MetadataSchema,
      v.pipe(
        v.any(),
        v.description(
          'The metadata of the <code>AppInstance</code>. Limited to a 1KB string in UTF-8.',
        ),
      ),
    ]),
  ),
  ClientRequestToken: v.intersect([
    ClientRequestTokenSchema,
    v.pipe(
      v.any(),
      v.description('The <code>ClientRequestToken</code> of the <code>AppInstance</code>.'),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Tags assigned to the <code>AppInstance</code>.')),
    ]),
  ),
})

export type CreateAppInstanceRequestSchema = v.InferOutput<typeof CreateAppInstanceRequestSchema>

export const UserIdSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9]([A-Za-z0-9\:\-\_\.\@]{0,62}[A-Za-z0-9])?/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type UserIdSchema = v.InferOutput<typeof UserIdSchema>

export const CreateAppInstanceUserRequestSchema = v.object({
  AppInstanceArn: v.intersect([
    ChimeArnSchema,
    v.pipe(v.any(), v.description('The ARN of the <code>AppInstance</code> request.')),
  ]),
  AppInstanceUserId: v.intersect([
    UserIdSchema,
    v.pipe(v.any(), v.description('The user ID of the <code>AppInstance</code>.')),
  ]),
  Name: v.intersect([UserNameSchema, v.pipe(v.any(), v.description("The user's name."))]),
  Metadata: v.optional(
    v.intersect([
      MetadataSchema,
      v.pipe(v.any(), v.description("The request's metadata. Limited to a 1KB string in UTF-8.")),
    ]),
  ),
  ClientRequestToken: v.intersect([
    ClientRequestTokenSchema,
    v.pipe(
      v.any(),
      v.description('The token assigned to the user requesting an <code>AppInstance</code>.'),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Tags assigned to the <code>AppInstanceUser</code>.')),
    ]),
  ),
})

export type CreateAppInstanceUserRequestSchema = v.InferOutput<
  typeof CreateAppInstanceUserRequestSchema
>

export const CreateAttendeeRequestSchema = v.object({
  ExternalUserId: v.intersect([
    ExternalUserIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      AttendeeTagListSchema,
      v.pipe(v.any(), v.description('The tag key-value pairs.')),
    ]),
  ),
})

export type CreateAttendeeRequestSchema = v.InferOutput<typeof CreateAttendeeRequestSchema>

export const CreateBotRequestSchema = v.object({
  DisplayName: v.intersect([
    SensitiveStringSchema,
    v.pipe(v.any(), v.description('The bot display name.')),
  ]),
  Domain: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The domain of the Amazon Chime Enterprise account.')),
    ]),
  ),
})

export type CreateBotRequestSchema = v.InferOutput<typeof CreateBotRequestSchema>

export const CreateChannelBanRequestSchema = v.object({
  MemberArn: v.intersect([
    ChimeArnSchema,
    v.pipe(v.any(), v.description('The ARN of the member being banned.')),
  ]),
})

export type CreateChannelBanRequestSchema = v.InferOutput<typeof CreateChannelBanRequestSchema>

export const CreateChannelMembershipRequestSchema = v.object({
  MemberArn: v.intersect([
    ChimeArnSchema,
    v.pipe(v.any(), v.description('The ARN of the member you want to add to the channel.')),
  ]),
  Type: v.intersect([
    ChannelMembershipTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
      ),
    ),
  ]),
})

export type CreateChannelMembershipRequestSchema = v.InferOutput<
  typeof CreateChannelMembershipRequestSchema
>

export const CreateChannelModeratorRequestSchema = v.object({
  ChannelModeratorArn: v.intersect([
    ChimeArnSchema,
    v.pipe(v.any(), v.description('The ARN of the moderator.')),
  ]),
})

export type CreateChannelModeratorRequestSchema = v.InferOutput<
  typeof CreateChannelModeratorRequestSchema
>

export const CreateChannelRequestSchema = v.object({
  AppInstanceArn: v.intersect([
    ChimeArnSchema,
    v.pipe(v.any(), v.description('The ARN of the channel request.')),
  ]),
  Name: v.intersect([
    NonEmptyResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the channel.')),
  ]),
  Mode: v.optional(
    v.intersect([
      ChannelModeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The channel mode: <code>UNRESTRICTED</code> or <code>RESTRICTED</code>. Administrators, moderators, and channel members can add themselves and other members to unrestricted channels. Only administrators and moderators can add members to restricted channels.',
        ),
      ),
    ]),
  ),
  Privacy: v.optional(
    v.intersect([
      ChannelPrivacySchema,
      v.pipe(
        v.any(),
        v.description(
          "The channel's privacy level: <code>PUBLIC</code> or <code>PRIVATE</code>. Private channels aren't discoverable by users outside the channel. Public channels are discoverable by anyone in the <code>AppInstance</code>.",
        ),
      ),
    ]),
  ),
  Metadata: v.optional(
    v.intersect([
      MetadataSchema,
      v.pipe(
        v.any(),
        v.description('The metadata of the creation request. Limited to 1KB and UTF-8.'),
      ),
    ]),
  ),
  ClientRequestToken: v.intersect([
    ClientRequestTokenSchema,
    v.pipe(
      v.any(),
      v.description('The client token for the request. An <code>Idempotency</code> token.'),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags for the creation request.')),
    ]),
  ),
})

export type CreateChannelRequestSchema = v.InferOutput<typeof CreateChannelRequestSchema>

export const CreateMediaCapturePipelineRequestSchema = v.object({
  SourceType: v.intersect([
    MediaPipelineSourceTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'Source type from which the media artifacts will be captured. A Chime SDK Meeting is the only supported source.',
      ),
    ),
  ]),
  SourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('ARN of the source from which the media artifacts are captured.'),
    ),
  ]),
  SinkType: v.intersect([
    MediaPipelineSinkTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'Destination type to which the media artifacts are saved. You must use an S3 bucket. ',
      ),
    ),
  ]),
  SinkArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the sink type.'))]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the client request. The token makes the API request idempotent. Use a different token for different media pipeline requests.',
        ),
      ),
    ]),
  ),
  ChimeSdkMeetingConfiguration: v.optional(
    v.intersect([
      ChimeSdkMeetingConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
        ),
      ),
    ]),
  ),
})

export type CreateMediaCapturePipelineRequestSchema = v.InferOutput<
  typeof CreateMediaCapturePipelineRequestSchema
>

export const CreateMeetingDialOutRequestSchema = v.object({
  FromPhoneNumber: v.intersect([
    E164PhoneNumberSchema,
    v.pipe(
      v.any(),
      v.description('Phone number used as the caller ID when the remote party receives a call.'),
    ),
  ]),
  ToPhoneNumber: v.intersect([
    E164PhoneNumberSchema,
    v.pipe(v.any(), v.description('Phone number called when inviting someone to a meeting.')),
  ]),
  JoinToken: v.intersect([
    JoinTokenStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'Token used by the Amazon Chime SDK attendee. Call the <a href="https://docs.aws.amazon.com/chime/latest/APIReference/API_CreateAttendee.html">CreateAttendee</a> action to get a join token.',
      ),
    ),
  ]),
})

export type CreateMeetingDialOutRequestSchema = v.InferOutput<
  typeof CreateMeetingDialOutRequestSchema
>

export const MeetingTagListSchema = v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50))

export type MeetingTagListSchema = v.InferOutput<typeof MeetingTagListSchema>

export const MeetingNotificationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      SnsTopicArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The SNS topic ARN.'))]),
      SqsQueueArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The SQS queue ARN.'))]),
    }),
  ),
  v.description(
    ' The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (<code>us-east-1</code>). ',
  ),
)

export type MeetingNotificationConfigurationSchema = v.InferOutput<
  typeof MeetingNotificationConfigurationSchema
>

export const CreateMeetingRequestSchema = v.object({
  ClientRequestToken: v.intersect([
    ClientRequestTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier for the client request. Use a different token for different meetings.',
      ),
    ),
  ]),
  ExternalMeetingId: v.optional(
    v.intersect([
      ExternalMeetingIdTypeSchema,
      v.pipe(v.any(), v.description('The external meeting ID.')),
    ]),
  ),
  MeetingHostId: v.optional(
    v.intersect([ExternalUserIdTypeSchema, v.pipe(v.any(), v.description('Reserved.'))]),
  ),
  MediaRegion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The Region in which to create the meeting. Default: <code>us-east-1</code>. </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([MeetingTagListSchema, v.pipe(v.any(), v.description('The tag key-value pairs.'))]),
  ),
  NotificationsConfiguration: v.optional(
    v.intersect([
      MeetingNotificationConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration for resource targets to receive notifications when meeting and attendee events occur.',
        ),
      ),
    ]),
  ),
})

export type CreateMeetingRequestSchema = v.InferOutput<typeof CreateMeetingRequestSchema>

export const CreateMeetingWithAttendeesRequestItemListSchema = v.pipe(
  v.array(CreateAttendeeRequestItemSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type CreateMeetingWithAttendeesRequestItemListSchema = v.InferOutput<
  typeof CreateMeetingWithAttendeesRequestItemListSchema
>

export const CreateMeetingWithAttendeesRequestSchema = v.object({
  ClientRequestToken: v.intersect([
    ClientRequestTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier for the client request. Use a different token for different meetings.',
      ),
    ),
  ]),
  ExternalMeetingId: v.optional(
    v.intersect([
      ExternalMeetingIdTypeSchema,
      v.pipe(v.any(), v.description('The external meeting ID.')),
    ]),
  ),
  MeetingHostId: v.optional(
    v.intersect([ExternalUserIdTypeSchema, v.pipe(v.any(), v.description('Reserved.'))]),
  ),
  MediaRegion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The Region in which to create the meeting. Default: <code>us-east-1</code> . </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([MeetingTagListSchema, v.pipe(v.any(), v.description('The tag key-value pairs.'))]),
  ),
  NotificationsConfiguration: v.optional(
    v.intersect([
      MeetingNotificationConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (us-east-1).',
        ),
      ),
    ]),
  ),
  Attendees: v.optional(
    v.intersect([
      CreateMeetingWithAttendeesRequestItemListSchema,
      v.pipe(v.any(), v.description('The request containing the attendees to create.')),
    ]),
  ),
})

export type CreateMeetingWithAttendeesRequestSchema = v.InferOutput<
  typeof CreateMeetingWithAttendeesRequestSchema
>

export const CreatePhoneNumberOrderRequestSchema = v.object({
  ProductType: v.intersect([
    PhoneNumberProductTypeSchema,
    v.pipe(v.any(), v.description('The phone number product type.')),
  ]),
  E164PhoneNumbers: v.intersect([
    E164PhoneNumberListSchema,
    v.pipe(v.any(), v.description('List of phone numbers, in E.164 format.')),
  ]),
})

export type CreatePhoneNumberOrderRequestSchema = v.InferOutput<
  typeof CreatePhoneNumberOrderRequestSchema
>

export const ParticipantPhoneNumberListSchema = v.pipe(v.array(E164PhoneNumberSchema), v.length(2))

export type ParticipantPhoneNumberListSchema = v.InferOutput<
  typeof ParticipantPhoneNumberListSchema
>

export const ProxySessionNameStringSchema = v.pipe(v.string(), v.regex(/^$|^[a-zA-Z0-9 ]{0,30}$/))

export type ProxySessionNameStringSchema = v.InferOutput<typeof ProxySessionNameStringSchema>

export const CreateProxySessionRequestSchema = v.object({
  ParticipantPhoneNumbers: v.intersect([
    ParticipantPhoneNumberListSchema,
    v.pipe(v.any(), v.description('The participant phone numbers.')),
  ]),
  Name: v.optional(
    v.intersect([
      ProxySessionNameStringSchema,
      v.pipe(v.any(), v.description('The name of the proxy session.')),
    ]),
  ),
  ExpiryMinutes: v.optional(
    v.intersect([
      PositiveIntegerSchema,
      v.pipe(v.any(), v.description('The number of minutes allowed for the proxy session.')),
    ]),
  ),
  Capabilities: v.intersect([
    CapabilityListSchema,
    v.pipe(v.any(), v.description('The proxy session capabilities.')),
  ]),
  NumberSelectionBehavior: v.optional(
    v.intersect([
      NumberSelectionBehaviorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The preference for proxy phone number reuse, or stickiness, between the same participants across sessions.',
        ),
      ),
    ]),
  ),
  GeoMatchLevel: v.optional(
    v.intersect([
      GeoMatchLevelSchema,
      v.pipe(
        v.any(),
        v.description(
          'The preference for matching the country or area code of the proxy phone number with that of the first participant.',
        ),
      ),
    ]),
  ),
  GeoMatchParams: v.optional(
    v.intersect([
      GeoMatchParamsSchema,
      v.pipe(v.any(), v.description('The country and area code for the proxy phone number.')),
    ]),
  ),
})

export type CreateProxySessionRequestSchema = v.InferOutput<typeof CreateProxySessionRequestSchema>

export const CreateRoomMembershipRequestSchema = v.object({
  MemberId: v.intersect([
    NonEmptyStringSchema,
    v.pipe(v.any(), v.description('The Amazon Chime member ID (user ID or bot ID).')),
  ]),
  Role: v.optional(
    v.intersect([
      RoomMembershipRoleSchema,
      v.pipe(v.any(), v.description('The role of the member.')),
    ]),
  ),
})

export type CreateRoomMembershipRequestSchema = v.InferOutput<
  typeof CreateRoomMembershipRequestSchema
>

export const CreateRoomRequestSchema = v.object({
  Name: v.intersect([SensitiveStringSchema, v.pipe(v.any(), v.description('The room name.'))]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token for the request.')),
    ]),
  ),
})

export type CreateRoomRequestSchema = v.InferOutput<typeof CreateRoomRequestSchema>

export const SipHeadersMapSchema = v.record(v.string(), SensitiveStringSchema)

export type SipHeadersMapSchema = v.InferOutput<typeof SipHeadersMapSchema>

export const CreateSipMediaApplicationCallRequestSchema = v.object({
  FromPhoneNumber: v.intersect([
    E164PhoneNumberSchema,
    v.pipe(
      v.any(),
      v.description(
        'The phone number that a user calls from. This is a phone number in your Amazon Chime phone number inventory.',
      ),
    ),
  ]),
  ToPhoneNumber: v.intersect([
    E164PhoneNumberSchema,
    v.pipe(v.any(), v.description('The phone number that the service should call.')),
  ]),
  SipHeaders: v.optional(
    v.intersect([
      SipHeadersMapSchema,
      v.pipe(v.any(), v.description('The SIP headers added to an outbound call leg.')),
    ]),
  ),
})

export type CreateSipMediaApplicationCallRequestSchema = v.InferOutput<
  typeof CreateSipMediaApplicationCallRequestSchema
>

export const CreateSipMediaApplicationRequestSchema = v.object({
  AwsRegion: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The AWS Region assigned to the SIP media application.')),
  ]),
  Name: v.intersect([
    SipMediaApplicationNameSchema,
    v.pipe(v.any(), v.description('The SIP media application name.')),
  ]),
  Endpoints: v.intersect([
    SipMediaApplicationEndpointListSchema,
    v.pipe(
      v.any(),
      v.description(
        'List of endpoints (Lambda Amazon Resource Names) specified for the SIP media application. Currently, only one endpoint is supported.',
      ),
    ),
  ]),
})

export type CreateSipMediaApplicationRequestSchema = v.InferOutput<
  typeof CreateSipMediaApplicationRequestSchema
>

export const CreateSipRuleRequestSchema = v.object({
  Name: v.intersect([
    SipRuleNameSchema,
    v.pipe(v.any(), v.description('The name of the SIP rule.')),
  ]),
  TriggerType: v.intersect([
    SipRuleTriggerTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of trigger assigned to the SIP rule in <code>TriggerValue</code>, currently <code>RequestUriHostname</code> or <code>ToPhoneNumber</code>.',
      ),
    ),
  ]),
  TriggerValue: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'If <code>TriggerType</code> is <code>RequestUriHostname</code>, the value can be the outbound host name of an Amazon Chime Voice Connector. If <code>TriggerType</code> is <code>ToPhoneNumber</code>, the value can be a customer-owned phone number in the E164 format. The <code>SipMediaApplication</code> specified in the <code>SipRule</code> is triggered if the request URI in an incoming SIP request matches the <code>RequestUriHostname</code>, or if the <code>To</code> header in the incoming SIP request matches the <code>ToPhoneNumber</code> value.',
      ),
    ),
  ]),
  Disabled: v.optional(
    v.intersect([
      NullableBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Enables or disables a rule. You must disable rules before you can delete them.',
        ),
      ),
    ]),
  ),
  TargetApplications: v.intersect([
    SipRuleTargetApplicationListSchema,
    v.pipe(
      v.any(),
      v.description(
        'List of SIP media applications with priority and AWS Region. Only one SIP application per AWS Region can be used.',
      ),
    ),
  ]),
})

export type CreateSipRuleRequestSchema = v.InferOutput<typeof CreateSipRuleRequestSchema>

export const CreateUserRequestSchema = v.partial(
  v.object({
    Username: v.intersect([StringSchema, v.pipe(v.any(), v.description('The user name.'))]),
    Email: v.intersect([
      EmailAddressSchema,
      v.pipe(v.any(), v.description("The user's email address.")),
    ]),
    UserType: v.intersect([UserTypeSchema, v.pipe(v.any(), v.description('The user type.'))]),
  }),
)

export type CreateUserRequestSchema = v.InferOutput<typeof CreateUserRequestSchema>

export const CreateVoiceConnectorGroupRequestSchema = v.object({
  Name: v.intersect([
    VoiceConnectorGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the Amazon Chime Voice Connector group.')),
  ]),
  VoiceConnectorItems: v.optional(
    v.intersect([
      VoiceConnectorItemListSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Chime Voice Connectors to route inbound calls to.'),
      ),
    ]),
  ),
})

export type CreateVoiceConnectorGroupRequestSchema = v.InferOutput<
  typeof CreateVoiceConnectorGroupRequestSchema
>

export const CreateVoiceConnectorRequestSchema = v.object({
  Name: v.intersect([
    VoiceConnectorNameSchema,
    v.pipe(v.any(), v.description('The name of the Amazon Chime Voice Connector.')),
  ]),
  AwsRegion: v.optional(
    v.intersect([
      VoiceConnectorAwsRegionSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The AWS Region in which the Amazon Chime Voice Connector is created. Default value: <code>us-east-1</code> . ',
        ),
      ),
    ]),
  ),
  RequireEncryption: v.intersect([
    BooleanSchema,
    v.pipe(
      v.any(),
      v.description('When enabled, requires encryption for the Amazon Chime Voice Connector.'),
    ),
  ]),
})

export type CreateVoiceConnectorRequestSchema = v.InferOutput<
  typeof CreateVoiceConnectorRequestSchema
>

export const CredentialListSchema = v.array(CredentialSchema)

export type CredentialListSchema = v.InferOutput<typeof CredentialListSchema>

export const DeleteAccountRequestSchema = v.partial(v.object({}))

export type DeleteAccountRequestSchema = v.InferOutput<typeof DeleteAccountRequestSchema>

export const DeleteAppInstanceAdminRequestSchema = v.partial(v.object({}))

export type DeleteAppInstanceAdminRequestSchema = v.InferOutput<
  typeof DeleteAppInstanceAdminRequestSchema
>

export const DeleteAppInstanceRequestSchema = v.partial(v.object({}))

export type DeleteAppInstanceRequestSchema = v.InferOutput<typeof DeleteAppInstanceRequestSchema>

export const DeleteAppInstanceStreamingConfigurationsRequestSchema = v.partial(v.object({}))

export type DeleteAppInstanceStreamingConfigurationsRequestSchema = v.InferOutput<
  typeof DeleteAppInstanceStreamingConfigurationsRequestSchema
>

export const DeleteAppInstanceUserRequestSchema = v.partial(v.object({}))

export type DeleteAppInstanceUserRequestSchema = v.InferOutput<
  typeof DeleteAppInstanceUserRequestSchema
>

export const DeleteAttendeeRequestSchema = v.partial(v.object({}))

export type DeleteAttendeeRequestSchema = v.InferOutput<typeof DeleteAttendeeRequestSchema>

export const DeleteChannelBanRequestSchema = v.partial(v.object({}))

export type DeleteChannelBanRequestSchema = v.InferOutput<typeof DeleteChannelBanRequestSchema>

export const DeleteChannelMembershipRequestSchema = v.partial(v.object({}))

export type DeleteChannelMembershipRequestSchema = v.InferOutput<
  typeof DeleteChannelMembershipRequestSchema
>

export const DeleteChannelMessageRequestSchema = v.partial(v.object({}))

export type DeleteChannelMessageRequestSchema = v.InferOutput<
  typeof DeleteChannelMessageRequestSchema
>

export const DeleteChannelModeratorRequestSchema = v.partial(v.object({}))

export type DeleteChannelModeratorRequestSchema = v.InferOutput<
  typeof DeleteChannelModeratorRequestSchema
>

export const DeleteChannelRequestSchema = v.partial(v.object({}))

export type DeleteChannelRequestSchema = v.InferOutput<typeof DeleteChannelRequestSchema>

export const DeleteEventsConfigurationRequestSchema = v.partial(v.object({}))

export type DeleteEventsConfigurationRequestSchema = v.InferOutput<
  typeof DeleteEventsConfigurationRequestSchema
>

export const DeleteMediaCapturePipelineRequestSchema = v.partial(v.object({}))

export type DeleteMediaCapturePipelineRequestSchema = v.InferOutput<
  typeof DeleteMediaCapturePipelineRequestSchema
>

export const DeleteMeetingRequestSchema = v.partial(v.object({}))

export type DeleteMeetingRequestSchema = v.InferOutput<typeof DeleteMeetingRequestSchema>

export const DeletePhoneNumberRequestSchema = v.partial(v.object({}))

export type DeletePhoneNumberRequestSchema = v.InferOutput<typeof DeletePhoneNumberRequestSchema>

export const DeleteProxySessionRequestSchema = v.partial(v.object({}))

export type DeleteProxySessionRequestSchema = v.InferOutput<typeof DeleteProxySessionRequestSchema>

export const DeleteRoomMembershipRequestSchema = v.partial(v.object({}))

export type DeleteRoomMembershipRequestSchema = v.InferOutput<
  typeof DeleteRoomMembershipRequestSchema
>

export const DeleteRoomRequestSchema = v.partial(v.object({}))

export type DeleteRoomRequestSchema = v.InferOutput<typeof DeleteRoomRequestSchema>

export const DeleteSipMediaApplicationRequestSchema = v.partial(v.object({}))

export type DeleteSipMediaApplicationRequestSchema = v.InferOutput<
  typeof DeleteSipMediaApplicationRequestSchema
>

export const DeleteSipRuleRequestSchema = v.partial(v.object({}))

export type DeleteSipRuleRequestSchema = v.InferOutput<typeof DeleteSipRuleRequestSchema>

export const DeleteVoiceConnectorEmergencyCallingConfigurationRequestSchema = v.partial(
  v.object({}),
)

export type DeleteVoiceConnectorEmergencyCallingConfigurationRequestSchema = v.InferOutput<
  typeof DeleteVoiceConnectorEmergencyCallingConfigurationRequestSchema
>

export const DeleteVoiceConnectorGroupRequestSchema = v.partial(v.object({}))

export type DeleteVoiceConnectorGroupRequestSchema = v.InferOutput<
  typeof DeleteVoiceConnectorGroupRequestSchema
>

export const DeleteVoiceConnectorOriginationRequestSchema = v.partial(v.object({}))

export type DeleteVoiceConnectorOriginationRequestSchema = v.InferOutput<
  typeof DeleteVoiceConnectorOriginationRequestSchema
>

export const DeleteVoiceConnectorProxyRequestSchema = v.partial(v.object({}))

export type DeleteVoiceConnectorProxyRequestSchema = v.InferOutput<
  typeof DeleteVoiceConnectorProxyRequestSchema
>

export const DeleteVoiceConnectorRequestSchema = v.partial(v.object({}))

export type DeleteVoiceConnectorRequestSchema = v.InferOutput<
  typeof DeleteVoiceConnectorRequestSchema
>

export const DeleteVoiceConnectorStreamingConfigurationRequestSchema = v.partial(v.object({}))

export type DeleteVoiceConnectorStreamingConfigurationRequestSchema = v.InferOutput<
  typeof DeleteVoiceConnectorStreamingConfigurationRequestSchema
>

export const DeleteVoiceConnectorTerminationCredentialsRequestSchema = v.object({
  Usernames: v.intersect([
    SensitiveStringListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The RFC2617 compliant username associated with the SIP credentials, in US-ASCII format.',
      ),
    ),
  ]),
})

export type DeleteVoiceConnectorTerminationCredentialsRequestSchema = v.InferOutput<
  typeof DeleteVoiceConnectorTerminationCredentialsRequestSchema
>

export const DeleteVoiceConnectorTerminationRequestSchema = v.partial(v.object({}))

export type DeleteVoiceConnectorTerminationRequestSchema = v.InferOutput<
  typeof DeleteVoiceConnectorTerminationRequestSchema
>

export const DescribeAppInstanceAdminRequestSchema = v.partial(v.object({}))

export type DescribeAppInstanceAdminRequestSchema = v.InferOutput<
  typeof DescribeAppInstanceAdminRequestSchema
>

export const DescribeAppInstanceRequestSchema = v.partial(v.object({}))

export type DescribeAppInstanceRequestSchema = v.InferOutput<
  typeof DescribeAppInstanceRequestSchema
>

export const DescribeAppInstanceUserRequestSchema = v.partial(v.object({}))

export type DescribeAppInstanceUserRequestSchema = v.InferOutput<
  typeof DescribeAppInstanceUserRequestSchema
>

export const DescribeChannelBanRequestSchema = v.partial(v.object({}))

export type DescribeChannelBanRequestSchema = v.InferOutput<typeof DescribeChannelBanRequestSchema>

export const DescribeChannelMembershipForAppInstanceUserRequestSchema = v.partial(v.object({}))

export type DescribeChannelMembershipForAppInstanceUserRequestSchema = v.InferOutput<
  typeof DescribeChannelMembershipForAppInstanceUserRequestSchema
>

export const DescribeChannelMembershipRequestSchema = v.partial(v.object({}))

export type DescribeChannelMembershipRequestSchema = v.InferOutput<
  typeof DescribeChannelMembershipRequestSchema
>

export const DescribeChannelModeratedByAppInstanceUserRequestSchema = v.partial(v.object({}))

export type DescribeChannelModeratedByAppInstanceUserRequestSchema = v.InferOutput<
  typeof DescribeChannelModeratedByAppInstanceUserRequestSchema
>

export const DescribeChannelModeratorRequestSchema = v.partial(v.object({}))

export type DescribeChannelModeratorRequestSchema = v.InferOutput<
  typeof DescribeChannelModeratorRequestSchema
>

export const DescribeChannelRequestSchema = v.partial(v.object({}))

export type DescribeChannelRequestSchema = v.InferOutput<typeof DescribeChannelRequestSchema>

export const DisassociatePhoneNumberFromUserRequestSchema = v.partial(v.object({}))

export type DisassociatePhoneNumberFromUserRequestSchema = v.InferOutput<
  typeof DisassociatePhoneNumberFromUserRequestSchema
>

export const DisassociatePhoneNumbersFromVoiceConnectorGroupRequestSchema = v.object({
  E164PhoneNumbers: v.intersect([
    E164PhoneNumberListSchema,
    v.pipe(v.any(), v.description('List of phone numbers, in E.164 format.')),
  ]),
})

export type DisassociatePhoneNumbersFromVoiceConnectorGroupRequestSchema = v.InferOutput<
  typeof DisassociatePhoneNumbersFromVoiceConnectorGroupRequestSchema
>

export const DisassociatePhoneNumbersFromVoiceConnectorRequestSchema = v.object({
  E164PhoneNumbers: v.intersect([
    E164PhoneNumberListSchema,
    v.pipe(v.any(), v.description('List of phone numbers, in E.164 format.')),
  ]),
})

export type DisassociatePhoneNumbersFromVoiceConnectorRequestSchema = v.InferOutput<
  typeof DisassociatePhoneNumbersFromVoiceConnectorRequestSchema
>

export const DisassociateSigninDelegateGroupsFromAccountRequestSchema = v.object({
  GroupNames: v.intersect([
    NonEmptyStringListSchema,
    v.pipe(v.any(), v.description('The sign-in delegate group names.')),
  ]),
})

export type DisassociateSigninDelegateGroupsFromAccountRequestSchema = v.InferOutput<
  typeof DisassociateSigninDelegateGroupsFromAccountRequestSchema
>

export const GetAccountRequestSchema = v.partial(v.object({}))

export type GetAccountRequestSchema = v.InferOutput<typeof GetAccountRequestSchema>

export const GetAccountSettingsRequestSchema = v.partial(v.object({}))

export type GetAccountSettingsRequestSchema = v.InferOutput<typeof GetAccountSettingsRequestSchema>

export const GetAppInstanceRetentionSettingsRequestSchema = v.partial(v.object({}))

export type GetAppInstanceRetentionSettingsRequestSchema = v.InferOutput<
  typeof GetAppInstanceRetentionSettingsRequestSchema
>

export const GetAppInstanceStreamingConfigurationsRequestSchema = v.partial(v.object({}))

export type GetAppInstanceStreamingConfigurationsRequestSchema = v.InferOutput<
  typeof GetAppInstanceStreamingConfigurationsRequestSchema
>

export const GetAttendeeRequestSchema = v.partial(v.object({}))

export type GetAttendeeRequestSchema = v.InferOutput<typeof GetAttendeeRequestSchema>

export const GetBotRequestSchema = v.partial(v.object({}))

export type GetBotRequestSchema = v.InferOutput<typeof GetBotRequestSchema>

export const GetChannelMessageRequestSchema = v.partial(v.object({}))

export type GetChannelMessageRequestSchema = v.InferOutput<typeof GetChannelMessageRequestSchema>

export const GetEventsConfigurationRequestSchema = v.partial(v.object({}))

export type GetEventsConfigurationRequestSchema = v.InferOutput<
  typeof GetEventsConfigurationRequestSchema
>

export const GetMediaCapturePipelineRequestSchema = v.partial(v.object({}))

export type GetMediaCapturePipelineRequestSchema = v.InferOutput<
  typeof GetMediaCapturePipelineRequestSchema
>

export const GetMeetingRequestSchema = v.partial(v.object({}))

export type GetMeetingRequestSchema = v.InferOutput<typeof GetMeetingRequestSchema>

export const GetMessagingSessionEndpointRequestSchema = v.partial(v.object({}))

export type GetMessagingSessionEndpointRequestSchema = v.InferOutput<
  typeof GetMessagingSessionEndpointRequestSchema
>

export const GetPhoneNumberOrderRequestSchema = v.partial(v.object({}))

export type GetPhoneNumberOrderRequestSchema = v.InferOutput<
  typeof GetPhoneNumberOrderRequestSchema
>

export const GetPhoneNumberRequestSchema = v.partial(v.object({}))

export type GetPhoneNumberRequestSchema = v.InferOutput<typeof GetPhoneNumberRequestSchema>

export const GetProxySessionRequestSchema = v.partial(v.object({}))

export type GetProxySessionRequestSchema = v.InferOutput<typeof GetProxySessionRequestSchema>

export const GetRetentionSettingsRequestSchema = v.partial(v.object({}))

export type GetRetentionSettingsRequestSchema = v.InferOutput<
  typeof GetRetentionSettingsRequestSchema
>

export const GetRoomRequestSchema = v.partial(v.object({}))

export type GetRoomRequestSchema = v.InferOutput<typeof GetRoomRequestSchema>

export const GetSipMediaApplicationLoggingConfigurationRequestSchema = v.partial(v.object({}))

export type GetSipMediaApplicationLoggingConfigurationRequestSchema = v.InferOutput<
  typeof GetSipMediaApplicationLoggingConfigurationRequestSchema
>

export const GetSipMediaApplicationRequestSchema = v.partial(v.object({}))

export type GetSipMediaApplicationRequestSchema = v.InferOutput<
  typeof GetSipMediaApplicationRequestSchema
>

export const GetSipRuleRequestSchema = v.partial(v.object({}))

export type GetSipRuleRequestSchema = v.InferOutput<typeof GetSipRuleRequestSchema>

export const GetUserRequestSchema = v.partial(v.object({}))

export type GetUserRequestSchema = v.InferOutput<typeof GetUserRequestSchema>

export const GetUserSettingsRequestSchema = v.partial(v.object({}))

export type GetUserSettingsRequestSchema = v.InferOutput<typeof GetUserSettingsRequestSchema>

export const GetVoiceConnectorEmergencyCallingConfigurationRequestSchema = v.partial(v.object({}))

export type GetVoiceConnectorEmergencyCallingConfigurationRequestSchema = v.InferOutput<
  typeof GetVoiceConnectorEmergencyCallingConfigurationRequestSchema
>

export const GetVoiceConnectorGroupRequestSchema = v.partial(v.object({}))

export type GetVoiceConnectorGroupRequestSchema = v.InferOutput<
  typeof GetVoiceConnectorGroupRequestSchema
>

export const GetVoiceConnectorLoggingConfigurationRequestSchema = v.partial(v.object({}))

export type GetVoiceConnectorLoggingConfigurationRequestSchema = v.InferOutput<
  typeof GetVoiceConnectorLoggingConfigurationRequestSchema
>

export const GetVoiceConnectorOriginationRequestSchema = v.partial(v.object({}))

export type GetVoiceConnectorOriginationRequestSchema = v.InferOutput<
  typeof GetVoiceConnectorOriginationRequestSchema
>

export const GetVoiceConnectorProxyRequestSchema = v.partial(v.object({}))

export type GetVoiceConnectorProxyRequestSchema = v.InferOutput<
  typeof GetVoiceConnectorProxyRequestSchema
>

export const GetVoiceConnectorRequestSchema = v.partial(v.object({}))

export type GetVoiceConnectorRequestSchema = v.InferOutput<typeof GetVoiceConnectorRequestSchema>

export const GetVoiceConnectorStreamingConfigurationRequestSchema = v.partial(v.object({}))

export type GetVoiceConnectorStreamingConfigurationRequestSchema = v.InferOutput<
  typeof GetVoiceConnectorStreamingConfigurationRequestSchema
>

export const GetVoiceConnectorTerminationHealthRequestSchema = v.partial(v.object({}))

export type GetVoiceConnectorTerminationHealthRequestSchema = v.InferOutput<
  typeof GetVoiceConnectorTerminationHealthRequestSchema
>

export const GetVoiceConnectorTerminationRequestSchema = v.partial(v.object({}))

export type GetVoiceConnectorTerminationRequestSchema = v.InferOutput<
  typeof GetVoiceConnectorTerminationRequestSchema
>

export const UserEmailListSchema = v.pipe(v.array(EmailAddressSchema), v.maxLength(50))

export type UserEmailListSchema = v.InferOutput<typeof UserEmailListSchema>

export const InviteUsersRequestSchema = v.object({
  UserEmailList: v.intersect([
    UserEmailListSchema,
    v.pipe(
      v.any(),
      v.description('The user email addresses to which to send the email invitation.'),
    ),
  ]),
  UserType: v.optional(
    v.intersect([UserTypeSchema, v.pipe(v.any(), v.description('The user type.'))]),
  ),
})

export type InviteUsersRequestSchema = v.InferOutput<typeof InviteUsersRequestSchema>

export const ProfileServiceMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(200),
)

export type ProfileServiceMaxResultsSchema = v.InferOutput<typeof ProfileServiceMaxResultsSchema>

export const ListAccountsRequestSchema = v.partial(v.object({}))

export type ListAccountsRequestSchema = v.InferOutput<typeof ListAccountsRequestSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const ListAppInstanceAdminsRequestSchema = v.partial(v.object({}))

export type ListAppInstanceAdminsRequestSchema = v.InferOutput<
  typeof ListAppInstanceAdminsRequestSchema
>

export const ListAppInstanceUsersRequestSchema = v.partial(v.object({}))

export type ListAppInstanceUsersRequestSchema = v.InferOutput<
  typeof ListAppInstanceUsersRequestSchema
>

export const ListAppInstancesRequestSchema = v.partial(v.object({}))

export type ListAppInstancesRequestSchema = v.InferOutput<typeof ListAppInstancesRequestSchema>

export const ListAttendeeTagsRequestSchema = v.partial(v.object({}))

export type ListAttendeeTagsRequestSchema = v.InferOutput<typeof ListAttendeeTagsRequestSchema>

export const ResultMaxSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99))

export type ResultMaxSchema = v.InferOutput<typeof ResultMaxSchema>

export const ListAttendeesRequestSchema = v.partial(v.object({}))

export type ListAttendeesRequestSchema = v.InferOutput<typeof ListAttendeesRequestSchema>

export const ListBotsRequestSchema = v.partial(v.object({}))

export type ListBotsRequestSchema = v.InferOutput<typeof ListBotsRequestSchema>

export const ListChannelBansRequestSchema = v.partial(v.object({}))

export type ListChannelBansRequestSchema = v.InferOutput<typeof ListChannelBansRequestSchema>

export const ListChannelMembershipsForAppInstanceUserRequestSchema = v.partial(v.object({}))

export type ListChannelMembershipsForAppInstanceUserRequestSchema = v.InferOutput<
  typeof ListChannelMembershipsForAppInstanceUserRequestSchema
>

export const ListChannelMembershipsRequestSchema = v.partial(v.object({}))

export type ListChannelMembershipsRequestSchema = v.InferOutput<
  typeof ListChannelMembershipsRequestSchema
>

export const SortOrderSchema = v.picklist(['ASCENDING', 'DESCENDING'])

export type SortOrderSchema = v.InferOutput<typeof SortOrderSchema>

export const ListChannelMessagesRequestSchema = v.partial(v.object({}))

export type ListChannelMessagesRequestSchema = v.InferOutput<
  typeof ListChannelMessagesRequestSchema
>

export const ListChannelModeratorsRequestSchema = v.partial(v.object({}))

export type ListChannelModeratorsRequestSchema = v.InferOutput<
  typeof ListChannelModeratorsRequestSchema
>

export const ListChannelsModeratedByAppInstanceUserRequestSchema = v.partial(v.object({}))

export type ListChannelsModeratedByAppInstanceUserRequestSchema = v.InferOutput<
  typeof ListChannelsModeratedByAppInstanceUserRequestSchema
>

export const ListChannelsRequestSchema = v.partial(v.object({}))

export type ListChannelsRequestSchema = v.InferOutput<typeof ListChannelsRequestSchema>

export const ListMediaCapturePipelinesRequestSchema = v.partial(v.object({}))

export type ListMediaCapturePipelinesRequestSchema = v.InferOutput<
  typeof ListMediaCapturePipelinesRequestSchema
>

export const ListMeetingTagsRequestSchema = v.partial(v.object({}))

export type ListMeetingTagsRequestSchema = v.InferOutput<typeof ListMeetingTagsRequestSchema>

export const ListMeetingsRequestSchema = v.partial(v.object({}))

export type ListMeetingsRequestSchema = v.InferOutput<typeof ListMeetingsRequestSchema>

export const ListPhoneNumberOrdersRequestSchema = v.partial(v.object({}))

export type ListPhoneNumberOrdersRequestSchema = v.InferOutput<
  typeof ListPhoneNumberOrdersRequestSchema
>

export const ListPhoneNumbersRequestSchema = v.partial(v.object({}))

export type ListPhoneNumbersRequestSchema = v.InferOutput<typeof ListPhoneNumbersRequestSchema>

export const ListProxySessionsRequestSchema = v.partial(v.object({}))

export type ListProxySessionsRequestSchema = v.InferOutput<typeof ListProxySessionsRequestSchema>

export const ListRoomMembershipsRequestSchema = v.partial(v.object({}))

export type ListRoomMembershipsRequestSchema = v.InferOutput<
  typeof ListRoomMembershipsRequestSchema
>

export const ListRoomsRequestSchema = v.partial(v.object({}))

export type ListRoomsRequestSchema = v.InferOutput<typeof ListRoomsRequestSchema>

export const ListSipMediaApplicationsRequestSchema = v.partial(v.object({}))

export type ListSipMediaApplicationsRequestSchema = v.InferOutput<
  typeof ListSipMediaApplicationsRequestSchema
>

export const ListSipRulesRequestSchema = v.partial(v.object({}))

export type ListSipRulesRequestSchema = v.InferOutput<typeof ListSipRulesRequestSchema>

export const ListSupportedPhoneNumberCountriesRequestSchema = v.partial(v.object({}))

export type ListSupportedPhoneNumberCountriesRequestSchema = v.InferOutput<
  typeof ListSupportedPhoneNumberCountriesRequestSchema
>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const ListUsersRequestSchema = v.partial(v.object({}))

export type ListUsersRequestSchema = v.InferOutput<typeof ListUsersRequestSchema>

export const ListVoiceConnectorGroupsRequestSchema = v.partial(v.object({}))

export type ListVoiceConnectorGroupsRequestSchema = v.InferOutput<
  typeof ListVoiceConnectorGroupsRequestSchema
>

export const ListVoiceConnectorTerminationCredentialsRequestSchema = v.partial(v.object({}))

export type ListVoiceConnectorTerminationCredentialsRequestSchema = v.InferOutput<
  typeof ListVoiceConnectorTerminationCredentialsRequestSchema
>

export const ListVoiceConnectorsRequestSchema = v.partial(v.object({}))

export type ListVoiceConnectorsRequestSchema = v.InferOutput<
  typeof ListVoiceConnectorsRequestSchema
>

export const LogoutUserRequestSchema = v.partial(v.object({}))

export type LogoutUserRequestSchema = v.InferOutput<typeof LogoutUserRequestSchema>

export const MeetingTagKeyListSchema = v.pipe(
  v.array(TagKeySchema),
  v.minLength(1),
  v.maxLength(50),
)

export type MeetingTagKeyListSchema = v.InferOutput<typeof MeetingTagKeyListSchema>

export const NonEmptyContentSchema = v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1))

export type NonEmptyContentSchema = v.InferOutput<typeof NonEmptyContentSchema>

export const PhoneNumberMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(500),
)

export type PhoneNumberMaxResultsSchema = v.InferOutput<typeof PhoneNumberMaxResultsSchema>

export const PutAppInstanceRetentionSettingsRequestSchema = v.object({
  AppInstanceRetentionSettings: v.intersect([
    AppInstanceRetentionSettingsSchema,
    v.pipe(v.any(), v.description('The time in days to retain data. Data type: number.')),
  ]),
})

export type PutAppInstanceRetentionSettingsRequestSchema = v.InferOutput<
  typeof PutAppInstanceRetentionSettingsRequestSchema
>

export const PutAppInstanceStreamingConfigurationsRequestSchema = v.object({
  AppInstanceStreamingConfigurations: v.intersect([
    AppInstanceStreamingConfigurationListSchema,
    v.pipe(
      v.any(),
      v.description('The streaming configurations set for an <code>AppInstance</code>.'),
    ),
  ]),
})

export type PutAppInstanceStreamingConfigurationsRequestSchema = v.InferOutput<
  typeof PutAppInstanceStreamingConfigurationsRequestSchema
>

export const PutEventsConfigurationRequestSchema = v.partial(
  v.object({
    OutboundEventsHTTPSEndpoint: v.intersect([
      SensitiveStringSchema,
      v.pipe(
        v.any(),
        v.description('HTTPS endpoint that allows the bot to receive outgoing events.'),
      ),
    ]),
    LambdaFunctionArn: v.intersect([
      SensitiveStringSchema,
      v.pipe(
        v.any(),
        v.description('Lambda function ARN that allows the bot to receive outgoing events.'),
      ),
    ]),
  }),
)

export type PutEventsConfigurationRequestSchema = v.InferOutput<
  typeof PutEventsConfigurationRequestSchema
>

export const PutRetentionSettingsRequestSchema = v.object({
  RetentionSettings: v.intersect([
    RetentionSettingsSchema,
    v.pipe(v.any(), v.description('The retention settings.')),
  ]),
})

export type PutRetentionSettingsRequestSchema = v.InferOutput<
  typeof PutRetentionSettingsRequestSchema
>

export const PutSipMediaApplicationLoggingConfigurationRequestSchema = v.partial(
  v.object({
    SipMediaApplicationLoggingConfiguration: v.intersect([
      SipMediaApplicationLoggingConfigurationSchema,
      v.pipe(v.any(), v.description('The actual logging configuration.')),
    ]),
  }),
)

export type PutSipMediaApplicationLoggingConfigurationRequestSchema = v.InferOutput<
  typeof PutSipMediaApplicationLoggingConfigurationRequestSchema
>

export const PutVoiceConnectorEmergencyCallingConfigurationRequestSchema = v.object({
  EmergencyCallingConfiguration: v.intersect([
    EmergencyCallingConfigurationSchema,
    v.pipe(v.any(), v.description('The emergency calling configuration details.')),
  ]),
})

export type PutVoiceConnectorEmergencyCallingConfigurationRequestSchema = v.InferOutput<
  typeof PutVoiceConnectorEmergencyCallingConfigurationRequestSchema
>

export const PutVoiceConnectorLoggingConfigurationRequestSchema = v.object({
  LoggingConfiguration: v.intersect([
    LoggingConfigurationSchema,
    v.pipe(v.any(), v.description('The logging configuration details to add.')),
  ]),
})

export type PutVoiceConnectorLoggingConfigurationRequestSchema = v.InferOutput<
  typeof PutVoiceConnectorLoggingConfigurationRequestSchema
>

export const PutVoiceConnectorOriginationRequestSchema = v.object({
  Origination: v.intersect([
    OriginationSchema,
    v.pipe(v.any(), v.description('The origination setting details to add.')),
  ]),
})

export type PutVoiceConnectorOriginationRequestSchema = v.InferOutput<
  typeof PutVoiceConnectorOriginationRequestSchema
>

export const PutVoiceConnectorProxyRequestSchema = v.object({
  DefaultSessionExpiryMinutes: v.intersect([
    IntegerSchema,
    v.pipe(v.any(), v.description('The default number of minutes allowed for proxy sessions.')),
  ]),
  PhoneNumberPoolCountries: v.intersect([
    CountryListSchema,
    v.pipe(v.any(), v.description('The countries for proxy phone numbers to be selected from.')),
  ]),
  FallBackPhoneNumber: v.optional(
    v.intersect([
      E164PhoneNumberSchema,
      v.pipe(
        v.any(),
        v.description('The phone number to route calls to after a proxy session expires.'),
      ),
    ]),
  ),
  Disabled: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'When true, stops proxy sessions from being created on the specified Amazon Chime Voice Connector.',
        ),
      ),
    ]),
  ),
})

export type PutVoiceConnectorProxyRequestSchema = v.InferOutput<
  typeof PutVoiceConnectorProxyRequestSchema
>

export const PutVoiceConnectorStreamingConfigurationRequestSchema = v.object({
  StreamingConfiguration: v.intersect([
    StreamingConfigurationSchema,
    v.pipe(v.any(), v.description('The streaming configuration details to add.')),
  ]),
})

export type PutVoiceConnectorStreamingConfigurationRequestSchema = v.InferOutput<
  typeof PutVoiceConnectorStreamingConfigurationRequestSchema
>

export const PutVoiceConnectorTerminationCredentialsRequestSchema = v.partial(
  v.object({
    Credentials: v.intersect([
      CredentialListSchema,
      v.pipe(v.any(), v.description('The termination SIP credentials.')),
    ]),
  }),
)

export type PutVoiceConnectorTerminationCredentialsRequestSchema = v.InferOutput<
  typeof PutVoiceConnectorTerminationCredentialsRequestSchema
>

export const PutVoiceConnectorTerminationRequestSchema = v.object({
  Termination: v.intersect([
    TerminationSchema,
    v.pipe(v.any(), v.description('The termination setting details to add.')),
  ]),
})

export type PutVoiceConnectorTerminationRequestSchema = v.InferOutput<
  typeof PutVoiceConnectorTerminationRequestSchema
>

export const RedactChannelMessageRequestSchema = v.partial(v.object({}))

export type RedactChannelMessageRequestSchema = v.InferOutput<
  typeof RedactChannelMessageRequestSchema
>

export const RedactConversationMessageRequestSchema = v.partial(v.object({}))

export type RedactConversationMessageRequestSchema = v.InferOutput<
  typeof RedactConversationMessageRequestSchema
>

export const RedactRoomMessageRequestSchema = v.partial(v.object({}))

export type RedactRoomMessageRequestSchema = v.InferOutput<typeof RedactRoomMessageRequestSchema>

export const RegenerateSecurityTokenRequestSchema = v.partial(v.object({}))

export type RegenerateSecurityTokenRequestSchema = v.InferOutput<
  typeof RegenerateSecurityTokenRequestSchema
>

export const ResetPersonalPINRequestSchema = v.partial(v.object({}))

export type ResetPersonalPINRequestSchema = v.InferOutput<typeof ResetPersonalPINRequestSchema>

export const RestorePhoneNumberRequestSchema = v.partial(v.object({}))

export type RestorePhoneNumberRequestSchema = v.InferOutput<typeof RestorePhoneNumberRequestSchema>

export const SMAUpdateCallArgumentsMapSchema = v.record(v.string(), SensitiveStringSchema)

export type SMAUpdateCallArgumentsMapSchema = v.InferOutput<typeof SMAUpdateCallArgumentsMapSchema>

export const TollFreePrefixSchema = v.pipe(
  v.string(),
  v.regex(/^8(00|33|44|55|66|77|88)$/),
  v.codePoints(3),
)

export type TollFreePrefixSchema = v.InferOutput<typeof TollFreePrefixSchema>

export const SearchAvailablePhoneNumbersRequestSchema = v.partial(v.object({}))

export type SearchAvailablePhoneNumbersRequestSchema = v.InferOutput<
  typeof SearchAvailablePhoneNumbersRequestSchema
>

export const SendChannelMessageRequestSchema = v.object({
  Content: v.intersect([
    NonEmptyContentSchema,
    v.pipe(v.any(), v.description('The content of the message.')),
  ]),
  Type: v.intersect([
    ChannelMessageTypeSchema,
    v.pipe(
      v.any(),
      v.description('The type of message, <code>STANDARD</code> or <code>CONTROL</code>.'),
    ),
  ]),
  Persistence: v.intersect([
    ChannelMessagePersistenceTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'Boolean that controls whether the message is persisted on the back end. Required.',
      ),
    ),
  ]),
  Metadata: v.optional(
    v.intersect([
      MetadataSchema,
      v.pipe(v.any(), v.description('The optional metadata for each message.')),
    ]),
  ),
  ClientRequestToken: v.intersect([
    ClientRequestTokenSchema,
    v.pipe(v.any(), v.description('The <code>Idempotency</code> token for each client request.')),
  ]),
})

export type SendChannelMessageRequestSchema = v.InferOutput<typeof SendChannelMessageRequestSchema>

export const TranscriptionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      EngineTranscribeSettings: v.intersect([
        EngineTranscribeSettingsSchema,
        v.pipe(
          v.any(),
          v.description('The transcription configuration settings passed to Amazon Transcribe.'),
        ),
      ]),
      EngineTranscribeMedicalSettings: v.intersect([
        EngineTranscribeMedicalSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The transcription configuration settings passed to Amazon Transcribe Medical.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
  ),
)

export type TranscriptionConfigurationSchema = v.InferOutput<
  typeof TranscriptionConfigurationSchema
>

export const StartMeetingTranscriptionRequestSchema = v.object({
  TranscriptionConfiguration: v.intersect([
    TranscriptionConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
      ),
    ),
  ]),
})

export type StartMeetingTranscriptionRequestSchema = v.InferOutput<
  typeof StartMeetingTranscriptionRequestSchema
>

export const StopMeetingTranscriptionRequestSchema = v.partial(v.object({}))

export type StopMeetingTranscriptionRequestSchema = v.InferOutput<
  typeof StopMeetingTranscriptionRequestSchema
>

export const TagAttendeeRequestSchema = v.object({
  Tags: v.intersect([
    AttendeeTagListSchema,
    v.pipe(v.any(), v.description('The tag key-value pairs.')),
  ]),
})

export type TagAttendeeRequestSchema = v.InferOutput<typeof TagAttendeeRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeyListSchema = v.InferOutput<typeof TagKeyListSchema>

export const TagMeetingRequestSchema = v.object({
  Tags: v.intersect([
    MeetingTagListSchema,
    v.pipe(v.any(), v.description('The tag key-value pairs.')),
  ]),
})

export type TagMeetingRequestSchema = v.InferOutput<typeof TagMeetingRequestSchema>

export const TagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The resource ARN.'))]),
  Tags: v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tag key-value pairs.'))]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagAttendeeRequestSchema = v.object({
  TagKeys: v.intersect([AttendeeTagKeyListSchema, v.pipe(v.any(), v.description('The tag keys.'))]),
})

export type UntagAttendeeRequestSchema = v.InferOutput<typeof UntagAttendeeRequestSchema>

export const UntagMeetingRequestSchema = v.object({
  TagKeys: v.intersect([MeetingTagKeyListSchema, v.pipe(v.any(), v.description('The tag keys.'))]),
})

export type UntagMeetingRequestSchema = v.InferOutput<typeof UntagMeetingRequestSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The resource ARN.'))]),
  TagKeys: v.intersect([TagKeyListSchema, v.pipe(v.any(), v.description('The tag keys.'))]),
})

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAccountRequestSchema = v.partial(
  v.object({
    Name: v.intersect([
      AccountNameSchema,
      v.pipe(v.any(), v.description('The new name for the specified Amazon Chime account.')),
    ]),
    DefaultLicense: v.intersect([
      LicenseSchema,
      v.pipe(
        v.any(),
        v.description('The default license applied when you add users to an Amazon Chime account.'),
      ),
    ]),
  }),
)

export type UpdateAccountRequestSchema = v.InferOutput<typeof UpdateAccountRequestSchema>

export const UpdateAccountSettingsRequestSchema = v.object({
  AccountSettings: v.intersect([
    AccountSettingsSchema,
    v.pipe(v.any(), v.description('The Amazon Chime account settings to update.')),
  ]),
})

export type UpdateAccountSettingsRequestSchema = v.InferOutput<
  typeof UpdateAccountSettingsRequestSchema
>

export const UpdateAppInstanceRequestSchema = v.object({
  Name: v.intersect([
    NonEmptyResourceNameSchema,
    v.pipe(v.any(), v.description('The name that you want to change.')),
  ]),
  Metadata: v.optional(
    v.intersect([
      MetadataSchema,
      v.pipe(v.any(), v.description('The metadata that you want to change.')),
    ]),
  ),
})

export type UpdateAppInstanceRequestSchema = v.InferOutput<typeof UpdateAppInstanceRequestSchema>

export const UpdateAppInstanceUserRequestSchema = v.object({
  Name: v.intersect([
    UserNameSchema,
    v.pipe(v.any(), v.description('The name of the <code>AppInstanceUser</code>.')),
  ]),
  Metadata: v.optional(
    v.intersect([
      MetadataSchema,
      v.pipe(v.any(), v.description('The metadata of the <code>AppInstanceUser</code>.')),
    ]),
  ),
})

export type UpdateAppInstanceUserRequestSchema = v.InferOutput<
  typeof UpdateAppInstanceUserRequestSchema
>

export const UpdateBotRequestSchema = v.partial(
  v.object({
    Disabled: v.intersect([
      NullableBooleanSchema,
      v.pipe(
        v.any(),
        v.description('When true, stops the specified bot from running in your account.'),
      ),
    ]),
  }),
)

export type UpdateBotRequestSchema = v.InferOutput<typeof UpdateBotRequestSchema>

export const UpdateChannelMessageRequestSchema = v.partial(
  v.object({
    Content: v.intersect([
      ContentSchema,
      v.pipe(v.any(), v.description('The content of the message being updated.')),
    ]),
    Metadata: v.intersect([
      MetadataSchema,
      v.pipe(v.any(), v.description('The metadata of the message being updated.')),
    ]),
  }),
)

export type UpdateChannelMessageRequestSchema = v.InferOutput<
  typeof UpdateChannelMessageRequestSchema
>

export const UpdateChannelReadMarkerRequestSchema = v.partial(v.object({}))

export type UpdateChannelReadMarkerRequestSchema = v.InferOutput<
  typeof UpdateChannelReadMarkerRequestSchema
>

export const UpdateChannelRequestSchema = v.object({
  Name: v.intersect([
    NonEmptyResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the channel.')),
  ]),
  Mode: v.intersect([
    ChannelModeSchema,
    v.pipe(v.any(), v.description('The mode of the update request.')),
  ]),
  Metadata: v.optional(
    v.intersect([
      MetadataSchema,
      v.pipe(v.any(), v.description('The metadata for the update request.')),
    ]),
  ),
})

export type UpdateChannelRequestSchema = v.InferOutput<typeof UpdateChannelRequestSchema>

export const UpdateGlobalSettingsRequestSchema = v.partial(
  v.object({
    BusinessCalling: v.intersect([
      BusinessCallingSettingsSchema,
      v.pipe(v.any(), v.description('The Amazon Chime Business Calling settings.')),
    ]),
    VoiceConnector: v.intersect([
      VoiceConnectorSettingsSchema,
      v.pipe(v.any(), v.description('The Amazon Chime Voice Connector settings.')),
    ]),
  }),
)

export type UpdateGlobalSettingsRequestSchema = v.InferOutput<
  typeof UpdateGlobalSettingsRequestSchema
>

export const UpdatePhoneNumberRequestSchema = v.partial(
  v.object({
    ProductType: v.intersect([
      PhoneNumberProductTypeSchema,
      v.pipe(v.any(), v.description('The product type.')),
    ]),
    CallingName: v.intersect([
      CallingNameSchema,
      v.pipe(v.any(), v.description('The outbound calling name associated with the phone number.')),
    ]),
  }),
)

export type UpdatePhoneNumberRequestSchema = v.InferOutput<typeof UpdatePhoneNumberRequestSchema>

export const UpdatePhoneNumberSettingsRequestSchema = v.object({
  CallingName: v.intersect([
    CallingNameSchema,
    v.pipe(v.any(), v.description('The default outbound calling name for the account.')),
  ]),
})

export type UpdatePhoneNumberSettingsRequestSchema = v.InferOutput<
  typeof UpdatePhoneNumberSettingsRequestSchema
>

export const UpdateProxySessionRequestSchema = v.object({
  Capabilities: v.intersect([
    CapabilityListSchema,
    v.pipe(v.any(), v.description('The proxy session capabilities.')),
  ]),
  ExpiryMinutes: v.optional(
    v.intersect([
      PositiveIntegerSchema,
      v.pipe(v.any(), v.description('The number of minutes allowed for the proxy session.')),
    ]),
  ),
})

export type UpdateProxySessionRequestSchema = v.InferOutput<typeof UpdateProxySessionRequestSchema>

export const UpdateRoomMembershipRequestSchema = v.partial(
  v.object({
    Role: v.intersect([
      RoomMembershipRoleSchema,
      v.pipe(v.any(), v.description('The role of the member.')),
    ]),
  }),
)

export type UpdateRoomMembershipRequestSchema = v.InferOutput<
  typeof UpdateRoomMembershipRequestSchema
>

export const UpdateRoomRequestSchema = v.partial(
  v.object({
    Name: v.intersect([SensitiveStringSchema, v.pipe(v.any(), v.description('The room name.'))]),
  }),
)

export type UpdateRoomRequestSchema = v.InferOutput<typeof UpdateRoomRequestSchema>

export const UpdateSipMediaApplicationCallRequestSchema = v.object({
  Arguments: v.intersect([
    SMAUpdateCallArgumentsMapSchema,
    v.pipe(
      v.any(),
      v.description(
        'Arguments made available to the Lambda function as part of the <code>CALL_UPDATE_REQUESTED</code> event. Can contain 0-20 key-value pairs.',
      ),
    ),
  ]),
})

export type UpdateSipMediaApplicationCallRequestSchema = v.InferOutput<
  typeof UpdateSipMediaApplicationCallRequestSchema
>

export const UpdateSipMediaApplicationRequestSchema = v.partial(
  v.object({
    Name: v.intersect([
      SipMediaApplicationNameSchema,
      v.pipe(v.any(), v.description('The new name for the specified SIP media application.')),
    ]),
    Endpoints: v.intersect([
      SipMediaApplicationEndpointListSchema,
      v.pipe(
        v.any(),
        v.description('The new set of endpoints for the specified SIP media application.'),
      ),
    ]),
  }),
)

export type UpdateSipMediaApplicationRequestSchema = v.InferOutput<
  typeof UpdateSipMediaApplicationRequestSchema
>

export const UpdateSipRuleRequestSchema = v.object({
  Name: v.intersect([
    SipRuleNameSchema,
    v.pipe(v.any(), v.description('The new name for the specified SIP rule.')),
  ]),
  Disabled: v.optional(
    v.intersect([
      NullableBooleanSchema,
      v.pipe(
        v.any(),
        v.description('The new value specified to indicate whether the rule is disabled.'),
      ),
    ]),
  ),
  TargetApplications: v.optional(
    v.intersect([
      SipRuleTargetApplicationListSchema,
      v.pipe(v.any(), v.description('The new value of the list of target applications.')),
    ]),
  ),
})

export type UpdateSipRuleRequestSchema = v.InferOutput<typeof UpdateSipRuleRequestSchema>

export const UpdateUserRequestSchema = v.partial(
  v.object({
    LicenseType: v.intersect([
      LicenseSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user license type to update. This must be a supported license type for the Amazon Chime account that the user belongs to.',
        ),
      ),
    ]),
    UserType: v.intersect([UserTypeSchema, v.pipe(v.any(), v.description('The user type.'))]),
    AlexaForBusinessMetadata: v.intersect([
      AlexaForBusinessMetadataSchema,
      v.pipe(v.any(), v.description('The Alexa for Business metadata.')),
    ]),
  }),
)

export type UpdateUserRequestSchema = v.InferOutput<typeof UpdateUserRequestSchema>

export const UpdateUserSettingsRequestSchema = v.object({
  UserSettings: v.intersect([
    UserSettingsSchema,
    v.pipe(v.any(), v.description('The user settings to update.')),
  ]),
})

export type UpdateUserSettingsRequestSchema = v.InferOutput<typeof UpdateUserSettingsRequestSchema>

export const UpdateVoiceConnectorGroupRequestSchema = v.object({
  Name: v.intersect([
    VoiceConnectorGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the Amazon Chime Voice Connector group.')),
  ]),
  VoiceConnectorItems: v.intersect([
    VoiceConnectorItemListSchema,
    v.pipe(
      v.any(),
      v.description('The <code>VoiceConnectorItems</code> to associate with the group.'),
    ),
  ]),
})

export type UpdateVoiceConnectorGroupRequestSchema = v.InferOutput<
  typeof UpdateVoiceConnectorGroupRequestSchema
>

export const UpdateVoiceConnectorRequestSchema = v.object({
  Name: v.intersect([
    VoiceConnectorNameSchema,
    v.pipe(v.any(), v.description('The name of the Amazon Chime Voice Connector.')),
  ]),
  RequireEncryption: v.intersect([
    BooleanSchema,
    v.pipe(
      v.any(),
      v.description('When enabled, requires encryption for the Amazon Chime Voice Connector.'),
    ),
  ]),
})

export type UpdateVoiceConnectorRequestSchema = v.InferOutput<
  typeof UpdateVoiceConnectorRequestSchema
>

export const ValidateE911AddressRequestSchema = v.object({
  AwsAccountId: v.intersect([
    NonEmptyStringSchema,
    v.pipe(v.any(), v.description('The AWS account ID.')),
  ]),
  StreetNumber: v.intersect([
    SensitiveNonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description('The address street number, such as <code>200</code> or <code>2121</code>.'),
    ),
  ]),
  StreetInfo: v.intersect([
    SensitiveNonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description('The address street information, such as <code>8th Avenue</code>.'),
    ),
  ]),
  City: v.intersect([
    SensitiveNonEmptyStringSchema,
    v.pipe(v.any(), v.description('The address city, such as <code>Portland</code>.')),
  ]),
  State: v.intersect([
    SensitiveNonEmptyStringSchema,
    v.pipe(v.any(), v.description('The address state, such as <code>ME</code>.')),
  ]),
  Country: v.intersect([
    SensitiveNonEmptyStringSchema,
    v.pipe(v.any(), v.description('The address country, such as <code>US</code>. ')),
  ]),
  PostalCode: v.intersect([
    SensitiveNonEmptyStringSchema,
    v.pipe(v.any(), v.description('The address postal code, such as <code>04352</code>.')),
  ]),
})

export type ValidateE911AddressRequestSchema = v.InferOutput<
  typeof ValidateE911AddressRequestSchema
>
