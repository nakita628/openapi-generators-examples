import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  REPERTOIREcreatereponseSchema,
  REPERTOIREcreaterequestSchema,
  REPERTOIREmodifreponseSchema,
  REPERTOIREmodifrequestSchema,
} from '../components'

const t = initTRPC.create()

export const repertoireRouter = t.router({
  putRepertoire: t.procedure
    .input(Schema.toStandardSchemaV1(REPERTOIREmodifrequestSchema))
    .output(Schema.toStandardSchemaV1(REPERTOIREmodifreponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepertoire: t.procedure
    .input(Schema.toStandardSchemaV1(REPERTOIREcreaterequestSchema))
    .output(Schema.toStandardSchemaV1(REPERTOIREcreatereponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
