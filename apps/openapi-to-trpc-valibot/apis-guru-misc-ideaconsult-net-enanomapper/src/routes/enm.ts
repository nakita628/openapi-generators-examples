import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        type: v.picklist([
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
        search: v.string(),
        inchikey: v.optional(v.string()),
        id: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(InvestigationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbQueryCompoundTermRepresentation: t.procedure
    .input(
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        term: v.picklist(['search', 'url', 'inchikey']),
        representation: v.picklist([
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
        search: v.optional(v.string()),
        b64search: v.optional(v.string()),
        casesens: v.optional(v.boolean()),
        bundle_uri: v.optional(v.string()),
        sameas: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbQuerySimilarity: t.procedure
    .input(
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        search: v.optional(v.string()),
        b64search: v.optional(v.string()),
        type: v.optional(v.picklist(['smiles', 'mol', 'url'])),
        threshold: v.optional(v.number()),
        dataset_uri: v.optional(v.string()),
        filterBySubstance: v.optional(v.boolean()),
        bundle_uri: v.optional(v.string()),
        sameas: v.optional(v.string()),
        mol: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbQuerySmarts: t.procedure
    .input(
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        search: v.optional(v.string()),
        b64search: v.optional(v.string()),
        type: v.optional(v.picklist(['smiles', 'mol', 'url'])),
        dataset_uri: v.optional(v.string()),
        filterBySubstance: v.optional(v.boolean()),
        bundle_uri: v.optional(v.string()),
        sameas: v.optional(v.string()),
        mol: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbQueryStudy: t.procedure
    .input(
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        top: v.optional(v.picklist(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE'])),
        category: v.optional(v.string()),
      }),
    )
    .output(FacetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstance: t.procedure
    .input(
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        search: v.optional(v.string()),
        type: v.optional(
          v.picklist([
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
        compound_uri: v.optional(v.string()),
        bundle_uri: v.optional(v.string()),
        addDummySubstance: v.optional(v.boolean()),
        studysummary: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(SubstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstanceUuid: t.procedure
    .input(
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        uuid: v.string(),
        'property_uris[]': v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(SubstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstanceUuidComposition: t.procedure
    .input(
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        uuid: v.string(),
        all: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(SubstanceCompositionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstanceUuidStructures: t.procedure
    .input(
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        uuid: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstanceUuidStudy: t.procedure
    .input(
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        uuid: v.string(),
        top: v.optional(v.picklist(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE'])),
        category: v.optional(v.string()),
        property_uri: v.optional(v.string()),
        property: v.optional(v.string()),
        investigation_uuid: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(SubstanceStudySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstanceUuidStudySummary: t.procedure
    .input(
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        uuid: v.string(),
        top: v.optional(v.picklist(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE'])),
        category: v.optional(v.string()),
        property_uri: v.optional(v.string()),
        property: v.optional(v.string()),
        result: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(SubstanceStudySummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
