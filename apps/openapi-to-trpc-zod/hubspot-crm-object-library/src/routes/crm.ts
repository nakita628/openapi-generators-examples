import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ObjectTypeEnablementPublicResponseSchema,
  PortalObjectTypeEnablementPublicResponseSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmObjectLibrary202609Enablement: t.procedure
    .output(PortalObjectTypeEnablementPublicResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjectLibrary202609EnablementObjectTypeId: t.procedure
    .input(z.object({ objectTypeId: z.string().meta({ examples: [null] }) }))
    .output(ObjectTypeEnablementPublicResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
