import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BundleRegistrationEntitySchema } from '../components'

const t = initTRPC.create()

export const bundleRegistrationsRouter = t.router({
  getBundleRegistrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          bundle_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BundleRegistrationEntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
