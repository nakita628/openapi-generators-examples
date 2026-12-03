import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const h323Router = t.router({
  getH323Devices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          page_number: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            next_page_token: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
              }),
            ),
            page_count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of pages returned for the request made.',
              }),
            ),
            page_number: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
              .annotate({
                description:
                  '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
              }),
            page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
              .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
              .annotate({ description: 'The number of records returned with a single API call.' }),
            total_records: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The total number of all the records available across pages.',
              }),
            ),
          }).annotate({ description: 'Pagination Object.' }).fields,
          ...Schema.Struct({
            devices: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  ...Schema.Struct({
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'Device ID.' })),
                  }).fields,
                  ...Schema.Struct({
                    encryption: Schema.Literals(['auto', 'yes', 'no']).annotate({
                      description:
                        'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
                    }),
                    ip: Schema.String.annotate({ description: 'Device IP.' }),
                    name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 64, {
                        expected: 'a string of at most 64 characters',
                      }),
                    ).annotate({ description: 'Device name.' }),
                    protocol: Schema.Literals(['H.323', 'SIP']).annotate({
                      description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
                    }),
                  }).annotate({ description: 'The H.323/SIP device object.' }).fields,
                }),
              ).annotate({ description: 'List of H.323/SIP Device objects.' }),
            ),
          }).fields,
        }).annotate({ description: 'List of H.323/SIP Devices.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postH323Devices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encryption: Schema.Literals(['auto', 'yes', 'no']).annotate({
            description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
          }),
          ip: Schema.String.annotate({ description: 'Device IP.' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Device name.' }),
          protocol: Schema.Literals(['H.323', 'SIP']).annotate({
            description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
          }),
        }).annotate({ description: 'The H.323/SIP device object.' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Device ID.' })),
          }).fields,
          ...Schema.Struct({
            encryption: Schema.Literals(['auto', 'yes', 'no']).annotate({
              description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
            }),
            ip: Schema.String.annotate({ description: 'Device IP.' }),
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Device name.' }),
            protocol: Schema.Literals(['H.323', 'SIP']).annotate({
              description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
            }),
          }).annotate({ description: 'The H.323/SIP device object.' }).fields,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteH323DevicesDeviceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchH323DevicesDeviceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String,
          encryption: Schema.Literals(['auto', 'yes', 'no']).annotate({
            description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
          }),
          ip: Schema.String.annotate({ description: 'Device IP.' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Device name.' }),
          protocol: Schema.Literals(['H.323', 'SIP']).annotate({
            description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
