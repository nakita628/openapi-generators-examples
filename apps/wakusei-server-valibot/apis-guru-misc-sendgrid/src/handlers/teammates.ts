import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(500),
            ),
            '500',
          ),
          v.metadata({ default: 500 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.array(
          v.partial(
            v.object({
              address: v.pipe(v.string(), v.description("(optional) Teammate's address")),
              address2: v.pipe(v.string(), v.description("(optional) Teammate's address")),
              city: v.pipe(v.string(), v.description("(optional) Teammate's city")),
              country: v.pipe(v.string(), v.description("(optional) Teammate's country")),
              email: v.pipe(v.string(), v.description("Teammate's email")),
              first_name: v.pipe(v.string(), v.description("Teammate's first name")),
              is_admin: v.pipe(
                v.boolean(),
                v.description('Set to true if teammate has admin privileges'),
              ),
              last_name: v.pipe(v.string(), v.description("Teammate's last name")),
              phone: v.pipe(v.string(), v.description("(optional) Teammate's phone number")),
              state: v.pipe(v.string(), v.description("(optional) Teammate's state")),
              user_type: v.pipe(
                v.picklist(['admin', 'owner', 'teammate']),
                v.description(
                  'Indicate the type of user: owner user, teammate admin user, or normal teammate',
                ),
              ),
              username: v.pipe(v.string(), v.description("Teammate's username")),
              website: v.pipe(v.string(), v.description("(optional) Teammate's website")),
              zip: v.pipe(v.string(), v.description("(optional) Teammate's zip")),
            }),
          ),
        ),
      }),
    ),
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
    v.pipe(
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.regex(/^.*@.*\..*/), v.minCodePoints(5), v.maxCodePoints(255)),
          v.description("New teammate's email"),
        ),
        is_admin: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Set to true if teammate should be an admin user'),
        ),
        scopes: v.pipe(
          v.array(v.string()),
          v.description(
            'Set to specify list of scopes that teammate should have. Should be empty if teammate is an admin.',
          ),
        ),
      }),
      v.metadata({
        examples: [
          {
            email: 'teammate1@example.com',
            is_admin: false,
            scopes: ['user.profile.read', 'user.profile.update'],
          },
        ],
      }),
    ),
  )
  .output(
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.description("Teammate's email address")),
        is_admin: v.pipe(
          v.boolean(),
          v.description('Set to true if teammate should have admin privileges'),
        ),
        scopes: v.pipe(
          v.array(v.any()),
          v.description('Initial set of permissions to give to teammate if they accept the invite'),
        ),
        token: v.pipe(v.string(), v.description('Token to identify invite')),
      }),
    ),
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
    v.partial(
      v.object({
        result: v.array(
          v.partial(
            v.object({
              email: v.pipe(
                v.string(),
                v.description('Email address teammate invite will be sent to'),
              ),
              expiration_date: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'timestamp indicates when invite will expire. Expiration is 7 days after invite creation',
                ),
              ),
              is_admin: v.pipe(
                v.boolean(),
                v.description(
                  'Set to true to indicate teammate should have the same set of permissions as parent user',
                ),
              ),
              scopes: v.pipe(
                v.array(v.string()),
                v.description('List of permissions to give teammate if they accept'),
              ),
              token: v.pipe(v.string(), v.description('Invitation token used to identify user')),
            }),
          ),
        ),
      }),
    ),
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
  .input(v.object({ token: v.string() }))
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
  .input(v.object({ token: v.string() }))
  .output(
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.description("Teammate's email address")),
        is_admin: v.pipe(
          v.boolean(),
          v.description('Set to true if teammate should have admin privileges'),
        ),
        scopes: v.pipe(
          v.array(v.string()),
          v.description('Initial set of permissions to give to teammate if they accept the invite'),
        ),
        token: v.pipe(v.string(), v.description('ID to identify invite')),
      }),
    ),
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
  .input(v.object({ username: v.string() }))
  .output(
    v.partial(
      v.object({
        address: v.pipe(v.string(), v.description("(optional) Teammate's address")),
        address2: v.pipe(v.string(), v.description("(optional) Teammate's address")),
        city: v.pipe(v.string(), v.description("(optional) Teammate's city")),
        country: v.pipe(v.string(), v.description("(optional) Teammate's country")),
        email: v.pipe(v.string(), v.description("Teammate's email")),
        first_name: v.pipe(v.string(), v.description("Teammate's first name")),
        is_admin: v.pipe(
          v.boolean(),
          v.description('Set to true if teammate has admin privileges'),
        ),
        last_name: v.pipe(v.string(), v.description("Teammate's last name")),
        phone: v.pipe(v.string(), v.description("(optional) Teammate's phone number")),
        scopes: v.pipe(v.array(v.any()), v.description('Scopes associated to teammate')),
        state: v.pipe(v.string(), v.description("(optional) Teammate's state")),
        user_type: v.pipe(
          v.picklist(['admin', 'owner', 'teammate']),
          v.description(
            'Indicate the type of user: account owner, teammate admin user, or normal teammate',
          ),
        ),
        username: v.pipe(v.string(), v.description("Teammate's username")),
        website: v.pipe(v.string(), v.description("(optional) Teammate's website")),
        zip: v.pipe(v.string(), v.description("(optional) Teammate's zip")),
      }),
    ),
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
  .input(v.object({ username: v.string() }))
  .output(
    v.partial(
      v.object({
        errors: v.array(v.partial(v.object({ field: v.string(), message: v.string() }))),
      }),
    ),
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
    v.object({
      username: v.string(),
      is_admin: v.pipe(
        v.boolean(),
        v.description(
          'Set to True if this teammate should be promoted to an admin user. If True, scopes should be an empty array.',
        ),
      ),
      scopes: v.pipe(
        v.array(v.string()),
        v.description(
          'Provide list of scopes that should be given to teammate. If specifying list of scopes, is_admin should be set to False.',
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        address: v.pipe(v.string(), v.description("(optional) Teammate's address")),
        address2: v.pipe(v.string(), v.description("(optional) Teammate's address")),
        city: v.pipe(v.string(), v.description("(optional) Teammate's city")),
        country: v.pipe(v.string(), v.description("(optional) Teammate's country")),
        email: v.pipe(v.string(), v.description("Teammate's email address")),
        first_name: v.pipe(v.string(), v.description("Teammate's first name")),
        is_admin: v.pipe(
          v.boolean(),
          v.description('Set to true if teammate has admin priveleges'),
        ),
        last_name: v.pipe(v.string(), v.description("Teammate's last name")),
        phone: v.pipe(v.string(), v.description("(optional) Teammate's phone number")),
        scopes: v.pipe(v.array(v.string()), v.description('Scopes given to teammate')),
        state: v.pipe(v.string(), v.description("(optional) Teammate's state")),
        user_type: v.pipe(
          v.picklist(['admin', 'owner', 'teammate']),
          v.description(
            'Indicate the type of user: owner user, teammate admin user, or normal teammate',
          ),
        ),
        username: v.pipe(v.string(), v.description("Teammate's username")),
        website: v.pipe(v.string(), v.description("(optional) Teammate's website")),
        zip: v.pipe(v.string(), v.description("(optional) Teammate's zip")),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
