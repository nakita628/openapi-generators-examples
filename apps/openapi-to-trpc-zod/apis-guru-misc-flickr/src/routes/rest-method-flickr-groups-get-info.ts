import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GroupSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsGetInfoRouter = t.router({
  getRestMethodFlickrGroupsGetInfo: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        group_id: z
          .string()
          .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
          .exactOptional(),
        group_path_alias: z.string().exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(z.object({ group: GroupSchema.exactOptional(), stat: StatSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
