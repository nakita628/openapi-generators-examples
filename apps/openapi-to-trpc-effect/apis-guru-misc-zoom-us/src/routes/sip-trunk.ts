import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const sipTrunkRouter = t.router({
  getSipTrunkNumbers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_numbers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                country: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Country ID (example: US)' }),
                ),
                number: Schema.optionalKey(Schema.String.annotate({ description: 'Phone number' })),
              }),
            ),
          ),
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of records returned.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
