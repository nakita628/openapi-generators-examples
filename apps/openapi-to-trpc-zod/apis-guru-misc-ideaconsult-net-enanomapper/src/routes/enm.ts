import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        type: z.enum([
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
        search: z.string(),
        inchikey: z.string().exactOptional(),
        id: z.string().exactOptional(),
        page: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
      }),
    )
    .output(InvestigationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbQueryCompoundTermRepresentation: t.procedure
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        term: z.enum(['search', 'url', 'inchikey']),
        representation: z.enum([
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
        search: z.string().exactOptional(),
        b64search: z.string().exactOptional(),
        casesens: z.boolean().exactOptional(),
        bundle_uri: z.string().exactOptional(),
        sameas: z.string().exactOptional(),
        page: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
      }),
    )
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbQuerySimilarity: t.procedure
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        search: z.string().exactOptional(),
        b64search: z.string().exactOptional(),
        type: z.enum(['smiles', 'mol', 'url']).exactOptional(),
        threshold: z.number().exactOptional(),
        dataset_uri: z.string().exactOptional(),
        filterBySubstance: z.boolean().exactOptional(),
        bundle_uri: z.string().exactOptional(),
        sameas: z.string().exactOptional(),
        mol: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
      }),
    )
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbQuerySmarts: t.procedure
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        search: z.string().exactOptional(),
        b64search: z.string().exactOptional(),
        type: z.enum(['smiles', 'mol', 'url']).exactOptional(),
        dataset_uri: z.string().exactOptional(),
        filterBySubstance: z.boolean().exactOptional(),
        bundle_uri: z.string().exactOptional(),
        sameas: z.string().exactOptional(),
        mol: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
      }),
    )
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbQueryStudy: t.procedure
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        top: z.enum(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']).exactOptional(),
        category: z.string().exactOptional(),
      }),
    )
    .output(FacetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstance: t.procedure
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        search: z.string().exactOptional(),
        type: z
          .enum([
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
          ])
          .exactOptional(),
        compound_uri: z.string().exactOptional(),
        bundle_uri: z.string().exactOptional(),
        addDummySubstance: z.boolean().exactOptional(),
        studysummary: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
      }),
    )
    .output(SubstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstanceUuid: t.procedure
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        uuid: z.string(),
        'property_uris[]': z.string().exactOptional(),
        page: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
      }),
    )
    .output(SubstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstanceUuidComposition: t.procedure
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        uuid: z.string(),
        all: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
      }),
    )
    .output(SubstanceCompositionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstanceUuidStructures: t.procedure
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        uuid: z.string(),
        page: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
      }),
    )
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstanceUuidStudy: t.procedure
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        uuid: z.string(),
        top: z.enum(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']).exactOptional(),
        category: z.string().exactOptional(),
        property_uri: z.string().exactOptional(),
        property: z.string().exactOptional(),
        investigation_uuid: z.string().exactOptional(),
        page: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
      }),
    )
    .output(SubstanceStudySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstanceUuidStudySummary: t.procedure
    .input(
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        uuid: z.string(),
        top: z.enum(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']).exactOptional(),
        category: z.string().exactOptional(),
        property_uri: z.string().exactOptional(),
        property: z.string().exactOptional(),
        result: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
      }),
    )
    .output(SubstanceStudySummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
