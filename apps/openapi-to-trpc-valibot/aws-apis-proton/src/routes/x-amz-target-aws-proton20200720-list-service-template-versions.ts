import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListServiceTemplateVersionsOutputSchema,
  ResourceNameSchema,
  TemplateVersionPartSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListServiceTemplateVersionsRouter = t.router({
  postXAmzTargetAwsProton20200720ListServiceTemplateVersions: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        majorVersion: v.optional(
          v.intersect([
            TemplateVersionPartSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>To view a list of minor of versions under a major version of a service template, include <code>major Version</code>.</p> <p>To view a list of major versions of a service template, <i>exclude</i> <code>major Version</code>.</p>',
              ),
            ),
          ]),
        ),
        templateName: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('The name of the service template.')),
        ]),
      }),
    )
    .output(ListServiceTemplateVersionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
