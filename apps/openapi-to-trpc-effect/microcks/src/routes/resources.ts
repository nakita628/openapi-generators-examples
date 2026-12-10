import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResourceSchema } from '../components'

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResourcesName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesServiceServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
