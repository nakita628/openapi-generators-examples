import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LicenseWithCountsSchema } from '../components'

const t = initTRPC.create()

export const licensesRouter = t.router({
  getLicenses: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ licenses: Schema.optionalKey(Schema.Array(LicenseWithCountsSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
