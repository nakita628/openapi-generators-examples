import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserValidationSchema } from '../components'

const t = initTRPC.create()

export const validateRouter = t.router({
  getValidateNameName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(UserValidationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValidateUuidUuid: t.procedure
    .input(z.object({ uuid: z.string() }))
    .output(UserValidationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
