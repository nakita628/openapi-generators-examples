import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ExportChannelsRequestSchema,
  ExportChannelsResponseSchema,
  GetExportChannelsStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const exportChannelsRouter = t.router({
  postExportChannels: t.procedure
    .input(Schema.toStandardSchemaV1(ExportChannelsRequestSchema))
    .output(Schema.toStandardSchemaV1(ExportChannelsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportChannelsId: t.procedure
    .output(Schema.toStandardSchemaV1(GetExportChannelsStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
