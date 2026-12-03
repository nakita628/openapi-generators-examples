import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { CompanySchema } from '../components'

const t = initTRPC.create()

export const companiesRouter = t.router({
  getCompanies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filters[attributes.name]': Schema.optionalKey(Schema.String),
          linkedContactsIds: Schema.optionalKey(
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
              ),
          ),
          linkedDealsIds: Schema.optionalKey(Schema.String),
          modifiedSince: Schema.optionalKey(Schema.String),
          createdSince: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
              ),
          ),
          limit: Schema.optionalKey(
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
              ),
          ),
          sort: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          sortBy: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.optionalKey(
            Schema.Array(CompanySchema).annotate({ description: 'List of companies' }),
          ),
        }).annotate({ description: 'List of companies' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Attributes for company creation',
              jsonSchemaExamples: [
                {
                  domain: 'https://example.com',
                  industry: 'Fabric',
                  owner: '60e68d60582a3b006f524197',
                },
              ],
            }),
          ),
          countryCode: Schema.optionalKey(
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
                description: 'Country code if phone_number is passed in attributes.',
                jsonSchemaExamples: [91],
              }),
          ),
          linkedContactsIds: Schema.optionalKey(
            Schema.Array(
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
                ),
            ).annotate({
              description: 'Contact ids to be linked with company',
              jsonSchemaExamples: [[1, 2, 3]],
            }),
          ),
          linkedDealsIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Deal ids to be linked with company',
              jsonSchemaExamples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          name: Schema.String.annotate({
            description: 'Name of company',
            jsonSchemaExamples: ['company'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'Unique company id',
            jsonSchemaExamples: ['61a5cd07ca1347c82306ad06'],
          }),
        }).annotate({ description: 'Created company id' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesImport: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          processId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ID of the import process',
              jsonSchemaExamples: [50],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesLinkUnlinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          linkContactIds: Schema.optionalKey(
            Schema.Array(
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
                ),
            ).annotate({
              description: 'Contact ids for contacts to be linked with company',
              jsonSchemaExamples: [[1, 2, 3]],
            }),
          ),
          linkDealsIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Deal ids for deals to be linked with company',
              jsonSchemaExamples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          unlinkContactIds: Schema.optionalKey(
            Schema.Array(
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
                ),
            ).annotate({
              description: 'Contact ids for contacts to be unlinked from company',
              jsonSchemaExamples: [[4, 5, 6]],
            }),
          ),
          unlinkDealsIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Deal ids for deals to be unlinked from company',
              jsonSchemaExamples: [
                ['61a5ce58c5d4795761045994', '61a5ce58c5d479576104595', '61a5ce58c5d4795761045996'],
              ],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CompanySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Attributes for company update',
              jsonSchemaExamples: [
                {
                  category: 'label_2',
                  date: '2022-05-04T00:00:00+05:30',
                  domain: 'xyz',
                  industry: 'flipkart',
                  number_of_contacts: 1,
                  number_of_employees: 100,
                  owner: '5b1a17d914b73d35a76ca0c7',
                  phone_number: '81718441912',
                  revenue: 10000.34222,
                },
              ],
            }),
          ),
          countryCode: Schema.optionalKey(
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
                description: 'Country code if phone_number is passed in attributes.',
                jsonSchemaExamples: [91],
              }),
          ),
          linkedContactsIds: Schema.optionalKey(
            Schema.Array(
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
                ),
            ).annotate({
              description:
                'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
              jsonSchemaExamples: [[1, 2, 3]],
            }),
          ),
          linkedDealsIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warning - Using PATCH on linkedDealsIds replaces the list of linked deals. Omitted IDs will be removed.',
              jsonSchemaExamples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of company',
              jsonSchemaExamples: ['company'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
