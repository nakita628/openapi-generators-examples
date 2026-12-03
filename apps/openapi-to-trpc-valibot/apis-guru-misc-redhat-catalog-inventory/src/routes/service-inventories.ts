import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        filter: v.optional(v.object({})),
        sort_by: v.optional(v.object({})),
      }),
    )
    .output(ServiceInventoriesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceInventoriesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
    .output(ServiceInventorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceInventoriesIdTag: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)), body: v.array(TagSchema) }))
    .output(v.array(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceInventoriesIdTags: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        filter: v.optional(v.object({})),
        sort_by: v.optional(v.object({})),
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    )
    .output(TagsCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceInventoriesIdUntag: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)), body: v.array(TagSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
