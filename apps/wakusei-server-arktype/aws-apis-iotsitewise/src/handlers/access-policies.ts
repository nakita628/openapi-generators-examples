import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateAccessPolicyResponseSchema,
  DeleteAccessPolicyResponseSchema,
  DescribeAccessPolicyResponseSchema,
  GroupIdentitySchema,
  IAMRoleIdentitySchema,
  IAMUserIdentitySchema,
  ListAccessPoliciesResponseSchema,
  PortalResourceSchema,
  ProjectResourceSchema,
  TagValueSchema,
  UpdateAccessPolicyResponseSchema,
  UserIdentitySchema,
} from '../components'

export const getAccessPolicies = os
  .route({
    method: 'GET',
    path: '/access-policies',
    description:
      'Retrieves a paginated list of access policies for an identity (an IAM Identity Center user, an IAM Identity Center group, or an IAM user) or an IoT SiteWise Monitor resource (a portal or project).',
    successDescription: 'Success',
  })
  .input(
    type({
      'identityType?': type("'USER' | 'GROUP' | 'IAM'"),
      'identityId?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'resourceType?': type("'PORTAL' | 'PROJECT'"),
      'resourceId?': type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'iamArn?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(ListAccessPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccessPolicies = os
  .route({
    method: 'POST',
    path: '/access-policies',
    description:
      'Creates an access policy that grants the specified identity (IAM Identity Center user, IAM Identity Center group, or IAM user) access to the specified IoT SiteWise Monitor portal or project resource.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      accessPolicyIdentity: type({
        'user?': type(UserIdentitySchema).and(
          type('unknown').describe('An IAM Identity Center user identity.'),
        ),
        'group?': type(GroupIdentitySchema).and(
          type('unknown').describe('An IAM Identity Center group identity.'),
        ),
        'iamUser?': type(IAMUserIdentitySchema).and(
          type('unknown').describe('An IAM user identity.'),
        ),
        'iamRole?': type(IAMRoleIdentitySchema).and(
          type('unknown').describe('An IAM role identity.'),
        ),
      }).describe(
        '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
      ),
      accessPolicyResource: type({
        'portal?': type(PortalResourceSchema).and(type('unknown').describe('A portal resource.')),
        'project?': type(ProjectResourceSchema).and(
          type('unknown').describe('A project resource.'),
        ),
      }).describe('Contains an IoT SiteWise Monitor resource ID for a portal or project.'),
      accessPolicyPermission: type("'ADMINISTRATOR' | 'VIEWER'").describe(
        'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
      ),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of key-value pairs that contain metadata for the access policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    }),
  )
  .output(CreateAccessPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccessPoliciesAccessPolicyId = os
  .route({
    method: 'GET',
    path: '/access-policies/{accessPolicyId}',
    description:
      "Describes an access policy, which specifies an identity's access to an IoT SiteWise Monitor portal or project.",
    successDescription: 'Success',
  })
  .input(
    type({
      accessPolicyId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    }),
  )
  .output(DescribeAccessPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccessPoliciesAccessPolicyId = os
  .route({
    method: 'PUT',
    path: '/access-policies/{accessPolicyId}',
    description:
      "Updates an existing access policy that specifies an identity's access to an IoT SiteWise Monitor portal or project resource.",
    successDescription: 'Success',
  })
  .input(
    type({
      accessPolicyId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      accessPolicyIdentity: type({
        'user?': type(UserIdentitySchema).and(
          type('unknown').describe('An IAM Identity Center user identity.'),
        ),
        'group?': type(GroupIdentitySchema).and(
          type('unknown').describe('An IAM Identity Center group identity.'),
        ),
        'iamUser?': type(IAMUserIdentitySchema).and(
          type('unknown').describe('An IAM user identity.'),
        ),
        'iamRole?': type(IAMRoleIdentitySchema).and(
          type('unknown').describe('An IAM role identity.'),
        ),
      }).describe(
        '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
      ),
      accessPolicyResource: type({
        'portal?': type(PortalResourceSchema).and(type('unknown').describe('A portal resource.')),
        'project?': type(ProjectResourceSchema).and(
          type('unknown').describe('A project resource.'),
        ),
      }).describe('Contains an IoT SiteWise Monitor resource ID for a portal or project.'),
      accessPolicyPermission: type("'ADMINISTRATOR' | 'VIEWER'").describe(
        'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
      ),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
    }),
  )
  .output(UpdateAccessPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccessPoliciesAccessPolicyId = os
  .route({
    method: 'DELETE',
    path: '/access-policies/{accessPolicyId}',
    description:
      'Deletes an access policy that grants the specified identity access to the specified IoT SiteWise Monitor resource. You can use this operation to revoke access to an IoT SiteWise Monitor resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      accessPolicyId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
  .output(DeleteAccessPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
