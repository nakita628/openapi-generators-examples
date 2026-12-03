import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const pinsAddRouter = t.router({
  postPinsAdd: t.procedure
    .output(
      z
        .strictObject({ ok: DefsOkTrueSchema })
        .meta({ description: 'Schema for successful response from pins.add method' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
