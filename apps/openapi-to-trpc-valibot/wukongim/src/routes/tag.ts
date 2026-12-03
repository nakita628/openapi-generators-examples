import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SuccessResponseSchema, TagRemoveRequestSchema, TagResponseSchema } from '../components'

const t = initTRPC.create()

export const tagRouter = t.router({
  getTag: t.procedure
    .input(v.object({ tag: v.string() }))
    .output(TagResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagRemove: t.procedure
    .input(TagRemoveRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
