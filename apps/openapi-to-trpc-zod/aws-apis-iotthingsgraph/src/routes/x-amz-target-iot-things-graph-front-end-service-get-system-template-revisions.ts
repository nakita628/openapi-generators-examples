import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetSystemTemplateRevisionsResponseSchema, UrnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisionsRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisions: t.procedure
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
                '<p>The ID of the system template.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
            }),
        ),
      }),
    )
    .output(GetSystemTemplateRevisionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
