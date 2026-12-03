import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OBReadBalance1Schema } from '../components'

const t = initTRPC.create()

export const balancesRouter = t.router({
  getBalances: t.procedure.output(Schema.toStandardSchemaV1(OBReadBalance1Schema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
