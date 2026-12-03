import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetFlowTemplateRevisionsResponseSchema, UrnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisionsRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisions: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        id: z.intersection(
          UrnSchema,
          z
            .any()
            .meta({
              description:
                '<p>The ID of the workflow.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
            }),
        ),
      }),
    )
    .output(GetFlowTemplateRevisionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
