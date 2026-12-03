import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PolicySchema, StarSchema } from '../components'

const t = initTRPC.create()

export const starsUpdateRouter = t.router({
  postStarsUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isUUID()), index: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(StarSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
