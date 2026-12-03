import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          SecurityProfileName: Schema.String.check(
            Schema.isPattern(/^[ a-zA-Z0-9_@-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 127, {
              expected: 'a string of at most 127 characters',
            }),
          ).annotate({ description: 'The name of the security profile.' }),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 250, {
                expected: 'a string of at most 250 characters',
              }),
            ).annotate({ description: 'The description of the security profile.' }),
          ),
          Permissions: Schema.optionalKey(
            Schema.Array(SecurityProfilePermissionSchema)
              .check(Schema.isMaxLength(500))
              .annotate({
                description:
                  'Permissions assigned to the security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>. ',
              }),
          ),
          Tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            }),
          ),
          AllowedAccessControlTags: Schema.optionalKey(
            Schema.Record(Schema.String, SecurityProfilePolicyValueSchema).annotate({
              description:
                'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
            }),
          ),
          TagRestrictedResources: Schema.optionalKey(
            Schema.Array(TagRestrictedResourceNameSchema)
              .check(Schema.isMaxLength(10))
              .annotate({
                description:
                  'The list of resources that a security profile applies tag restrictions to in Amazon Connect. Following are acceptable ResourceNames: <code>User</code> | <code>SecurityProfile</code> | <code>Queue</code> | <code>RoutingProfile</code> ',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateSecurityProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityProfilesInstanceIdSecurityProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SecurityProfileId: Schema.String,
          InstanceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeSecurityProfileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityProfilesInstanceIdSecurityProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SecurityProfileId: Schema.String,
          InstanceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 250, {
                expected: 'a string of at most 250 characters',
              }),
            ).annotate({ description: 'The description of the security profile.' }),
          ),
          Permissions: Schema.optionalKey(
            Schema.Array(SecurityProfilePermissionSchema)
              .check(Schema.isMaxLength(500))
              .annotate({
                description:
                  'The permissions granted to a security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>.',
              }),
          ),
          AllowedAccessControlTags: Schema.optionalKey(
            Schema.Record(Schema.String, SecurityProfilePolicyValueSchema).annotate({
              description:
                'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
            }),
          ),
          TagRestrictedResources: Schema.optionalKey(
            Schema.Array(TagRestrictedResourceNameSchema)
              .check(Schema.isMaxLength(10))
              .annotate({
                description:
                  'The list of resources that a security profile applies tag restrictions to in Amazon Connect.',
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityProfilesInstanceIdSecurityProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          SecurityProfileId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
