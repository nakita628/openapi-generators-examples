import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListReplacePermissionAssociationsWorkResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const listreplacepermissionassociationsworkRouter = t.router({
  postListreplacepermissionassociationswork: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          workIds: v.pipe(
            v.array(StringSchema),
            v.description(
              'A list of IDs. These values come from the <code>id</code>field of the <code>replacePermissionAssociationsWork</code>structure returned by the <a>ReplacePermissionAssociations</a> operation. ',
            ),
          ),
          status: v.pipe(
            v.picklist(['IN_PROGRESS', 'COMPLETED', 'FAILED']),
            v.description(
              'Specifies that you want to see only the details about requests with a status that matches this value.',
            ),
          ),
        }),
      ),
    )
    .output(ListReplacePermissionAssociationsWorkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
