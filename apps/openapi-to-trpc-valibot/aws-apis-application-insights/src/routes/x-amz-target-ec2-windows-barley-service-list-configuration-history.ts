import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConfigurationEventStatusSchema,
  EndTimeSchema,
  ListConfigurationHistoryResponseSchema,
  ResourceGroupNameSchema,
  StartTimeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceListConfigurationHistoryRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceListConfigurationHistory: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          ResourceGroupName: v.intersect([
            ResourceGroupNameSchema,
            v.pipe(v.any(), v.description('Resource group to which the application belongs. ')),
          ]),
          StartTime: v.intersect([
            StartTimeSchema,
            v.pipe(v.any(), v.description('The start time of the event. ')),
          ]),
          EndTime: v.intersect([
            EndTimeSchema,
            v.pipe(v.any(), v.description('The end time of the event.')),
          ]),
          EventStatus: v.intersect([
            ConfigurationEventStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                'The status of the configuration update event. Possible values include INFO, WARN, and ERROR.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListConfigurationHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
