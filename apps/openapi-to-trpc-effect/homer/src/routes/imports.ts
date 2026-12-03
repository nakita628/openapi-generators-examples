import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportResponseSchema } from '../components'

const t = initTRPC.create()

export const importsRouter = t.router({
  postImportsPcap: t.procedure
    .output(Schema.toStandardSchemaV1(ImportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
