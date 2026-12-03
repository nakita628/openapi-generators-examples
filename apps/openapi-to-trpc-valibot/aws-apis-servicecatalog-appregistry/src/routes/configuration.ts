import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetConfigurationResponseSchema, TagQueryConfigurationSchema } from '../components'

const t = initTRPC.create()

export const configurationRouter = t.router({
  getConfiguration: t.procedure.output(GetConfigurationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putConfiguration: t.procedure
    .input(
      v.object({
        configuration: v.pipe(
          v.partial(
            v.object({
              tagQueryConfiguration: v.intersect([
                TagQueryConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(' Includes the definition of a <code>tagQuery</code>. '),
                ),
              ]),
            }),
          ),
          v.description(' Includes all of the AppRegistry settings. '),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
