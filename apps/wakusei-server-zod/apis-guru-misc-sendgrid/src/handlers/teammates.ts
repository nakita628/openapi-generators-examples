import { os } from '@orpc/server'
import * as z from 'zod'

export const getTeammates = os
  .route({
    method: 'GET',
    path: '/teammates',
    tags: ['Teammates'],
    summary: 'Retrieve all teammates',
    description:
      '**This endpoint allows you to retrieve a list of all current Teammates.**\n\nYou can limit the number of results returned using the `limit` query paramater. To return results from a specific Teammate, use the `offset` paramter. The Response Headers will include pagination info.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(500),
        )
        .default(500)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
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
            state: z.string().meta({ description: "(optional) Teammate's state" }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeammates = os
  .route({
    method: 'POST',
    path: '/teammates',
    tags: ['Teammates'],
    summary: 'Invite teammate',
    description:
      "**This endpoint allows you to invite a Teammate to your account via email.**\n\nYou can set a Teammate's initial permissions using the `scopes` array in the request body. Teammate's will receive a minimum set of scopes from Twilio SendGrid that are necessary for the Teammate to function.\n\n**Note:** A teammate invite will expire after 7 days, but you may resend the invitation at any time to reset the expiration date.",
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeammatesPending = os
  .route({
    method: 'GET',
    path: '/teammates/pending',
    tags: ['Teammates'],
    summary: 'Retrieve all pending teammates',
    description:
      '**This endpoint allows you to retrieve a list of all pending Teammate invitations.**\n\nEach teammate invitation is valid for 7 days. Users may resend the invitation to refresh the expiration date.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeammatesPendingToken = os
  .route({
    method: 'DELETE',
    path: '/teammates/pending/{token}',
    tags: ['Teammates'],
    summary: 'Delete pending teammate',
    description: '**This endpoint allows you to delete a pending teammate invite.**',
    successStatus: 204,
  })
  .input(z.object({ token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeammatesPendingTokenResend = os
  .route({
    method: 'POST',
    path: '/teammates/pending/{token}/resend',
    tags: ['Teammates'],
    summary: 'Resend teammate invite',
    description:
      '**This endpoint allows you to resend a Teammate invitation.**\n\nTeammate invitations will expire after 7 days. Resending an invitation will reset the expiration date.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeammatesUsername = os
  .route({
    method: 'GET',
    path: '/teammates/{username}',
    tags: ['Teammates'],
    summary: 'Retrieve specific teammate',
    description:
      '**This endpoint allows you to retrieve a specific Teammate by username.**\n\nYou can retrieve the username\'s for each of your Teammates using the "Retrieve all Teammates" endpoint.',
  })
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
      phone: z.string().meta({ description: "(optional) Teammate's phone number" }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeammatesUsername = os
  .route({
    method: 'DELETE',
    path: '/teammates/{username}',
    tags: ['Teammates'],
    summary: 'Delete teammate',
    description:
      '**This endpoint allows you to delete a teammate.**\n\n**Only the parent user or an admin teammate can delete another teammate.**',
    successStatus: 204,
  })
  .input(z.object({ username: z.string() }))
  .output(
    z.object({
      errors: z
        .array(z.object({ field: z.string().exactOptional(), message: z.string().exactOptional() }))
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeammatesUsername = os
  .route({
    method: 'PATCH',
    path: '/teammates/{username}',
    tags: ['Teammates'],
    summary: "Update teammate's permissions",
    description:
      '**This endpoint allows you to update a teammate’s permissions.**\n\nTo turn a teammate into an admin, the request body should contain an `is_admin` set to `true`. Otherwise, set `is_admin` to `false` and pass in all the scopes that a teammate should have.\n\n**Only the parent user or other admin teammates can update another teammate’s permissions.**\n\n**Admin users can only update permissions.**',
  })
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
      phone: z.string().meta({ description: "(optional) Teammate's phone number" }).exactOptional(),
      scopes: z.array(z.string()).meta({ description: 'Scopes given to teammate' }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
