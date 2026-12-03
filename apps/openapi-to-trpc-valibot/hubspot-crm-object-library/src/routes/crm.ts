import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(ObjectTypeEnablementPublicResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
