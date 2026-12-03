import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, ObjsUserProfileSchema } from '../components'

const t = initTRPC.create()

export const usersProfileSetRouter = t.router({
  postUsersProfileSet: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            email_pending: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ),
            ok: DefsOkTrueSchema,
            profile: ObjsUserProfileSchema,
            username: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['email_pending', 'ok', 'profile', 'username'].includes(key),
              ),
            ),
          )
          .annotate({
            description: 'Schema for successful response from users.profile.set method',
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
