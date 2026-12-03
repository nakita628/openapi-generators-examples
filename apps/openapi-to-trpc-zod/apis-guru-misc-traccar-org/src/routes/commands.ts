import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CommandSchema, CommandTypeSchema } from '../components'

const t = initTRPC.create()

export const commandsRouter = t.router({
  getCommands: t.procedure
    .input(
      z.object({
        all: z.boolean().exactOptional(),
        userId: z.int().exactOptional(),
        deviceId: z.int().exactOptional(),
        groupId: z.int().exactOptional(),
        refresh: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(CommandSchema))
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
    .input(z.object({ deviceId: z.int().exactOptional() }))
    .output(z.array(CommandSchema))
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
      z.object({
        deviceId: z.int().exactOptional(),
        protocol: z.string().exactOptional(),
        textChannel: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(CommandTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommandsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        attributes: z.object({}).exactOptional(),
        description: z.string().exactOptional(),
        deviceId: z.int().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(CommandSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
