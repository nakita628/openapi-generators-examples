import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BounceSchema,
  NewSubscriberSchema,
  SubscriberDataSchema,
  SubscriberQueryRequestSchema,
  SubscriberSchema,
} from '../components'

const t = initTRPC.create()

export const subscribersRouter = t.router({
  getSubscribers: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
          subscription_status: v.string(),
          list_id: v.array(v.pipe(v.number(), v.integer())),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              results: v.array(SubscriberSchema),
              query: v.string(),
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
  postSubscribers: t.procedure
    .input(NewSubscriberSchema)
    .output(v.partial(v.object({ data: SubscriberSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscribers: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscribersId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: SubscriberSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        email: v.optional(v.string()),
        name: v.optional(v.string()),
        status: v.optional(v.string()),
        lists: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        list_uuids: v.optional(v.array(v.string())),
        preconfirm_subscriptions: v.optional(v.boolean()),
        attribs: v.optional(v.any()),
      }),
    )
    .output(v.partial(v.object({ data: SubscriberSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscribersId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersLists: t.procedure
    .input(SubscriberQueryRequestSchema)
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersListsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        query: v.optional(v.string()),
        ids: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description('The ids of the subscribers to be modified.'),
          ),
        ),
        action: v.optional(
          v.pipe(
            v.picklist(['add', 'remove', 'unsubscribe']),
            v.description('Whether to add, remove, or unsubscribe the users.'),
          ),
        ),
        target_list_ids: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The ids of the lists to be modified.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['confirmed', 'unconfirmed', 'unsubscribed']),
            v.description('confirmed, unconfirmed, or unsubscribed status.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersBlocklist: t.procedure
    .input(SubscriberQueryRequestSchema)
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersIdBlocklist: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        query: v.optional(v.string()),
        ids: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description('The ids of the subscribers to be modified.'),
          ),
        ),
        action: v.optional(
          v.pipe(
            v.picklist(['add', 'remove', 'unsubscribe']),
            v.description('Whether to add, remove, or unsubscribe the users.'),
          ),
        ),
        target_list_ids: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The ids of the lists to be modified.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['confirmed', 'unconfirmed', 'unsubscribed']),
            v.description('confirmed, unconfirmed, or unsubscribed status.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscribersIdExport: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SubscriberDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscribersIdBounces: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: v.array(BounceSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscribersIdBounces: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscribersIdOptin: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscribersQueryDelete: t.procedure
    .input(SubscriberQueryRequestSchema)
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersQueryBlocklist: t.procedure
    .input(SubscriberQueryRequestSchema)
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersQueryLists: t.procedure
    .input(SubscriberQueryRequestSchema)
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
