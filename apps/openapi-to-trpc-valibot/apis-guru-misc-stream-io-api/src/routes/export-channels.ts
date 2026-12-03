import { initTRPC, TRPCError } from '@trpc/server'
import {
  ExportChannelsRequestSchema,
  ExportChannelsResponseSchema,
  GetExportChannelsStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const exportChannelsRouter = t.router({
  postExportChannels: t.procedure
    .input(ExportChannelsRequestSchema)
    .output(ExportChannelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportChannelsId: t.procedure.output(GetExportChannelsStatusResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
