import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DbaasServiceNameSchema, DbaasTaskSchema } from '../components'

const t = initTRPC.create()

export const dbaasTaskRouter = t.router({
  getDbaasTaskServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service: DbaasServiceNameSchema,
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DbaasTaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
