import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InstanceTypeSchema } from '../components'

const t = initTRPC.create()

export const instanceTypeRouter = t.router({
  getInstanceTypeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(InstanceTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceType: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'instance-types': Schema.optionalKey(Schema.Array(InstanceTypeSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
