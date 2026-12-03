import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IdSchema, QueryObjectsOutputSchema, QuerySchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineQueryObjectsRouter = t.router({
  postXAmzTargetDataPipelineQueryObjects: t.procedure
    .input(
      v.object({
        limit: v.optional(v.string()),
        marker: v.optional(v.string()),
        pipelineId: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The ID of the pipeline.')),
        ]),
        query: v.optional(
          v.intersect([
            QuerySchema,
            v.pipe(
              v.any(),
              v.description(
                'The query that defines the objects to be returned. The <code>Query</code> object can contain a maximum of ten selectors. The conditions in the query are limited to top-level String fields in the object. These filters can be applied to components, instances, and attempts.',
              ),
            ),
          ]),
        ),
        sphere: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the query applies to components or instances. The possible values are: <code>COMPONENT</code>, <code>INSTANCE</code>, and <code>ATTEMPT</code>.',
            ),
          ),
        ]),
      }),
    )
    .output(QueryObjectsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
