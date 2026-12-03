import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AfterContactWorkTimeLimitSchema,
  AgentFirstNameSchema,
  AgentLastNameSchema,
  AutoAcceptSchema,
  CreateUserResponseSchema,
  DescribeUserResponseSchema,
  DismissUserContactResponseSchema,
  EmailSchema,
  PhoneNumberSchema,
  PhoneTypeSchema,
  PutUserStatusResponseSchema,
  SecurityProfileIdSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  putUsersInstanceId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Username: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The user name for the account. For instances not using SAML for identity management, the user name can include up to 20 characters. If you are using SAML for identity management, the user name can include up to 64 characters from [a-zA-Z0-9_-.\\@]+.',
          }),
        Password: z
          .string()
          .regex(/\/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d\S]{8,64}$\//)
          .meta({
            description:
              'The password for the user account. A password is required if you are using Amazon Connect for identity management. Otherwise, it is an error to include a password.',
          })
          .exactOptional(),
        IdentityInfo: z
          .object({
            FirstName: z
              .intersection(
                AgentFirstNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The first name. This is required if you are using Amazon Connect or SAML for identity management.',
                  }),
              )
              .exactOptional(),
            LastName: z
              .intersection(
                AgentLastNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The last name. This is required if you are using Amazon Connect or SAML for identity management.',
                  }),
              )
              .exactOptional(),
            Email: z
              .intersection(
                EmailSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The email address. If you are using SAML for identity management and include this parameter, an error is returned.',
                  }),
              )
              .exactOptional(),
            SecondaryEmail: z
              .intersection(
                EmailSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The user's secondary email address. If you provide a secondary email, the user receives email notifications - other than password reset notifications - to this email address instead of to their primary email address.</p> <p>Pattern: <code>(?=^.{0,265}$)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}</code> </p>",
                  }),
              )
              .exactOptional(),
            Mobile: z
              .intersection(
                PhoneNumberSchema,
                z.any().meta({ description: "The user's mobile number." }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about the identity of a user.' })
          .exactOptional(),
        PhoneConfig: z
          .object({
            PhoneType: z
              .intersection(PhoneTypeSchema, z.any().meta({ description: 'The phone type.' }))
              .exactOptional(),
            AutoAccept: z
              .intersection(
                AutoAcceptSchema,
                z.any().meta({ description: 'The Auto accept setting.' }),
              )
              .exactOptional(),
            AfterContactWorkTimeLimit: z
              .intersection(
                AfterContactWorkTimeLimitSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The After Call Work (ACW) timeout setting, in seconds.</p> <note> <p>When returned by a <code>SearchUsers</code> call, <code>AfterContactWorkTimeLimit</code> is returned in milliseconds. </p> </note>',
                  }),
              )
              .exactOptional(),
            DeskPhoneNumber: z
              .intersection(
                PhoneNumberSchema,
                z.any().meta({ description: "The phone number for the user's desk phone." }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the phone configuration settings for a user.',
          }),
        DirectoryUserId: z
          .string()
          .meta({
            description:
              '<p>The identifier of the user account in the directory used for identity management. If Amazon Connect cannot access the directory, you can specify this identifier to authenticate users. If you include the identifier, we assume that Amazon Connect cannot access the directory. Otherwise, the identity information is used to authenticate users from your directory.</p> <p>This parameter is required if you are using an existing directory for identity management in Amazon Connect when Amazon Connect cannot access your directory to authenticate users. If you are using SAML for identity management and include this parameter, an error is returned.</p>',
          })
          .exactOptional(),
        SecurityProfileIds: z
          .array(SecurityProfileIdSchema)
          .min(1)
          .max(10)
          .meta({ description: 'The identifier of the security profile for the user.' }),
        RoutingProfileId: z
          .string()
          .meta({ description: 'The identifier of the routing profile for the user.' }),
        HierarchyGroupId: z
          .string()
          .meta({ description: 'The identifier of the hierarchy group for the user.' })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersInstanceIdUserId: t.procedure
    .input(z.object({ UserId: z.string(), InstanceId: z.string().min(1).max(100) }))
    .output(DescribeUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersInstanceIdUserId: t.procedure
    .input(z.object({ InstanceId: z.string().min(1).max(100), UserId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersInstanceIdUserIdContact: t.procedure
    .input(
      z.object({
        UserId: z.string(),
        InstanceId: z.string().min(1).max(100),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The identifier of the contact.' }),
      }),
    )
    .output(DismissUserContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersInstanceIdUserIdStatus: t.procedure
    .input(
      z.object({
        UserId: z.string(),
        InstanceId: z.string().min(1).max(100),
        AgentStatusId: z.string().meta({ description: 'The identifier of the agent status.' }),
      }),
    )
    .output(PutUserStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersInstanceIdUserIdHierarchy: t.procedure
    .input(
      z.object({
        UserId: z.string(),
        InstanceId: z.string().min(1).max(100),
        HierarchyGroupId: z
          .string()
          .meta({ description: 'The identifier of the hierarchy group.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersInstanceIdUserIdIdentityInfo: t.procedure
    .input(
      z.object({
        UserId: z.string(),
        InstanceId: z.string().min(1).max(100),
        IdentityInfo: z
          .object({
            FirstName: z
              .intersection(
                AgentFirstNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The first name. This is required if you are using Amazon Connect or SAML for identity management.',
                  }),
              )
              .exactOptional(),
            LastName: z
              .intersection(
                AgentLastNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The last name. This is required if you are using Amazon Connect or SAML for identity management.',
                  }),
              )
              .exactOptional(),
            Email: z
              .intersection(
                EmailSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The email address. If you are using SAML for identity management and include this parameter, an error is returned.',
                  }),
              )
              .exactOptional(),
            SecondaryEmail: z
              .intersection(
                EmailSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The user's secondary email address. If you provide a secondary email, the user receives email notifications - other than password reset notifications - to this email address instead of to their primary email address.</p> <p>Pattern: <code>(?=^.{0,265}$)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}</code> </p>",
                  }),
              )
              .exactOptional(),
            Mobile: z
              .intersection(
                PhoneNumberSchema,
                z.any().meta({ description: "The user's mobile number." }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about the identity of a user.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersInstanceIdUserIdPhoneConfig: t.procedure
    .input(
      z.object({
        UserId: z.string(),
        InstanceId: z.string().min(1).max(100),
        PhoneConfig: z
          .object({
            PhoneType: z
              .intersection(PhoneTypeSchema, z.any().meta({ description: 'The phone type.' }))
              .exactOptional(),
            AutoAccept: z
              .intersection(
                AutoAcceptSchema,
                z.any().meta({ description: 'The Auto accept setting.' }),
              )
              .exactOptional(),
            AfterContactWorkTimeLimit: z
              .intersection(
                AfterContactWorkTimeLimitSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The After Call Work (ACW) timeout setting, in seconds.</p> <note> <p>When returned by a <code>SearchUsers</code> call, <code>AfterContactWorkTimeLimit</code> is returned in milliseconds. </p> </note>',
                  }),
              )
              .exactOptional(),
            DeskPhoneNumber: z
              .intersection(
                PhoneNumberSchema,
                z.any().meta({ description: "The phone number for the user's desk phone." }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the phone configuration settings for a user.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersInstanceIdUserIdRoutingProfile: t.procedure
    .input(
      z.object({
        UserId: z.string(),
        InstanceId: z.string().min(1).max(100),
        RoutingProfileId: z
          .string()
          .meta({ description: 'The identifier of the routing profile for the user.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersInstanceIdUserIdSecurityProfiles: t.procedure
    .input(
      z.object({
        UserId: z.string(),
        InstanceId: z.string().min(1).max(100),
        SecurityProfileIds: z
          .array(SecurityProfileIdSchema)
          .min(1)
          .max(10)
          .meta({ description: 'The identifiers of the security profiles for the user.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
