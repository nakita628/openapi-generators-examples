import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  CollectionTypeSchema,
  SpecialViewOptionDtoSchema,
} from '../components'

const t = initTRPC.create()

export const UserViewsRouter = t.router({
  getUserViews: t.procedure
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        includeExternalContent: z.boolean().exactOptional(),
        presetViews: z.array(CollectionTypeSchema).exactOptional(),
        includeHidden: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserViewsGroupingOptions: t.procedure
    .input(z.object({ userId: z.uuid().exactOptional() }))
    .output(z.array(SpecialViewOptionDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
