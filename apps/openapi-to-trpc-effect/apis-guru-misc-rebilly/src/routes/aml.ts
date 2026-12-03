import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AMLSchema } from '../components'

const t = initTRPC.create()

export const amlRouter = t.router({
  getAml: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firstName: Schema.String,
          lastName: Schema.String,
          dob: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AMLSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
