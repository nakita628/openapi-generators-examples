import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SearchSystemTemplatesResponseSchema, SystemTemplateFiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplatesRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filters: v.intersect([
            SystemTemplateFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'An array of filters that limit the result set. The only valid filter is <code>FLOW_TEMPLATE_ID</code>.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(SearchSystemTemplatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
