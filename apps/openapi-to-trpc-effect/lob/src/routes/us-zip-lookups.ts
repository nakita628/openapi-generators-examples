import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { Zip5Schema, ZipSchema } from '../components'

const t = initTRPC.create()

export const usZipLookupsRouter = t.router({
  postUsZipLookups: t.procedure
    .input(Schema.toStandardSchemaV1(Zip5Schema))
    .output(Schema.toStandardSchemaV1(ZipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
