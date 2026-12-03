import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListPushProvidersResponseSchema,
  ResponseSchema,
  UpsertPushProviderRequestSchema,
  UpsertPushProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const pushProvidersRouter = t.router({
  getPushProviders: t.procedure
    .output(Schema.toStandardSchemaV1(ListPushProvidersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPushProviders: t.procedure
    .input(Schema.toStandardSchemaV1(UpsertPushProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(UpsertPushProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePushProvidersTypeName: t.procedure
    .output(Schema.toStandardSchemaV1(ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
