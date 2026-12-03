import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CommandSchema, CommandTypeSchema } from '../components'

const t = initTRPC.create()

export const commandsRouter = t.router({
  getCommands: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all: Schema.optionalKey(Schema.Boolean),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          groupId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          refresh: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CommandSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommands: t.procedure
    .input(Schema.toStandardSchemaV1(CommandSchema))
    .output(Schema.toStandardSchemaV1(CommandSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandsSend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CommandSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandsSend: t.procedure
    .input(Schema.toStandardSchemaV1(CommandSchema))
    .output(Schema.toStandardSchemaV1(CommandSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandsTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          protocol: Schema.optionalKey(Schema.String),
          textChannel: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CommandTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommandsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          attributes: Schema.optionalKey(Schema.Struct({})),
          description: Schema.optionalKey(Schema.String),
          deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommandSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
