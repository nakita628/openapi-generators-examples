import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { MetadataSchema, RefgetServiceInfoSchema } from '../components'

const t = initTRPC.create()

export const sequenceRouter = t.router({
  getSequenceServiceInfo: t.procedure
    .output(Schema.toStandardSchemaV1(RefgetServiceInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSequenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('6681ac2f62509cfc220d78751b8dc524')),
          ),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          end: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSequenceIdMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('6681ac2f62509cfc220d78751b8dc524')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
