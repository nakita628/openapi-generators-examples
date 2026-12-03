import * as v from 'valibot'

export const IdentityPoolIdSchema = v.pipe(
  v.string(),
  v.regex(/[\w-]+:[0-9a-f-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(55),
)

export type IdentityPoolIdSchema = v.InferOutput<typeof IdentityPoolIdSchema>

export const IdentityPoolNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w\s+=,.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type IdentityPoolNameSchema = v.InferOutput<typeof IdentityPoolNameSchema>

export const IdentityPoolUnauthenticatedSchema = v.boolean()

export type IdentityPoolUnauthenticatedSchema = v.InferOutput<
  typeof IdentityPoolUnauthenticatedSchema
>

export const ClassicFlowSchema = v.boolean()

export type ClassicFlowSchema = v.InferOutput<typeof ClassicFlowSchema>

export const IdentityProviderIdSchema = v.pipe(
  v.string(),
  v.regex(/[\w.;_\/-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type IdentityProviderIdSchema = v.InferOutput<typeof IdentityProviderIdSchema>

export const IdentityProvidersSchema = v.record(v.string(), IdentityProviderIdSchema)

export type IdentityProvidersSchema = v.InferOutput<typeof IdentityProvidersSchema>

export const DeveloperProviderNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w._-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type DeveloperProviderNameSchema = v.InferOutput<typeof DeveloperProviderNameSchema>

export const ARNStringSchema = v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))

export type ARNStringSchema = v.InferOutput<typeof ARNStringSchema>

export const OIDCProviderListSchema = v.array(ARNStringSchema)

export type OIDCProviderListSchema = v.InferOutput<typeof OIDCProviderListSchema>

export const CognitoIdentityProviderNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w._:\/-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type CognitoIdentityProviderNameSchema = v.InferOutput<
  typeof CognitoIdentityProviderNameSchema
>

export const CognitoIdentityProviderClientIdSchema = v.pipe(
  v.string(),
  v.regex(/[\w_]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type CognitoIdentityProviderClientIdSchema = v.InferOutput<
  typeof CognitoIdentityProviderClientIdSchema
>

export const CognitoIdentityProviderTokenCheckSchema = v.boolean()

export type CognitoIdentityProviderTokenCheckSchema = v.InferOutput<
  typeof CognitoIdentityProviderTokenCheckSchema
>

export const CognitoIdentityProviderSchema = v.pipe(
  v.partial(
    v.object({
      ProviderName: v.intersect([
        CognitoIdentityProviderNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The provider name for an Amazon Cognito user pool. For example, <code>cognito-idp.us-east-1.amazonaws.com/us-east-1_123456789</code>.',
          ),
        ),
      ]),
      ClientId: v.intersect([
        CognitoIdentityProviderClientIdSchema,
        v.pipe(v.any(), v.description('The client ID for the Amazon Cognito user pool.')),
      ]),
      ServerSideTokenCheck: v.intersect([
        CognitoIdentityProviderTokenCheckSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>TRUE if server-side token validation is enabled for the identity provider’s token.</p> <p>Once you set <code>ServerSideTokenCheck</code> to TRUE for an identity pool, that identity pool will check with the integrated user pools to make sure that the user has not been globally signed out or deleted before the identity pool provides an OIDC token or AWS credentials for the user.</p> <p>If the user is signed out or deleted, the identity pool will return a 400 Not Authorized error.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('A provider representing an Amazon Cognito user pool and its client ID.'),
)

export type CognitoIdentityProviderSchema = v.InferOutput<typeof CognitoIdentityProviderSchema>

export const CognitoIdentityProviderListSchema = v.array(CognitoIdentityProviderSchema)

export type CognitoIdentityProviderListSchema = v.InferOutput<
  typeof CognitoIdentityProviderListSchema
>

export const SAMLProviderListSchema = v.array(ARNStringSchema)

export type SAMLProviderListSchema = v.InferOutput<typeof SAMLProviderListSchema>

export const TagValueTypeSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValueTypeSchema = v.InferOutput<typeof TagValueTypeSchema>

export const IdentityPoolTagsTypeSchema = v.record(v.string(), TagValueTypeSchema)

export type IdentityPoolTagsTypeSchema = v.InferOutput<typeof IdentityPoolTagsTypeSchema>

export const IdentityPoolSchema = v.pipe(
  v.object({
    IdentityPoolId: v.intersect([
      IdentityPoolIdSchema,
      v.pipe(v.any(), v.description('An identity pool ID in the format REGION:GUID.')),
    ]),
    IdentityPoolName: v.intersect([
      IdentityPoolNameSchema,
      v.pipe(v.any(), v.description('A string that you provide.')),
    ]),
    AllowUnauthenticatedIdentities: v.intersect([
      IdentityPoolUnauthenticatedSchema,
      v.pipe(v.any(), v.description('TRUE if the identity pool supports unauthenticated logins.')),
    ]),
    AllowClassicFlow: v.optional(
      v.intersect([
        ClassicFlowSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables or disables the Basic (Classic) authentication flow. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/authentication-flow.html">Identity Pools (Federated Identities) Authentication Flow</a> in the <i>Amazon Cognito Developer Guide</i>.',
          ),
        ),
      ]),
    ),
    SupportedLoginProviders: v.optional(
      v.intersect([
        IdentityProvidersSchema,
        v.pipe(
          v.any(),
          v.description('Optional key:value pairs mapping provider names to provider app IDs.'),
        ),
      ]),
    ),
    DeveloperProviderName: v.optional(
      v.intersect([
        DeveloperProviderNameSchema,
        v.pipe(v.any(), v.description('The "domain" by which Cognito will refer to your users.')),
      ]),
    ),
    OpenIdConnectProviderARNs: v.optional(
      v.intersect([
        OIDCProviderListSchema,
        v.pipe(v.any(), v.description('The ARNs of the OpenID Connect providers.')),
      ]),
    ),
    CognitoIdentityProviders: v.optional(
      v.intersect([
        CognitoIdentityProviderListSchema,
        v.pipe(
          v.any(),
          v.description('A list representing an Amazon Cognito user pool and its client ID.'),
        ),
      ]),
    ),
    SamlProviderARNs: v.optional(
      v.intersect([
        SAMLProviderListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of Amazon Resource Names (ARNs) of the SAML provider for your identity pool.',
          ),
        ),
      ]),
    ),
    IdentityPoolTags: v.optional(
      v.intersect([
        IdentityPoolTagsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags that are assigned to the identity pool. A tag is a label that you can apply to identity pools to categorize and manage them in different ways, such as by purpose, owner, environment, or other criteria.',
          ),
        ),
      ]),
    ),
  }),
  v.description('An object representing an Amazon Cognito identity pool.'),
)

export type IdentityPoolSchema = v.InferOutput<typeof IdentityPoolSchema>

export const CreateIdentityPoolInputSchema = v.pipe(
  v.object({
    IdentityPoolName: v.intersect([
      IdentityPoolNameSchema,
      v.pipe(v.any(), v.description('A string that you provide.')),
    ]),
    AllowUnauthenticatedIdentities: v.intersect([
      IdentityPoolUnauthenticatedSchema,
      v.pipe(v.any(), v.description('TRUE if the identity pool supports unauthenticated logins.')),
    ]),
    AllowClassicFlow: v.optional(
      v.intersect([
        ClassicFlowSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables or disables the Basic (Classic) authentication flow. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/authentication-flow.html">Identity Pools (Federated Identities) Authentication Flow</a> in the <i>Amazon Cognito Developer Guide</i>.',
          ),
        ),
      ]),
    ),
    SupportedLoginProviders: v.optional(
      v.intersect([
        IdentityProvidersSchema,
        v.pipe(
          v.any(),
          v.description('Optional key:value pairs mapping provider names to provider app IDs.'),
        ),
      ]),
    ),
    DeveloperProviderName: v.optional(
      v.intersect([
        DeveloperProviderNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The "domain" by which Cognito will refer to your users. This name acts as a placeholder that allows your backend and the Cognito service to communicate about the developer provider. For the <code>DeveloperProviderName</code>, you can use letters as well as period (<code>.</code>), underscore (<code>_</code>), and dash (<code>-</code>).</p> <p>Once you have set a developer provider name, you cannot change it. Please take care in setting this parameter.</p>',
          ),
        ),
      ]),
    ),
    OpenIdConnectProviderARNs: v.optional(
      v.intersect([
        OIDCProviderListSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Names (ARN) of the OpenID Connect providers.'),
        ),
      ]),
    ),
    CognitoIdentityProviders: v.optional(
      v.intersect([
        CognitoIdentityProviderListSchema,
        v.pipe(
          v.any(),
          v.description('An array of Amazon Cognito user pools and their client IDs.'),
        ),
      ]),
    ),
    SamlProviderARNs: v.optional(
      v.intersect([
        SAMLProviderListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of Amazon Resource Names (ARNs) of the SAML provider for your identity pool.',
          ),
        ),
      ]),
    ),
    IdentityPoolTags: v.optional(
      v.intersect([
        IdentityPoolTagsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Tags to assign to the identity pool. A tag is a label that you can apply to identity pools to categorize and manage them in different ways, such as by purpose, owner, environment, or other criteria.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Input to the CreateIdentityPool action.'),
)

export type CreateIdentityPoolInputSchema = v.InferOutput<typeof CreateIdentityPoolInputSchema>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterExceptionSchema = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const NotAuthorizedExceptionSchema = v.any()

export type NotAuthorizedExceptionSchema = v.InferOutput<typeof NotAuthorizedExceptionSchema>

export const ResourceConflictExceptionSchema = v.any()

export type ResourceConflictExceptionSchema = v.InferOutput<typeof ResourceConflictExceptionSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsExceptionSchema = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const InternalErrorExceptionSchema = v.any()

export type InternalErrorExceptionSchema = v.InferOutput<typeof InternalErrorExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededExceptionSchema = v.InferOutput<typeof LimitExceededExceptionSchema>

export const IdentityIdSchema = v.pipe(
  v.string(),
  v.regex(/[\w-]+:[0-9a-f-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(55),
)

export type IdentityIdSchema = v.InferOutput<typeof IdentityIdSchema>

export const ErrorCodeSchema = v.picklist(['AccessDenied', 'InternalServerError'])

export type ErrorCodeSchema = v.InferOutput<typeof ErrorCodeSchema>

export const UnprocessedIdentityIdSchema = v.pipe(
  v.partial(
    v.object({
      IdentityId: v.intersect([
        IdentityIdSchema,
        v.pipe(v.any(), v.description('A unique identifier in the format REGION:GUID.')),
      ]),
      ErrorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description('The error code indicating the type of error that occurred.'),
        ),
      ]),
    }),
  ),
  v.description(
    'An array of UnprocessedIdentityId objects, each of which contains an ErrorCode and IdentityId.',
  ),
)

export type UnprocessedIdentityIdSchema = v.InferOutput<typeof UnprocessedIdentityIdSchema>

export const UnprocessedIdentityIdListSchema = v.pipe(
  v.array(UnprocessedIdentityIdSchema),
  v.maxLength(60),
)

export type UnprocessedIdentityIdListSchema = v.InferOutput<typeof UnprocessedIdentityIdListSchema>

export const DeleteIdentitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      UnprocessedIdentityIds: v.intersect([
        UnprocessedIdentityIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of UnprocessedIdentityId objects, each of which contains an ErrorCode and IdentityId.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returned in response to a successful <code>DeleteIdentities</code> operation.'),
)

export type DeleteIdentitiesResponseSchema = v.InferOutput<typeof DeleteIdentitiesResponseSchema>

export const IdentityIdListSchema = v.pipe(
  v.array(IdentityIdSchema),
  v.minLength(1),
  v.maxLength(60),
)

export type IdentityIdListSchema = v.InferOutput<typeof IdentityIdListSchema>

export const DeleteIdentitiesInputSchema = v.pipe(
  v.object({
    IdentityIdsToDelete: v.intersect([
      IdentityIdListSchema,
      v.pipe(v.any(), v.description('A list of 1-60 identities that you want to delete.')),
    ]),
  }),
  v.description('Input to the <code>DeleteIdentities</code> action.'),
)

export type DeleteIdentitiesInputSchema = v.InferOutput<typeof DeleteIdentitiesInputSchema>

export const DeleteIdentityPoolInputSchema = v.pipe(
  v.object({
    IdentityPoolId: v.intersect([
      IdentityPoolIdSchema,
      v.pipe(v.any(), v.description('An identity pool ID in the format REGION:GUID.')),
    ]),
  }),
  v.description('Input to the DeleteIdentityPool action.'),
)

export type DeleteIdentityPoolInputSchema = v.InferOutput<typeof DeleteIdentityPoolInputSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const IdentityProviderNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type IdentityProviderNameSchema = v.InferOutput<typeof IdentityProviderNameSchema>

export const LoginsListSchema = v.array(IdentityProviderNameSchema)

export type LoginsListSchema = v.InferOutput<typeof LoginsListSchema>

export const DateTypeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateTypeSchema = v.InferOutput<typeof DateTypeSchema>

export const IdentityDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      IdentityId: v.intersect([
        IdentityIdSchema,
        v.pipe(v.any(), v.description('A unique identifier in the format REGION:GUID.')),
      ]),
      Logins: v.intersect([
        LoginsListSchema,
        v.pipe(v.any(), v.description('The provider names.')),
      ]),
      CreationDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('Date on which the identity was created.')),
      ]),
      LastModifiedDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('Date on which the identity was last modified.')),
      ]),
    }),
  ),
  v.description('A description of the identity.'),
)

export type IdentityDescriptionSchema = v.InferOutput<typeof IdentityDescriptionSchema>

export const DescribeIdentityInputSchema = v.pipe(
  v.object({
    IdentityId: v.intersect([
      IdentityIdSchema,
      v.pipe(v.any(), v.description('A unique identifier in the format REGION:GUID.')),
    ]),
  }),
  v.description('Input to the <code>DescribeIdentity</code> action.'),
)

export type DescribeIdentityInputSchema = v.InferOutput<typeof DescribeIdentityInputSchema>

export const DescribeIdentityPoolInputSchema = v.pipe(
  v.object({
    IdentityPoolId: v.intersect([
      IdentityPoolIdSchema,
      v.pipe(v.any(), v.description('An identity pool ID in the format REGION:GUID.')),
    ]),
  }),
  v.description('Input to the DescribeIdentityPool action.'),
)

export type DescribeIdentityPoolInputSchema = v.InferOutput<typeof DescribeIdentityPoolInputSchema>

export const AccessKeyStringSchema = v.string()

export type AccessKeyStringSchema = v.InferOutput<typeof AccessKeyStringSchema>

export const SecretKeyStringSchema = v.string()

export type SecretKeyStringSchema = v.InferOutput<typeof SecretKeyStringSchema>

export const SessionTokenStringSchema = v.string()

export type SessionTokenStringSchema = v.InferOutput<typeof SessionTokenStringSchema>

export const CredentialsSchema = v.pipe(
  v.partial(
    v.object({
      AccessKeyId: v.intersect([
        AccessKeyStringSchema,
        v.pipe(v.any(), v.description('The Access Key portion of the credentials.')),
      ]),
      SecretKey: v.intersect([
        SecretKeyStringSchema,
        v.pipe(v.any(), v.description('The Secret Access Key portion of the credentials')),
      ]),
      SessionToken: v.intersect([
        SessionTokenStringSchema,
        v.pipe(v.any(), v.description('The Session Token portion of the credentials')),
      ]),
      Expiration: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date at which these credentials will expire.')),
      ]),
    }),
  ),
  v.description('Credentials for the provided identity ID.'),
)

export type CredentialsSchema = v.InferOutput<typeof CredentialsSchema>

export const GetCredentialsForIdentityResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityId: v.intersect([
        IdentityIdSchema,
        v.pipe(v.any(), v.description('A unique identifier in the format REGION:GUID.')),
      ]),
      Credentials: v.intersect([
        CredentialsSchema,
        v.pipe(v.any(), v.description('Credentials for the provided identity ID.')),
      ]),
    }),
  ),
  v.description(
    'Returned in response to a successful <code>GetCredentialsForIdentity</code> operation.',
  ),
)

export type GetCredentialsForIdentityResponseSchema = v.InferOutput<
  typeof GetCredentialsForIdentityResponseSchema
>

export const IdentityProviderTokenSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(50000),
)

export type IdentityProviderTokenSchema = v.InferOutput<typeof IdentityProviderTokenSchema>

export const LoginsMapSchema = v.record(v.string(), IdentityProviderTokenSchema)

export type LoginsMapSchema = v.InferOutput<typeof LoginsMapSchema>

export const GetCredentialsForIdentityInputSchema = v.pipe(
  v.object({
    IdentityId: v.intersect([
      IdentityIdSchema,
      v.pipe(v.any(), v.description('A unique identifier in the format REGION:GUID.')),
    ]),
    Logins: v.optional(
      v.intersect([
        LoginsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A set of optional name-value pairs that map provider names to provider tokens. The name-value pair will follow the syntax "provider_name": "provider_user_identifier".</p> <p>Logins should not be specified when trying to get credentials for an unauthenticated identity.</p> <p>The Logins parameter is required when using identities associated with external identity providers such as Facebook. For examples of <code>Logins</code> maps, see the code examples in the <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/external-identity-providers.html">External Identity Providers</a> section of the Amazon Cognito Developer Guide.</p>',
          ),
        ),
      ]),
    ),
    CustomRoleArn: v.optional(
      v.intersect([
        ARNStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the role to be assumed when multiple roles were received in the token from the identity provider. For example, a SAML-based identity provider. This parameter is optional for identity providers that do not support role customization.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Input to the <code>GetCredentialsForIdentity</code> action.'),
)

export type GetCredentialsForIdentityInputSchema = v.InferOutput<
  typeof GetCredentialsForIdentityInputSchema
>

export const InvalidIdentityPoolConfigurationExceptionSchema = v.any()

export type InvalidIdentityPoolConfigurationExceptionSchema = v.InferOutput<
  typeof InvalidIdentityPoolConfigurationExceptionSchema
>

export const ExternalServiceExceptionSchema = v.any()

export type ExternalServiceExceptionSchema = v.InferOutput<typeof ExternalServiceExceptionSchema>

export const GetIdResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityId: v.intersect([
        IdentityIdSchema,
        v.pipe(v.any(), v.description('A unique identifier in the format REGION:GUID.')),
      ]),
    }),
  ),
  v.description('Returned in response to a GetId request.'),
)

export type GetIdResponseSchema = v.InferOutput<typeof GetIdResponseSchema>

export const AccountIdSchema = v.pipe(
  v.string(),
  v.regex(/\d+/),
  v.minCodePoints(1),
  v.maxCodePoints(15),
)

export type AccountIdSchema = v.InferOutput<typeof AccountIdSchema>

export const GetIdInputSchema = v.pipe(
  v.object({
    AccountId: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('A standard AWS account ID (9+ digits).')),
      ]),
    ),
    IdentityPoolId: v.intersect([
      IdentityPoolIdSchema,
      v.pipe(v.any(), v.description('An identity pool ID in the format REGION:GUID.')),
    ]),
    Logins: v.optional(
      v.intersect([
        LoginsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A set of optional name-value pairs that map provider names to provider tokens. The available provider names for <code>Logins</code> are as follows:</p> <ul> <li> <p>Facebook: <code>graph.facebook.com</code> </p> </li> <li> <p>Amazon Cognito user pool: <code>cognito-idp.&lt;region&gt;.amazonaws.com/&lt;YOUR_USER_POOL_ID&gt;</code>, for example, <code>cognito-idp.us-east-1.amazonaws.com/us-east-1_123456789</code>. </p> </li> <li> <p>Google: <code>accounts.google.com</code> </p> </li> <li> <p>Amazon: <code>www.amazon.com</code> </p> </li> <li> <p>Twitter: <code>api.twitter.com</code> </p> </li> <li> <p>Digits: <code>www.digits.com</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Input to the GetId action.'),
)

export type GetIdInputSchema = v.InferOutput<typeof GetIdInputSchema>

export const RolesMapSchema = v.record(v.string(), ARNStringSchema)

export type RolesMapSchema = v.InferOutput<typeof RolesMapSchema>

export const RoleMappingTypeSchema = v.picklist(['Token', 'Rules'])

export type RoleMappingTypeSchema = v.InferOutput<typeof RoleMappingTypeSchema>

export const AmbiguousRoleResolutionTypeSchema = v.picklist(['AuthenticatedRole', 'Deny'])

export type AmbiguousRoleResolutionTypeSchema = v.InferOutput<
  typeof AmbiguousRoleResolutionTypeSchema
>

export const ClaimNameSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ClaimNameSchema = v.InferOutput<typeof ClaimNameSchema>

export const MappingRuleMatchTypeSchema = v.picklist([
  'Equals',
  'Contains',
  'StartsWith',
  'NotEqual',
])

export type MappingRuleMatchTypeSchema = v.InferOutput<typeof MappingRuleMatchTypeSchema>

export const ClaimValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type ClaimValueSchema = v.InferOutput<typeof ClaimValueSchema>

export const MappingRuleSchema = v.pipe(
  v.object({
    Claim: v.intersect([
      ClaimNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The claim name that must be present in the token, for example, "isAdmin" or "paid".',
        ),
      ),
    ]),
    MatchType: v.intersect([
      MappingRuleMatchTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The match condition that specifies how closely the claim value in the IdP token must match <code>Value</code>.',
        ),
      ),
    ]),
    Value: v.intersect([
      ClaimValueSchema,
      v.pipe(
        v.any(),
        v.description('A brief string that the claim must match, for example, "paid" or "yes".'),
      ),
    ]),
    RoleARN: v.intersect([ARNStringSchema, v.pipe(v.any(), v.description('The role ARN.'))]),
  }),
  v.description('A rule that maps a claim name, a claim value, and a match type to a role ARN.'),
)

export type MappingRuleSchema = v.InferOutput<typeof MappingRuleSchema>

export const MappingRulesListSchema = v.pipe(
  v.array(MappingRuleSchema),
  v.minLength(1),
  v.maxLength(400),
)

export type MappingRulesListSchema = v.InferOutput<typeof MappingRulesListSchema>

export const RulesConfigurationTypeSchema = v.pipe(
  v.object({
    Rules: v.intersect([
      MappingRulesListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of rules. You can specify up to 25 rules per identity provider.</p> <p>Rules are evaluated in order. The first one to match specifies the role.</p>',
        ),
      ),
    ]),
  }),
  v.description('A container for rules.'),
)

export type RulesConfigurationTypeSchema = v.InferOutput<typeof RulesConfigurationTypeSchema>

export const RoleMappingSchema = v.pipe(
  v.object({
    Type: v.intersect([
      RoleMappingTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The role mapping type. Token will use <code>cognito:roles</code> and <code>cognito:preferred_role</code> claims from the Cognito identity provider token to map groups to roles. Rules will attempt to match claims from the token to map to a role.',
        ),
      ),
    ]),
    AmbiguousRoleResolution: v.optional(
      v.intersect([
        AmbiguousRoleResolutionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If you specify Token or Rules as the <code>Type</code>, <code>AmbiguousRoleResolution</code> is required.</p> <p>Specifies the action to be taken if either no rules match the claim value for the <code>Rules</code> type, or there is no <code>cognito:preferred_role</code> claim and there are multiple <code>cognito:roles</code> matches for the <code>Token</code> type.</p>',
          ),
        ),
      ]),
    ),
    RulesConfiguration: v.optional(
      v.intersect([
        RulesConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The rules to be used for mapping users to roles.</p> <p>If you specify Rules as the role mapping type, <code>RulesConfiguration</code> is required.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('A role mapping.'),
)

export type RoleMappingSchema = v.InferOutput<typeof RoleMappingSchema>

export const RoleMappingMapSchema = v.record(v.string(), RoleMappingSchema)

export type RoleMappingMapSchema = v.InferOutput<typeof RoleMappingMapSchema>

export const GetIdentityPoolRolesResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityPoolId: v.intersect([
        IdentityPoolIdSchema,
        v.pipe(v.any(), v.description('An identity pool ID in the format REGION:GUID.')),
      ]),
      Roles: v.intersect([
        RolesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The map of roles associated with this pool. Currently only authenticated and unauthenticated roles are supported.',
          ),
        ),
      ]),
      RoleMappings: v.intersect([
        RoleMappingMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'How users for a specific identity provider are to mapped to roles. This is a String-to-<a>RoleMapping</a> object map. The string identifies the identity provider, for example, "graph.facebook.com" or "cognito-idp.us-east-1.amazonaws.com/us-east-1_abcdefghi:app_client_id".',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Returned in response to a successful <code>GetIdentityPoolRoles</code> operation.',
  ),
)

export type GetIdentityPoolRolesResponseSchema = v.InferOutput<
  typeof GetIdentityPoolRolesResponseSchema
>

export const GetIdentityPoolRolesInputSchema = v.pipe(
  v.object({
    IdentityPoolId: v.intersect([
      IdentityPoolIdSchema,
      v.pipe(v.any(), v.description('An identity pool ID in the format REGION:GUID.')),
    ]),
  }),
  v.description('Input to the <code>GetIdentityPoolRoles</code> action.'),
)

export type GetIdentityPoolRolesInputSchema = v.InferOutput<typeof GetIdentityPoolRolesInputSchema>

export const OIDCTokenSchema = v.string()

export type OIDCTokenSchema = v.InferOutput<typeof OIDCTokenSchema>

export const GetOpenIdTokenResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityId: v.intersect([
        IdentityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier in the format REGION:GUID. Note that the IdentityId returned may not match the one passed on input.',
          ),
        ),
      ]),
      Token: v.intersect([
        OIDCTokenSchema,
        v.pipe(v.any(), v.description('An OpenID token, valid for 10 minutes.')),
      ]),
    }),
  ),
  v.description('Returned in response to a successful GetOpenIdToken request.'),
)

export type GetOpenIdTokenResponseSchema = v.InferOutput<typeof GetOpenIdTokenResponseSchema>

export const GetOpenIdTokenInputSchema = v.pipe(
  v.object({
    IdentityId: v.intersect([
      IdentityIdSchema,
      v.pipe(v.any(), v.description('A unique identifier in the format REGION:GUID.')),
    ]),
    Logins: v.optional(
      v.intersect([
        LoginsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            "A set of optional name-value pairs that map provider names to provider tokens. When using graph.facebook.com and www.amazon.com, supply the access_token returned from the provider's authflow. For accounts.google.com, an Amazon Cognito user pool provider, or any other OpenID Connect provider, always include the <code>id_token</code>.",
          ),
        ),
      ]),
    ),
  }),
  v.description('Input to the GetOpenIdToken action.'),
)

export type GetOpenIdTokenInputSchema = v.InferOutput<typeof GetOpenIdTokenInputSchema>

export const GetOpenIdTokenForDeveloperIdentityResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityId: v.intersect([
        IdentityIdSchema,
        v.pipe(v.any(), v.description('A unique identifier in the format REGION:GUID.')),
      ]),
      Token: v.intersect([OIDCTokenSchema, v.pipe(v.any(), v.description('An OpenID token.'))]),
    }),
  ),
  v.description(
    'Returned in response to a successful <code>GetOpenIdTokenForDeveloperIdentity</code> request.',
  ),
)

export type GetOpenIdTokenForDeveloperIdentityResponseSchema = v.InferOutput<
  typeof GetOpenIdTokenForDeveloperIdentityResponseSchema
>

export const PrincipalTagValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type PrincipalTagValueSchema = v.InferOutput<typeof PrincipalTagValueSchema>

export const PrincipalTagsSchema = v.record(v.string(), PrincipalTagValueSchema)

export type PrincipalTagsSchema = v.InferOutput<typeof PrincipalTagsSchema>

export const TokenDurationSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(86400))

export type TokenDurationSchema = v.InferOutput<typeof TokenDurationSchema>

export const GetOpenIdTokenForDeveloperIdentityInputSchema = v.pipe(
  v.object({
    IdentityPoolId: v.intersect([
      IdentityPoolIdSchema,
      v.pipe(v.any(), v.description('An identity pool ID in the format REGION:GUID.')),
    ]),
    IdentityId: v.optional(
      v.intersect([
        IdentityIdSchema,
        v.pipe(v.any(), v.description('A unique identifier in the format REGION:GUID.')),
      ]),
    ),
    Logins: v.intersect([
      LoginsMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of optional name-value pairs that map provider names to provider tokens. Each name-value pair represents a user from a public provider or developer provider. If the user is from a developer provider, the name-value pair will follow the syntax <code>"developer_provider_name": "developer_user_identifier"</code>. The developer provider is the "domain" by which Cognito will refer to your users; you provided this domain while creating/updating the identity pool. The developer user identifier is an identifier from your backend that uniquely identifies a user. When you create an identity pool, you can specify the supported logins.',
        ),
      ),
    ]),
    PrincipalTags: v.optional(
      v.intersect([
        PrincipalTagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use this operation to configure attribute mappings for custom providers. ',
          ),
        ),
      ]),
    ),
    TokenDuration: v.optional(
      v.intersect([
        TokenDurationSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The expiration time of the token, in seconds. You can specify a custom expiration time for the token so that you can cache it. If you don't provide an expiration time, the token is valid for 15 minutes. You can exchange the token with Amazon STS for temporary AWS credentials, which are valid for a maximum of one hour. The maximum token duration you can set is 24 hours. You should take care in setting the expiration time for a token, as there are significant security implications: an attacker could use a leaked token to access your AWS resources for the token's duration.</p> <note> <p>Please provide for a small grace period, usually no more than 5 minutes, to account for clock skew.</p> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description('Input to the <code>GetOpenIdTokenForDeveloperIdentity</code> action.'),
)

export type GetOpenIdTokenForDeveloperIdentityInputSchema = v.InferOutput<
  typeof GetOpenIdTokenForDeveloperIdentityInputSchema
>

export const DeveloperUserAlreadyRegisteredExceptionSchema = v.any()

export type DeveloperUserAlreadyRegisteredExceptionSchema = v.InferOutput<
  typeof DeveloperUserAlreadyRegisteredExceptionSchema
>

export const UseDefaultsSchema = v.boolean()

export type UseDefaultsSchema = v.InferOutput<typeof UseDefaultsSchema>

export const GetPrincipalTagAttributeMapResponseSchema = v.partial(
  v.object({
    IdentityPoolId: v.intersect([
      IdentityPoolIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this operation to get the ID of the Identity Pool you setup attribute mappings for.',
        ),
      ),
    ]),
    IdentityProviderName: v.intersect([
      IdentityProviderNameSchema,
      v.pipe(v.any(), v.description('You can use this operation to get the provider name.')),
    ]),
    UseDefaults: v.intersect([
      UseDefaultsSchema,
      v.pipe(v.any(), v.description('You can use this operation to list ')),
    ]),
    PrincipalTags: v.intersect([
      PrincipalTagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this operation to add principal tags. The <code>PrincipalTags</code>operation enables you to reference user attributes in your IAM permissions policy.',
        ),
      ),
    ]),
  }),
)

export type GetPrincipalTagAttributeMapResponseSchema = v.InferOutput<
  typeof GetPrincipalTagAttributeMapResponseSchema
>

export const GetPrincipalTagAttributeMapInputSchema = v.object({
  IdentityPoolId: v.intersect([
    IdentityPoolIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'You can use this operation to get the ID of the Identity Pool you setup attribute mappings for.',
      ),
    ),
  ]),
  IdentityProviderName: v.intersect([
    IdentityProviderNameSchema,
    v.pipe(v.any(), v.description('You can use this operation to get the provider name.')),
  ]),
})

export type GetPrincipalTagAttributeMapInputSchema = v.InferOutput<
  typeof GetPrincipalTagAttributeMapInputSchema
>

export const IdentitiesListSchema = v.array(IdentityDescriptionSchema)

export type IdentitiesListSchema = v.InferOutput<typeof IdentitiesListSchema>

export const PaginationKeySchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.minCodePoints(1),
  v.maxCodePoints(65535),
)

export type PaginationKeySchema = v.InferOutput<typeof PaginationKeySchema>

export const ListIdentitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityPoolId: v.intersect([
        IdentityPoolIdSchema,
        v.pipe(v.any(), v.description('An identity pool ID in the format REGION:GUID.')),
      ]),
      Identities: v.intersect([
        IdentitiesListSchema,
        v.pipe(
          v.any(),
          v.description('An object containing a set of identities and associated mappings.'),
        ),
      ]),
      NextToken: v.intersect([
        PaginationKeySchema,
        v.pipe(v.any(), v.description('A pagination token.')),
      ]),
    }),
  ),
  v.description('The response to a ListIdentities request.'),
)

export type ListIdentitiesResponseSchema = v.InferOutput<typeof ListIdentitiesResponseSchema>

export const QueryLimitSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(60))

export type QueryLimitSchema = v.InferOutput<typeof QueryLimitSchema>

export const HideDisabledSchema = v.boolean()

export type HideDisabledSchema = v.InferOutput<typeof HideDisabledSchema>

export const ListIdentitiesInputSchema = v.pipe(
  v.object({
    IdentityPoolId: v.intersect([
      IdentityPoolIdSchema,
      v.pipe(v.any(), v.description('An identity pool ID in the format REGION:GUID.')),
    ]),
    MaxResults: v.intersect([
      QueryLimitSchema,
      v.pipe(v.any(), v.description('The maximum number of identities to return.')),
    ]),
    NextToken: v.optional(
      v.intersect([PaginationKeySchema, v.pipe(v.any(), v.description('A pagination token.'))]),
    ),
    HideDisabled: v.optional(
      v.intersect([
        HideDisabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional boolean parameter that allows you to hide disabled identities. If omitted, the ListIdentities API will include disabled identities in the response.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Input to the ListIdentities action.'),
)

export type ListIdentitiesInputSchema = v.InferOutput<typeof ListIdentitiesInputSchema>

export const IdentityPoolShortDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      IdentityPoolId: v.intersect([
        IdentityPoolIdSchema,
        v.pipe(v.any(), v.description('An identity pool ID in the format REGION:GUID.')),
      ]),
      IdentityPoolName: v.intersect([
        IdentityPoolNameSchema,
        v.pipe(v.any(), v.description('A string that you provide.')),
      ]),
    }),
  ),
  v.description('A description of the identity pool.'),
)

export type IdentityPoolShortDescriptionSchema = v.InferOutput<
  typeof IdentityPoolShortDescriptionSchema
>

export const IdentityPoolsListSchema = v.array(IdentityPoolShortDescriptionSchema)

export type IdentityPoolsListSchema = v.InferOutput<typeof IdentityPoolsListSchema>

export const ListIdentityPoolsResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityPools: v.intersect([
        IdentityPoolsListSchema,
        v.pipe(
          v.any(),
          v.description('The identity pools returned by the ListIdentityPools action.'),
        ),
      ]),
      NextToken: v.intersect([
        PaginationKeySchema,
        v.pipe(v.any(), v.description('A pagination token.')),
      ]),
    }),
  ),
  v.description('The result of a successful ListIdentityPools action.'),
)

export type ListIdentityPoolsResponseSchema = v.InferOutput<typeof ListIdentityPoolsResponseSchema>

export const ListIdentityPoolsInputSchema = v.pipe(
  v.object({
    MaxResults: v.intersect([
      QueryLimitSchema,
      v.pipe(v.any(), v.description('The maximum number of identities to return.')),
    ]),
    NextToken: v.optional(
      v.intersect([PaginationKeySchema, v.pipe(v.any(), v.description('A pagination token.'))]),
    ),
  }),
  v.description('Input to the ListIdentityPools action.'),
)

export type ListIdentityPoolsInputSchema = v.InferOutput<typeof ListIdentityPoolsInputSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      IdentityPoolTagsTypeSchema,
      v.pipe(v.any(), v.description('The tags that are assigned to the identity pool.')),
    ]),
  }),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const ListTagsForResourceInputSchema = v.object({
  ResourceArn: v.intersect([
    ARNStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the identity pool that the tags are assigned to.',
      ),
    ),
  ]),
})

export type ListTagsForResourceInputSchema = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const DeveloperUserIdentifierSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type DeveloperUserIdentifierSchema = v.InferOutput<typeof DeveloperUserIdentifierSchema>

export const DeveloperUserIdentifierListSchema = v.array(DeveloperUserIdentifierSchema)

export type DeveloperUserIdentifierListSchema = v.InferOutput<
  typeof DeveloperUserIdentifierListSchema
>

export const LookupDeveloperIdentityResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityId: v.intersect([
        IdentityIdSchema,
        v.pipe(v.any(), v.description('A unique identifier in the format REGION:GUID.')),
      ]),
      DeveloperUserIdentifierList: v.intersect([
        DeveloperUserIdentifierListSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is the list of developer user identifiers associated with an identity ID. Cognito supports the association of multiple developer user identifiers with an identity ID.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationKeySchema,
        v.pipe(
          v.any(),
          v.description(
            "A pagination token. The first call you make will have <code>NextToken</code> set to null. After that the service will return <code>NextToken</code> values as needed. For example, let's say you make a request with <code>MaxResults</code> set to 10, and there are 20 matches in the database. The service will return a pagination token as a part of the response. This token can be used to call the API again and get results starting from the 11th match.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Returned in response to a successful <code>LookupDeveloperIdentity</code> action.',
  ),
)

export type LookupDeveloperIdentityResponseSchema = v.InferOutput<
  typeof LookupDeveloperIdentityResponseSchema
>

export const LookupDeveloperIdentityInputSchema = v.pipe(
  v.object({
    IdentityPoolId: v.intersect([
      IdentityPoolIdSchema,
      v.pipe(v.any(), v.description('An identity pool ID in the format REGION:GUID.')),
    ]),
    IdentityId: v.optional(
      v.intersect([
        IdentityIdSchema,
        v.pipe(v.any(), v.description('A unique identifier in the format REGION:GUID.')),
      ]),
    ),
    DeveloperUserIdentifier: v.optional(
      v.intersect([
        DeveloperUserIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique ID used by your backend authentication process to identify a user. Typically, a developer identity provider would issue many developer user identifiers, in keeping with the number of users.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        QueryLimitSchema,
        v.pipe(v.any(), v.description('The maximum number of identities to return.')),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        PaginationKeySchema,
        v.pipe(
          v.any(),
          v.description(
            "A pagination token. The first call you make will have <code>NextToken</code> set to null. After that the service will return <code>NextToken</code> values as needed. For example, let's say you make a request with <code>MaxResults</code> set to 10, and there are 20 matches in the database. The service will return a pagination token as a part of the response. This token can be used to call the API again and get results starting from the 11th match.",
          ),
        ),
      ]),
    ),
  }),
  v.description('Input to the <code>LookupDeveloperIdentityInput</code> action.'),
)

export type LookupDeveloperIdentityInputSchema = v.InferOutput<
  typeof LookupDeveloperIdentityInputSchema
>

export const MergeDeveloperIdentitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityId: v.intersect([
        IdentityIdSchema,
        v.pipe(v.any(), v.description('A unique identifier in the format REGION:GUID.')),
      ]),
    }),
  ),
  v.description(
    'Returned in response to a successful <code>MergeDeveloperIdentities</code> action.',
  ),
)

export type MergeDeveloperIdentitiesResponseSchema = v.InferOutput<
  typeof MergeDeveloperIdentitiesResponseSchema
>

export const MergeDeveloperIdentitiesInputSchema = v.pipe(
  v.object({
    SourceUserIdentifier: v.intersect([
      DeveloperUserIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          'User identifier for the source user. The value should be a <code>DeveloperUserIdentifier</code>.',
        ),
      ),
    ]),
    DestinationUserIdentifier: v.intersect([
      DeveloperUserIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          'User identifier for the destination user. The value should be a <code>DeveloperUserIdentifier</code>.',
        ),
      ),
    ]),
    DeveloperProviderName: v.intersect([
      DeveloperProviderNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The "domain" by which Cognito will refer to your users. This is a (pseudo) domain name that you provide while creating an identity pool. This name acts as a placeholder that allows your backend and the Cognito service to communicate about the developer provider. For the <code>DeveloperProviderName</code>, you can use letters as well as period (.), underscore (_), and dash (-).',
        ),
      ),
    ]),
    IdentityPoolId: v.intersect([
      IdentityPoolIdSchema,
      v.pipe(v.any(), v.description('An identity pool ID in the format REGION:GUID.')),
    ]),
  }),
  v.description('Input to the <code>MergeDeveloperIdentities</code> action.'),
)

export type MergeDeveloperIdentitiesInputSchema = v.InferOutput<
  typeof MergeDeveloperIdentitiesInputSchema
>

export const SetIdentityPoolRolesInputSchema = v.pipe(
  v.object({
    IdentityPoolId: v.intersect([
      IdentityPoolIdSchema,
      v.pipe(v.any(), v.description('An identity pool ID in the format REGION:GUID.')),
    ]),
    Roles: v.intersect([
      RolesMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The map of roles associated with this pool. For a given role, the key will be either "authenticated" or "unauthenticated" and the value will be the Role ARN.',
        ),
      ),
    ]),
    RoleMappings: v.optional(
      v.intersect([
        RoleMappingMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>How users for a specific identity provider are to mapped to roles. This is a string to <a>RoleMapping</a> object map. The string identifies the identity provider, for example, "graph.facebook.com" or "cognito-idp.us-east-1.amazonaws.com/us-east-1_abcdefghi:app_client_id".</p> <p>Up to 25 rules can be specified per identity provider.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Input to the <code>SetIdentityPoolRoles</code> action.'),
)

export type SetIdentityPoolRolesInputSchema = v.InferOutput<typeof SetIdentityPoolRolesInputSchema>

export const ConcurrentModificationExceptionSchema = v.any()

export type ConcurrentModificationExceptionSchema = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const SetPrincipalTagAttributeMapResponseSchema = v.partial(
  v.object({
    IdentityPoolId: v.intersect([
      IdentityPoolIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the Identity Pool you want to set attribute mappings for.'),
      ),
    ]),
    IdentityProviderName: v.intersect([
      IdentityProviderNameSchema,
      v.pipe(v.any(), v.description('The provider name you want to use for attribute mappings.')),
    ]),
    UseDefaults: v.intersect([
      UseDefaultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this operation to select default (username and clientID) attribute mappings.',
        ),
      ),
    ]),
    PrincipalTags: v.intersect([
      PrincipalTagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this operation to add principal tags. The <code>PrincipalTags</code>operation enables you to reference user attributes in your IAM permissions policy.',
        ),
      ),
    ]),
  }),
)

export type SetPrincipalTagAttributeMapResponseSchema = v.InferOutput<
  typeof SetPrincipalTagAttributeMapResponseSchema
>

export const SetPrincipalTagAttributeMapInputSchema = v.object({
  IdentityPoolId: v.intersect([
    IdentityPoolIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the Identity Pool you want to set attribute mappings for.'),
    ),
  ]),
  IdentityProviderName: v.intersect([
    IdentityProviderNameSchema,
    v.pipe(v.any(), v.description('The provider name you want to use for attribute mappings.')),
  ]),
  UseDefaults: v.optional(
    v.intersect([
      UseDefaultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this operation to use default (username and clientID) attribute mappings.',
        ),
      ),
    ]),
  ),
  PrincipalTags: v.optional(
    v.intersect([
      PrincipalTagsSchema,
      v.pipe(v.any(), v.description('You can use this operation to add principal tags.')),
    ]),
  ),
})

export type SetPrincipalTagAttributeMapInputSchema = v.InferOutput<
  typeof SetPrincipalTagAttributeMapInputSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponseSchema = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceInputSchema = v.object({
  ResourceArn: v.intersect([
    ARNStringSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the identity pool.')),
  ]),
  Tags: v.intersect([
    IdentityPoolTagsTypeSchema,
    v.pipe(v.any(), v.description('The tags to assign to the identity pool.')),
  ]),
})

export type TagResourceInputSchema = v.InferOutput<typeof TagResourceInputSchema>

export const UnlinkDeveloperIdentityInputSchema = v.pipe(
  v.object({
    IdentityId: v.intersect([
      IdentityIdSchema,
      v.pipe(v.any(), v.description('A unique identifier in the format REGION:GUID.')),
    ]),
    IdentityPoolId: v.intersect([
      IdentityPoolIdSchema,
      v.pipe(v.any(), v.description('An identity pool ID in the format REGION:GUID.')),
    ]),
    DeveloperProviderName: v.intersect([
      DeveloperProviderNameSchema,
      v.pipe(v.any(), v.description('The "domain" by which Cognito will refer to your users.')),
    ]),
    DeveloperUserIdentifier: v.intersect([
      DeveloperUserIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique ID used by your backend authentication process to identify a user.',
        ),
      ),
    ]),
  }),
  v.description('Input to the <code>UnlinkDeveloperIdentity</code> action.'),
)

export type UnlinkDeveloperIdentityInputSchema = v.InferOutput<
  typeof UnlinkDeveloperIdentityInputSchema
>

export const UnlinkIdentityInputSchema = v.pipe(
  v.object({
    IdentityId: v.intersect([
      IdentityIdSchema,
      v.pipe(v.any(), v.description('A unique identifier in the format REGION:GUID.')),
    ]),
    Logins: v.intersect([
      LoginsMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of optional name-value pairs that map provider names to provider tokens.',
        ),
      ),
    ]),
    LoginsToRemove: v.intersect([
      LoginsListSchema,
      v.pipe(v.any(), v.description('Provider names to unlink from this identity.')),
    ]),
  }),
  v.description('Input to the UnlinkIdentity action.'),
)

export type UnlinkIdentityInputSchema = v.InferOutput<typeof UnlinkIdentityInputSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponseSchema = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeysTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKeysTypeSchema = v.InferOutput<typeof TagKeysTypeSchema>

export const IdentityPoolTagsListTypeSchema = v.array(TagKeysTypeSchema)

export type IdentityPoolTagsListTypeSchema = v.InferOutput<typeof IdentityPoolTagsListTypeSchema>

export const UntagResourceInputSchema = v.object({
  ResourceArn: v.intersect([
    ARNStringSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the identity pool.')),
  ]),
  TagKeys: v.intersect([
    IdentityPoolTagsListTypeSchema,
    v.pipe(v.any(), v.description('The keys of the tags to remove from the user pool.')),
  ]),
})

export type UntagResourceInputSchema = v.InferOutput<typeof UntagResourceInputSchema>

export const PrincipalTagIDSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type PrincipalTagIDSchema = v.InferOutput<typeof PrincipalTagIDSchema>

export const RoleTypeSchema = v.pipe(
  v.string(),
  v.regex(/(un)?authenticated/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type RoleTypeSchema = v.InferOutput<typeof RoleTypeSchema>
