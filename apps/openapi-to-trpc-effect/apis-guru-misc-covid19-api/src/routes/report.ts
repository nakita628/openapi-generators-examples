import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const reportRouter = t.router({
  getReportCountryAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String,
          'date-format': Schema.Literals([
            'YYYY-MM-DD',
            'YYYY-DD-MM',
            'DD-MM-YYYY',
            'MM-DD-YYYY',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('YYYY-MM-DD'))),
          format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            country: Schema.optionalKey(Schema.String),
            date: Schema.optionalKey(Schema.String),
            latitude: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ),
            longitude: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ),
            province: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  active: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  confirmed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  deaths: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportCountryCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String,
          date: Schema.String,
          'date-format': Schema.Literals([
            'YYYY-MM-DD',
            'YYYY-DD-MM',
            'DD-MM-YYYY',
            'MM-DD-YYYY',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('YYYY-MM-DD'))),
          format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            country: Schema.optionalKey(Schema.String),
            date: Schema.optionalKey(Schema.String),
            latitude: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ),
            longitude: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ),
            province: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  active: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  confirmed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  deaths: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportCountryName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          date: Schema.String,
          'date-format': Schema.Literals([
            'YYYY-MM-DD',
            'YYYY-DD-MM',
            'DD-MM-YYYY',
            'MM-DD-YYYY',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('YYYY-MM-DD'))),
          format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            country: Schema.optionalKey(Schema.String),
            date: Schema.optionalKey(Schema.String),
            latitude: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ),
            longitude: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ),
            province: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  active: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  confirmed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  deaths: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportTotals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          'date-format': Schema.Literals([
            'YYYY-MM-DD',
            'YYYY-DD-MM',
            'DD-MM-YYYY',
            'MM-DD-YYYY',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('YYYY-MM-DD'))),
          format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            active: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            confirmed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            critical: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            date: Schema.optionalKey(Schema.String),
            deaths: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
