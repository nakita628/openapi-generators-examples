import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const teammatesRouter = t.router({
  getTeammates: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(500).default(500).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .array(
            z.object({
              address: z
                .string()
                .meta({ description: "(optional) Teammate's address" })
                .exactOptional(),
              address2: z
                .string()
                .meta({ description: "(optional) Teammate's address" })
                .exactOptional(),
              city: z.string().meta({ description: "(optional) Teammate's city" }).exactOptional(),
              country: z
                .string()
                .meta({ description: "(optional) Teammate's country" })
                .exactOptional(),
              email: z.string().meta({ description: "Teammate's email" }).exactOptional(),
              first_name: z.string().meta({ description: "Teammate's first name" }).exactOptional(),
              is_admin: z
                .boolean()
                .meta({ description: 'Set to true if teammate has admin privileges' })
                .exactOptional(),
              last_name: z.string().meta({ description: "Teammate's last name" }).exactOptional(),
              phone: z
                .string()
                .meta({ description: "(optional) Teammate's phone number" })
                .exactOptional(),
              state: z
                .string()
                .meta({ description: "(optional) Teammate's state" })
                .exactOptional(),
              user_type: z
                .enum(['admin', 'owner', 'teammate'])
                .meta({
                  description:
                    'Indicate the type of user: owner user, teammate admin user, or normal teammate',
                })
                .exactOptional(),
              username: z.string().meta({ description: "Teammate's username" }).exactOptional(),
              website: z
                .string()
                .meta({ description: "(optional) Teammate's website" })
                .exactOptional(),
              zip: z.string().meta({ description: "(optional) Teammate's zip" }).exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeammates: t.procedure
    .input(
      z
        .object({
          email: z
            .string()
            .regex(/^.*@.*\..*/)
            .min(5)
            .max(255)
            .meta({ description: "New teammate's email" }),
          is_admin: z
            .boolean()
            .default(false)
            .meta({ description: 'Set to true if teammate should be an admin user' }),
          scopes: z
            .array(z.string())
            .meta({
              description:
                'Set to specify list of scopes that teammate should have. Should be empty if teammate is an admin.',
            }),
        })
        .meta({
          examples: [
            {
              email: 'teammate1@example.com',
              is_admin: false,
              scopes: ['user.profile.read', 'user.profile.update'],
            },
          ],
        }),
    )
    .output(
      z.object({
        email: z.string().meta({ description: "Teammate's email address" }).exactOptional(),
        is_admin: z
          .boolean()
          .meta({ description: 'Set to true if teammate should have admin privileges' })
          .exactOptional(),
        scopes: z
          .array(z.any())
          .meta({
            description: 'Initial set of permissions to give to teammate if they accept the invite',
          })
          .exactOptional(),
        token: z.string().meta({ description: 'Token to identify invite' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeammatesPending: t.procedure
    .output(
      z.object({
        result: z
          .array(
            z.object({
              email: z
                .string()
                .meta({ description: 'Email address teammate invite will be sent to' })
                .exactOptional(),
              expiration_date: z
                .int()
                .meta({
                  description:
                    'timestamp indicates when invite will expire. Expiration is 7 days after invite creation',
                })
                .exactOptional(),
              is_admin: z
                .boolean()
                .meta({
                  description:
                    'Set to true to indicate teammate should have the same set of permissions as parent user',
                })
                .exactOptional(),
              scopes: z
                .array(z.string())
                .meta({ description: 'List of permissions to give teammate if they accept' })
                .exactOptional(),
              token: z
                .string()
                .meta({ description: 'Invitation token used to identify user' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeammatesPendingToken: t.procedure.input(z.object({ token: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTeammatesPendingTokenResend: t.procedure
    .input(z.object({ token: z.string() }))
    .output(
      z.object({
        email: z.string().meta({ description: "Teammate's email address" }).exactOptional(),
        is_admin: z
          .boolean()
          .meta({ description: 'Set to true if teammate should have admin privileges' })
          .exactOptional(),
        scopes: z
          .array(z.string())
          .meta({
            description: 'Initial set of permissions to give to teammate if they accept the invite',
          })
          .exactOptional(),
        token: z.string().meta({ description: 'ID to identify invite' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeammatesUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(
      z.object({
        address: z.string().meta({ description: "(optional) Teammate's address" }).exactOptional(),
        address2: z.string().meta({ description: "(optional) Teammate's address" }).exactOptional(),
        city: z.string().meta({ description: "(optional) Teammate's city" }).exactOptional(),
        country: z.string().meta({ description: "(optional) Teammate's country" }).exactOptional(),
        email: z.string().meta({ description: "Teammate's email" }).exactOptional(),
        first_name: z.string().meta({ description: "Teammate's first name" }).exactOptional(),
        is_admin: z
          .boolean()
          .meta({ description: 'Set to true if teammate has admin privileges' })
          .exactOptional(),
        last_name: z.string().meta({ description: "Teammate's last name" }).exactOptional(),
        phone: z
          .string()
          .meta({ description: "(optional) Teammate's phone number" })
          .exactOptional(),
        scopes: z
          .array(z.any())
          .meta({ description: 'Scopes associated to teammate' })
          .exactOptional(),
        state: z.string().meta({ description: "(optional) Teammate's state" }).exactOptional(),
        user_type: z
          .enum(['admin', 'owner', 'teammate'])
          .meta({
            description:
              'Indicate the type of user: account owner, teammate admin user, or normal teammate',
          })
          .exactOptional(),
        username: z.string().meta({ description: "Teammate's username" }).exactOptional(),
        website: z.string().meta({ description: "(optional) Teammate's website" }).exactOptional(),
        zip: z.string().meta({ description: "(optional) Teammate's zip" }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeammatesUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(
      z.object({
        errors: z
          .array(
            z.object({ field: z.string().exactOptional(), message: z.string().exactOptional() }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeammatesUsername: t.procedure
    .input(
      z.object({
        username: z.string(),
        is_admin: z
          .boolean()
          .meta({
            description:
              'Set to True if this teammate should be promoted to an admin user. If True, scopes should be an empty array.',
          }),
        scopes: z
          .array(z.string())
          .meta({
            description:
              'Provide list of scopes that should be given to teammate. If specifying list of scopes, is_admin should be set to False.',
          }),
      }),
    )
    .output(
      z.object({
        address: z.string().meta({ description: "(optional) Teammate's address" }).exactOptional(),
        address2: z.string().meta({ description: "(optional) Teammate's address" }).exactOptional(),
        city: z.string().meta({ description: "(optional) Teammate's city" }).exactOptional(),
        country: z.string().meta({ description: "(optional) Teammate's country" }).exactOptional(),
        email: z.string().meta({ description: "Teammate's email address" }).exactOptional(),
        first_name: z.string().meta({ description: "Teammate's first name" }).exactOptional(),
        is_admin: z
          .boolean()
          .meta({ description: 'Set to true if teammate has admin priveleges' })
          .exactOptional(),
        last_name: z.string().meta({ description: "Teammate's last name" }).exactOptional(),
        phone: z
          .string()
          .meta({ description: "(optional) Teammate's phone number" })
          .exactOptional(),
        scopes: z
          .array(z.string())
          .meta({ description: 'Scopes given to teammate' })
          .exactOptional(),
        state: z.string().meta({ description: "(optional) Teammate's state" }).exactOptional(),
        user_type: z
          .enum(['admin', 'owner', 'teammate'])
          .meta({
            description:
              'Indicate the type of user: owner user, teammate admin user, or normal teammate',
          })
          .exactOptional(),
        username: z.string().meta({ description: "Teammate's username" }).exactOptional(),
        website: z.string().meta({ description: "(optional) Teammate's website" }).exactOptional(),
        zip: z.string().meta({ description: "(optional) Teammate's zip" }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
