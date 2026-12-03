import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { Example16Schema, TestInternetDownloadSpeedRequestSchema } from '../components'

const t = initTRPC.create()

export const testInternetDownloadSpeedRouter = t.router({
  postTestInternetDownloadSpeed: t.procedure
    .input(Schema.toStandardSchemaV1(TestInternetDownloadSpeedRequestSchema))
    .output(Schema.toStandardSchemaV1(Example16Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
