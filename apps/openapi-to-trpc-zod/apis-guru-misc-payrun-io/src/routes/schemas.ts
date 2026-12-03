import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LinkCollectionSchema } from '../components'

const t = initTRPC.create()

export const SchemasRouter = t.router({
  getSchemas: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSchemasDtoDataType: t.procedure
    .input(z.object({ DtoDataType: z.string() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
