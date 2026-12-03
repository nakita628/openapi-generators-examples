import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ServiceInventoriesCollectionSchema,
  ServiceInventorySchema,
  TagSchema,
  TagsCollectionSchema,
} from '../components'

const t = initTRPC.create()

export const serviceInventoriesRouter = t.router({
  getServiceInventories: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
      }),
    )
    .output(ServiceInventoriesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceInventoriesId: t.procedure
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .output(ServiceInventorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceInventoriesIdTag: t.procedure
    .input(z.object({ id: z.string().regex(/^\d+$/), body: z.array(TagSchema) }))
    .output(z.array(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceInventoriesIdTags: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
        id: z.string().regex(/^\d+$/),
      }),
    )
    .output(TagsCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceInventoriesIdUntag: t.procedure
    .input(z.object({ id: z.string().regex(/^\d+$/), body: z.array(TagSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
