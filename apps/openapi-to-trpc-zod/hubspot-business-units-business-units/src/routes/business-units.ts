import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CollectionResponsePublicBusinessUnitNoPagingSchema } from '../components'

const t = initTRPC.create()

export const businessUnitsRouter = t.router({
  getBusinessUnitsPublic202609BusinessUnitsUserUserId: t.procedure
    .input(
      z.object({
        userId: z.string().meta({ examples: [null] }),
        name: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponsePublicBusinessUnitNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
