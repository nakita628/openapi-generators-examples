import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      identityType: z.enum(['USER', 'GROUP', 'IAM']).exactOptional(),
      identityId: z.string().regex(/\S+/).min(1).max(256).exactOptional(),
      resourceType: z.enum(['PORTAL', 'PROJECT']).exactOptional(),
      resourceId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .length(36)
        .exactOptional(),
      iamArn: z.string().regex(/.*/).min(1).max(1600).exactOptional(),
      nextToken: z
        .string()
        .regex(/[A-Za-z0-9+\/=]+/)
        .min(1)
        .max(4096)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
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
    z.object({
      accessPolicyIdentity: z
        .object({
          user: z
            .intersection(
              UserIdentitySchema,
              z.any().meta({ description: 'An IAM Identity Center user identity.' }),
            )
            .exactOptional(),
          group: z
            .intersection(
              GroupIdentitySchema,
              z.any().meta({ description: 'An IAM Identity Center group identity.' }),
            )
            .exactOptional(),
          iamUser: z
            .intersection(
              IAMUserIdentitySchema,
              z.any().meta({ description: 'An IAM user identity.' }),
            )
            .exactOptional(),
          iamRole: z
            .intersection(
              IAMRoleIdentitySchema,
              z.any().meta({ description: 'An IAM role identity.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
        }),
      accessPolicyResource: z
        .object({
          portal: z
            .intersection(PortalResourceSchema, z.any().meta({ description: 'A portal resource.' }))
            .exactOptional(),
          project: z
            .intersection(
              ProjectResourceSchema,
              z.any().meta({ description: 'A project resource.' }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Contains an IoT SiteWise Monitor resource ID for a portal or project.',
        }),
      accessPolicyPermission: z
        .enum(['ADMINISTRATOR', 'VIEWER'])
        .meta({
          description:
            'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
        }),
      clientToken: z
        .string()
        .regex(/\S{36,64}/)
        .min(36)
        .max(64)
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        })
        .exactOptional(),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'A list of key-value pairs that contain metadata for the access policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        })
        .exactOptional(),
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
    z.object({
      accessPolicyId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .length(36),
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
    z.object({
      accessPolicyId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .length(36),
      accessPolicyIdentity: z
        .object({
          user: z
            .intersection(
              UserIdentitySchema,
              z.any().meta({ description: 'An IAM Identity Center user identity.' }),
            )
            .exactOptional(),
          group: z
            .intersection(
              GroupIdentitySchema,
              z.any().meta({ description: 'An IAM Identity Center group identity.' }),
            )
            .exactOptional(),
          iamUser: z
            .intersection(
              IAMUserIdentitySchema,
              z.any().meta({ description: 'An IAM user identity.' }),
            )
            .exactOptional(),
          iamRole: z
            .intersection(
              IAMRoleIdentitySchema,
              z.any().meta({ description: 'An IAM role identity.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
        }),
      accessPolicyResource: z
        .object({
          portal: z
            .intersection(PortalResourceSchema, z.any().meta({ description: 'A portal resource.' }))
            .exactOptional(),
          project: z
            .intersection(
              ProjectResourceSchema,
              z.any().meta({ description: 'A project resource.' }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Contains an IoT SiteWise Monitor resource ID for a portal or project.',
        }),
      accessPolicyPermission: z
        .enum(['ADMINISTRATOR', 'VIEWER'])
        .meta({
          description:
            'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
        }),
      clientToken: z
        .string()
        .regex(/\S{36,64}/)
        .min(36)
        .max(64)
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        })
        .exactOptional(),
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
    z.object({
      accessPolicyId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .length(36),
      clientToken: z
        .string()
        .regex(/\S{36,64}/)
        .min(36)
        .max(64)
        .exactOptional(),
    }),
  )
  .output(DeleteAccessPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
