import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CommandSchema, CommandTypeSchema } from '../components'

const t = initTRPC.create()

export const commandsRouter = t.router({
  getCommands: t.procedure
    .input(
      v.partial(
        v.object({
          all: v.boolean(),
          userId: v.pipe(v.number(), v.integer()),
          deviceId: v.pipe(v.number(), v.integer()),
          groupId: v.pipe(v.number(), v.integer()),
          refresh: v.boolean(),
        }),
      ),
    )
    .output(v.array(CommandSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommands: t.procedure
    .input(CommandSchema)
    .output(CommandSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandsSend: t.procedure
    .input(v.partial(v.object({ deviceId: v.pipe(v.number(), v.integer()) })))
    .output(v.array(CommandSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandsSend: t.procedure
    .input(CommandSchema)
    .output(CommandSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandsTypes: t.procedure
    .input(
      v.partial(
        v.object({
          deviceId: v.pipe(v.number(), v.integer()),
          protocol: v.string(),
          textChannel: v.boolean(),
        }),
      ),
    )
    .output(v.array(CommandTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommandsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        attributes: v.optional(v.partial(v.object({}))),
        description: v.optional(v.string()),
        deviceId: v.optional(v.pipe(v.number(), v.integer())),
        type: v.optional(v.string()),
      }),
    )
    .output(CommandSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
