import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const hostFactoriesRouter = t.router({
  postHostFactoriesHosts: t.procedure
    .output(
      z
        .object({
          created_at: z.string(),
          id: z.string(),
          owner: z.string(),
          permissions: z.array(z.string()),
          annotations: z.array(z.string()),
          api_key: z.string(),
        })
        .meta({
          description: 'Contains information about a created host',
          examples: [
            {
              created_at: '2017-08-07T22:30:00.145+00:00',
              id: 'myorg:host:brand-new-host',
              owner: 'myorg:host_factory:hf-db',
              permissions: [],
              annotations: [],
              api_key: 'rq5bk73nwjnm52zdj87993ezmvx3m75k3whwxszekvmnwdqek0r',
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
