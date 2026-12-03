import * as v from 'valibot'

export const AccessKeyTypeSchema = v.string()

export type AccessKeyTypeSchema = v.InferOutput<typeof AccessKeyTypeSchema>

export const SecretAccessKeyTypeSchema = v.string()

export type SecretAccessKeyTypeSchema = v.InferOutput<typeof SecretAccessKeyTypeSchema>

export const SessionTokenTypeSchema = v.string()

export type SessionTokenTypeSchema = v.InferOutput<typeof SessionTokenTypeSchema>

export const ExpirationTimestampTypeSchema = v.pipe(v.number(), v.integer())

export type ExpirationTimestampTypeSchema = v.InferOutput<typeof ExpirationTimestampTypeSchema>

export const RoleCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      accessKeyId: v.intersect([
        AccessKeyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier used for the temporary security credentials. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html">Using Temporary Security Credentials to Request Access to AWS Resources</a> in the <i>AWS IAM User Guide</i>.',
          ),
        ),
      ]),
      secretAccessKey: v.intersect([
        SecretAccessKeyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key that is used to sign the request. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html">Using Temporary Security Credentials to Request Access to AWS Resources</a> in the <i>AWS IAM User Guide</i>.',
          ),
        ),
      ]),
      sessionToken: v.intersect([
        SessionTokenTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token used for temporary credentials. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html">Using Temporary Security Credentials to Request Access to AWS Resources</a> in the <i>AWS IAM User Guide</i>.',
          ),
        ),
      ]),
      expiration: v.intersect([
        ExpirationTimestampTypeSchema,
        v.pipe(v.any(), v.description('The date on which temporary security credentials expire.')),
      ]),
    }),
  ),
  v.description('Provides information about the role credentials that are assigned to the user.'),
)

export type RoleCredentialsSchema = v.InferOutput<typeof RoleCredentialsSchema>

export const GetRoleCredentialsResponseSchema = v.partial(
  v.object({
    roleCredentials: v.intersect([
      RoleCredentialsSchema,
      v.pipe(v.any(), v.description('The credentials for the role that is assigned to the user.')),
    ]),
  }),
)

export type GetRoleCredentialsResponseSchema = v.InferOutput<
  typeof GetRoleCredentialsResponseSchema
>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestExceptionSchema = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const UnauthorizedExceptionSchema = v.any()

export type UnauthorizedExceptionSchema = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsExceptionSchema = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const NextTokenTypeSchema = v.string()

export type NextTokenTypeSchema = v.InferOutput<typeof NextTokenTypeSchema>

export const RoleNameTypeSchema = v.string()

export type RoleNameTypeSchema = v.InferOutput<typeof RoleNameTypeSchema>

export const AccountIdTypeSchema = v.string()

export type AccountIdTypeSchema = v.InferOutput<typeof AccountIdTypeSchema>

export const RoleInfoSchema = v.pipe(
  v.partial(
    v.object({
      roleName: v.intersect([
        RoleNameTypeSchema,
        v.pipe(
          v.any(),
          v.description('The friendly name of the role that is assigned to the user.'),
        ),
      ]),
      accountId: v.intersect([
        AccountIdTypeSchema,
        v.pipe(v.any(), v.description('The identifier of the AWS account assigned to the user.')),
      ]),
    }),
  ),
  v.description('Provides information about the role that is assigned to the user.'),
)

export type RoleInfoSchema = v.InferOutput<typeof RoleInfoSchema>

export const RoleListTypeSchema = v.array(RoleInfoSchema)

export type RoleListTypeSchema = v.InferOutput<typeof RoleListTypeSchema>

export const ListAccountRolesResponseSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      NextTokenTypeSchema,
      v.pipe(
        v.any(),
        v.description('The page token client that is used to retrieve the list of accounts.'),
      ),
    ]),
    roleList: v.intersect([
      RoleListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A paginated response with the list of roles and the next token if more results are available.',
        ),
      ),
    ]),
  }),
)

export type ListAccountRolesResponseSchema = v.InferOutput<typeof ListAccountRolesResponseSchema>

export const AccountNameTypeSchema = v.string()

export type AccountNameTypeSchema = v.InferOutput<typeof AccountNameTypeSchema>

export const EmailAddressTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(254))

export type EmailAddressTypeSchema = v.InferOutput<typeof EmailAddressTypeSchema>

export const AccountInfoSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.intersect([
        AccountIdTypeSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the AWS account that is assigned to the user.'),
        ),
      ]),
      accountName: v.intersect([
        AccountNameTypeSchema,
        v.pipe(
          v.any(),
          v.description('The display name of the AWS account that is assigned to the user.'),
        ),
      ]),
      emailAddress: v.intersect([
        EmailAddressTypeSchema,
        v.pipe(
          v.any(),
          v.description('The email address of the AWS account that is assigned to the user.'),
        ),
      ]),
    }),
  ),
  v.description('Provides information about your AWS account.'),
)

export type AccountInfoSchema = v.InferOutput<typeof AccountInfoSchema>

export const AccountListTypeSchema = v.array(AccountInfoSchema)

export type AccountListTypeSchema = v.InferOutput<typeof AccountListTypeSchema>

export const ListAccountsResponseSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      NextTokenTypeSchema,
      v.pipe(
        v.any(),
        v.description('The page token client that is used to retrieve the list of accounts.'),
      ),
    ]),
    accountList: v.intersect([
      AccountListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A paginated response with the list of account information and the next token if more results are available.',
        ),
      ),
    ]),
  }),
)

export type ListAccountsResponseSchema = v.InferOutput<typeof ListAccountsResponseSchema>

export const AccessTokenTypeSchema = v.string()

export type AccessTokenTypeSchema = v.InferOutput<typeof AccessTokenTypeSchema>

export const GetRoleCredentialsRequestSchema = v.partial(v.object({}))

export type GetRoleCredentialsRequestSchema = v.InferOutput<typeof GetRoleCredentialsRequestSchema>

export const MaxResultTypeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResultTypeSchema = v.InferOutput<typeof MaxResultTypeSchema>

export const ListAccountRolesRequestSchema = v.partial(v.object({}))

export type ListAccountRolesRequestSchema = v.InferOutput<typeof ListAccountRolesRequestSchema>

export const ListAccountsRequestSchema = v.partial(v.object({}))

export type ListAccountsRequestSchema = v.InferOutput<typeof ListAccountsRequestSchema>

export const LogoutRequestSchema = v.partial(v.object({}))

export type LogoutRequestSchema = v.InferOutput<typeof LogoutRequestSchema>
