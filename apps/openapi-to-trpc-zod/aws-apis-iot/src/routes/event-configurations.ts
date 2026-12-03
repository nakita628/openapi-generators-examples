import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConfigurationSchema,
  DescribeEventConfigurationsResponseSchema,
  UpdateEventConfigurationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const eventConfigurationsRouter = t.router({
  getEventConfigurations: t.procedure
    .output(DescribeEventConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventConfigurations: t.procedure
    .input(
      z.object({
        eventConfigurations: z
          .record(z.string(), ConfigurationSchema)
          .meta({ description: 'The new event configuration values.' })
          .exactOptional(),
      }),
    )
    .output(UpdateEventConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
