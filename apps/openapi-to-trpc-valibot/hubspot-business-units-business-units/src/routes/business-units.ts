import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CollectionResponsePublicBusinessUnitNoPagingSchema } from '../components'

const t = initTRPC.create()

export const businessUnitsRouter = t.router({
  getBusinessUnitsPublic202609BusinessUnitsUserUserId: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        name: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(CollectionResponsePublicBusinessUnitNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
