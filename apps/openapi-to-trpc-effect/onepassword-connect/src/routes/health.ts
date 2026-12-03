import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ServiceDependencySchema } from '../components'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          version: Schema.String.annotate({ description: "The Connect server's version" }),
          dependencies: Schema.optionalKey(Schema.Array(ServiceDependencySchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
