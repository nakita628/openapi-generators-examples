import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancellationPolicySchema,
  CancellationRequestSchema,
  NetworkServiceConfigRequestSchema,
  NetworkServiceConfigSchema,
  NetworkServiceConfigUpdatePartialSchema,
  NetworkServiceConfigUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const networkServiceConfigsRouter = t.router({
  getNetworkServiceConfigs: t.procedure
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
          inner_vlan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          outer_vlan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capacity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          network_service: Schema.optionalKey(Schema.String),
          connection: Schema.optionalKey(Schema.String),
          product_offering: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NetworkServiceConfigSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworkServiceConfigs: t.procedure
    .input(Schema.toStandardSchemaV1(NetworkServiceConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(NetworkServiceConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkServiceConfigsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    )
    .output(Schema.toStandardSchemaV1(NetworkServiceConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworkServiceConfigsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          body: NetworkServiceConfigUpdateSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NetworkServiceConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworkServiceConfigsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          body: CancellationRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NetworkServiceConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworkServiceConfigsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          body: NetworkServiceConfigUpdatePartialSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NetworkServiceConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkServiceConfigsIdCancellationPolicy: t.procedure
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
})
