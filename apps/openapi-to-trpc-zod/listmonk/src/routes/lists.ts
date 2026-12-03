import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListSchema, NewListSchema } from '../components'

const t = initTRPC.create()

export const listsRouter = t.router({
  getLists: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        per_page: z
          .xor([
            z.int().meta({ description: 'Number of items to return per page' }),
            z.literal('all').meta({ description: 'Return all results without pagination' }),
          ])
          .exactOptional(),
        query: z.string().exactOptional(),
        order_by: z.enum(['name', 'status', 'created_at', 'updated_at']).exactOptional(),
        order: z.enum(['ASC', 'DESC']).exactOptional(),
        minimal: z.boolean().exactOptional(),
        tag: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            results: z.array(ListSchema).exactOptional(),
            total: z.int().exactOptional(),
            per_page: z.int().exactOptional(),
            page: z.int().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLists: t.procedure
    .input(NewListSchema)
    .output(z.object({ data: ListSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListId: t.procedure
    .input(z.object({ list_id: z.int() }))
    .output(z.object({ data: ListSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsListId: t.procedure
    .input(
      z.object({
        list_id: z.int(),
        id: z.int().exactOptional(),
        created_at: z.string().exactOptional(),
        updated_at: z.string().exactOptional(),
        uuid: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        optin: z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        subscriber_count: z.int().exactOptional(),
        description: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: ListSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteListsListId: t.procedure
    .input(z.object({ list_id: z.int() }))
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
