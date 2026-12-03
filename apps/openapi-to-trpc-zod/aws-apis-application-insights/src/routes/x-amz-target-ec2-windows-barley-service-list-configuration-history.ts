import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceGroupName: z
          .intersection(
            ResourceGroupNameSchema,
            z.any().meta({ description: 'Resource group to which the application belongs. ' }),
          )
          .exactOptional(),
        StartTime: z
          .intersection(
            StartTimeSchema,
            z.any().meta({ description: 'The start time of the event. ' }),
          )
          .exactOptional(),
        EndTime: z
          .intersection(EndTimeSchema, z.any().meta({ description: 'The end time of the event.' }))
          .exactOptional(),
        EventStatus: z
          .intersection(
            ConfigurationEventStatusSchema,
            z
              .any()
              .meta({
                description:
                  'The status of the configuration update event. Possible values include INFO, WARN, and ERROR.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListConfigurationHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
