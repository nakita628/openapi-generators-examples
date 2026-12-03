import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsPagingSchema } from '../components'

const t = initTRPC.create()

export const starsListRouter = t.router({
  getStarsList: t.procedure
    .input(
      z.object({
        token: z.string().exactOptional(),
        count: z.string().exactOptional(),
        page: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z
        .strictObject({
          items: z.array(z.any()),
          ok: DefsOkTrueSchema,
          paging: ObjsPagingSchema.exactOptional(),
        })
        .meta({ description: 'Schema for successful response from stars.list method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
