import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExportUsersRequestSchema, ExportUsersResponseSchema } from '../components'

const t = initTRPC.create()

export const exportRouter = t.router({
  postExportUsers: t.procedure
    .input(Schema.toStandardSchemaV1(ExportUsersRequestSchema))
    .output(Schema.toStandardSchemaV1(ExportUsersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
