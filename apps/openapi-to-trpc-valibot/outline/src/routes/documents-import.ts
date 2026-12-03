import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsImportRouter = t.router({
  postDocumentsImport: t.procedure
    .output(v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
