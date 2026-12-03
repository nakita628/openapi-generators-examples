import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsResponseMetadataSchema, ObjsUserSchema } from '../components'

const t = initTRPC.create()

export const usersListRouter = t.router({
  getUsersList: t.procedure
    .input(
      v.partial(
        v.object({
          token: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          cursor: v.string(),
          include_locale: v.boolean(),
        }),
      ),
    )
    .output(
      v.pipe(
        v.strictObject({
          cache_ts: v.pipe(v.number(), v.integer()),
          members: v.pipe(
            v.array(ObjsUserSchema),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          ok: DefsOkTrueSchema,
          response_metadata: v.optional(ObjsResponseMetadataSchema),
        }),
        v.description('Schema for successful response from users.list method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
