import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { AnnotatedGeneRequestSchema, OrthologRequestSchema } from '../components'

const t = initTRPC.create()

export const genesRouter = t.router({
  getGenesAffyIdAffyIdSpeciesTypeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          affyId: Schema.String,
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenesAliasAliasSymbolSpeciesTypeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aliasSymbol: Schema.String,
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenesAlleleRgdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ rgdId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGenesAnnotation: t.procedure
    .input(Schema.toStandardSchemaV1(AnnotatedGeneRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenesAnnotationAccId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenesAnnotationAccIdSpeciesTypeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accId: Schema.String,
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenesKeywordKeywordSpeciesTypeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyword: Schema.String,
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenesMapMapKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ mapKey: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenesMappedChrStartStopMapKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chr: Schema.String,
          start: Schema.Union([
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
          stop: Schema.Union([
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
          mapKey: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGenesOrthologs: t.procedure
    .input(Schema.toStandardSchemaV1(OrthologRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenesOrthologsRgdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ rgdId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenesRegionChrStartStopMapKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chr: Schema.String,
          start: Schema.Union([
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
          stop: Schema.Union([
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
          mapKey: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenesSpeciesSpeciesTypeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ speciesTypeKey: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenesChrStartStopMapKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chr: Schema.String,
          start: Schema.Union([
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
          stop: Schema.Union([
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
          mapKey: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenesRgdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ rgdId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenesSymbolSpeciesTypeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String,
          speciesTypeKey: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
