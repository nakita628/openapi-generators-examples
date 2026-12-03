import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PortainerTagSchema, TagsTagCreatePayloadSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure.output(z.array(PortainerTagSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTags: t.procedure
    .input(TagsTagCreatePayloadSchema)
    .output(PortainerTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
