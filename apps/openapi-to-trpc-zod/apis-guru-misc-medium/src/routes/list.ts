import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const listRouter = t.router({
  getListListId: t.procedure
    .input(z.object({ list_id: z.string().meta({ examples: ['38f9e0f9bea6'] }) }))
    .output(
      z.object({
        author: z
          .string()
          .meta({ description: '`user_id` of the author', examples: ['1985b61817c3'] })
          .exactOptional(),
        claps: z
          .int32()
          .meta({ examples: [48] })
          .exactOptional(),
        count: z
          .int32()
          .meta({ description: 'Number of articles in the list', examples: [18] })
          .exactOptional(),
        created_at: z
          .string()
          .meta({ examples: ['2023-03-12 06:46:46'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            examples: ['Collections of all the articles and resources related to Medium API'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['38f9e0f9bea6'] })
          .exactOptional(),
        last_item_inserted_at: z
          .string()
          .meta({ examples: ['2023-03-12 06:53:02'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Medium API'] })
          .exactOptional(),
        responses_count: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        thumbnail: z
          .string()
          .meta({
            description: 'Image URL',
            examples: ['https://miro.medium.com/0*8f634a2860234802375db89fbfcccb5cc717f3fd.jpeg'],
          })
          .exactOptional(),
        voters: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListListIdArticles: t.procedure
    .input(z.object({ list_id: z.string().meta({ examples: ['38f9e0f9bea6'] }) }))
    .output(
      z.object({
        id: z
          .string()
          .meta({ examples: ['38f9e0f9bea6'] })
          .exactOptional(),
        list_articles: z.array(z.string().meta({ examples: ['90a01549d8db'] })).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListListIdResponses: t.procedure
    .input(z.object({ list_id: z.string().meta({ examples: ['38f9e0f9bea6'] }) }))
    .output(
      z.object({
        id: z
          .string()
          .meta({ examples: ['38f9e0f9bea6'] })
          .exactOptional(),
        responses: z.array(z.string().meta({ examples: ['f31a257b42e8'] })).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
