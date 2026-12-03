import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ObjectTypeEnablementPublicResponseSchema,
  PortalObjectTypeEnablementPublicResponseSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmObjectLibrary202609Enablement: t.procedure
    .output(Schema.toStandardSchemaV1(PortalObjectTypeEnablementPublicResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjectLibrary202609EnablementObjectTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectTypeEnablementPublicResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
