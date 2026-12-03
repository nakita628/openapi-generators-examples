import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancellationPolicySchema,
  CancellationRequestSchema,
  NetworkServiceChangeRequestSchema,
  NetworkServiceRequestPartialSchema,
  NetworkServiceRequestSchema,
  NetworkServiceSchema,
} from '../components'

const t = initTRPC.create()

export const networkServicesRouter = t.router({
  getNetworkServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: ['id1,id2,id3'] }),
          ),
          state: Schema.optionalKey(Schema.String),
          state__is_not: Schema.optionalKey(Schema.String),
          managing_account: Schema.optionalKey(Schema.String),
          consuming_account: Schema.optionalKey(Schema.String),
          external_ref: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(
            Schema.Literals(['exchange_lan', 'p2p_vc', 'p2mp_vc', 'mp2mp_vc', 'cloud_vc']),
          ),
          pop: Schema.optionalKey(Schema.String),
          product_offering: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NetworkServiceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworkServices: t.procedure
    .input(Schema.toStandardSchemaV1(NetworkServiceRequestSchema))
    .output(Schema.toStandardSchemaV1(NetworkServiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkServicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    )
    .output(Schema.toStandardSchemaV1(NetworkServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworkServicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          body: NetworkServiceRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NetworkServiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworkServicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          body: CancellationRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NetworkServiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworkServicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          body: NetworkServiceRequestPartialSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NetworkServiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkServicesIdCancellationPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          decommission_at: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CancellationPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkServicesIdChangeRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    )
    .output(Schema.toStandardSchemaV1(NetworkServiceChangeRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworkServicesIdChangeRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          body: NetworkServiceChangeRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NetworkServiceChangeRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworkServicesIdChangeRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    )
    .output(Schema.toStandardSchemaV1(NetworkServiceChangeRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
