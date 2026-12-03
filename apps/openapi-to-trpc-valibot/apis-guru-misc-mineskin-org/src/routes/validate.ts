import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserValidationSchema } from '../components'

const t = initTRPC.create()

export const validateRouter = t.router({
  getValidateNameName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(UserValidationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValidateUuidUuid: t.procedure
    .input(v.object({ uuid: v.string() }))
    .output(UserValidationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
