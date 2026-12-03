import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const hostFactoriesRouter = t.router({
  postHostFactoriesHosts: t.procedure
    .output(
      v.pipe(
        v.object({
          annotations: v.array(v.string()),
          api_key: v.string(),
          created_at: v.string(),
          id: v.string(),
          owner: v.string(),
          permissions: v.array(v.string()),
        }),
        v.description('Contains information about a created host'),
        v.metadata({
          examples: [
            {
              annotations: [],
              api_key: 'rq5bk73nwjnm52zdj87993ezmvx3m75k3whwxszekvmnwdqek0r',
              created_at: '2017-08-07T22:30:00.145+00:00',
              id: 'myorg:host:brand-new-host',
              owner: 'myorg:host_factory:hf-db',
              permissions: [],
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
