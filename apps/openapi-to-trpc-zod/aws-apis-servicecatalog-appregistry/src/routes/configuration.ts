import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetConfigurationResponseSchema, TagQueryConfigurationSchema } from '../components'

const t = initTRPC.create()

export const configurationRouter = t.router({
  getConfiguration: t.procedure.output(GetConfigurationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putConfiguration: t.procedure
    .input(
      z.object({
        configuration: z
          .object({
            tagQueryConfiguration: z
              .intersection(
                TagQueryConfigurationSchema,
                z
                  .any()
                  .meta({ description: ' Includes the definition of a <code>tagQuery</code>. ' }),
              )
              .exactOptional(),
          })
          .meta({ description: ' Includes all of the AppRegistry settings. ' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
