import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FlowTemplateFiltersSchema, SearchFlowTemplatesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplatesRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filters: v.intersect([
            FlowTemplateFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'An array of objects that limit the result set. The only valid filter is <code>DEVICE_MODEL_ID</code>.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(SearchFlowTemplatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
