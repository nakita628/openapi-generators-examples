import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          per_page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of items to return per page',
              }),
              Schema.Literal('all').annotate({
                description: 'Return all results without pagination',
              }),
            ]),
          ),
          query: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(
            Schema.Literals(['name', 'status', 'created_at', 'updated_at']),
          ),
          order: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
          subscription_status: Schema.optionalKey(Schema.String),
          list_id: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              results: Schema.optionalKey(Schema.Array(SubscriberSchema)),
              query: Schema.optionalKey(Schema.String),
              total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscribers: t.procedure
    .input(Schema.toStandardSchemaV1(NewSubscriberSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(SubscriberSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscribers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscribersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(SubscriberSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          email: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          lists: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          list_uuids: Schema.optionalKey(Schema.Array(Schema.String)),
          preconfirm_subscriptions: Schema.optionalKey(Schema.Boolean),
          attribs: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(SubscriberSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscribersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersLists: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriberQueryRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersListsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          query: Schema.optionalKey(Schema.String),
          ids: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The ids of the subscribers to be modified.',
            }),
          ),
          action: Schema.optionalKey(
            Schema.Literals(['add', 'remove', 'unsubscribe']).annotate({
              description: 'Whether to add, remove, or unsubscribe the users.',
            }),
          ),
          target_list_ids: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ids of the lists to be modified.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['confirmed', 'unconfirmed', 'unsubscribed']).annotate({
              description: 'confirmed, unconfirmed, or unsubscribed status.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersBlocklist: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriberQueryRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersIdBlocklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          query: Schema.optionalKey(Schema.String),
          ids: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The ids of the subscribers to be modified.',
            }),
          ),
          action: Schema.optionalKey(
            Schema.Literals(['add', 'remove', 'unsubscribe']).annotate({
              description: 'Whether to add, remove, or unsubscribe the users.',
            }),
          ),
          target_list_ids: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ids of the lists to be modified.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['confirmed', 'unconfirmed', 'unsubscribed']).annotate({
              description: 'confirmed, unconfirmed, or unsubscribed status.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscribersIdExport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SubscriberDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscribersIdBounces: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(BounceSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscribersIdBounces: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscribersIdOptin: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscribersQueryDelete: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriberQueryRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersQueryBlocklist: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriberQueryRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersQueryLists: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriberQueryRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
