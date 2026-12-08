import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const hostFactoriesRouter = t.router({
  postHostFactoriesHosts: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_at: Schema.String,
          id: Schema.String,
          owner: Schema.String,
          permissions: Schema.Array(Schema.String),
          annotations: Schema.Array(Schema.String),
          api_key: Schema.String,
        }).annotate({
          description: 'Contains information about a created host',
          jsonSchemaExamples: [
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
