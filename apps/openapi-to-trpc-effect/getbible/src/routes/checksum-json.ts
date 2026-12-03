import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ChecksumIndexSchema } from '../components'

const t = initTRPC.create()

export const checksumJsonRouter = t.router({
  getChecksumJson: t.procedure.output(Schema.toStandardSchemaV1(ChecksumIndexSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
