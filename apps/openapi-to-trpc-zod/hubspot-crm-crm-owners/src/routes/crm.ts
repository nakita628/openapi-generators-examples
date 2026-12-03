import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CollectionResponsePublicOwnerForwardPagingSchema, PublicOwnerSchema } from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmOwners202609: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .default(100)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponsePublicOwnerForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmOwners202609OwnerId: t.procedure
    .input(
      z.object({
        ownerId: z.int32().meta({ examples: [null] }),
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        idProperty: z
          .enum(['id', 'userId'])
          .default('id')
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PublicOwnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
