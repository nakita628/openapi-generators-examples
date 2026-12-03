import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListEnvironmentTemplateVersionsOutputSchema,
  ResourceNameSchema,
  TemplateVersionPartSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListEnvironmentTemplateVersionsRouter = t.router({
  postXAmzTargetAwsProton20200720ListEnvironmentTemplateVersions: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        majorVersion: z
          .intersection(
            TemplateVersionPartSchema,
            z
              .any()
              .meta({
                description:
                  '<p>To view a list of minor of versions under a major version of an environment template, include <code>major Version</code>.</p> <p>To view a list of major versions of an environment template, <i>exclude</i> <code>major Version</code>.</p>',
              }),
          )
          .exactOptional(),
        templateName: z.intersection(
          ResourceNameSchema,
          z.any().meta({ description: 'The name of the environment template.' }),
        ),
      }),
    )
    .output(ListEnvironmentTemplateVersionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
