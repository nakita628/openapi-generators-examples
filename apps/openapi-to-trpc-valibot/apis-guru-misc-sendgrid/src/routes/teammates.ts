import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const teammatesRouter = t.router({
  getTeammates: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500)), 500),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeammates: t.procedure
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
            v.description(
              'Initial set of permissions to give to teammate if they accept the invite',
            ),
          ),
          token: v.pipe(v.string(), v.description('Token to identify invite')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeammatesPending: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeammatesPendingToken: t.procedure.input(v.object({ token: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTeammatesPendingTokenResend: t.procedure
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
            v.description(
              'Initial set of permissions to give to teammate if they accept the invite',
            ),
          ),
          token: v.pipe(v.string(), v.description('ID to identify invite')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeammatesUsername: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeammatesUsername: t.procedure
    .input(v.object({ username: v.string() }))
    .output(
      v.partial(
        v.object({
          errors: v.array(v.partial(v.object({ field: v.string(), message: v.string() }))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeammatesUsername: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
