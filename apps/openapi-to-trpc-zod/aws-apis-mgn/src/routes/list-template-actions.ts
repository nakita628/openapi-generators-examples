import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ActionIDsSchema, ListTemplateActionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListTemplateActionsRouter = t.router({
  postListTemplateActions: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .object({
            actionIDs: z
              .intersection(
                ActionIDsSchema,
                z
                  .any()
                  .meta({
                    description: 'Action IDs to filter template post migration custom actions by.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Template post migration custom action filters.' })
          .exactOptional(),
        launchConfigurationTemplateID: z
          .string()
          .regex(/^lct-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({ description: 'Launch configuration template ID.' }),
      }),
    )
    .output(ListTemplateActionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
