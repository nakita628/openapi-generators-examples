import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          eventConfigurations: v.pipe(
            v.record(v.string(), ConfigurationSchema),
            v.description('The new event configuration values.'),
          ),
        }),
      ),
    )
    .output(UpdateEventConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
