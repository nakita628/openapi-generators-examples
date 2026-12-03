import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const teammatesRouter = t.router({
  getTeammates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(500))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                address: Schema.optionalKey(
                  Schema.String.annotate({ description: "(optional) Teammate's address" }),
                ),
                address2: Schema.optionalKey(
                  Schema.String.annotate({ description: "(optional) Teammate's address" }),
                ),
                city: Schema.optionalKey(
                  Schema.String.annotate({ description: "(optional) Teammate's city" }),
                ),
                country: Schema.optionalKey(
                  Schema.String.annotate({ description: "(optional) Teammate's country" }),
                ),
                email: Schema.optionalKey(
                  Schema.String.annotate({ description: "Teammate's email" }),
                ),
                first_name: Schema.optionalKey(
                  Schema.String.annotate({ description: "Teammate's first name" }),
                ),
                is_admin: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Set to true if teammate has admin privileges',
                  }),
                ),
                last_name: Schema.optionalKey(
                  Schema.String.annotate({ description: "Teammate's last name" }),
                ),
                phone: Schema.optionalKey(
                  Schema.String.annotate({ description: "(optional) Teammate's phone number" }),
                ),
                state: Schema.optionalKey(
                  Schema.String.annotate({ description: "(optional) Teammate's state" }),
                ),
                user_type: Schema.optionalKey(
                  Schema.Literals(['admin', 'owner', 'teammate']).annotate({
                    description:
                      'Indicate the type of user: owner user, teammate admin user, or normal teammate',
                  }),
                ),
                username: Schema.optionalKey(
                  Schema.String.annotate({ description: "Teammate's username" }),
                ),
                website: Schema.optionalKey(
                  Schema.String.annotate({ description: "(optional) Teammate's website" }),
                ),
                zip: Schema.optionalKey(
                  Schema.String.annotate({ description: "(optional) Teammate's zip" }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^.*@.*\..*/),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: "New teammate's email" }),
          is_admin: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { description: 'Set to true if teammate should be an admin user' },
          ),
          scopes: Schema.Array(Schema.String).annotate({
            description:
              'Set to specify list of scopes that teammate should have. Should be empty if teammate is an admin.',
          }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ description: "Teammate's email address" }),
          ),
          is_admin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set to true if teammate should have admin privileges',
            }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'Initial set of permissions to give to teammate if they accept the invite',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({ description: 'Token to identify invite' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeammatesPending: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Email address teammate invite will be sent to',
                  }),
                ),
                expiration_date: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'timestamp indicates when invite will expire. Expiration is 7 days after invite creation',
                  }),
                ),
                is_admin: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Set to true to indicate teammate should have the same set of permissions as parent user',
                  }),
                ),
                scopes: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'List of permissions to give teammate if they accept',
                  }),
                ),
                token: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Invitation token used to identify user' }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeammatesPendingToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeammatesPendingTokenResend: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ description: "Teammate's email address" }),
          ),
          is_admin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set to true if teammate should have admin privileges',
            }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Initial set of permissions to give to teammate if they accept the invite',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID to identify invite' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeammatesUsername: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.String.annotate({ description: "(optional) Teammate's address" }),
          ),
          address2: Schema.optionalKey(
            Schema.String.annotate({ description: "(optional) Teammate's address" }),
          ),
          city: Schema.optionalKey(
            Schema.String.annotate({ description: "(optional) Teammate's city" }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({ description: "(optional) Teammate's country" }),
          ),
          email: Schema.optionalKey(Schema.String.annotate({ description: "Teammate's email" })),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ description: "Teammate's first name" }),
          ),
          is_admin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set to true if teammate has admin privileges',
            }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.annotate({ description: "Teammate's last name" }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({ description: "(optional) Teammate's phone number" }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ description: 'Scopes associated to teammate' }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({ description: "(optional) Teammate's state" }),
          ),
          user_type: Schema.optionalKey(
            Schema.Literals(['admin', 'owner', 'teammate']).annotate({
              description:
                'Indicate the type of user: account owner, teammate admin user, or normal teammate',
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({ description: "Teammate's username" }),
          ),
          website: Schema.optionalKey(
            Schema.String.annotate({ description: "(optional) Teammate's website" }),
          ),
          zip: Schema.optionalKey(
            Schema.String.annotate({ description: "(optional) Teammate's zip" }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeammatesUsername: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                field: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeammatesUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          is_admin: Schema.Boolean.annotate({
            description:
              'Set to True if this teammate should be promoted to an admin user. If True, scopes should be an empty array.',
          }),
          scopes: Schema.Array(Schema.String).annotate({
            description:
              'Provide list of scopes that should be given to teammate. If specifying list of scopes, is_admin should be set to False.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.String.annotate({ description: "(optional) Teammate's address" }),
          ),
          address2: Schema.optionalKey(
            Schema.String.annotate({ description: "(optional) Teammate's address" }),
          ),
          city: Schema.optionalKey(
            Schema.String.annotate({ description: "(optional) Teammate's city" }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({ description: "(optional) Teammate's country" }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: "Teammate's email address" }),
          ),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ description: "Teammate's first name" }),
          ),
          is_admin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set to true if teammate has admin priveleges',
            }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.annotate({ description: "Teammate's last name" }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({ description: "(optional) Teammate's phone number" }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Scopes given to teammate' }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({ description: "(optional) Teammate's state" }),
          ),
          user_type: Schema.optionalKey(
            Schema.Literals(['admin', 'owner', 'teammate']).annotate({
              description:
                'Indicate the type of user: owner user, teammate admin user, or normal teammate',
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({ description: "Teammate's username" }),
          ),
          website: Schema.optionalKey(
            Schema.String.annotate({ description: "(optional) Teammate's website" }),
          ),
          zip: Schema.optionalKey(
            Schema.String.annotate({ description: "(optional) Teammate's zip" }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
