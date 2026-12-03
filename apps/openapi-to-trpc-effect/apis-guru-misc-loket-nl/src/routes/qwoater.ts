import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const qwoaterRouter = t.router({
  getQwoaterEmployers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['cancellationPeriodTimeUnit.key eq 4'] }),
          ),
          orderBy: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?\w+(,-?\w+)*$/)).annotate({
              jsonSchemaExamples: ['-companyName,address.houseNumber'],
            }),
          ),
          pageNumber: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [2] }),
          pageSize: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(250)))
            .annotate({ jsonSchemaExamples: [20] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            currentPage: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Current page returned in the response',
                jsonSchemaExamples: [2],
              }),
            ),
            pageSize: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of records in the response',
                jsonSchemaExamples: [250],
              }),
            ),
            totalPages: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of pages available',
                jsonSchemaExamples: [3],
              }),
            ),
            totalSize: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Total number of records, taking into account the given filter.',
                jsonSchemaExamples: [650],
              }),
            ),
          }).annotate({ description: 'data to be used for paging' }).fields,
          ...Schema.Struct({
            version: Schema.optionalKey(
              Schema.Struct({
                obsoleteDate: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ).annotate({
                    description:
                      'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                  }),
                ),
                resourceVersion: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({
                    description: 'The resource version of the object in the response',
                    jsonSchemaExamples: ['2018-12-31'],
                  }),
                ),
              }),
            ),
          }).annotate({ description: 'The version of the resource' }).fields,
          ...Schema.Struct({
            messages: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  code: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description: 'Identifying code for the message',
                      jsonSchemaExamples: [12],
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Describes the message',
                      jsonSchemaExamples: ['<some warning>'],
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                      description:
                        'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                      jsonSchemaExamples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                    }),
                  ),
                  properties: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'An array that can contain additional information',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                      jsonSchemaExamples: ['Warning'],
                    }),
                  ),
                }),
              ),
            ),
          }).annotate({
            description:
              'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
          }).fields,
          ...Schema.Struct({
            _embedded: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isUUID(),
                      Schema.isPattern(
                        /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                      ),
                    ).annotate({
                      description: 'The unique identifier of an object (GUID/UUID)',
                      jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                      readOnly: true,
                    }),
                  ),
                  lastModifiedVersionNumber: Schema.optionalKey(
                    Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({
                        description:
                          'The version number reflects the latest version of all predefined underlying tables of this employer.',
                        jsonSchemaExamples: [70429274999853],
                        readOnly: true,
                      }),
                  ),
                  providerId: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isUUID(),
                      Schema.isPattern(
                        /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                      ),
                    ).annotate({
                      description: 'The unique identifier of a provider (GUID/UUID)',
                      jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                      readOnly: true,
                    }),
                  ),
                }),
              ),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
