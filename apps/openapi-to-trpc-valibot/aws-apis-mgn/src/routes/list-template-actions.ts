import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ActionIDsSchema, ListTemplateActionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListTemplateActionsRouter = t.router({
  postListTemplateActions: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                actionIDs: v.intersect([
                  ActionIDsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Action IDs to filter template post migration custom actions by.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Template post migration custom action filters.'),
          ),
        ),
        launchConfigurationTemplateID: v.pipe(
          v.pipe(v.string(), v.regex(/^lct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description('Launch configuration template ID.'),
        ),
      }),
    )
    .output(ListTemplateActionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
