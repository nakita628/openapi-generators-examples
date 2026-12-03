import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListEnvironmentTemplateVersionsOutputSchema,
  ResourceNameSchema,
  TemplateVersionPartSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListEnvironmentTemplateVersionsRouter = t.router({
  postXAmzTargetAwsProton20200720ListEnvironmentTemplateVersions: t.procedure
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
                '<p>To view a list of minor of versions under a major version of an environment template, include <code>major Version</code>.</p> <p>To view a list of major versions of an environment template, <i>exclude</i> <code>major Version</code>.</p>',
              ),
            ),
          ]),
        ),
        templateName: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('The name of the environment template.')),
        ]),
      }),
    )
    .output(ListEnvironmentTemplateVersionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
