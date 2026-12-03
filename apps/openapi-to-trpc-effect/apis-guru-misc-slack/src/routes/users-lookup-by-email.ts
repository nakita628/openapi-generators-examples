import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, ObjsUserSchema } from '../components'

const t = initTRPC.create()

export const usersLookupByEmailRouter = t.router({
  getUsersLookupByEmail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String, email: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ok: DefsOkTrueSchema, user: ObjsUserSchema }).annotate({
          description: 'Schema for successful response from users.lookupByEmail method',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
