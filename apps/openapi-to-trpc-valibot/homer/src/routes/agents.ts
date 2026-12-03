import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AgentSearchRequestSchema,
  AgentSubListResponseSchema,
  AgentSubResponseSchema,
  AgentSubSchema,
  AgentTypeListResponseSchema,
  IdResponseSchema,
} from '../components'

const t = initTRPC.create()

export const agentsRouter = t.router({
  getAgentsSubscriptions: t.procedure
    .input(
      v.partial(
        v.object({
          'page[limit]': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          'page[cursor]': v.string(),
          sort: v.string(),
          'filter[type]': v.string(),
          'filter[node]': v.string(),
        }),
      ),
    )
    .output(AgentSubListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentsSubscriptions: t.procedure
    .input(AgentSubSchema)
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentsSubscriptionsSubscriptionId: t.procedure
    .input(v.object({ subscriptionId: v.string() }))
    .output(AgentSubResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAgentsSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        subscriptionId: v.string(),
        uuid: v.optional(v.string()),
        gid: v.optional(v.pipe(v.number(), v.integer())),
        host: v.optional(v.string()),
        port: v.optional(v.pipe(v.number(), v.integer())),
        protocol: v.optional(v.string()),
        path: v.optional(v.string()),
        node: v.optional(v.string()),
        type: v.optional(v.string()),
        ttl: v.optional(v.pipe(v.number(), v.integer())),
        create_date: v.optional(v.string()),
        expire_date: v.optional(v.string()),
        active: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgentsSubscriptionsSubscriptionId: t.procedure
    .input(v.object({ subscriptionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentsTypes: t.procedure
    .input(
      v.partial(
        v.object({
          'page[limit]': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          'page[cursor]': v.string(),
          sort: v.string(),
          search: v.string(),
        }),
      ),
    )
    .output(AgentTypeListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentsTypesType: t.procedure
    .input(
      v.object({
        type: v.string(),
        'page[limit]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(AgentSubListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentsSearch: t.procedure
    .input(AgentSearchRequestSchema)
    .output(AgentSubListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
