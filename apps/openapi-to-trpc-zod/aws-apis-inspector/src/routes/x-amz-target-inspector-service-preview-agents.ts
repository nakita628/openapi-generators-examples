import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, PreviewAgentsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServicePreviewAgentsRouter = t.router({
  postXAmzTargetInspectorServicePreviewAgents: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        previewAgentsArn: z.intersection(
          ArnSchema,
          z
            .any()
            .meta({
              description: 'The ARN of the assessment target whose agents you want to preview.',
            }),
        ),
      }),
    )
    .output(PreviewAgentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
