import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CommentSchema, PaginationMetaSchema, ReadCommentSchema } from '../components'

const t = initTRPC.create()

export const commentsRouter = t.router({
  getComments: t.procedure
    .input(
      v.object({
        'filter[comment_record_type]': v.pipe(
          v.string(),
          v.metadata({ examples: ['sub_number_order'] }),
        ),
        'filter[comment_record_id]': v.pipe(
          v.string(),
          v.metadata({ examples: ['8ffb3622-7c6b-4ccc-b65f-7a3dc0099576'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CommentSchema), meta: PaginationMetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postComments: t.procedure
    .input(CommentSchema)
    .output(v.partial(v.object({ data: v.intersect([CommentSchema, v.object({})]) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommentsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: v.intersect([CommentSchema, v.object({})]) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommentsIdRead: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: v.intersect([ReadCommentSchema, v.object({})]) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
