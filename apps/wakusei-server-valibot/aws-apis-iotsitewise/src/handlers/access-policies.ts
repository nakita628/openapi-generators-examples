import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      identityType: v.optional(v.picklist(['USER', 'GROUP', 'IAM'])),
      identityId: v.optional(
        v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(256)),
      ),
      resourceType: v.optional(v.picklist(['PORTAL', 'PROJECT'])),
      resourceId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
      ),
      iamArn: v.optional(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1600)),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/=]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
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
    v.object({
      accessPolicyIdentity: v.pipe(
        v.partial(
          v.object({
            user: v.intersect([
              UserIdentitySchema,
              v.pipe(v.any(), v.description('An IAM Identity Center user identity.')),
            ]),
            group: v.intersect([
              GroupIdentitySchema,
              v.pipe(v.any(), v.description('An IAM Identity Center group identity.')),
            ]),
            iamUser: v.intersect([
              IAMUserIdentitySchema,
              v.pipe(v.any(), v.description('An IAM user identity.')),
            ]),
            iamRole: v.intersect([
              IAMRoleIdentitySchema,
              v.pipe(v.any(), v.description('An IAM role identity.')),
            ]),
          }),
        ),
        v.description(
          '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
        ),
      ),
      accessPolicyResource: v.pipe(
        v.partial(
          v.object({
            portal: v.intersect([
              PortalResourceSchema,
              v.pipe(v.any(), v.description('A portal resource.')),
            ]),
            project: v.intersect([
              ProjectResourceSchema,
              v.pipe(v.any(), v.description('A project resource.')),
            ]),
          }),
        ),
        v.description('Contains an IoT SiteWise Monitor resource ID for a portal or project.'),
      ),
      accessPolicyPermission: v.pipe(
        v.picklist(['ADMINISTRATOR', 'VIEWER']),
        v.description(
          'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
        ),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
          v.description(
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'A list of key-value pairs that contain metadata for the access policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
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
    v.object({
      accessPolicyId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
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
    v.object({
      accessPolicyId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      accessPolicyIdentity: v.pipe(
        v.partial(
          v.object({
            user: v.intersect([
              UserIdentitySchema,
              v.pipe(v.any(), v.description('An IAM Identity Center user identity.')),
            ]),
            group: v.intersect([
              GroupIdentitySchema,
              v.pipe(v.any(), v.description('An IAM Identity Center group identity.')),
            ]),
            iamUser: v.intersect([
              IAMUserIdentitySchema,
              v.pipe(v.any(), v.description('An IAM user identity.')),
            ]),
            iamRole: v.intersect([
              IAMRoleIdentitySchema,
              v.pipe(v.any(), v.description('An IAM role identity.')),
            ]),
          }),
        ),
        v.description(
          '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
        ),
      ),
      accessPolicyResource: v.pipe(
        v.partial(
          v.object({
            portal: v.intersect([
              PortalResourceSchema,
              v.pipe(v.any(), v.description('A portal resource.')),
            ]),
            project: v.intersect([
              ProjectResourceSchema,
              v.pipe(v.any(), v.description('A project resource.')),
            ]),
          }),
        ),
        v.description('Contains an IoT SiteWise Monitor resource ID for a portal or project.'),
      ),
      accessPolicyPermission: v.pipe(
        v.picklist(['ADMINISTRATOR', 'VIEWER']),
        v.description(
          'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
        ),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
          v.description(
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          ),
        ),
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
    v.object({
      accessPolicyId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      clientToken: v.optional(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
      ),
    }),
  )
  .output(DeleteAccessPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
