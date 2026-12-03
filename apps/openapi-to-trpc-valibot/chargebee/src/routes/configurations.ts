import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConfigurationSchema } from '../components'

const t = initTRPC.create()

export const configurationsRouter = t.router({
  getConfigurations: t.procedure
    .output(
      v.pipe(
        v.object({
          configurations: v.pipe(
            v.array(
              v.pipe(
                ConfigurationSchema,
                v.description('Resource object representing configuration'),
              ),
            ),
            v.description('Resource object representing configuration\n'),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
