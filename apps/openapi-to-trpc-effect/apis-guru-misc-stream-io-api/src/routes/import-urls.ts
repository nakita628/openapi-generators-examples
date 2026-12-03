import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateImportURLRequestSchema, CreateImportURLResponseSchema } from '../components'

const t = initTRPC.create()

export const importUrlsRouter = t.router({
  postImportUrls: t.procedure
    .input(Schema.toStandardSchemaV1(CreateImportURLRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateImportURLResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
