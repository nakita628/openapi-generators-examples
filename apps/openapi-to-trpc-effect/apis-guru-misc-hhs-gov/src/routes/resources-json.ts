import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResourceWrappedSchema } from '../components'

const t = initTRPC.create()

export const resourcesJsonRouter = t.router({
  getResourcesJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ResourceWrappedSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
