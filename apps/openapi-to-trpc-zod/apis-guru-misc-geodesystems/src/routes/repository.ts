import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const repositoryRouter = t.router({
  getRepositoryEntryShow: t.procedure
    .input(
      z.object({
        output: z.string().default('media_tabular_extractsheet'),
        entryid: z.string(),
        arg1: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchType2017BoulderElectionExpenditures: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_2017_boulder_election_expenditures.committee': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.transaction_date': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.name': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.street': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.city': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.state': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.zip': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.expenditure': z.number().exactOptional(),
        'search.db_2017_boulder_election_expenditures.purpose': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeAny: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBeforeafter: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBiblio: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.biblio.primary_author': z.string().exactOptional(),
        'search.biblio.type': z.string().exactOptional(),
        'search.biblio.institution': z.string().exactOptional(),
        'search.biblio.other_authors': z.string().exactOptional(),
        'search.biblio.publication': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBioDicom: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBioDicomTest: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.bio_dicom_test.PatientName': z.string().exactOptional(),
        'search.bio_dicom_test.PatientID': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBioFasta: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBioFastq: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBioHmmerIndex: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBioOmeTiff: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBioOntologyAssay: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBioOntologyCohort: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBioOntologyPerson: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.bio_ontology_person.gender': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBioOntologySample: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBioOntologySeries: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBioOntologyStudy: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBioSam: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBioSfPdb: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBioSra: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBioStockholm: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBioTaxonomy: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.bio_taxonomy.rank': z.string().exactOptional(),
        'search.bio_taxonomy.embl_code': z.string().exactOptional(),
        'search.bio_taxonomy.division': z.string().exactOptional(),
        'search.bio_taxonomy.inherited_div': z.boolean().exactOptional(),
        'search.bio_taxonomy.aliases': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBlogentry: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.blogentry.blogtext': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBolderRentalHousing: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_bolder_rental_housing.propaddr1': z.string().exactOptional(),
        'search.db_bolder_rental_housing.rentaltype': z.string().exactOptional(),
        'search.db_bolder_rental_housing.bldgtype': z.string().exactOptional(),
        'search.db_bolder_rental_housing.dwellunits': z.int().exactOptional(),
        'search.db_bolder_rental_housing.roomunits': z.int().exactOptional(),
        'search.db_bolder_rental_housing.neighbrhd': z.string().exactOptional(),
        'search.db_bolder_rental_housing.complexnm': z.string().exactOptional(),
        'search.db_bolder_rental_housing.name': z.string().exactOptional(),
        'search.db_bolder_rental_housing.persontype': z.string().exactOptional(),
        'search.db_bolder_rental_housing.company': z.string().exactOptional(),
        'search.db_bolder_rental_housing.engcompl': z.string().exactOptional(),
        'search.db_bolder_rental_housing.licenseexp': z.string().exactOptional(),
        'search.db_bolder_rental_housing.licensenum': z.string().exactOptional(),
        'search.db_bolder_rental_housing.ppl1_coname': z.string().exactOptional(),
        'search.db_bolder_rental_housing.person_1': z.string().exactOptional(),
        'search.db_bolder_rental_housing.ppl1_role': z.string().exactOptional(),
        'search.db_bolder_rental_housing.ppl2_coname': z.string().exactOptional(),
        'search.db_bolder_rental_housing.person_2': z.string().exactOptional(),
        'search.db_bolder_rental_housing.ppl2_role': z.string().exactOptional(),
        'search.db_bolder_rental_housing.location': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBookmarks: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_bookmarks.title': z.string().exactOptional(),
        'search.db_bookmarks.url': z.string().exactOptional(),
        'search.db_bookmarks.category': z.string().exactOptional(),
        'search.db_bookmarks.date': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBostonCrime: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_boston_crime.offense': z.string().exactOptional(),
        'search.db_boston_crime.offense_code_group': z.string().exactOptional(),
        'search.db_boston_crime.offense_description': z.string().exactOptional(),
        'search.db_boston_crime.district': z.string().exactOptional(),
        'search.db_boston_crime.reporting_area': z.string().exactOptional(),
        'search.db_boston_crime.shooting': z.string().exactOptional(),
        'search.db_boston_crime.year': z.number().exactOptional(),
        'search.db_boston_crime.month': z.number().exactOptional(),
        'search.db_boston_crime.day_of_week': z.string().exactOptional(),
        'search.db_boston_crime.hour': z.number().exactOptional(),
        'search.db_boston_crime.street': z.string().exactOptional(),
        'search.db_boston_crime.location': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBoulder2017ElectionContributions: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_boulder_2017_election_contributions.committee': z.string().exactOptional(),
        'search.db_boulder_2017_election_contributions.last_name': z.string().exactOptional(),
        'search.db_boulder_2017_election_contributions.first_name': z.string().exactOptional(),
        'search.db_boulder_2017_election_contributions.street': z.string().exactOptional(),
        'search.db_boulder_2017_election_contributions.city': z.string().exactOptional(),
        'search.db_boulder_2017_election_contributions.state': z.string().exactOptional(),
        'search.db_boulder_2017_election_contributions.zip': z.string().exactOptional(),
        'search.db_boulder_2017_election_contributions.contribution_type': z
          .string()
          .exactOptional(),
        'search.db_boulder_2017_election_contributions.from_candidate': z.string().exactOptional(),
        'search.db_boulder_2017_election_contributions.date': z.string().exactOptional(),
        'search.db_boulder_2017_election_contributions.amount': z.number().exactOptional(),
        'search.db_boulder_2017_election_contributions.match_amount': z.number().exactOptional(),
        'search.db_boulder_2017_election_contributions.ytd_amount': z.number().exactOptional(),
        'search.db_boulder_2017_election_contributions.location': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBoulderCampaignContributions: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_boulder_campaign_contributions.committee': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.type': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.committee_num': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.candidate': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.filing_date': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.amended_date': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.official_filing': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.transaction_date': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.last_name': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.first_name': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.street': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.city': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.state': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.zip': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.contribution': z.number().exactOptional(),
        'search.db_boulder_campaign_contributions.contribution_type': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.anonymous': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.from_candidate': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.match': z.number().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBoulderConsultingServices: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_boulder_consulting_services.fund': z.string().exactOptional(),
        'search.db_boulder_consulting_services.department': z.string().exactOptional(),
        'search.db_boulder_consulting_services.organization': z.string().exactOptional(),
        'search.db_boulder_consulting_services.object': z.string().exactOptional(),
        'search.db_boulder_consulting_services.project': z.string().exactOptional(),
        'search.db_boulder_consulting_services.account_description': z.string().exactOptional(),
        'search.db_boulder_consulting_services.date': z.string().exactOptional(),
        'search.db_boulder_consulting_services.amount': z.number().exactOptional(),
        'search.db_boulder_consulting_services.purchase_order': z.string().exactOptional(),
        'search.db_boulder_consulting_services.vendor_name': z.string().exactOptional(),
        'search.db_boulder_consulting_services.comment': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBoulderCountyVoterDetails: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_boulder_county_voter_details.first_name': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.last_name': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.registration_date': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.last_updated_date': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.residential_address': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.residential_city': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.mailing_zip_code': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.voter_status': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.party': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.gender': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.birth_year': z.int().exactOptional(),
        'search.db_boulder_county_voter_details.precinct_code': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.congressional': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.state_senate': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.state_house': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.municipality': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.city_ward_district': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.school_district': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.location': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBoulderCrimes: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_boulder_crimes.offense': z.string().exactOptional(),
        'search.db_boulder_crimes.reportdate': z.string().exactOptional(),
        'search.db_boulder_crimes.blockadd': z.string().exactOptional(),
        'search.db_boulder_crimes.location': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBoulderEmails: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_boulder_emails.sent_from': z.string().exactOptional(),
        'search.db_boulder_emails.sent_to': z.string().exactOptional(),
        'search.db_boulder_emails.sent_cc': z.string().exactOptional(),
        'search.db_boulder_emails.received_date': z.string().exactOptional(),
        'search.db_boulder_emails.email_subject': z.string().exactOptional(),
        'search.db_boulder_emails.plain_text_body': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeBoulderEmployeeSalaries: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_boulder_employee_salaries.position_description': z.string().exactOptional(),
        'search.db_boulder_employee_salaries.department': z.string().exactOptional(),
        'search.db_boulder_employee_salaries.employee_flsa_exempt_y_n': z.string().exactOptional(),
        'search.db_boulder_employee_salaries.pay_range_min': z.number().exactOptional(),
        'search.db_boulder_employee_salaries.pay_range_max': z.number().exactOptional(),
        'search.db_boulder_employee_salaries.employee_hourly_pay_rate': z.number().exactOptional(),
        'search.db_boulder_employee_salaries.employee_fte_in_this_position': z
          .number()
          .exactOptional(),
        'search.db_boulder_employee_salaries.employee_annual_base_salary': z
          .number()
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeCalendar: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeCampaignDonors: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_campaign_donors.committee': z.string().exactOptional(),
        'search.db_campaign_donors.amount': z.number().exactOptional(),
        'search.db_campaign_donors.party': z.string().exactOptional(),
        'search.db_campaign_donors.donor': z.string().exactOptional(),
        'search.db_campaign_donors.gender': z.string().exactOptional(),
        'search.db_campaign_donors.city': z.string().exactOptional(),
        'search.db_campaign_donors.state': z.string().exactOptional(),
        'search.db_campaign_donors.zip_code': z.string().exactOptional(),
        'search.db_campaign_donors.employer': z.string().exactOptional(),
        'search.db_campaign_donors.occupation': z.string().exactOptional(),
        'search.db_campaign_donors.date': z.string().exactOptional(),
        'search.db_campaign_donors.location': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeCampaignExpenditures: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_campaign_expenditures.committee': z.string().exactOptional(),
        'search.db_campaign_expenditures.amount': z.number().exactOptional(),
        'search.db_campaign_expenditures.party': z.string().exactOptional(),
        'search.db_campaign_expenditures.recipient': z.string().exactOptional(),
        'search.db_campaign_expenditures.city': z.string().exactOptional(),
        'search.db_campaign_expenditures.state': z.string().exactOptional(),
        'search.db_campaign_expenditures.zip_code': z.string().exactOptional(),
        'search.db_campaign_expenditures.transaction_date': z.string().exactOptional(),
        'search.db_campaign_expenditures.purpose': z.string().exactOptional(),
        'search.db_campaign_expenditures.memo_text': z.string().exactOptional(),
        'search.db_campaign_expenditures.location': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeCataloglink: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeCdmGrid: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeChatroom: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeColoradoWaterRights: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_colorado_water_rights.structure_name': z.string().exactOptional(),
        'search.db_colorado_water_rights.structure_type': z.string().exactOptional(),
        'search.db_colorado_water_rights.water_source': z.string().exactOptional(),
        'search.db_colorado_water_rights.county': z.string().exactOptional(),
        'search.db_colorado_water_rights.adjudication_date': z.string().exactOptional(),
        'search.db_colorado_water_rights.appropriation_date': z.string().exactOptional(),
        'search.db_colorado_water_rights.priority_no': z.string().exactOptional(),
        'search.db_colorado_water_rights.decreed_uses': z.string().exactOptional(),
        'search.db_colorado_water_rights.net_absolute': z.number().exactOptional(),
        'search.db_colorado_water_rights.net_conditional': z.number().exactOptional(),
        'search.db_colorado_water_rights.net_apex_absolute': z.number().exactOptional(),
        'search.db_colorado_water_rights.net_apex_conditional': z.number().exactOptional(),
        'search.db_colorado_water_rights.decreed_units': z.string().exactOptional(),
        'search.db_colorado_water_rights.seasonal_limits': z.string().exactOptional(),
        'search.db_colorado_water_rights.comments': z.string().exactOptional(),
        'search.db_colorado_water_rights.more_information': z.string().exactOptional(),
        'search.db_colorado_water_rights.location': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeCommitteeDonations: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_committee_donations.committee': z.string().exactOptional(),
        'search.db_committee_donations.amount': z.number().exactOptional(),
        'search.db_committee_donations.recipient': z.string().exactOptional(),
        'search.db_committee_donations.date': z.string().exactOptional(),
        'search.db_committee_donations.city': z.string().exactOptional(),
        'search.db_committee_donations.state': z.string().exactOptional(),
        'search.db_committee_donations.zip_code': z.string().exactOptional(),
        'search.db_committee_donations.employer': z.string().exactOptional(),
        'search.db_committee_donations.occupation': z.string().exactOptional(),
        'search.db_committee_donations.location': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeCommunityDatahub: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeCommunityResource: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.community_resource.resource_type': z.string().exactOptional(),
        'search.community_resource.address': z.string().exactOptional(),
        'search.community_resource.city': z.string().exactOptional(),
        'search.community_resource.state': z.string().exactOptional(),
        'search.community_resource.zipcode': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeConstructionPermits: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_construction_permits.address': z.string().exactOptional(),
        'search.db_construction_permits.case_status': z.string().exactOptional(),
        'search.db_construction_permits.category': z.string().exactOptional(),
        'search.db_construction_permits.building_uses_and_work_scopes': z.string().exactOptional(),
        'search.db_construction_permits.permit_types': z.string().exactOptional(),
        'search.db_construction_permits.total_project_value': z.number().exactOptional(),
        'search.db_construction_permits.total_subpermit_value': z.number().exactOptional(),
        'search.db_construction_permits.applied': z.string().exactOptional(),
        'search.db_construction_permits.approved': z.string().exactOptional(),
        'search.db_construction_permits.issued': z.string().exactOptional(),
        'search.db_construction_permits.co_date': z.string().exactOptional(),
        'search.db_construction_permits.completion_date': z.string().exactOptional(),
        'search.db_construction_permits.new_res_unit': z.int().exactOptional(),
        'search.db_construction_permits.existing_res_unit': z.int().exactOptional(),
        'search.db_construction_permits.affordable_hsg_unit': z.int().exactOptional(),
        'search.db_construction_permits.new_sf': z.int().exactOptional(),
        'search.db_construction_permits.remodel_sf': z.int().exactOptional(),
        'search.db_construction_permits.narrative_description': z.string().exactOptional(),
        'search.db_construction_permits.primary_first_name': z.string().exactOptional(),
        'search.db_construction_permits.primary_last_name': z.string().exactOptional(),
        'search.db_construction_permits.primary_company': z.string().exactOptional(),
        'search.db_construction_permits.contractor_first_name': z.string().exactOptional(),
        'search.db_construction_permits.contractor_last_name': z.string().exactOptional(),
        'search.db_construction_permits.contractor_company': z.string().exactOptional(),
        'search.db_construction_permits.owner1_first_name': z.string().exactOptional(),
        'search.db_construction_permits.owner1_last_name': z.string().exactOptional(),
        'search.db_construction_permits.owner1_company': z.string().exactOptional(),
        'search.db_construction_permits.owner2_first_name': z.string().exactOptional(),
        'search.db_construction_permits.owner2_last_name': z.string().exactOptional(),
        'search.db_construction_permits.owner2_company': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeContact: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_contact.name': z.string().exactOptional(),
        'search.db_contact.institution': z.string().exactOptional(),
        'search.db_contact.email': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeDbCoIndicators: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_db_co_indicators.geo_name': z.string().exactOptional(),
        'search.db_db_co_indicators.domain': z.string().exactOptional(),
        'search.db_db_co_indicators.subdomain': z.string().exactOptional(),
        'search.db_db_co_indicators.indicatorName': z.string().exactOptional(),
        'search.db_db_co_indicators.description': z.string().exactOptional(),
        'search.db_db_co_indicators.measure': z.number().exactOptional(),
        'search.db_db_co_indicators.location': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeEarthSatelliteLandsat: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.earth_satellite_landsat.sensor': z.string().exactOptional(),
        'search.earth_satellite_landsat.satellite': z.string().exactOptional(),
        'search.earth_satellite_landsat.wrs_path_number': z.int().exactOptional(),
        'search.earth_satellite_landsat.wrs_row_number': z.int().exactOptional(),
        'search.earth_satellite_landsat.ground_station': z.string().exactOptional(),
        'search.earth_satellite_landsat.archive_version_number': z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeFaq: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeFecPacs: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_fec_pacs.committee': z.string().exactOptional(),
        'search.db_fec_pacs.total_receipts': z.number().exactOptional(),
        'search.db_fec_pacs.beginning_cash': z.number().exactOptional(),
        'search.db_fec_pacs.ending_cash': z.number().exactOptional(),
        'search.db_fec_pacs.contributions_from_individuals': z.number().exactOptional(),
        'search.db_fec_pacs.contributions_from_other_committees': z.number().exactOptional(),
        'search.db_fec_pacs.trans_from_affiliates': z.number().exactOptional(),
        'search.db_fec_pacs.contributions_to_other_committee': z.number().exactOptional(),
        'search.db_fec_pacs.contributions_from_candidate': z.number().exactOptional(),
        'search.db_fec_pacs.loans_from_candidate': z.number().exactOptional(),
        'search.db_fec_pacs.total_loans_received': z.number().exactOptional(),
        'search.db_fec_pacs.total_distributions': z.number().exactOptional(),
        'search.db_fec_pacs.transfers_to_affiliates': z.number().exactOptional(),
        'search.db_fec_pacs.refunds_to_individuals': z.number().exactOptional(),
        'search.db_fec_pacs.refends_to_othercommittees': z.number().exactOptional(),
        'search.db_fec_pacs.candidate_loan_repayments': z.number().exactOptional(),
        'search.db_fec_pacs.loan_repayments': z.number().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeFeccandidates: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_feccandidates.name': z.string().exactOptional(),
        'search.db_feccandidates.party': z.string().exactOptional(),
        'search.db_feccandidates.state': z.string().exactOptional(),
        'search.db_feccandidates.district': z.string().exactOptional(),
        'search.db_feccandidates.gender': z.string().exactOptional(),
        'search.db_feccandidates.beginning_cash': z.number().exactOptional(),
        'search.db_feccandidates.ending_cash': z.number().exactOptional(),
        'search.db_feccandidates.total_receipts': z.number().exactOptional(),
        'search.db_feccandidates.total_indivual_contributions': z.number().exactOptional(),
        'search.db_feccandidates.transfers_from_committees': z.number().exactOptional(),
        'search.db_feccandidates.transfers_to_committees': z.number().exactOptional(),
        'search.db_feccandidates.total_disbursements': z.number().exactOptional(),
        'search.db_feccandidates.contributions_from_candidate': z.number().exactOptional(),
        'search.db_feccandidates.loans_from_candidates': z.number().exactOptional(),
        'search.db_feccandidates.other_loans': z.number().exactOptional(),
        'search.db_feccandidates.candidate_loan_repayments': z.number().exactOptional(),
        'search.db_feccandidates.other_loan_repayments': z.number().exactOptional(),
        'search.db_feccandidates.debts_owed_by': z.number().exactOptional(),
        'search.db_feccandidates.contributions_from_other_committees': z.number().exactOptional(),
        'search.db_feccandidates.contributions_from_party_committees': z.number().exactOptional(),
        'search.db_feccandidates.coverage_end_date': z.string().exactOptional(),
        'search.db_feccandidates.individual_refunds': z.number().exactOptional(),
        'search.db_feccandidates.committee_refunds': z.number().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeFeed: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeFile: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeFitsData: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.fits_data.origin': z.string().exactOptional(),
        'search.fits_data.telescope': z.string().exactOptional(),
        'search.fits_data.instrument': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeFtp: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeGadgetsCountdown: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeGadgetsStock: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeGadgetsWeather: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeGazeteerCensusTracts: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_gazeteer_census_tracts.state': z.string().exactOptional(),
        'search.db_gazeteer_census_tracts.state_fips': z.string().exactOptional(),
        'search.db_gazeteer_census_tracts.county_name': z.string().exactOptional(),
        'search.db_gazeteer_census_tracts.county_fips': z.string().exactOptional(),
        'search.db_gazeteer_census_tracts.census_tract_id': z.string().exactOptional(),
        'search.db_gazeteer_census_tracts.full_census_tract_id': z.string().exactOptional(),
        'search.db_gazeteer_census_tracts.land_area': z.number().exactOptional(),
        'search.db_gazeteer_census_tracts.water_area': z.number().exactOptional(),
        'search.db_gazeteer_census_tracts.location': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeGazeteerCounties: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_gazeteer_counties.state_abbreviation': z.string().exactOptional(),
        'search.db_gazeteer_counties.state_fips': z.string().exactOptional(),
        'search.db_gazeteer_counties.county_fips': z.string().exactOptional(),
        'search.db_gazeteer_counties.full_county_fips': z.string().exactOptional(),
        'search.db_gazeteer_counties.county_name': z.string().exactOptional(),
        'search.db_gazeteer_counties.area_land': z.number().exactOptional(),
        'search.db_gazeteer_counties.area_water': z.number().exactOptional(),
        'search.db_gazeteer_counties.location': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeGeoGeojson: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeGeoGeotiff: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeGeoGpx: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.geo_gpx.distance': z.number().exactOptional(),
        'search.geo_gpx.total_time': z.number().exactOptional(),
        'search.geo_gpx.moving_time': z.number().exactOptional(),
        'search.geo_gpx.speed': z.number().exactOptional(),
        'search.geo_gpx.elevation_gain': z.number().exactOptional(),
        'search.geo_gpx.elevation_loss': z.number().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeGeoHdf5: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeGeoKml: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeGeoShapefile: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeGeoShapefileFips: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeGlossary: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeGridaggregation: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeGroup: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeHipchatGroup: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeHomepage: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeIncident: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.incident.incidenttype': z.string().exactOptional(),
        'search.incident.cause': z.string().exactOptional(),
        'search.incident.state': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeJeopardy: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_jeopardy.question': z.string().exactOptional(),
        'search.db_jeopardy.answer': z.string().exactOptional(),
        'search.db_jeopardy.round': z.string().exactOptional(),
        'search.db_jeopardy.category': z.string().exactOptional(),
        'search.db_jeopardy.air_date': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeLatlonimage: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeLidarCollection: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeLidarLas: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeLidarLvis: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeLink: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeLocalfiles: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeLocations: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_locations.name': z.string().exactOptional(),
        'search.db_locations.type': z.string().exactOptional(),
        'search.db_locations.location': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeMapGooglemap: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeMediaAudiofile: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeMediaImageloop: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeMediaPhotoalbum: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeMediaVideoChannel: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeMediaVideoQuicktime: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeMediaYoutubevideo: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeNotes: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_notes.note': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeNotesJsonfile: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeNotesNote: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeNotesNotebook: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeNwsfeed: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeOpendaplink: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeOwlClass: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeOwlOntology: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypePasteitentry: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypePointText: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypePoliceStopData: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_police_stop_data.race': z.string().exactOptional(),
        'search.db_police_stop_data.ethnicity': z.string().exactOptional(),
        'search.db_police_stop_data.sex': z.string().exactOptional(),
        'search.db_police_stop_data.minutes': z.int().exactOptional(),
        'search.db_police_stop_data.date': z.string().exactOptional(),
        'search.db_police_stop_data.address': z.string().exactOptional(),
        'search.db_police_stop_data.resident': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypePoll: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectCampaign: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectCasestudy: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.project_casestudy.intended_use': z.string().exactOptional(),
        'search.project_casestudy.location': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectContribution: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectDataformat: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.project_dataformat.data_type': z.string().exactOptional(),
        'search.project_dataformat.field': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectDataset: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.project_dataset.dataset_id': z.string().exactOptional(),
        'search.project_dataset.data_type': z.string().exactOptional(),
        'search.project_dataset.data_level': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectDeployment: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectExperiment: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectFieldnote: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectGpsControlpoints: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectGpsRaw: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectGpsRinex: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectInstrument: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectLearningResource: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.project_learning_resource.topic': z.string().exactOptional(),
        'search.project_learning_resource.grade_level': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectMeeting: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.project_meeting.topic': z.string().exactOptional(),
        'search.project_meeting.location': z.string().exactOptional(),
        'search.project_meeting.participants': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectOrganization: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.project_organization.organization_type': z.string().exactOptional(),
        'search.project_organization.status': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectProgram: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectProject: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectService: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.project_service.service_type': z.string().exactOptional(),
        'search.project_service.provider': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectSite: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.project_site.short_name': z.string().exactOptional(),
        'search.project_site.site_type': z.string().exactOptional(),
        'search.project_site.status': z.string().exactOptional(),
        'search.project_site.network': z.string().exactOptional(),
        'search.project_site.country': z.string().exactOptional(),
        'search.project_site.state': z.string().exactOptional(),
        'search.project_site.county': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectSoftwarepackage: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.project_softwarepackage.software_use': z.string().exactOptional(),
        'search.project_softwarepackage.software_type': z.string().exactOptional(),
        'search.project_softwarepackage.domain': z.string().exactOptional(),
        'search.project_softwarepackage.platform': z.string().exactOptional(),
        'search.project_softwarepackage.license': z.string().exactOptional(),
        'search.project_softwarepackage.status': z.string().exactOptional(),
        'search.project_softwarepackage.capabilities': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectStandardName: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.project_standard_name.unit': z.string().exactOptional(),
        'search.project_standard_name.aliases': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectSurveylocation: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectTerm: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.project_term.value': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectVisit: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeProjectVocabulary: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypePropertySales: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_property_sales.property_address': z.string().exactOptional(),
        'search.db_property_sales.city': z.string().exactOptional(),
        'search.db_property_sales.zipcode': z.string().exactOptional(),
        'search.db_property_sales.sale_price': z.number().exactOptional(),
        'search.db_property_sales.sale_date': z.string().exactOptional(),
        'search.db_property_sales.seller': z.string().exactOptional(),
        'search.db_property_sales.buyer': z.string().exactOptional(),
        'search.db_property_sales.type': z.string().exactOptional(),
        'search.db_property_sales.building_description': z.string().exactOptional(),
        'search.db_property_sales.building_design': z.string().exactOptional(),
        'search.db_property_sales.subdivision': z.string().exactOptional(),
        'search.db_property_sales.location': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypePropertydb: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_propertydb.property_id': z.string().exactOptional(),
        'search.db_propertydb.owner': z.string().exactOptional(),
        'search.db_propertydb.address': z.string().exactOptional(),
        'search.db_propertydb.city': z.string().exactOptional(),
        'search.db_propertydb.state': z.string().exactOptional(),
        'search.db_propertydb.value': z.int().exactOptional(),
        'search.db_propertydb.building_type': z.string().exactOptional(),
        'search.db_propertydb.house_size': z.int().exactOptional(),
        'search.db_propertydb.lot_sqft': z.int().exactOptional(),
        'search.db_propertydb.lot_acres': z.number().exactOptional(),
        'search.db_propertydb.price_sqft': z.number().exactOptional(),
        'search.db_propertydb.location': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypePythonNotebook: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeSlackTeam: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeStatusboard: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_statusboard.what': z.string().exactOptional(),
        'search.db_statusboard.status': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeSunrisesunset: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTasks: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_tasks.title': z.string().exactOptional(),
        'search.db_tasks.priority': z.string().exactOptional(),
        'search.db_tasks.status': z.string().exactOptional(),
        'search.db_tasks.complete': z.number().exactOptional(),
        'search.db_tasks.assignedto': z.string().exactOptional(),
        'search.db_tasks.startdate': z.string().exactOptional(),
        'search.db_tasks.enddate': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTmdbmovies: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_tmdbmovies.original_title': z.string().exactOptional(),
        'search.db_tmdbmovies.overview': z.string().exactOptional(),
        'search.db_tmdbmovies.budget': z.number().exactOptional(),
        'search.db_tmdbmovies.genres': z.string().exactOptional(),
        'search.db_tmdbmovies.homepage': z.string().exactOptional(),
        'search.db_tmdbmovies.movie_id': z.string().exactOptional(),
        'search.db_tmdbmovies.keywords': z.string().exactOptional(),
        'search.db_tmdbmovies.original_language': z.string().exactOptional(),
        'search.db_tmdbmovies.popularity': z.number().exactOptional(),
        'search.db_tmdbmovies.production_companies': z.string().exactOptional(),
        'search.db_tmdbmovies.production_countries': z.string().exactOptional(),
        'search.db_tmdbmovies.release_date': z.string().exactOptional(),
        'search.db_tmdbmovies.revenue': z.number().exactOptional(),
        'search.db_tmdbmovies.runtime': z.number().exactOptional(),
        'search.db_tmdbmovies.spoken_languages': z.string().exactOptional(),
        'search.db_tmdbmovies.status': z.string().exactOptional(),
        'search.db_tmdbmovies.tagline': z.string().exactOptional(),
        'search.db_tmdbmovies.title': z.string().exactOptional(),
        'search.db_tmdbmovies.vote_average': z.number().exactOptional(),
        'search.db_tmdbmovies.vote_count': z.number().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTodo: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_todo.checked': z.boolean().exactOptional(),
        'search.db_todo.title': z.string().exactOptional(),
        'search.db_todo.category': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTripEvent: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTripFlight: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTripHotel: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTripReport: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTripTrip: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeAwcMetar: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_awc_metar.site_id': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeBizStockseries: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeBlsSeries: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_bls_series.survey_name': z.string().exactOptional(),
        'search.type_bls_series.measure_data_type': z.string().exactOptional(),
        'search.type_bls_series.industry': z.string().exactOptional(),
        'search.type_bls_series.sector': z.string().exactOptional(),
        'search.type_bls_series.area': z.string().exactOptional(),
        'search.type_bls_series.item': z.string().exactOptional(),
        'search.type_bls_series.seasonality': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeBlsSurvey: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeCensusAcs: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_census_acs.fields': z.string().exactOptional(),
        'search.type_census_acs.for_type': z.string().exactOptional(),
        'search.type_census_acs.in_type1': z.string().exactOptional(),
        'search.type_census_acs.in_type2': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeDaymet: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeDbTable: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeDocumentCsv: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeDocumentDoc: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeDocumentHtml: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeDocumentPdf: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeDocumentPpt: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeDocumentXls: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeDrilsdownCasestudy: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeEdgarFiling: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_edgar_filing.form_type': z.string().exactOptional(),
        'search.type_edgar_filing.company_name': z.string().exactOptional(),
        'search.type_edgar_filing.cik_number': z.string().exactOptional(),
        'search.type_edgar_filing.standard_industrial_classification': z.string().exactOptional(),
        'search.type_edgar_filing.irs_number': z.string().exactOptional(),
        'search.type_edgar_filing.state': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeEiaCategory: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeEiaSeries: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeEsriFeatureserver: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeEsriGeometryserver: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeEsriGpserver: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeEsriImageserver: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeEsriLayer: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_esri_layer.layer_type': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeEsriMapserver: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeEsriRestfolder: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeEsriRestserver: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeEsriRestservice: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeExtremes: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_extremes.region': z.string().exactOptional(),
        'search.type_extremes.variable': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeFredCategory: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeFredSeries: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeGtfsAgency: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeGtfsRoute: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_gtfs_route.route_id': z.string().exactOptional(),
        'search.type_gtfs_route.stop_names': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeGtfsRoutes: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeGtfsStop: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_gtfs_stop.stop_id': z.string().exactOptional(),
        'search.type_gtfs_stop.stop_code': z.string().exactOptional(),
        'search.type_gtfs_stop.zone_id': z.string().exactOptional(),
        'search.type_gtfs_stop.location_type': z.string().exactOptional(),
        'search.type_gtfs_stop.wheelchair_boarding': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeGtfsStops: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeGtfsTrip: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_gtfs_trip.trip_id': z.string().exactOptional(),
        'search.type_gtfs_trip.stop_ids': z.string().exactOptional(),
        'search.type_gtfs_trip.wheelchair_accessible': z.string().exactOptional(),
        'search.type_gtfs_trip.bikes_allowed': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeHazarddata: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_hazarddata.source': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeHydroColorado: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_hydro_colorado.site_id': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeIdvBundle: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeImage: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeImageAirport: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeImageWebcam: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeMb: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeMbCollection: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeMbPointBasic: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeMetametaDictionary: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_metameta_dictionary.field_index': z.int().exactOptional(),
        'search.type_metameta_dictionary.dictionary_type': z.string().exactOptional(),
        'search.type_metameta_dictionary.short_name': z.string().exactOptional(),
        'search.type_metameta_dictionary.super_type': z.string().exactOptional(),
        'search.type_metameta_dictionary.isgroup': z.boolean().exactOptional(),
        'search.type_metameta_dictionary.handler_class': z.string().exactOptional(),
        'search.type_metameta_dictionary.properties': z.string().exactOptional(),
        'search.type_metameta_dictionary.wiki_text': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeMetametaField: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_metameta_field.field_index': z.int().exactOptional(),
        'search.type_metameta_field.field_id': z.string().exactOptional(),
        'search.type_metameta_field.datatype': z.string().exactOptional(),
        'search.type_metameta_field.enumeration_values': z.string().exactOptional(),
        'search.type_metameta_field.properties': z.string().exactOptional(),
        'search.type_metameta_field.database_column_size': z.int().exactOptional(),
        'search.type_metameta_field.missing': z.string().exactOptional(),
        'search.type_metameta_field.unit': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeNasaames: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeNcss: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeNitf: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointAmerifluxLevel2: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_point_ameriflux_level2.site_id': z.string().exactOptional(),
        'search.type_point_ameriflux_level2.contact': z.string().exactOptional(),
        'search.type_point_ameriflux_level2.ecosystem_type': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointAmrcFinal: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_point_amrc_final.site_id': z.string().exactOptional(),
        'search.type_point_amrc_final.site_name': z.string().exactOptional(),
        'search.type_point_amrc_final.argos_id': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointAmrcFreewave: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_point_amrc_freewave.station_name': z.string().exactOptional(),
        'search.type_point_amrc_freewave.format': z.string().exactOptional(),
        'search.type_point_amrc_freewave.datalogger_model': z.string().exactOptional(),
        'search.type_point_amrc_freewave.datalogger_serial': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointCzo: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointGcnet: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointGeomagIaga2002: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_point_geomag_iaga2002.iaga_code': z.string().exactOptional(),
        'search.type_point_geomag_iaga2002.station_name': z.string().exactOptional(),
        'search.type_point_geomag_iaga2002.source_of_data': z.string().exactOptional(),
        'search.type_point_geomag_iaga2002.digital_sampling': z.string().exactOptional(),
        'search.type_point_geomag_iaga2002.data_interval': z.string().exactOptional(),
        'search.type_point_geomag_iaga2002.data_type': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointHydroWaterml: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_point_hydro_waterml.site_code': z.string().exactOptional(),
        'search.type_point_hydro_waterml.site_name': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointIcebridgeAtmIcessn: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointIcebridgeAtmQfit: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointIcebridgeParis: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointIdv: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointInline: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointNcdcClimate: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointNetcdf: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointNoaaCarbon: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_point_noaa_carbon.site_id': z.string().exactOptional(),
        'search.type_point_noaa_carbon.parameter': z.string().exactOptional(),
        'search.type_point_noaa_carbon.project': z.string().exactOptional(),
        'search.type_point_noaa_carbon.lab_id_number': z.string().exactOptional(),
        'search.type_point_noaa_carbon.measurement_group': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointNoaaFlaskEvent: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_point_noaa_flask_event.site_id': z.string().exactOptional(),
        'search.type_point_noaa_flask_event.parameter': z.string().exactOptional(),
        'search.type_point_noaa_flask_event.project': z.string().exactOptional(),
        'search.type_point_noaa_flask_event.lab_id_number': z.string().exactOptional(),
        'search.type_point_noaa_flask_event.measurement_group': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointNoaaFlaskMonth: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_point_noaa_flask_month.site_id': z.string().exactOptional(),
        'search.type_point_noaa_flask_month.parameter': z.string().exactOptional(),
        'search.type_point_noaa_flask_month.project': z.string().exactOptional(),
        'search.type_point_noaa_flask_month.lab_id_number': z.string().exactOptional(),
        'search.type_point_noaa_flask_month.measurement_group': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointNoaaMadis: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointNoaaTower: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_point_noaa_tower.site_id': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointOceanCnv: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointOceanCsvSadoTTS: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointOceanCsvSadoMeteo: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointOceanCsvSadoPosition: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointOceanNetcdfGlider: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_point_ocean_netcdf_track.platform': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointOceanNetcdfTrack: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_point_ocean_netcdf_track.platform': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointOceanOoiDmgx: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointOpenaq: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_point_openaq.location': z.string().exactOptional(),
        'search.type_point_openaq.country': z.string().exactOptional(),
        'search.type_point_openaq.city': z.string().exactOptional(),
        'search.type_point_openaq.hours_offset': z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointPboPositionTimeSeries: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_point_pbo_position_time_series.four_char_id': z.string().exactOptional(),
        'search.type_point_pbo_position_time_series.station_name': z.string().exactOptional(),
        'search.type_point_pbo_position_time_series.reference_frame': z.string().exactOptional(),
        'search.type_point_pbo_position_time_series.format_version': z.string().exactOptional(),
        'search.type_point_pbo_position_time_series.processing_center': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointSimpleRecords: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointSnotel: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_point_snotel.site_id': z.string().exactOptional(),
        'search.type_point_snotel.site_number': z.string().exactOptional(),
        'search.type_point_snotel.state': z.string().exactOptional(),
        'search.type_point_snotel.network': z.string().exactOptional(),
        'search.type_point_snotel.huc_name': z.string().exactOptional(),
        'search.type_point_snotel.huc_id': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointText: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePointWsbbGgp: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_point_wsbb_ggp.station': z.string().exactOptional(),
        'search.type_point_wsbb_ggp.instrument': z.string().exactOptional(),
        'search.type_point_wsbb_ggp.author': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypePsdMonthlyClimateIndex: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.type_psd_monthly_climate_index.units': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeQuandlSeries: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeServiceGroup: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeServiceLink: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeSocrataSeries: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeSoundingCod: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeSoundingFrd: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeSoundingGsd: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeSoundingWyoming: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeTmy: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeTweet: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeUsgsGauge: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeVirtual: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeWmsCapabilities: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeTypeWmsLayer: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeUfoSightings: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_ufo_sightings.datetime': z.string().exactOptional(),
        'search.db_ufo_sightings.city': z.string().exactOptional(),
        'search.db_ufo_sightings.state': z.string().exactOptional(),
        'search.db_ufo_sightings.country': z.string().exactOptional(),
        'search.db_ufo_sightings.shape': z.string().exactOptional(),
        'search.db_ufo_sightings.duration_seconds': z.number().exactOptional(),
        'search.db_ufo_sightings.duration_hours_min': z.string().exactOptional(),
        'search.db_ufo_sightings.comments': z.string().exactOptional(),
        'search.db_ufo_sightings.date_posted': z.string().exactOptional(),
        'search.db_ufo_sightings.latitude': z.number().exactOptional(),
        'search.db_ufo_sightings.longitude': z.number().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeUsPlaces: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_us_places.feature_name': z.string().exactOptional(),
        'search.db_us_places.feature_class': z.string().exactOptional(),
        'search.db_us_places.state_alpha': z.string().exactOptional(),
        'search.db_us_places.county_name': z.string().exactOptional(),
        'search.db_us_places.location': z.string().exactOptional(),
        'search.db_us_places.elev_in_ft': z.number().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeVoteYesno: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.db_vote_yesno.vote': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeWeblog: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositorySearchTypeWikipage: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        fromdate: z.iso.datetime({ offset: true }).exactOptional(),
        todate: z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'createdate.to': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.from': z.iso.datetime({ offset: true }).exactOptional(),
        'changedate.to': z.iso.datetime({ offset: true }).exactOptional(),
        group: z.string().exactOptional(),
        filesuffix: z.string().exactOptional(),
        maxlatitude: z.float32().exactOptional(),
        minlongitude: z.float32().exactOptional(),
        minlatitude: z.float32().exactOptional(),
        maxlongitude: z.float32().exactOptional(),
        max: z.int().exactOptional(),
        skip: z.int().exactOptional(),
        'search.wikipage.wikitext': z.string().exactOptional(),
        'search.wikipage.category': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
