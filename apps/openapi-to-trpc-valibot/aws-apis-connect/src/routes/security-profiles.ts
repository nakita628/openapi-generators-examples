import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        SecurityProfileName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[ a-zA-Z0-9_@-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(127),
          ),
          v.description('The name of the security profile.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(250)),
            v.description('The description of the security profile.'),
          ),
        ),
        Permissions: v.optional(
          v.pipe(
            v.pipe(v.array(SecurityProfilePermissionSchema), v.maxLength(500)),
            v.description(
              'Permissions assigned to the security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>. ',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ),
        AllowedAccessControlTags: v.optional(
          v.pipe(
            v.record(v.string(), SecurityProfilePolicyValueSchema),
            v.description(
              'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
            ),
          ),
        ),
        TagRestrictedResources: v.optional(
          v.pipe(
            v.pipe(v.array(TagRestrictedResourceNameSchema), v.maxLength(10)),
            v.description(
              'The list of resources that a security profile applies tag restrictions to in Amazon Connect. Following are acceptable ResourceNames: <code>User</code> | <code>SecurityProfile</code> | <code>Queue</code> | <code>RoutingProfile</code> ',
            ),
          ),
        ),
      }),
    )
    .output(CreateSecurityProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityProfilesInstanceIdSecurityProfileId: t.procedure
    .input(
      v.object({
        SecurityProfileId: v.string(),
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    )
    .output(DescribeSecurityProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityProfilesInstanceIdSecurityProfileId: t.procedure
    .input(
      v.object({
        SecurityProfileId: v.string(),
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(250)),
            v.description('The description of the security profile.'),
          ),
        ),
        Permissions: v.optional(
          v.pipe(
            v.pipe(v.array(SecurityProfilePermissionSchema), v.maxLength(500)),
            v.description(
              'The permissions granted to a security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>.',
            ),
          ),
        ),
        AllowedAccessControlTags: v.optional(
          v.pipe(
            v.record(v.string(), SecurityProfilePolicyValueSchema),
            v.description(
              'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
            ),
          ),
        ),
        TagRestrictedResources: v.optional(
          v.pipe(
            v.pipe(v.array(TagRestrictedResourceNameSchema), v.maxLength(10)),
            v.description(
              'The list of resources that a security profile applies tag restrictions to in Amazon Connect.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityProfilesInstanceIdSecurityProfileId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        SecurityProfileId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
