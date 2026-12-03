import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        'page[limit]': z.int().min(1).max(1000).exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'filter[type]': z.string().exactOptional(),
        'filter[node]': z.string().exactOptional(),
      }),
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
    .input(z.object({ subscriptionId: z.string() }))
    .output(AgentSubResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAgentsSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        subscriptionId: z.string(),
        uuid: z.string().exactOptional(),
        gid: z.int().exactOptional(),
        host: z.string().exactOptional(),
        port: z.int().exactOptional(),
        protocol: z.string().exactOptional(),
        path: z.string().exactOptional(),
        node: z.string().exactOptional(),
        type: z.string().exactOptional(),
        ttl: z.int().exactOptional(),
        create_date: z.string().exactOptional(),
        expire_date: z.string().exactOptional(),
        active: z.int().exactOptional(),
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgentsSubscriptionsSubscriptionId: t.procedure
    .input(z.object({ subscriptionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentsTypes: t.procedure
    .input(
      z.object({
        'page[limit]': z.int().min(1).max(1000).exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(AgentTypeListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentsTypesType: t.procedure
    .input(
      z.object({
        type: z.string(),
        'page[limit]': z.int().min(1).max(1000).exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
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
