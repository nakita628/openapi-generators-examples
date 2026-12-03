import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AlertmanagersOutputBodySchema } from '../components'

const t = initTRPC.create()

export const alertmanagersRouter = t.router({
  getAlertmanagers: t.procedure
    .output(Schema.toStandardSchemaV1(AlertmanagersOutputBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
