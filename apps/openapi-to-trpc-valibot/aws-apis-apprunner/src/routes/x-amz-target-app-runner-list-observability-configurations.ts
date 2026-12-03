import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  ListObservabilityConfigurationsResponseSchema,
  ObservabilityConfigurationNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListObservabilityConfigurationsRouter = t.router({
  postXAmzTargetAppRunnerListObservabilityConfigurations: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          ObservabilityConfigurationName: v.intersect([
            ObservabilityConfigurationNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the App Runner observability configuration that you want to list. If specified, App Runner lists revisions that share this name. If not specified, App Runner returns revisions of all active configurations.',
              ),
            ),
          ]),
          LatestOnly: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Set to <code>true</code> to list only the latest revision for each requested configuration name.</p> <p>Set to <code>false</code> to list all revisions for each requested configuration name.</p> <p>Default: <code>true</code> </p>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListObservabilityConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
