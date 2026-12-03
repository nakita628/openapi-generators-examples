import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        page: z.int32().exactOptional(),
        per_page: z
          .xor([
            z.int().meta({ description: 'Number of items to return per page' }),
            z.literal('all').meta({ description: 'Return all results without pagination' }),
          ])
          .exactOptional(),
        query: z.string().exactOptional(),
        order_by: z.enum(['name', 'status', 'created_at', 'updated_at']).exactOptional(),
        order: z.enum(['ASC', 'DESC']).exactOptional(),
        subscription_status: z.string().exactOptional(),
        list_id: z.array(z.int()).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            results: z.array(SubscriberSchema).exactOptional(),
            query: z.string().exactOptional(),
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
  postSubscribers: t.procedure
    .input(NewSubscriberSchema)
    .output(z.object({ data: SubscriberSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscribers: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscribersId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: SubscriberSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersId: t.procedure
    .input(
      z.object({
        id: z.int(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
        status: z.string().exactOptional(),
        lists: z.array(z.int()).exactOptional(),
        list_uuids: z.array(z.string()).exactOptional(),
        preconfirm_subscriptions: z.boolean().exactOptional(),
        attribs: z.any().exactOptional(),
      }),
    )
    .output(z.object({ data: SubscriberSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscribersId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersLists: t.procedure
    .input(SubscriberQueryRequestSchema)
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersListsId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        query: z.string().exactOptional(),
        ids: z
          .array(z.int())
          .meta({ description: 'The ids of the subscribers to be modified.' })
          .exactOptional(),
        action: z
          .enum(['add', 'remove', 'unsubscribe'])
          .meta({ description: 'Whether to add, remove, or unsubscribe the users.' })
          .exactOptional(),
        target_list_ids: z
          .int()
          .meta({ description: 'The ids of the lists to be modified.' })
          .exactOptional(),
        status: z
          .enum(['confirmed', 'unconfirmed', 'unsubscribed'])
          .meta({ description: 'confirmed, unconfirmed, or unsubscribed status.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersBlocklist: t.procedure
    .input(SubscriberQueryRequestSchema)
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersIdBlocklist: t.procedure
    .input(
      z.object({
        id: z.int32(),
        query: z.string().exactOptional(),
        ids: z
          .array(z.int())
          .meta({ description: 'The ids of the subscribers to be modified.' })
          .exactOptional(),
        action: z
          .enum(['add', 'remove', 'unsubscribe'])
          .meta({ description: 'Whether to add, remove, or unsubscribe the users.' })
          .exactOptional(),
        target_list_ids: z
          .int()
          .meta({ description: 'The ids of the lists to be modified.' })
          .exactOptional(),
        status: z
          .enum(['confirmed', 'unconfirmed', 'unsubscribed'])
          .meta({ description: 'confirmed, unconfirmed, or unsubscribed status.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscribersIdExport: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SubscriberDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscribersIdBounces: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: z.array(BounceSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscribersIdBounces: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscribersIdOptin: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscribersQueryDelete: t.procedure
    .input(SubscriberQueryRequestSchema)
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersQueryBlocklist: t.procedure
    .input(SubscriberQueryRequestSchema)
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersQueryLists: t.procedure
    .input(SubscriberQueryRequestSchema)
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
