import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FlowTemplateFiltersSchema, SearchFlowTemplatesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplatesRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplates: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .intersection(
            FlowTemplateFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'An array of objects that limit the result set. The only valid filter is <code>DEVICE_MODEL_ID</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchFlowTemplatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
