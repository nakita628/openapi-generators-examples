import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateCommandRequestSchema,
  CreateCommandResponseSchema,
  DeleteCommandResponseSchema,
  GetCommandResponseSchema,
  ListCommandsResponseSchema,
  UpdateCommandRequestSchema,
  UpdateCommandResponseSchema,
} from '../components'

const t = initTRPC.create()

export const commandsRouter = t.router({
  getCommands: t.procedure
    .output(Schema.toStandardSchemaV1(ListCommandsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommands: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCommandRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCommandResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandsName: t.procedure
    .output(Schema.toStandardSchemaV1(GetCommandResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommandsName: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateCommandRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateCommandResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandsName: t.procedure
    .output(Schema.toStandardSchemaV1(DeleteCommandResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
