import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(v.partial(v.object({ userId: v.string() })))
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(UserSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        administrator: v.optional(v.boolean()),
        attributes: v.optional(v.partial(v.object({}))),
        coordinateFormat: v.optional(v.string()),
        deviceLimit: v.optional(v.pipe(v.number(), v.integer())),
        deviceReadonly: v.optional(v.boolean()),
        disabled: v.optional(v.boolean()),
        email: v.optional(v.string()),
        expirationTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
          ),
        ),
        latitude: v.optional(v.number()),
        limitCommands: v.optional(v.boolean()),
        longitude: v.optional(v.number()),
        map: v.optional(v.string()),
        name: v.optional(v.string()),
        password: v.optional(v.string()),
        phone: v.optional(v.string()),
        poiLayer: v.optional(v.string()),
        readonly: v.optional(v.boolean()),
        twelveHourFormat: v.optional(v.boolean()),
        userLimit: v.optional(v.pipe(v.number(), v.integer())),
        zoom: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
