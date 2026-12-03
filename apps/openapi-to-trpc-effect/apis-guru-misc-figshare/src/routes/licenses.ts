import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LicenseSchema } from '../components'

const t = initTRPC.create()

export const licensesRouter = t.router({
  getLicenses: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LicenseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
