import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListSchema, NewListSchema } from '../components'

const t = initTRPC.create()

export const listsRouter = t.router({
  getLists: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          per_page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of items to return per page'),
            ),
            v.pipe(v.literal('all'), v.description('Return all results without pagination')),
          ]),
          query: v.string(),
          order_by: v.picklist(['name', 'status', 'created_at', 'updated_at']),
          order: v.picklist(['ASC', 'DESC']),
          minimal: v.boolean(),
          tag: v.array(v.string()),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              results: v.array(ListSchema),
              total: v.pipe(v.number(), v.integer()),
              per_page: v.pipe(v.number(), v.integer()),
              page: v.pipe(v.number(), v.integer()),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLists: t.procedure
    .input(NewListSchema)
    .output(v.partial(v.object({ data: ListSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListId: t.procedure
    .input(v.object({ list_id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: ListSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsListId: t.procedure
    .input(
      v.object({
        list_id: v.pipe(v.number(), v.integer()),
        id: v.optional(v.pipe(v.number(), v.integer())),
        created_at: v.optional(v.string()),
        updated_at: v.optional(v.string()),
        uuid: v.optional(v.string()),
        name: v.optional(v.string()),
        type: v.optional(v.string()),
        optin: v.optional(v.string()),
        tags: v.optional(v.array(v.string())),
        subscriber_count: v.optional(v.pipe(v.number(), v.integer())),
        description: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: ListSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteListsListId: t.procedure
    .input(v.object({ list_id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
