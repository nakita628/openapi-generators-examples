import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CommentSchema, PaginationMetaSchema, ReadCommentSchema } from '../components'

const t = initTRPC.create()

export const commentsRouter = t.router({
  getComments: t.procedure
    .input(
      z.object({
        'filter[comment_record_type]': z.string().meta({ examples: ['sub_number_order'] }),
        'filter[comment_record_id]': z
          .string()
          .meta({ examples: ['8ffb3622-7c6b-4ccc-b65f-7a3dc0099576'] }),
      }),
    )
    .output(
      z.object({
        data: z.array(CommentSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postComments: t.procedure
    .input(CommentSchema)
    .output(z.object({ data: z.intersection(CommentSchema, z.object({})).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommentsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: z.intersection(CommentSchema, z.object({})).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommentsIdRead: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: z.intersection(ReadCommentSchema, z.object({})).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
