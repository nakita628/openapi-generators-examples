import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(Schema.toStandardSchemaV1(UserSchema))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          administrator: Schema.optionalKey(Schema.Boolean),
          attributes: Schema.optionalKey(Schema.Struct({})),
          coordinateFormat: Schema.optionalKey(Schema.String),
          deviceLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          deviceReadonly: Schema.optionalKey(Schema.Boolean),
          disabled: Schema.optionalKey(Schema.Boolean),
          email: Schema.optionalKey(Schema.String),
          expirationTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' }),
          ),
          latitude: Schema.optionalKey(Schema.Number),
          limitCommands: Schema.optionalKey(Schema.Boolean),
          longitude: Schema.optionalKey(Schema.Number),
          map: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          phone: Schema.optionalKey(Schema.String),
          poiLayer: Schema.optionalKey(Schema.String),
          readonly: Schema.optionalKey(Schema.Boolean),
          twelveHourFormat: Schema.optionalKey(Schema.Boolean),
          userLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          zoom: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
