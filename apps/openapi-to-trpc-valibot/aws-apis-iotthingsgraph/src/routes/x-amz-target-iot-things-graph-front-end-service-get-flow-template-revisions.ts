import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetFlowTemplateRevisionsResponseSchema, UrnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisionsRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisions: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        id: v.intersect([
          UrnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ID of the workflow.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
            ),
          ),
        ]),
      }),
    )
    .output(GetFlowTemplateRevisionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
