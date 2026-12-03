import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  DatasetSchema,
  FacetSchema,
  InvestigationSchema,
  SubstanceCompositionSchema,
  SubstanceSchema,
  SubstanceStudySchema,
  SubstanceStudySummarySchema,
} from '../components'

const t = initTRPC.create()

export const enmRouter = t.router({
  getEnmDbInvestigation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('nanoreg1'))),
          type: Schema.Literals([
            'byinvestigation',
            'byassay',
            'bysubstance',
            'byprovider',
            'bycitation',
            'bystudytype',
            'bystructure_inchikey',
            'bystructure_smiles',
            'bystructure_name',
            'bysubstance_name',
            'bysubstance_type',
          ]),
          search: Schema.String,
          inchikey: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvestigationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbQueryCompoundTermRepresentation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('nanoreg1'))),
          term: Schema.Literals(['search', 'url', 'inchikey']),
          representation: Schema.Literals([
            'all',
            'smiles',
            'reach',
            'stdinchi',
            'stdinchikey',
            'names',
            'iupac_name',
            'synonym',
            'cas',
            'einecs',
          ]),
          search: Schema.optionalKey(Schema.String),
          b64search: Schema.optionalKey(Schema.String),
          casesens: Schema.optionalKey(Schema.Boolean),
          bundle_uri: Schema.optionalKey(Schema.String),
          sameas: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbQuerySimilarity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('nanoreg1'))),
          search: Schema.optionalKey(Schema.String),
          b64search: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['smiles', 'mol', 'url'])),
          threshold: Schema.optionalKey(Schema.Number),
          dataset_uri: Schema.optionalKey(Schema.String),
          filterBySubstance: Schema.optionalKey(Schema.Boolean),
          bundle_uri: Schema.optionalKey(Schema.String),
          sameas: Schema.optionalKey(Schema.String),
          mol: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbQuerySmarts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('nanoreg1'))),
          search: Schema.optionalKey(Schema.String),
          b64search: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['smiles', 'mol', 'url'])),
          dataset_uri: Schema.optionalKey(Schema.String),
          filterBySubstance: Schema.optionalKey(Schema.Boolean),
          bundle_uri: Schema.optionalKey(Schema.String),
          sameas: Schema.optionalKey(Schema.String),
          mol: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbQueryStudy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('nanoreg1'))),
          top: Schema.optionalKey(
            Schema.Literals(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']),
          ),
          category: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FacetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('nanoreg1'))),
          search: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(
            Schema.Literals([
              'substancetype',
              'name',
              'like',
              'regexp',
              'uuif',
              'CompTox',
              'DOI',
              'reliability',
              'purposeFlag',
              'studyResultType',
              'isRobustStudy',
              'citation',
              'citationowner',
              'topcategory',
              'endpointcategory',
              'params',
              'owner_name',
              'owner_uuid',
              'related',
              'reference',
              'facet',
            ]),
          ),
          compound_uri: Schema.optionalKey(Schema.String),
          bundle_uri: Schema.optionalKey(Schema.String),
          addDummySubstance: Schema.optionalKey(Schema.Boolean),
          studysummary: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstanceUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('nanoreg1'))),
          uuid: Schema.String,
          'property_uris[]': Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstanceUuidComposition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('nanoreg1'))),
          uuid: Schema.String,
          all: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubstanceCompositionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstanceUuidStructures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('nanoreg1'))),
          uuid: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstanceUuidStudy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('nanoreg1'))),
          uuid: Schema.String,
          top: Schema.optionalKey(
            Schema.Literals(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']),
          ),
          category: Schema.optionalKey(Schema.String),
          property_uri: Schema.optionalKey(Schema.String),
          property: Schema.optionalKey(Schema.String),
          investigation_uuid: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubstanceStudySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstanceUuidStudySummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('nanoreg1'))),
          uuid: Schema.String,
          top: Schema.optionalKey(
            Schema.Literals(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']),
          ),
          category: Schema.optionalKey(Schema.String),
          property_uri: Schema.optionalKey(Schema.String),
          property: Schema.optionalKey(Schema.String),
          result: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubstanceStudySummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
