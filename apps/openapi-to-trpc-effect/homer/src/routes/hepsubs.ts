import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  HepsubListResponseSchema,
  HepsubResponseSchema,
  HepsubSchemaSchema,
  IdResponseSchema,
} from '../components'

const t = initTRPC.create()

export const hepsubsRouter = t.router({
  getHepsubs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'filter[profile]': Schema.optionalKey(Schema.String),
          'filter[hepid]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'filter[hep_alias]': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HepsubListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHepsubs: t.procedure
    .input(Schema.toStandardSchemaV1(HepsubSchemaSchema))
    .output(Schema.toStandardSchemaV1(IdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHepsubsHepsubId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hepsubId: Schema.String })))
    .output(Schema.toStandardSchemaV1(HepsubResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHepsubsHepsubId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hepsubId: Schema.String,
          guid: Schema.optionalKey(Schema.String),
          profile: Schema.optionalKey(Schema.String),
          hepid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          hep_alias: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          mapping: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHepsubsHepsubId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hepsubId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
