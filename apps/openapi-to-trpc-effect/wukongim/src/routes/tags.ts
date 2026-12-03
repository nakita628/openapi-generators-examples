import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagResponseSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TagResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
