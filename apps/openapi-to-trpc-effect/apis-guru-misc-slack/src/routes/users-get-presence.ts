import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const usersGetPresenceRouter = t.router({
  getUsersGetPresence: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String, user: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auto_away: Schema.optionalKey(Schema.Boolean),
          connection_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          last_activity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          manual_away: Schema.optionalKey(Schema.Boolean),
          ok: DefsOkTrueSchema,
          online: Schema.optionalKey(Schema.Boolean),
          presence: Schema.String,
        }).annotate({
          description:
            'Generated from users.getPresence with shasum e7251aec575d8863f9e0eb38663ae9dc26655f65',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
