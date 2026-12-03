import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PortainerTagSchema, TagsTagCreatePayloadSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure.output(v.array(PortainerTagSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTags: t.procedure
    .input(TagsTagCreatePayloadSchema)
    .output(PortainerTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
