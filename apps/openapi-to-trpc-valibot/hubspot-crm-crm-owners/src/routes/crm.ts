import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CollectionResponsePublicOwnerForwardPagingSchema, PublicOwnerSchema } from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmOwners202609: t.procedure
    .input(
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        email: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            100,
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(CollectionResponsePublicOwnerForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmOwners202609OwnerId: t.procedure
    .input(
      v.object({
        ownerId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        idProperty: v.pipe(
          v.optional(v.picklist(['id', 'userId']), 'id'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicOwnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
