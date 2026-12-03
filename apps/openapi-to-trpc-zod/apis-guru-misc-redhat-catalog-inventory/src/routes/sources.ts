import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ServiceInstancesCollectionSchema,
  ServiceInventoriesCollectionSchema,
  ServiceOfferingNodesCollectionSchema,
  ServiceOfferingsCollectionSchema,
  ServicePlansCollectionSchema,
  SourceSchema,
  SourcesCollectionSchema,
  TasksCollectionSchema,
} from '../components'

const t = initTRPC.create()

export const sourcesRouter = t.router({
  getSources: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
      }),
    )
    .output(SourcesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesId: t.procedure
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .output(SourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesIdIncrementalRefresh: t.procedure
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesIdRefresh: t.procedure
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesIdServiceInstances: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
        id: z.string().regex(/^\d+$/),
      }),
    )
    .output(ServiceInstancesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesIdServiceInventories: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
        id: z.string().regex(/^\d+$/),
      }),
    )
    .output(ServiceInventoriesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesIdServiceOfferingNodes: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
        id: z.string().regex(/^\d+$/),
      }),
    )
    .output(ServiceOfferingNodesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesIdServiceOfferings: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
        id: z.string().regex(/^\d+$/),
      }),
    )
    .output(ServiceOfferingsCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesIdServicePlans: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
        id: z.string().regex(/^\d+$/),
      }),
    )
    .output(ServicePlansCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesIdTasks: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
        id: z.string().regex(/^\d+$/),
      }),
    )
    .output(TasksCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
