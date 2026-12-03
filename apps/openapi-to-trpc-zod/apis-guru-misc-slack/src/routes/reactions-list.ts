import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsPagingSchema, ObjsResponseMetadataSchema } from '../components'

const t = initTRPC.create()

export const reactionsListRouter = t.router({
  getReactionsList: t.procedure
    .input(
      z.object({
        token: z.string(),
        user: z.string().exactOptional(),
        full: z.boolean().exactOptional(),
        count: z.int().exactOptional(),
        page: z.int().exactOptional(),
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
          response_metadata: ObjsResponseMetadataSchema.exactOptional(),
        })
        .meta({ description: 'Schema for successful response from reactions.list method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
