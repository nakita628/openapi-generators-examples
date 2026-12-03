import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArnSchema, PreviewAgentsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServicePreviewAgentsRouter = t.router({
  postXAmzTargetInspectorServicePreviewAgents: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        previewAgentsArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the assessment target whose agents you want to preview.'),
          ),
        ]),
      }),
    )
    .output(PreviewAgentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
