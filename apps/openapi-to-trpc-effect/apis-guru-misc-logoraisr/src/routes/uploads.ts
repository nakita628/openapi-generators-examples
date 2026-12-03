import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FileResponseSchema } from '../components'

const t = initTRPC.create()

export const uploadsRouter = t.router({
  postUploads: t.procedure.output(Schema.toStandardSchemaV1(FileResponseSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
