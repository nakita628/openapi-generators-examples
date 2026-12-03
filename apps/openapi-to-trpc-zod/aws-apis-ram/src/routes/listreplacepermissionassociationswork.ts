import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListReplacePermissionAssociationsWorkResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const listreplacepermissionassociationsworkRouter = t.router({
  postListreplacepermissionassociationswork: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        workIds: z
          .array(StringSchema)
          .meta({
            description:
              'A list of IDs. These values come from the <code>id</code>field of the <code>replacePermissionAssociationsWork</code>structure returned by the <a>ReplacePermissionAssociations</a> operation. ',
          })
          .exactOptional(),
        status: z
          .enum(['IN_PROGRESS', 'COMPLETED', 'FAILED'])
          .meta({
            description:
              'Specifies that you want to see only the details about requests with a status that matches this value.',
          })
          .exactOptional(),
      }),
    )
    .output(ListReplacePermissionAssociationsWorkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
