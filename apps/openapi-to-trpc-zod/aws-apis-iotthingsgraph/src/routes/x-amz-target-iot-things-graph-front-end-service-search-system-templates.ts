import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SearchSystemTemplatesResponseSchema, SystemTemplateFiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplatesRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplates: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .intersection(
            SystemTemplateFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'An array of filters that limit the result set. The only valid filter is <code>FLOW_TEMPLATE_ID</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchSystemTemplatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
