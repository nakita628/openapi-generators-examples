import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PolicySchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersUpdateRouter = t.router({
  postUsersUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          language: Schema.optionalKey(Schema.String),
          avatarUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          preferences: Schema.optionalKey(
            Schema.Struct({
              sidebarSectionOrder: Schema.optionalKey(
                Schema.Array(Schema.Literals(['starred', 'shared', 'collections'])).annotate({
                  description:
                    'The order in which the top-level sections appear in the sidebar of the app UI.',
                }),
              ),
            }).annotate({
              description:
                'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(UserSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
