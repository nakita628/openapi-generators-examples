import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const hardwareRouter = t.router({
  getHardware: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The name of the hardware.' }),
            ),
            sku: Schema.optionalKey(
              Schema.String.annotate({ description: 'The SKU of the hardware.' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
