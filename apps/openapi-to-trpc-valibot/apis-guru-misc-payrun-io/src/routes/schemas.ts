import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LinkCollectionSchema } from '../components'

const t = initTRPC.create()

export const SchemasRouter = t.router({
  getSchemas: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSchemasDtoDataType: t.procedure
    .input(v.object({ DtoDataType: v.string() }))
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
