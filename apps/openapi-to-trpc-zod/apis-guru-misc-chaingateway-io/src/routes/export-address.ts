import { initTRPC, TRPCError } from '@trpc/server'
import { ExportAddressRequestSchema, ExportAddressSchema } from '../components'

const t = initTRPC.create()

export const exportAddressRouter = t.router({
  postExportAddress: t.procedure
    .input(ExportAddressRequestSchema)
    .output(ExportAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
