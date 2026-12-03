import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateSecurityProfileResponseSchema,
  DescribeSecurityProfileResponseSchema,
  SecurityProfilePermissionSchema,
  SecurityProfilePolicyValueSchema,
  TagRestrictedResourceNameSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const securityProfilesRouter = t.router({
  putSecurityProfilesInstanceId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        SecurityProfileName: z
          .string()
          .regex(/^[ a-zA-Z0-9_@-]+$/)
          .min(1)
          .max(127)
          .meta({ description: 'The name of the security profile.' }),
        Description: z
          .string()
          .max(250)
          .meta({ description: 'The description of the security profile.' })
          .exactOptional(),
        Permissions: z
          .array(SecurityProfilePermissionSchema)
          .max(500)
          .meta({
            description:
              'Permissions assigned to the security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>. ',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
        AllowedAccessControlTags: z
          .record(z.string(), SecurityProfilePolicyValueSchema)
          .meta({
            description:
              'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
          })
          .exactOptional(),
        TagRestrictedResources: z
          .array(TagRestrictedResourceNameSchema)
          .max(10)
          .meta({
            description:
              'The list of resources that a security profile applies tag restrictions to in Amazon Connect. Following are acceptable ResourceNames: <code>User</code> | <code>SecurityProfile</code> | <code>Queue</code> | <code>RoutingProfile</code> ',
          })
          .exactOptional(),
      }),
    )
    .output(CreateSecurityProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityProfilesInstanceIdSecurityProfileId: t.procedure
    .input(z.object({ SecurityProfileId: z.string(), InstanceId: z.string().min(1).max(100) }))
    .output(DescribeSecurityProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityProfilesInstanceIdSecurityProfileId: t.procedure
    .input(
      z.object({
        SecurityProfileId: z.string(),
        InstanceId: z.string().min(1).max(100),
        Description: z
          .string()
          .max(250)
          .meta({ description: 'The description of the security profile.' })
          .exactOptional(),
        Permissions: z
          .array(SecurityProfilePermissionSchema)
          .max(500)
          .meta({
            description:
              'The permissions granted to a security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>.',
          })
          .exactOptional(),
        AllowedAccessControlTags: z
          .record(z.string(), SecurityProfilePolicyValueSchema)
          .meta({
            description:
              'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
          })
          .exactOptional(),
        TagRestrictedResources: z
          .array(TagRestrictedResourceNameSchema)
          .max(10)
          .meta({
            description:
              'The list of resources that a security profile applies tag restrictions to in Amazon Connect.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityProfilesInstanceIdSecurityProfileId: t.procedure
    .input(z.object({ InstanceId: z.string().min(1).max(100), SecurityProfileId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
