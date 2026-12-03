import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetLogsSchema, UpdateStderrLogsSchema } from '../components'

const t = initTRPC.create()

export const logsRouter = t.router({
  postLogsStderr: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateStderrLogsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLogsStream: t.procedure
    .input(Schema.toStandardSchemaV1(GetLogsSchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLogsStream: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
