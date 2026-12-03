import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CSIVolumeSchema } from '../components'

const t = initTRPC.create()

export const volumeRouter = t.router({
  getVolumeCsiVolumeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          wait: Schema.optionalKey(Schema.String),
          stale: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          next_token: Schema.optionalKey(Schema.String),
          volumeId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CSIVolumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVolumeCsiVolumeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          idempotency_token: Schema.optionalKey(Schema.String),
          volumeId: Schema.String,
          Namespace: Schema.optionalKey(Schema.String),
          Region: Schema.optionalKey(Schema.String),
          SecretID: Schema.optionalKey(Schema.String),
          Volumes: Schema.optionalKey(Schema.Array(CSIVolumeSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumeCsiVolumeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          idempotency_token: Schema.optionalKey(Schema.String),
          volumeId: Schema.String,
          force: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVolumeCsiVolumeIdAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          idempotency_token: Schema.optionalKey(Schema.String),
          volumeId: Schema.String,
          action: Schema.String,
          Namespace: Schema.optionalKey(Schema.String),
          Region: Schema.optionalKey(Schema.String),
          SecretID: Schema.optionalKey(Schema.String),
          Volumes: Schema.optionalKey(Schema.Array(CSIVolumeSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumeCsiVolumeIdAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          idempotency_token: Schema.optionalKey(Schema.String),
          volumeId: Schema.String,
          node: Schema.optionalKey(Schema.String),
          action: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
